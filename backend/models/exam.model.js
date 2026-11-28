'use strict';
const pool = require('../config/database');
const { shuffleArray, calculateScore } = require('../utils/helpers');

/**
 * Create a new exam attempt.
 */
async function createAttempt(guestId, configId, deadlineAt, totalQuestions) {
  const [result] = await pool.query(
    `INSERT INTO exam_attempts (guest_id, config_id, deadline_at, total_questions, status, created_at, started_at)
     VALUES (?, ?, ?, ?, 'in_progress', NOW(), NOW())`,
    [guestId, configId, deadlineAt, totalQuestions]
  );
  return result.insertId;
}

/**
 * Get attempt by id with full config/reviewer/level/subject data.
 */
async function getAttemptById(attemptId) {
  const [rows] = await pool.query(
    `SELECT ea.*, ec.total_questions AS config_total_questions, ec.time_limit_minutes, ec.passing_percentage,
            re.id AS reviewer_id, re.title AS reviewer_title, re.year AS reviewer_year,
            el.id AS level_id, el.name AS level_name,
            s.id AS subject_id, s.name AS subject_name
     FROM exam_attempts ea
     JOIN exam_configs ec ON ec.id = ea.config_id
     JOIN reviewer_editions re ON re.id = ec.reviewer_id
     JOIN exam_levels el ON el.id = ec.level_id
     LEFT JOIN subjects s ON s.id = ec.subject_id
     WHERE ea.id = ?`,
    [attemptId]
  );
  return rows[0] || null;
}

/**
 * Get attempt by id and guest_id (if guest check requested).
 */
async function getAttemptByIdAndGuest(attemptId, guestId) {
  if (!guestId) return getAttemptById(attemptId);
  const [rows] = await pool.query(
    `SELECT ea.*, ec.total_questions AS config_total_questions, ec.time_limit_minutes, ec.passing_percentage,
            re.id AS reviewer_id, re.title AS reviewer_title, re.year AS reviewer_year,
            el.id AS level_id, el.name AS level_name,
            s.id AS subject_id, s.name AS subject_name
     FROM exam_attempts ea
     JOIN exam_configs ec ON ec.id = ea.config_id
     JOIN reviewer_editions re ON re.id = ec.reviewer_id
     JOIN exam_levels el ON el.id = ec.level_id
     LEFT JOIN subjects s ON s.id = ec.subject_id
     WHERE ea.id = ? AND ea.guest_id = ?`,
    [attemptId, guestId]
  );
  return rows[0] || null;
}

/**
 * Get random questions from the given topic IDs.
 */
async function getRandomQuestions(topicIds, limit) {
  if (!topicIds || topicIds.length === 0) return [];
  const placeholders = topicIds.map(() => '?').join(',');
  const [questions] = await pool.query(
    `SELECT q.id, q.question_text, q.explanation, q.difficulty, q.topic_id
     FROM questions q
     WHERE q.topic_id IN (${placeholders}) AND q.is_active = 1
     ORDER BY RAND()
     LIMIT ?`,
    [...topicIds, limit]
  );
  if (questions.length === 0) return [];

  // Fetch choices for all selected questions
  const qIds = questions.map((q) => q.id);
  const choicePlaceholders = qIds.map(() => '?').join(',');
  const [choices] = await pool.query(
    `SELECT id, question_id, choice_text, is_correct
     FROM answer_choices
     WHERE question_id IN (${choicePlaceholders})
     ORDER BY question_id, id ASC`,
    qIds
  );

  const choiceMap = {};
  for (const c of choices) {
    if (!choiceMap[c.question_id]) choiceMap[c.question_id] = [];
    choiceMap[c.question_id].push(c);
  }
  return questions.map((q) => ({ ...q, choices: choiceMap[q.id] || [] }));
}

/**
 * Store shuffled questions into attempt_questions table.
 */
async function storeAttemptQuestions(attemptId, questions, randomizeChoices = true) {
  if (!questions || questions.length === 0) return;
  const values = questions.map((q, index) => {
    const choiceOrder = randomizeChoices
      ? shuffleArray(q.choices.map((c) => c.id))
      : q.choices.map((c) => c.id);
    return [attemptId, q.id, index + 1, JSON.stringify(choiceOrder)];
  });
  await pool.query(
    `INSERT INTO attempt_questions (attempt_id, question_id, question_order, choice_order)
     VALUES ?`,
    [values]
  );
}

