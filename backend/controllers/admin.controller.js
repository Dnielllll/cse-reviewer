'use strict';
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const csvParser = require('csv-parser');
const { Readable } = require('stream');
const adminModel = require('../models/admin.model');

// ─── Auth ─────────────────────────────────────────────────────────────────────

async function login(req, res) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required.' });
    }

    const admin = await adminModel.getAdminByUsername(username);
    if (!admin || !admin.is_active) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    const match = await bcrypt.compare(password, admin.password_hash);
    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
    );

    return res.json({
      success: true,
      message: 'Login successful.',
      data: { token, admin: { id: admin.id, username: admin.username, email: admin.email } },
    });
  } catch (err) {
    console.error('[login]', err);
    return res.status(500).json({ success: false, message: 'Login failed.' });
  }
}

function logout(req, res) {
  // JWT is stateless; client clears the token.
  return res.json({ success: true, message: 'Logged out successfully.' });
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

async function getDashboard(req, res) {
  try {
    const stats = await adminModel.getDashboardStats();
    return res.json({ success: true, data: stats });
  } catch (err) {
    console.error('[getDashboard]', err);
    return res.status(500).json({ success: false, message: 'Failed to load dashboard.' });
  }
}

// ─── Reviewer Editions ────────────────────────────────────────────────────────

async function getEditions(req, res) {
  try {
    const data = await adminModel.getAllEditions();
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch editions.' });
  }
}

async function createEdition(req, res) {
  try {
    const { title, year, description } = req.body;
    if (!title || !year) return res.status(400).json({ success: false, message: 'title and year are required.' });
    const id = await adminModel.createEdition({ title, year, description });
    return res.status(201).json({ success: true, message: 'Edition created.', data: { id } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to create edition.' });
  }
}

async function updateEdition(req, res) {
  try {
    const affected = await adminModel.updateEdition(req.params.id, req.body);
    if (!affected) return res.status(404).json({ success: false, message: 'Edition not found.' });
    return res.json({ success: true, message: 'Edition updated.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to update edition.' });
  }
}

async function deleteEdition(req, res) {
  try {
    const affected = await adminModel.deleteEdition(req.params.id);
    if (!affected) return res.status(404).json({ success: false, message: 'Edition not found.' });
    return res.json({ success: true, message: 'Edition deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to delete edition.' });
  }
}

// ─── Exam Levels ──────────────────────────────────────────────────────────────

async function getLevels(req, res) {
  try {
    const data = await adminModel.getLevelsByReviewerAdmin(req.params.reviewerId);
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch levels.' });
  }
}

async function createLevel(req, res) {
  try {
    const { reviewer_id, name, description } = req.body;
    if (!reviewer_id || !name) return res.status(400).json({ success: false, message: 'reviewer_id and name are required.' });
    const id = await adminModel.createLevel({ reviewer_id, name, description });
    return res.status(201).json({ success: true, message: 'Level created.', data: { id } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to create level.' });
  }
}

async function updateLevel(req, res) {
  try {
    const affected = await adminModel.updateLevel(req.params.id, req.body);
    if (!affected) return res.status(404).json({ success: false, message: 'Level not found.' });
    return res.json({ success: true, message: 'Level updated.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to update level.' });
  }
}

async function deleteLevel(req, res) {
  try {
    const affected = await adminModel.deleteLevel(req.params.id);
    if (!affected) return res.status(404).json({ success: false, message: 'Level not found.' });
    return res.json({ success: true, message: 'Level deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to delete level.' });
  }
}

// ─── Subjects ─────────────────────────────────────────────────────────────────

async function getSubjects(req, res) {
  try {
    const data = req.params.levelId
      ? await adminModel.getSubjectsByLevelAdmin(req.params.levelId)
      : await adminModel.getAllSubjects();
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch subjects.' });
  }
}

async function createSubject(req, res) {
  try {
    const { level_id, name, description } = req.body;
    if (!level_id || !name) return res.status(400).json({ success: false, message: 'level_id and name are required.' });
    const id = await adminModel.createSubject({ level_id, name, description });
    return res.status(201).json({ success: true, message: 'Subject created.', data: { id } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to create subject.' });
  }
}

async function updateSubject(req, res) {
  try {
    const affected = await adminModel.updateSubject(req.params.id, req.body);
    if (!affected) return res.status(404).json({ success: false, message: 'Subject not found.' });
    return res.json({ success: true, message: 'Subject updated.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to update subject.' });
  }
}

async function deleteSubject(req, res) {
  try {
    const affected = await adminModel.deleteSubject(req.params.id);
    if (!affected) return res.status(404).json({ success: false, message: 'Subject not found.' });
    return res.json({ success: true, message: 'Subject deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to delete subject.' });
  }
}

// ─── Topics ───────────────────────────────────────────────────────────────────

async function getTopics(req, res) {
  try {
    const data = await adminModel.getTopicsBySubjectAdmin(req.params.subjectId);
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch topics.' });
  }
}

async function createTopic(req, res) {
  try {
    const { subject_id, name, description } = req.body;
    if (!subject_id || !name) return res.status(400).json({ success: false, message: 'subject_id and name are required.' });
    const id = await adminModel.createTopic({ subject_id, name, description });
    return res.status(201).json({ success: true, message: 'Topic created.', data: { id } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to create topic.' });
  }
}

async function updateTopic(req, res) {
  try {
    const affected = await adminModel.updateTopic(req.params.id, req.body);
    if (!affected) return res.status(404).json({ success: false, message: 'Topic not found.' });
    return res.json({ success: true, message: 'Topic updated.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to update topic.' });
  }
}

async function deleteTopic(req, res) {
  try {
    const affected = await adminModel.deleteTopic(req.params.id);
    if (!affected) return res.status(404).json({ success: false, message: 'Topic not found.' });
    return res.json({ success: true, message: 'Topic deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to delete topic.' });
  }
}

// ─── Questions ────────────────────────────────────────────────────────────────

async function getQuestions(req, res) {
  try {
    const { page, limit, search, topicId, subjectId } = req.query;
    const result = await adminModel.getQuestions({ page, limit, search, topicId, subjectId });
    return res.json({ success: true, ...result });
  } catch (err) {
    console.error('[getQuestions]', err);
    return res.status(500).json({ success: false, message: 'Failed to fetch questions.' });
  }
}

async function getQuestion(req, res) {
  try {
    const data = await adminModel.getQuestionById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Question not found.' });
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch question.' });
  }
}

async function createQuestion(req, res) {
  try {
    const { topic_id, question_text, explanation, difficulty, choices } = req.body;
    if (!topic_id || !question_text) {
      return res.status(400).json({ success: false, message: 'topic_id and question_text are required.' });
    }
    const questionId = await adminModel.createQuestion({ topic_id, question_text, explanation, difficulty });
    if (choices && choices.length > 0) {
      await adminModel.replaceChoices(questionId, choices);
    }
    return res.status(201).json({ success: true, message: 'Question created.', data: { id: questionId } });
  } catch (err) {
    console.error('[createQuestion]', err);
    return res.status(500).json({ success: false, message: 'Failed to create question.' });
  }
}

async function updateQuestion(req, res) {
  try {
    const { choices, ...questionData } = req.body;
    const affected = await adminModel.updateQuestion(req.params.id, questionData);
    if (!affected) return res.status(404).json({ success: false, message: 'Question not found.' });
    if (choices !== undefined) {
      await adminModel.replaceChoices(req.params.id, choices);
    }
    return res.json({ success: true, message: 'Question updated.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to update question.' });
  }
}

async function deleteQuestion(req, res) {
  try {
    const affected = await adminModel.deleteQuestion(req.params.id);
    if (!affected) return res.status(404).json({ success: false, message: 'Question not found.' });
    return res.json({ success: true, message: 'Question deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to delete question.' });
  }
}

// ─── Answer Choices ───────────────────────────────────────────────────────────

async function getChoices(req, res) {
  try {
    const data = await adminModel.getChoicesByQuestion(req.params.questionId);
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch choices.' });
  }
}

async function createChoice(req, res) {
  try {
    const { question_id, choice_text, is_correct } = req.body;
    const id = await adminModel.createChoice({ question_id, choice_text, is_correct });
    return res.status(201).json({ success: true, message: 'Choice created.', data: { id } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to create choice.' });
  }
}

async function updateChoice(req, res) {
  try {
    const affected = await adminModel.updateChoice(req.params.id, req.body);
    if (!affected) return res.status(404).json({ success: false, message: 'Choice not found.' });
    return res.json({ success: true, message: 'Choice updated.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to update choice.' });
  }
}

async function deleteChoice(req, res) {
  try {
    const affected = await adminModel.deleteChoice(req.params.id);
    if (!affected) return res.status(404).json({ success: false, message: 'Choice not found.' });
    return res.json({ success: true, message: 'Choice deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to delete choice.' });
  }
}

// ─── Exam Configs ─────────────────────────────────────────────────────────────

async function getConfigs(req, res) {
  try {
    const data = await adminModel.getAllConfigs();
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch configs.' });
  }
}

async function createConfig(req, res) {
  try {
    const { reviewer_id, level_id, subject_id, total_questions, time_limit_minutes, passing_percentage } = req.body;
    if (!reviewer_id || !level_id || !subject_id) {
      return res.status(400).json({ success: false, message: 'reviewer_id, level_id, and subject_id are required.' });
    }
    const id = await adminModel.createConfig({ reviewer_id, level_id, subject_id, total_questions, time_limit_minutes, passing_percentage });
    return res.status(201).json({ success: true, message: 'Config created.', data: { id } });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to create config.' });
  }
}

async function updateConfig(req, res) {
  try {
    const affected = await adminModel.updateConfig(req.params.id, req.body);
    if (!affected) return res.status(404).json({ success: false, message: 'Config not found.' });
    return res.json({ success: true, message: 'Config updated.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to update config.' });
  }
}

async function deleteConfig(req, res) {
  try {
    const affected = await adminModel.deleteConfig(req.params.id);
    if (!affected) return res.status(404).json({ success: false, message: 'Config not found.' });
    return res.json({ success: true, message: 'Config deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to delete config.' });
  }
}

// ─── Reports ──────────────────────────────────────────────────────────────────

async function getReports(req, res) {
  try {
    const data = await adminModel.getReports();
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to load reports.' });
  }
}

// ─── Import Questions (CSV) ───────────────────────────────────────────────────

/**
 * Expected CSV columns: topic_id, question_text, explanation, difficulty,
 *                       choice_a, choice_b, choice_c, choice_d, correct_choice (A/B/C/D)
 */
async function importQuestions(req, res) {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'CSV file is required.' });

    const records = [];
    const stream = Readable.from(req.file.buffer);

    await new Promise((resolve, reject) => {
      stream
        .pipe(csvParser())
        .on('data', (row) => records.push(row))
        .on('end', resolve)
        .on('error', reject);
    });

    if (records.length === 0) {
      return res.status(400).json({ success: false, message: 'CSV file is empty or invalid.' });
    }

    const questionsToInsert = records
      .filter((r) => r.topic_id && r.question_text)
      .map((r) => {
        const correctLetter = (r.correct_choice || '').toUpperCase().trim();
        const choiceMap = { A: r.choice_a, B: r.choice_b, C: r.choice_c, D: r.choice_d };
        const choices = ['A', 'B', 'C', 'D']
          .filter((l) => choiceMap[l])
          .map((l) => ({ choice_text: choiceMap[l], is_correct: l === correctLetter }));
        return {
          topic_id: parseInt(r.topic_id, 10),
          question_text: r.question_text,
          explanation: r.explanation || null,
          difficulty: r.difficulty || 'medium',
          choices,
        };
      });

    if (questionsToInsert.length === 0) {
      return res.status(400).json({ success: false, message: 'No valid questions found in CSV.' });
    }

    const count = await adminModel.importQuestions(questionsToInsert);
    return res.json({ success: true, message: `Imported ${count} question(s).`, data: { count } });
  } catch (err) {
    console.error('[importQuestions]', err);
    return res.status(500).json({ success: false, message: 'Failed to import questions.' });
  }
}

// ─── Export Questions (CSV) ───────────────────────────────────────────────────

async function exportQuestions(req, res) {
  try {
    const { topicId, subjectId } = req.query;
    const result = await adminModel.getQuestions({ limit: 100000, topicId, subjectId });
    const questionIds = result.data.map((q) => q.id);

    if (questionIds.length === 0) {
      return res.status(404).json({ success: false, message: 'No questions found.' });
    }

    // Fetch choices for export
    const pool = require('../config/database');
    const placeholders = questionIds.map(() => '?').join(',');
    const [choices] = await pool.query(
      `SELECT question_id, choice_text, is_correct FROM answer_choices WHERE question_id IN (${placeholders}) ORDER BY question_id, id ASC`,
      questionIds
    );

    const choiceMap = {};
    for (const c of choices) {
      if (!choiceMap[c.question_id]) choiceMap[c.question_id] = [];
      choiceMap[c.question_id].push(c);
    }

    const letters = ['A', 'B', 'C', 'D'];
    const csvData = result.data.map((q) => {
      const qChoices = choiceMap[q.id] || [];
      const correctIndex = qChoices.findIndex((c) => c.is_correct);
      return {
        id: q.id,
        topic_id: q.topic_id,
        topic_name: q.topic_name,
        subject_name: q.subject_name,
        question_text: q.question_text,
        explanation: q.explanation || '',
        difficulty: q.difficulty,
        choice_a: qChoices[0] ? qChoices[0].choice_text : '',
        choice_b: qChoices[1] ? qChoices[1].choice_text : '',
        choice_c: qChoices[2] ? qChoices[2].choice_text : '',
        choice_d: qChoices[3] ? qChoices[3].choice_text : '',
        correct_choice: correctIndex >= 0 ? letters[correctIndex] : '',
      };
    });

    const fields = ['id','topic_id','topic_name','subject_name','question_text','explanation','difficulty','choice_a','choice_b','choice_c','choice_d','correct_choice'];
    // Simple CSV serialization without additional dependencies
    const header = fields.join(',');
    const rows = csvData.map((row) =>
      fields.map((f) => `"${String(row[f] || '').replace(/"/g, '""')}"`).join(',')
    );
    const csv = [header, ...rows].join('\r\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="questions_export.csv"');
    return res.send(csv);
  } catch (err) {
    console.error('[exportQuestions]', err);
    return res.status(500).json({ success: false, message: 'Failed to export questions.' });
  }
}

module.exports = {
  login, logout, getDashboard,
  getEditions, createEdition, updateEdition, deleteEdition,
  getLevels, createLevel, updateLevel, deleteLevel,
  getSubjects, createSubject, updateSubject, deleteSubject,
  getTopics, createTopic, updateTopic, deleteTopic,
  getQuestions, getQuestion, createQuestion, updateQuestion, deleteQuestion,
  getChoices, createChoice, updateChoice, deleteChoice,
  getConfigs, createConfig, updateConfig, deleteConfig,
  getReports,
  importQuestions, exportQuestions,
};
