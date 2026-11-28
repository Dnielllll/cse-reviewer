'use strict';
const reviewerModel = require('../models/reviewer.model');

async function getReviewers(req, res) {
  try {
    const reviewers = await reviewerModel.getAllReviewers();
    return res.json({ success: true, data: reviewers });
  } catch (err) {
    console.error('[getReviewers]', err);
    return res.status(500).json({ success: false, message: 'Failed to fetch reviewers.' });
  }
}

async function getReviewerById(req, res) {
  try {
    const reviewer = await reviewerModel.getReviewerById(req.params.id);
    if (!reviewer) return res.status(404).json({ success: false, message: 'Reviewer not found.' });

    const levels = await reviewerModel.getLevelsByReviewer(reviewer.id);
    return res.json({ success: true, data: { ...reviewer, levels } });
  } catch (err) {
    console.error('[getReviewerById]', err);
    return res.status(500).json({ success: false, message: 'Failed to fetch reviewer.' });
  }
}

async function getLevelSubjects(req, res) {
  try {
    const { reviewerId, levelId } = req.params;
    const subjects = await reviewerModel.getSubjectsByLevel(reviewerId, levelId);
    return res.json({ success: true, data: subjects });
  } catch (err) {
    console.error('[getLevelSubjects]', err);
    return res.status(500).json({ success: false, message: 'Failed to fetch subjects.' });
  }
}

async function getSubjectTopics(req, res) {
  try {
    const { subjectId } = req.params;
    const topics = await reviewerModel.getTopicsBySubject(subjectId);
    return res.json({ success: true, data: topics });
  } catch (err) {
    console.error('[getSubjectTopics]', err);
    return res.status(500).json({ success: false, message: 'Failed to fetch topics.' });
  }
}

async function getExamConfig(req, res) {
  try {
    const { reviewerId, levelId, subjectId } = req.params;
    const config = await reviewerModel.getExamConfig(reviewerId, levelId, subjectId);
    if (!config) return res.status(404).json({ success: false, message: 'Exam config not found.' });
    return res.json({ success: true, data: config });
  } catch (err) {
    console.error('[getExamConfig]', err);
    return res.status(500).json({ success: false, message: 'Failed to fetch exam config.' });
  }
}

module.exports = { getReviewers, getReviewerById, getLevelSubjects, getSubjectTopics, getExamConfig };