/**
 * Get all questions for an attempt (choices formatted in randomized order, without is_correct).
 */
async function getAttemptFullQuestions(attemptId) {
  const [rows] = await pool.query(
    `SELECT aq.id AS attempt_question_id, aq.question_id, aq.question_order, aq.choice_order,
            q.question_text, q.difficulty,
            aa.selected_choice_id
     FROM attempt_questions aq
     JOIN questions q ON q.id = aq.question_id
     LEFT JOIN attempt_answers aa ON aa.attempt_question_id = aq.id
     WHERE aq.attempt_id = ?
     ORDER BY aq.question_order ASC`,
    [attemptId]
  );

  if (!rows || rows.length === 0) return [];

  // Collect all question IDs to fetch choices
  const qIds = rows.map((r) => r.question_id);
  const placeholders = qIds.map(() => '?').join(',');
  const [choiceRows] = await pool.query(
    `SELECT id, question_id, choice_text FROM answer_choices WHERE question_id IN (${placeholders})`,
    qIds
  );

  const choiceMap = {};
  for (const c of choiceRows) {
    choiceMap[c.id] = c;
  }

  return rows.map((row) => {
    let choiceOrder = [];
    try {
      choiceOrder = typeof row.choice_order === 'string' ? JSON.parse(row.choice_order) : row.choice_order;
    } catch (e) {
      choiceOrder = [];
    }
    const choices = (choiceOrder || []).map((cid) => choiceMap[cid]).filter(Boolean);

    return {
      id: row.question_id,
      attempt_question_id: row.attempt_question_id,
      question_order: row.question_order,
      question_text: row.question_text,
      difficulty: row.difficulty,
      choices,
      selected_choice_id: row.selected_choice_id || null,
    };
  });
}

/**
 * Save or update an answer for an attempt question.
 */
async function saveAnswer(attemptQuestionId, choiceId, isCorrect) {
  await pool.query(
    `INSERT INTO attempt_answers (attempt_question_id, selected_choice_id, is_correct, answered_at)
     VALUES (?, ?, ?, NOW())
     ON DUPLICATE KEY UPDATE selected_choice_id = VALUES(selected_choice_id),
                             is_correct = VALUES(is_correct),
                             answered_at = NOW()`,
    [attemptQuestionId, choiceId, isCorrect ? 1 : 0]
  );
}

/**
 * Submit exam: tallies scores and updates exam_attempts.
 */
async function submitExam(attemptId) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // Total questions in this attempt
    const [attRows] = await conn.query(
      `SELECT ea.total_questions, ec.passing_percentage
       FROM exam_attempts ea
       JOIN exam_configs ec ON ec.id = ea.config_id
       WHERE ea.id = ?`,
      [attemptId]
    );
    const total = attRows[0]?.total_questions || 0;
    const passingThreshold = attRows[0]?.passing_percentage ? parseFloat(attRows[0].passing_percentage) : 80.0;

    // Count correct answers
    const [correctRows] = await conn.query(
      `SELECT COUNT(*) AS correct_count
       FROM attempt_answers aa
       JOIN attempt_questions aq ON aq.id = aa.attempt_question_id
       WHERE aq.attempt_id = ? AND aa.is_correct = 1`,
      [attemptId]
    );
    const correct = correctRows[0]?.correct_count || 0;

    // Count total answered
    const [answeredRows] = await conn.query(
      `SELECT COUNT(*) AS answered_count
       FROM attempt_answers aa
       JOIN attempt_questions aq ON aq.id = aa.attempt_question_id
       WHERE aq.attempt_id = ? AND aa.selected_choice_id IS NOT NULL`,
      [attemptId]
    );
    const answered = answeredRows[0]?.answered_count || 0;
    const unanswered = Math.max(0, total - answered);
    const incorrect = Math.max(0, answered - correct);

    const scorePercentage = total > 0 ? (correct / total) * 100 : 0;
    const passed = scorePercentage >= passingThreshold ? 1 : 0;

    await conn.query(
      `UPDATE exam_attempts
       SET status = 'submitted',
           correct_answers = ?,
           incorrect_answers = ?,
           unanswered = ?,
           score_percentage = ?,
           submitted_at = NOW()
       WHERE id = ?`,
      [correct, incorrect, unanswered, scorePercentage, attemptId]
    );

    await conn.commit();
    return {
      attemptId,
      total_questions: total,
      correct_answers: correct,
      incorrect_answers: incorrect,
      unanswered,
      score_percentage: scorePercentage,
      passing_percentage: passingThreshold,
      passed: !!passed,
    };
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

