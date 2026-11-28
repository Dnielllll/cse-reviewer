'use strict';
const examModel = require('../models/exam.model');
const reviewerModel = require('../models/reviewer.model');
const { generateGuestId, shuffleArray } = require('../utils/helpers');
const db = require('../config/database');

/**
 * POST /api/exams/start
 * Body: { guestId?, configId?, reviewerId?, levelId?, subjectId? }
 */
async function startExam(req, res) {
  try {
    const { guestId: providedGuestId, configId, reviewerId, levelId, subjectId } = req.body;
    let resolvedConfigId = configId;

    // Resolve configId if not directly provided
    if (!resolvedConfigId) {
      if (!reviewerId || !levelId) {
        return res.status(400).json({
          success: false,
          message: 'Either configId or reviewerId and levelId must be provided.',
        });
      }

      // Try to find matching config by reviewer, level, and optional subject
      let query = 'SELECT id FROM exam_configs WHERE reviewer_id = ? AND level_id = ?';
      let params = [parseInt(reviewerId, 10), parseInt(levelId, 10)];

      if (subjectId) {
        query += ' AND subject_id = ?';
        params.push(parseInt(subjectId, 10));
      }
      query += ' AND is_active = 1 LIMIT 1';

      const [matching] = await db.query(query, params);
      if (matching.length) {
        resolvedConfigId = matching[0].id;
      } else {
        // Fallback: pick any active config for this reviewer and level
        const [anyConfig] = await db.query(
          'SELECT id FROM exam_configs WHERE reviewer_id = ? AND level_id = ? AND is_active = 1 LIMIT 1',
          [parseInt(reviewerId, 10), parseInt(levelId, 10)]
        );
        if (anyConfig.length) {
          resolvedConfigId = anyConfig[0].id;
        } else {
          // Absolute fallback: pick config 1
          resolvedConfigId = 1;
        }
      }
    }

    // Resolve or generate guestId
    const guestId = providedGuestId || generateGuestId();

    // Load exam config
    const [configRows] = await db.query(
      `SELECT ec.*, re.title AS reviewer_title, el.name AS level_name, s.name AS subject_name
       FROM exam_configs ec
       JOIN reviewer_editions re ON re.id = ec.reviewer_id
       JOIN exam_levels el ON el.id = ec.level_id
       LEFT JOIN subjects s ON s.id = ec.subject_id
       WHERE ec.id = ?`,
      [resolvedConfigId]
    );

    if (!configRows.length) {
      return res.status(404).json({ success: false, message: 'Exam configuration not found.' });
    }
    const config = configRows[0];

    // Determine target topic IDs
    let topicIds = [];
    if (config.subject_id && !req.body.fullMock && subjectId) {
      const topics = await reviewerModel.getTopicsBySubject(config.subject_id);
      topicIds = topics.map((t) => t.id);
    } else {
      // Full mock / multiple subjects: gather topics for all subjects in this level
      const [allTopics] = await db.query(
        `SELECT t.id FROM topics t
         JOIN subjects s ON s.id = t.subject_id
         WHERE s.level_id = ? AND t.is_active = 1`,
        [config.level_id]
      );
      topicIds = allTopics.map((t) => t.id);
    }

    if (topicIds.length === 0) {
      // Fallback: any topics
      const [anyTopics] = await db.query('SELECT id FROM topics LIMIT 30');
      topicIds = anyTopics.map((t) => t.id);
    }

    const questionLimit = config.total_questions || 20;
    const questions = await examModel.getRandomQuestions(topicIds, questionLimit);

    if (questions.length === 0) {
      return res.status(400).json({ success: false, message: 'No questions available for this exam configuration.' });
    }

    const shuffledQuestions = shuffleArray(questions);
    const timeLimitMinutes = config.time_limit_minutes || 30;
    const deadlineAt = new Date(Date.now() + timeLimitMinutes * 60 * 1000);

    const attemptId = await examModel.createAttempt(
      guestId,
      resolvedConfigId,
      deadlineAt,
      shuffledQuestions.length
    );

    // Store randomized question and choice orders in DB
    await examModel.storeAttemptQuestions(attemptId, shuffledQuestions, true);

    return res.status(201).json({
      success: true,
      message: 'Examination started successfully.',
      data: {
        attemptId,
        attempt_id: attemptId,
        guestId,
        totalQuestions: shuffledQuestions.length,
        timeLimitMinutes,
        deadlineAt,
        reviewerTitle: config.reviewer_title,
        levelName: config.level_name,
        subjectName: config.subject_name || 'Comprehensive Mock',
      },
    });
  } catch (err) {
    console.error('[startExam]', err);
    return res.status(500).json({ success: false, message: 'Failed to start exam session.' });
  }
}

/**
 * GET /api/exams/:attemptId
 */
