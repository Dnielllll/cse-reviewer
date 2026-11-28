'use strict';
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/reviewer.controller');

// GET /api/reviewers
router.get('/', ctrl.getReviewers);

// GET /api/reviewers/:id
router.get('/:id', ctrl.getReviewerById);

// GET /api/reviewers/:reviewerId/levels/:levelId/subjects
router.get('/:reviewerId/levels/:levelId/subjects', ctrl.getLevelSubjects);

// GET /api/subjects/:subjectId/topics
router.get('/subjects/:subjectId/topics', ctrl.getSubjectTopics);

// GET /api/reviewers/:reviewerId/levels/:levelId/subjects/:subjectId/config
router.get('/:reviewerId/levels/:levelId/subjects/:subjectId/config', ctrl.getExamConfig);

module.exports = router;
