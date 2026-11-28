'use strict';
const pool = require('../config/database');

/**
 * Get all active reviewer editions with their level counts.
 */
async function getAllReviewers() {
  const [rows] = await pool.query(
    `SELECT re.id, re.title, re.year, re.description, re.is_active,
            COUNT(DISTINCT el.id) AS level_count
     FROM reviewer_editions re
     LEFT JOIN exam_levels el ON el.reviewer_id = re.id AND el.is_active = 1
     WHERE re.is_active = 1
     GROUP BY re.id
     ORDER BY re.year DESC, re.title ASC`
  );
  return rows;
}

/**
 * Get a single reviewer edition by id.
 */
async function getReviewerById(id) {
  const [rows] = await pool.query(
    `SELECT id, title, year, description, is_active FROM reviewer_editions WHERE id = ? AND is_active = 1`,
    [id]
  );
  return rows[0] || null;
}

/**
 * Get all active exam levels for a reviewer.
 */
async function getLevelsByReviewer(reviewerId) {
  const [rows] = await pool.query(
    `SELECT el.id, el.name, el.description,
            COUNT(DISTINCT s.id) AS subject_count
     FROM exam_levels el
     LEFT JOIN subjects s ON s.level_id = el.id AND s.is_active = 1
     WHERE el.reviewer_id = ? AND el.is_active = 1
     GROUP BY el.id
     ORDER BY el.id ASC`,
    [reviewerId]
  );
  return rows;
}

/**
 * Get subjects for a reviewer + level combination.
 */
async function getSubjectsByLevel(reviewerId, levelId) {
  const [rows] = await pool.query(
    `SELECT s.id, s.name, s.description,
            COUNT(DISTINCT t.id) AS topic_count,
            ec.total_questions, ec.time_limit_minutes, ec.passing_percentage, ec.id AS config_id
     FROM subjects s
     JOIN exam_levels el ON el.id = s.level_id
     LEFT JOIN topics t ON t.subject_id = s.id AND t.is_active = 1
     LEFT JOIN exam_configs ec ON ec.reviewer_id = el.reviewer_id AND ec.level_id = el.id AND ec.subject_id = s.id AND ec.is_active = 1
     WHERE el.reviewer_id = ? AND s.level_id = ? AND s.is_active = 1
     GROUP BY s.id, ec.id
     ORDER BY s.id ASC`,
    [reviewerId, levelId]
  );
  return rows;
}

/**
 * Get topics for a subject.
 */
async function getTopicsBySubject(subjectId) {
  const [rows] = await pool.query(
    `SELECT t.id, t.name, t.description,
            COUNT(DISTINCT q.id) AS question_count
     FROM topics t
     LEFT JOIN questions q ON q.topic_id = t.id AND q.is_active = 1
     WHERE t.subject_id = ? AND t.is_active = 1
     GROUP BY t.id
     ORDER BY t.id ASC`,
    [subjectId]
  );
  return rows;
}

/**
 * Get exam config for a specific reviewer + level + subject combination.
 */
async function getExamConfig(reviewerId, levelId, subjectId) {
  const [rows] = await pool.query(
    `SELECT ec.id, ec.reviewer_id, ec.level_id, ec.subject_id,
            ec.total_questions, ec.time_limit_minutes, ec.passing_percentage,
            re.title AS reviewer_title, re.year AS reviewer_year,
            el.name AS level_name, s.name AS subject_name
     FROM exam_configs ec
     JOIN reviewer_editions re ON re.id = ec.reviewer_id
     JOIN exam_levels el ON el.id = ec.level_id
     JOIN subjects s ON s.id = ec.subject_id
     WHERE ec.reviewer_id = ? AND ec.level_id = ? AND ec.subject_id = ? AND ec.is_active = 1
     LIMIT 1`,
    [reviewerId, levelId, subjectId]
  );
  return rows[0] || null;
}

module.exports = {
  getAllReviewers,
  getReviewerById,
  getLevelsByReviewer,
  getSubjectsByLevel,
  getTopicsBySubject,
  getExamConfig,
};