async function getExam(req, res) {
  try {
    const { attemptId } = req.params;
    const attempt = await examModel.getAttemptById(attemptId);

    if (!attempt) {
      return res.status(404).json({ success: false, message: 'Examination attempt not found.' });
    }

    // Get all full questions with choices
    const questions = await examModel.getAttemptFullQuestions(attemptId);

    return res.json({
      success: true,
      data: {
        id: attempt.id,
        attemptId: attempt.id,
        status: attempt.status,
        reviewer_title: attempt.reviewer_title,
        level_name: attempt.level_name,
        subject_name: attempt.subject_name,
        total_questions: attempt.total_questions,
        time_limit_minutes: attempt.time_limit_minutes,
        deadline_at: attempt.deadline_at,
        questions,
      },
    });
  } catch (err) {
    console.error('[getExam]', err);
    return res.status(500).json({ success: false, message: 'Failed to get examination.' });
  }
}

/**
 * POST /api/exams/:attemptId/answer
 * Body: { guestId?, attemptQuestionId?, questionId?, choiceId }
 */
async function submitAnswer(req, res) {
  try {
    const { attemptId } = req.params;
    let { attemptQuestionId, questionId, choiceId } = req.body;

    if (!choiceId) {
      return res.status(400).json({ success: false, message: 'choiceId is required.' });
    }

    // Resolve attemptQuestionId if questionId was passed instead
    if (!attemptQuestionId && questionId) {
      const [aqRows] = await db.query(
        'SELECT id FROM attempt_questions WHERE attempt_id = ? AND question_id = ?',
        [attemptId, questionId]
      );
      if (aqRows.length) {
        attemptQuestionId = aqRows[0].id;
      }
    }

    if (!attemptQuestionId) {
      return res.status(400).json({ success: false, message: 'Question does not belong to this attempt.' });
    }

    // Check if chosen choice is correct
    const [choiceRows] = await db.query(
      'SELECT is_correct FROM answer_choices WHERE id = ?',
      [choiceId]
    );
    const isCorrect = choiceRows.length > 0 && choiceRows[0].is_correct === 1;

    await examModel.saveAnswer(attemptQuestionId, choiceId, isCorrect);

    return res.json({ success: true, message: 'Answer saved.' });
  } catch (err) {
    console.error('[submitAnswer]', err);
    return res.status(500).json({ success: false, message: 'Failed to save answer.' });
  }
}

/**
 * POST /api/exams/:attemptId/submit
 */
async function submitExam(req, res) {
  try {
    const { attemptId } = req.params;
    const { answers } = req.body;

    // If answers map passed in submit payload, ensure they are saved
    if (answers && typeof answers === 'object') {
      for (const [qId, cId] of Object.entries(answers)) {
        try {
          const [aqRows] = await db.query(
            'SELECT id FROM attempt_questions WHERE attempt_id = ? AND question_id = ?',
            [attemptId, qId]
          );
          if (aqRows.length && cId) {
            const [ch] = await db.query('SELECT is_correct FROM answer_choices WHERE id = ?', [cId]);
            const isCor = ch.length > 0 && ch[0].is_correct === 1;
            await examModel.saveAnswer(aqRows[0].id, cId, isCor);
          }
        } catch (e) {}
      }
    }

    const result = await examModel.submitExam(attemptId);
    return res.json({ success: true, message: 'Examination submitted successfully.', data: result });
  } catch (err) {
    console.error('[submitExam]', err);
    return res.status(500).json({ success: false, message: 'Failed to submit examination.' });
  }
}

/**
 * GET /api/exams/:attemptId/results or /api/results/:attemptId
 */
async function getResults(req, res) {
  try {
    const { attemptId } = req.params;
    const results = await examModel.getAttemptResults(attemptId);

    if (!results) {
      return res.status(404).json({ success: false, message: 'Results not found.' });
    }

    return res.json({ success: true, data: results });
  } catch (err) {
    console.error('[getResults]', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve results.' });
  }
}

/**
 * GET /api/history or /api/exams/history
 */
async function getHistory(req, res) {
  try {
    const guestId = req.query.guestId || req.query.guest_id;
    if (!guestId) {
      return res.status(400).json({ success: false, message: 'guestId is required.' });
    }

    const history = await examModel.getGuestHistory(guestId);
    return res.json({ success: true, data: history });
  } catch (err) {
    console.error('[getHistory]', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve history.' });
  }
}

/**
 * DELETE /api/history or /api/exams/history
 */
async function deleteHistory(req, res) {
  try {
    const guestId = req.query.guestId || req.query.guest_id || req.body.guestId;
    if (!guestId) {
      return res.status(400).json({ success: false, message: 'guestId is required.' });
    }

    const count = await examModel.deleteGuestHistory(guestId);
    return res.json({ success: true, message: `Deleted ${count} examination attempt(s).` });
  } catch (err) {
    console.error('[deleteHistory]', err);
    return res.status(500).json({ success: false, message: 'Failed to clear history.' });
  }
}

module.exports = {
  startExam,
  getExam,
  submitAnswer,
  submitExam,
  getResults,
  getHistory,
  deleteHistory,
};
