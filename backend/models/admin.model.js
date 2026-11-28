'use strict';
const pool = require('../config/database');

// ─── Admin Auth ───────────────────────────────────────────────────────────────

async function getAdminByUsername(username) {
  const [rows] = await pool.query(
    `SELECT id, username, email, password_hash, is_active, created_at
     FROM admins WHERE username = ? LIMIT 1`,
    [username]
  );
  return rows[0] || null;
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

async function getDashboardStats() {
  const [[editions]] = await pool.query(`SELECT COUNT(*) AS count FROM reviewer_editions WHERE is_active = 1`);
  const [[levels]]   = await pool.query(`SELECT COUNT(*) AS count FROM exam_levels WHERE is_active = 1`);
  const [[subjects]] = await pool.query(`SELECT COUNT(*) AS count FROM subjects WHERE is_active = 1`);
  const [[topics]]   = await pool.query(`SELECT COUNT(*) AS count FROM topics WHERE is_active = 1`);
  const [[questions]]= await pool.query(`SELECT COUNT(*) AS count FROM questions WHERE is_active = 1`);
  const [[attempts]] = await pool.query(`SELECT COUNT(*) AS count FROM exam_attempts`);
  const [[submitted]]= await pool.query(`SELECT COUNT(*) AS count FROM exam_attempts WHERE status = 'submitted'`);
  return {
    editions: editions.count,
    levels: levels.count,
    subjects: subjects.count,
    topics: topics.count,
    questions: questions.count,
    attempts: attempts.count,
    submitted_attempts: submitted.count,
  };
}

// ─── Reviewer Editions ────────────────────────────────────────────────────────

async function getAllEditions() {
  const [rows] = await pool.query(
    `SELECT id, title, year, description, is_active, created_at FROM reviewer_editions ORDER BY year DESC, title ASC`
  );
  return rows;
}

async function createEdition({ title, year, description }) {
  const [result] = await pool.query(
    `INSERT INTO reviewer_editions (title, year, description, is_active) VALUES (?, ?, ?, 1)`,
    [title, year, description || null]
  );
  return result.insertId;
}

async function updateEdition(id, { title, year, description, is_active }) {
  const [result] = await pool.query(
    `UPDATE reviewer_editions SET title = ?, year = ?, description = ?, is_active = ? WHERE id = ?`,
    [title, year, description || null, is_active !== undefined ? is_active : 1, id]
  );
  return result.affectedRows;
}

async function deleteEdition(id) {
  const [result] = await pool.query(`DELETE FROM reviewer_editions WHERE id = ?`, [id]);
  return result.affectedRows;
}

// ─── Exam Levels ──────────────────────────────────────────────────────────────

async function getLevelsByReviewerAdmin(reviewerId) {
  const [rows] = await pool.query(
    `SELECT id, reviewer_id, name, description, is_active FROM exam_levels WHERE reviewer_id = ? ORDER BY id ASC`,
    [reviewerId]
  );
  return rows;
}

async function createLevel({ reviewer_id, name, description }) {
  const [result] = await pool.query(
    `INSERT INTO exam_levels (reviewer_id, name, description, is_active) VALUES (?, ?, ?, 1)`,
    [reviewer_id, name, description || null]
  );
  return result.insertId;
}

async function updateLevel(id, { name, description, is_active }) {
  const [result] = await pool.query(
    `UPDATE exam_levels SET name = ?, description = ?, is_active = ? WHERE id = ?`,
    [name, description || null, is_active !== undefined ? is_active : 1, id]
  );
  return result.affectedRows;
}

async function deleteLevel(id) {
  const [result] = await pool.query(`DELETE FROM exam_levels WHERE id = ?`, [id]);
  return result.affectedRows;
}

// ─── Subjects ─────────────────────────────────────────────────────────────────

async function getSubjectsByLevelAdmin(levelId) {
  const [rows] = await pool.query(
    `SELECT id, level_id, name, description, is_active FROM subjects WHERE level_id = ? ORDER BY id ASC`,
    [levelId]
  );
  return rows;
}

async function getAllSubjects() {
  const [rows] = await pool.query(
    `SELECT s.id, s.level_id, s.name, s.description, s.is_active,
            el.name AS level_name, re.title AS reviewer_title
     FROM subjects s
     JOIN exam_levels el ON el.id = s.level_id
     JOIN reviewer_editions re ON re.id = el.reviewer_id
     ORDER BY re.id ASC, el.id ASC, s.id ASC`
  );
  return rows;
}

async function createSubject({ level_id, name, description }) {
  const [result] = await pool.query(
    `INSERT INTO subjects (level_id, name, description, is_active) VALUES (?, ?, ?, 1)`,
    [level_id, name, description || null]
  );
  return result.insertId;
}

async function updateSubject(id, { name, description, is_active }) {
  const [result] = await pool.query(
    `UPDATE subjects SET name = ?, description = ?, is_active = ? WHERE id = ?`,
    [name, description || null, is_active !== undefined ? is_active : 1, id]
  );
  return result.affectedRows;
}

async function deleteSubject(id) {
  const [result] = await pool.query(`DELETE FROM subjects WHERE id = ?`, [id]);
  return result.affectedRows;
}

// ─── Topics ───────────────────────────────────────────────────────────────────

async function getTopicsBySubjectAdmin(subjectId) {
  const [rows] = await pool.query(
    `SELECT id, subject_id, name, description, is_active FROM topics WHERE subject_id = ? ORDER BY id ASC`,
    [subjectId]
  );
  return rows;
}

async function createTopic({ subject_id, name, description }) {
  const [result] = await pool.query(
    `INSERT INTO topics (subject_id, name, description, is_active) VALUES (?, ?, ?, 1)`,
    [subject_id, name, description || null]
  );
  return result.insertId;
}

async function updateTopic(id, { name, description, is_active }) {
  const [result] = await pool.query(
    `UPDATE topics SET name = ?, description = ?, is_active = ? WHERE id = ?`,
    [name, description || null, is_active !== undefined ? is_active : 1, id]
  );
  return result.affectedRows;
}

async function deleteTopic(id) {
  const [result] = await pool.query(`DELETE FROM topics WHERE id = ?`, [id]);
  return result.affectedRows;
}

// ─── Questions ────────────────────────────────────────────────────────────────

async function getQuestions({ page = 1, limit = 20, search = '', topicId, subjectId } = {}) {
  const offset = (page - 1) * limit;
  const params = [];
  let where = 'WHERE q.is_active = 1';

  if (search) {
    where += ' AND q.question_text LIKE ?';
    params.push(`%${search}%`);
  }
  if (topicId) {
    where += ' AND q.topic_id = ?';
    params.push(topicId);
  } else if (subjectId) {
    where += ' AND t.subject_id = ?';
    params.push(subjectId);
  }

  const countParams = [...params];
  const [[{ total }]] = await pool.query(
    `SELECT COUNT(DISTINCT q.id) AS total
     FROM questions q
     JOIN topics t ON t.id = q.topic_id
     ${where}`,
    countParams
  );

  params.push(Number(limit), Number(offset));
  const [rows] = await pool.query(
    `SELECT q.id, q.question_text, q.explanation, q.difficulty, q.is_active, q.created_at,
            t.id AS topic_id, t.name AS topic_name,
            s.id AS subject_id, s.name AS subject_name,
            el.id AS level_id, el.name AS level_name,
            re.id AS reviewer_id, re.title AS reviewer_title
     FROM questions q
     JOIN topics t ON t.id = q.topic_id
     JOIN subjects s ON s.id = t.subject_id
     JOIN exam_levels el ON el.id = s.level_id
     JOIN reviewer_editions re ON re.id = el.reviewer_id
     ${where}
     ORDER BY q.id DESC
     LIMIT ? OFFSET ?`,
    params
  );

  return { total, page: Number(page), limit: Number(limit), data: rows };
}

async function getQuestionById(id) {
  const [rows] = await pool.query(
    `SELECT q.id, q.question_text, q.explanation, q.difficulty, q.topic_id, q.is_active
     FROM questions q WHERE q.id = ?`,
    [id]
  );
  if (!rows[0]) return null;
  const [choices] = await pool.query(
    `SELECT id, choice_text, is_correct FROM answer_choices WHERE question_id = ? ORDER BY id ASC`,
    [id]
  );
  return { ...rows[0], choices };
}

async function createQuestion({ topic_id, question_text, explanation, difficulty = 'medium' }) {
  const [result] = await pool.query(
    `INSERT INTO questions (topic_id, question_text, explanation, difficulty, is_active) VALUES (?, ?, ?, ?, 1)`,
    [topic_id, question_text, explanation || null, difficulty]
  );
  return result.insertId;
}

async function updateQuestion(id, { topic_id, question_text, explanation, difficulty, is_active }) {
  const [result] = await pool.query(
    `UPDATE questions SET topic_id = ?, question_text = ?, explanation = ?, difficulty = ?, is_active = ? WHERE id = ?`,
    [topic_id, question_text, explanation || null, difficulty || 'medium', is_active !== undefined ? is_active : 1, id]
  );
  return result.affectedRows;
}

async function deleteQuestion(id) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query(`DELETE FROM answer_choices WHERE question_id = ?`, [id]);
    const [result] = await conn.query(`DELETE FROM questions WHERE id = ?`, [id]);
    await conn.commit();
    return result.affectedRows;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

// ─── Answer Choices ───────────────────────────────────────────────────────────

async function getChoicesByQuestion(questionId) {
  const [rows] = await pool.query(
    `SELECT id, question_id, choice_text, is_correct FROM answer_choices WHERE question_id = ? ORDER BY id ASC`,
    [questionId]
  );
  return rows;
}

async function createChoice({ question_id, choice_text, is_correct }) {
  const [result] = await pool.query(
    `INSERT INTO answer_choices (question_id, choice_text, is_correct) VALUES (?, ?, ?)`,
    [question_id, choice_text, is_correct ? 1 : 0]
  );
  return result.insertId;
}

async function updateChoice(id, { choice_text, is_correct }) {
  const [result] = await pool.query(
    `UPDATE answer_choices SET choice_text = ?, is_correct = ? WHERE id = ?`,
    [choice_text, is_correct ? 1 : 0, id]
  );
  return result.affectedRows;
}

async function deleteChoice(id) {
  const [result] = await pool.query(`DELETE FROM answer_choices WHERE id = ?`, [id]);
  return result.affectedRows;
}

async function replaceChoices(questionId, choicesArray) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query(`DELETE FROM answer_choices WHERE question_id = ?`, [questionId]);
    if (choicesArray && choicesArray.length > 0) {
      const values = choicesArray.map((c) => [questionId, c.choice_text, c.is_correct ? 1 : 0]);
      await conn.query(`INSERT INTO answer_choices (question_id, choice_text, is_correct) VALUES ?`, [values]);
    }
    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

// ─── Exam Configs ─────────────────────────────────────────────────────────────

async function getAllConfigs() {
  const [rows] = await pool.query(
    `SELECT ec.id, ec.reviewer_id, ec.level_id, ec.subject_id,
            ec.total_questions, ec.time_limit_minutes, ec.passing_percentage, ec.is_active,
            re.title AS reviewer_title, el.name AS level_name, s.name AS subject_name
     FROM exam_configs ec
     JOIN reviewer_editions re ON re.id = ec.reviewer_id
     JOIN exam_levels el ON el.id = ec.level_id
     JOIN subjects s ON s.id = ec.subject_id
     ORDER BY re.id ASC, el.id ASC, s.id ASC`
  );
  return rows;
}

async function createConfig({ reviewer_id, level_id, subject_id, total_questions, time_limit_minutes, passing_percentage }) {
  const [result] = await pool.query(
    `INSERT INTO exam_configs (reviewer_id, level_id, subject_id, total_questions, time_limit_minutes, passing_percentage, is_active)
     VALUES (?, ?, ?, ?, ?, ?, 1)`,
    [reviewer_id, level_id, subject_id, total_questions, time_limit_minutes, passing_percentage]
  );
  return result.insertId;
}

async function updateConfig(id, { total_questions, time_limit_minutes, passing_percentage, is_active }) {
  const [result] = await pool.query(
    `UPDATE exam_configs SET total_questions = ?, time_limit_minutes = ?, passing_percentage = ?, is_active = ? WHERE id = ?`,
    [total_questions, time_limit_minutes, passing_percentage, is_active !== undefined ? is_active : 1, id]
  );
  return result.affectedRows;
}

async function deleteConfig(id) {
  const [result] = await pool.query(`DELETE FROM exam_configs WHERE id = ?`, [id]);
  return result.affectedRows;
}

// ─── Import Questions (bulk) ───────────────────────────────────────────────────

async function importQuestions(questionsArray) {
  const conn = await pool.getConnection();
  let inserted = 0;
  try {
    await conn.beginTransaction();
    for (const item of questionsArray) {
      const [qResult] = await conn.query(
        `INSERT INTO questions (topic_id, question_text, explanation, difficulty, is_active)
         VALUES (?, ?, ?, ?, 1)`,
        [item.topic_id, item.question_text, item.explanation || null, item.difficulty || 'medium']
      );
      const questionId = qResult.insertId;
      if (item.choices && item.choices.length > 0) {
        const choiceValues = item.choices.map((c) => [questionId, c.choice_text, c.is_correct ? 1 : 0]);
        await conn.query(
          `INSERT INTO answer_choices (question_id, choice_text, is_correct) VALUES ?`,
          [choiceValues]
        );
      }
      inserted++;
    }
    await conn.commit();
    return inserted;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

// ─── Reports ──────────────────────────────────────────────────────────────────

async function getReports() {
  const [[attemptStats]] = await pool.query(
    `SELECT
       COUNT(*) AS total_attempts,
       SUM(CASE WHEN status = 'submitted' THEN 1 ELSE 0 END) AS completed,
       SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) AS in_progress,
       SUM(CASE WHEN passed = 1 THEN 1 ELSE 0 END) AS passed_count,
       SUM(CASE WHEN passed = 0 AND status = 'submitted' THEN 1 ELSE 0 END) AS failed_count,
       ROUND(AVG(CASE WHEN status = 'submitted' THEN score END), 2) AS avg_score,
       MAX(score) AS highest_score,
       MIN(CASE WHEN status = 'submitted' THEN score END) AS lowest_score
     FROM exam_attempts`
  );

  const [byReviewer] = await pool.query(
    `SELECT re.title AS reviewer_title, re.year,
            COUNT(ea.id) AS attempt_count,
            ROUND(AVG(CASE WHEN ea.status = 'submitted' THEN ea.score END), 2) AS avg_score
     FROM exam_attempts ea
     JOIN exam_configs ec ON ec.id = ea.config_id
     JOIN reviewer_editions re ON re.id = ec.reviewer_id
     GROUP BY re.id
     ORDER BY attempt_count DESC`
  );

  const [bySubject] = await pool.query(
    `SELECT s.name AS subject_name,
            COUNT(ea.id) AS attempt_count,
            ROUND(AVG(CASE WHEN ea.status = 'submitted' THEN ea.score END), 2) AS avg_score,
            SUM(CASE WHEN ea.passed = 1 THEN 1 ELSE 0 END) AS pass_count
     FROM exam_attempts ea
     JOIN exam_configs ec ON ec.id = ea.config_id
     JOIN subjects s ON s.id = ec.subject_id
     GROUP BY s.id
     ORDER BY attempt_count DESC`
  );

  const [recentAttempts] = await pool.query(
    `SELECT ea.id, ea.guest_id, ea.score, ea.passed, ea.status, ea.created_at,
            re.title AS reviewer_title, el.name AS level_name, s.name AS subject_name
     FROM exam_attempts ea
     JOIN exam_configs ec ON ec.id = ea.config_id
     JOIN reviewer_editions re ON re.id = ec.reviewer_id
     JOIN exam_levels el ON el.id = ec.level_id
     JOIN subjects s ON s.id = ec.subject_id
     ORDER BY ea.created_at DESC
     LIMIT 20`
  );

  return { attemptStats, byReviewer, bySubject, recentAttempts };
}

module.exports = {
  getAdminByUsername,
  getDashboardStats,
  getAllEditions, createEdition, updateEdition, deleteEdition,
  getLevelsByReviewerAdmin, createLevel, updateLevel, deleteLevel,
  getSubjectsByLevelAdmin, getAllSubjects, createSubject, updateSubject, deleteSubject,
  getTopicsBySubjectAdmin, createTopic, updateTopic, deleteTopic,
  getQuestions, getQuestionById, createQuestion, updateQuestion, deleteQuestion,
  getChoicesByQuestion, createChoice, updateChoice, deleteChoice, replaceChoices,
  getAllConfigs, createConfig, updateConfig, deleteConfig,
  importQuestions,
  getReports,
};
