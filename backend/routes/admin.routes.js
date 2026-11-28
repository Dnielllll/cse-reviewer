'use strict';
const express = require('express');
const router = express.Router();
const multer = require('multer');
const auth = require('../middleware/auth');
const ctrl = require('../controllers/admin.controller');

// Multer – store CSV in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
      cb(null, true);
    } else {
      cb(new Error('Only CSV files are allowed.'));
    }
  },
});

// ─── Public ───────────────────────────────────────────────────────────────────
router.post('/login', ctrl.login);

// All routes below require authentication
router.use(auth);

router.post('/logout', ctrl.logout);

// Dashboard
router.get('/dashboard', ctrl.getDashboard);

// Reports
router.get('/reports', ctrl.getReports);

// ─── Reviewer Editions ────────────────────────────────────────────────────────
router.get('/editions', ctrl.getEditions);
router.post('/editions', ctrl.createEdition);
router.put('/editions/:id', ctrl.updateEdition);
router.delete('/editions/:id', ctrl.deleteEdition);

// ─── Exam Levels ──────────────────────────────────────────────────────────────
router.get('/editions/:reviewerId/levels', ctrl.getLevels);
router.post('/levels', ctrl.createLevel);
router.put('/levels/:id', ctrl.updateLevel);
router.delete('/levels/:id', ctrl.deleteLevel);

// ─── Subjects ─────────────────────────────────────────────────────────────────
router.get('/subjects', ctrl.getSubjects);
router.get('/levels/:levelId/subjects', ctrl.getSubjects);
router.post('/subjects', ctrl.createSubject);
router.put('/subjects/:id', ctrl.updateSubject);
router.delete('/subjects/:id', ctrl.deleteSubject);

// ─── Topics ───────────────────────────────────────────────────────────────────
router.get('/subjects/:subjectId/topics', ctrl.getTopics);
router.post('/topics', ctrl.createTopic);
router.put('/topics/:id', ctrl.updateTopic);
router.delete('/topics/:id', ctrl.deleteTopic);

// ─── Questions ────────────────────────────────────────────────────────────────
router.get('/questions', ctrl.getQuestions);
router.get('/questions/export', ctrl.exportQuestions);
router.post('/questions/import', upload.single('file'), ctrl.importQuestions);
router.get('/questions/:id', ctrl.getQuestion);
router.post('/questions', ctrl.createQuestion);
router.put('/questions/:id', ctrl.updateQuestion);
router.delete('/questions/:id', ctrl.deleteQuestion);

// ─── Answer Choices ───────────────────────────────────────────────────────────
router.get('/questions/:questionId/choices', ctrl.getChoices);
router.post('/choices', ctrl.createChoice);
router.put('/choices/:id', ctrl.updateChoice);
router.delete('/choices/:id', ctrl.deleteChoice);

// ─── Exam Configs ─────────────────────────────────────────────────────────────
router.get('/configs', ctrl.getConfigs);
router.post('/configs', ctrl.createConfig);
router.put('/configs/:id', ctrl.updateConfig);
router.delete('/configs/:id', ctrl.deleteConfig);

module.exports = router;