/**
 * Get full attempt results with detailed questions, choices, answers, and explanations.
 */
async function getAttemptResults(attemptId) {
  const attempt = await getAttemptById(attemptId);
  if (!attempt) return null;

  const [questions] = await pool.query(
    `SELECT aq.id AS attempt_question_id, aq.question_order,
            q.id AS question_id, q.question_text, q.explanation, q.difficulty,
            aa.selected_choice_id, aa.is_correct
     FROM attempt_questions aq
     JOIN questions q ON q.id = aq.question_id
     LEFT JOIN attempt_answers aa ON aa.attempt_question_id = aq.id
     WHERE aq.attempt_id = ?
     ORDER BY aq.question_order ASC`,
    [attemptId]
  );

  const qIds = questions.map((q) => q.question_id);
  const choiceMap = {};
  if (qIds.length > 0) {
    const placeholders = qIds.map(() => '?').join(',');
    const [choices] = await pool.query(
      `SELECT id, question_id, choice_text, is_correct FROM answer_choices WHERE question_id IN (${placeholders})`,
      qIds
    );
    for (const c of choices) {
      if (!choiceMap[c.question_id]) choiceMap[c.question_id] = [];
      choiceMap[c.question_id].push(c);
    }
  }

  const enriched = questions.map((q) => ({
    id: q.question_id,
    attempt_question_id: q.attempt_question_id,
    question_order: q.question_order,
    question_text: q.question_text,
    explanation: q.explanation,
    difficulty: q.difficulty,
    selected_choice_id: q.selected_choice_id,
    is_correct: q.is_correct === 1,
    choices: choiceMap[q.question_id] || [],
  }));

  return {
    ...attempt,
    questions: enriched,
  };
}

/**
 * Get exam attempt list for a guest.
 */
async function getGuestHistory(guestId) {
  const [rows] = await pool.query(
    `SELECT ea.id, ea.status, ea.correct_answers, ea.incorrect_answers, ea.unanswered,
            ea.total_questions, ea.score_percentage, ea.created_at, ea.submitted_at,
            re.title AS reviewer_title, re.year AS reviewer_year,
            el.name AS level_name, s.name AS subject_name
     FROM exam_attempts ea
     JOIN exam_configs ec ON ec.id = ea.config_id
     JOIN reviewer_editions re ON re.id = ec.reviewer_id
     JOIN exam_levels el ON el.id = ec.level_id
     LEFT JOIN subjects s ON s.id = ec.subject_id
     WHERE ea.guest_id = ?
     ORDER BY ea.created_at DESC`,
    [guestId]
  );
  return rows;
}

/**
 * Delete all attempts for a guest.
 */
async function deleteGuestHistory(guestId) {
  const [result] = await pool.query(
    `DELETE FROM exam_attempts WHERE guest_id = ?`,
    [guestId]
  );
  return result.affectedRows;
}

/**
 * Check whether an attempt has already been submitted.
 */
async function checkDuplicate(attemptId) {
  const [rows] = await pool.query(
    `SELECT id, status FROM exam_attempts WHERE id = ? AND status = 'submitted'`,
    [attemptId]
  );
  return rows.length > 0;
}

module.exports = {
  createAttempt,
  getAttemptById,
  getAttemptByIdAndGuest,
  getRandomQuestions,
  storeAttemptQuestions,
  getAttemptFullQuestions,
  saveAnswer,
  submitExam,
  getAttemptResults,
  getGuestHistory,
  deleteGuestHistory,
  checkDuplicate,
};
