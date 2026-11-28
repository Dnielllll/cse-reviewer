'use strict';
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/exam.controller');
const { examStartLimiter } = require('../middleware/rateLimiter');

// POST /api/exams/start  – start a new exam attempt
router.post('/start', examStartLimiter, ctrl.startExam);

// GET  /api/exams/:attemptId – get exam overview (answered status per question)
router.get('/:attemptId', ctrl.getExam);

// GET  /api/exams/:attemptId/question/:order – get a single question (no correct answer)
router.get('/:attemptId/question/:order', ctrl.getQuestion);

// POST /api/exams/:attemptId/answer – save an answer
router.post('/:attemptId/answer', ctrl.submitAnswer);

// POST /api/exams/:attemptId/submit – submit the exam
router.post('/:attemptId/submit', ctrl.submitExam);

module.exports = router;
