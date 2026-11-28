'use strict';
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

let pool = null;
let isMySqlActive = false;
let fallbackDb = null;

// Read seed data for fallback
const seedDataPath = path.resolve(__dirname, '../../database/sync_dataset.json');

function initFallbackDb() {
  try {
    const { DatabaseSync } = require('node:sqlite');
    fallbackDb = new DatabaseSync(':memory:');

    // Create tables in SQLite
    fallbackDb.exec(`
      CREATE TABLE reviewer_editions (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        year INTEGER NOT NULL,
        description TEXT,
        is_active INTEGER DEFAULT 1,
        created_at TEXT DEFAULT (datetime('now'))
      );

      CREATE TABLE exam_levels (
        id INTEGER PRIMARY KEY,
        reviewer_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        is_active INTEGER DEFAULT 1,
        created_at TEXT DEFAULT (datetime('now'))
      );

      CREATE TABLE subjects (
        id INTEGER PRIMARY KEY,
        level_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        is_active INTEGER DEFAULT 1,
        created_at TEXT DEFAULT (datetime('now'))
      );

      CREATE TABLE topics (
        id INTEGER PRIMARY KEY,
        subject_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        is_active INTEGER DEFAULT 1,
        created_at TEXT DEFAULT (datetime('now'))
      );

      CREATE TABLE exam_configs (
        id INTEGER PRIMARY KEY,
        reviewer_id INTEGER NOT NULL,
        level_id INTEGER NOT NULL,
        subject_id INTEGER NOT NULL,
        total_questions INTEGER DEFAULT 20,
        time_limit_minutes INTEGER DEFAULT 30,
        passing_percentage REAL DEFAULT 70.0,
        is_active INTEGER DEFAULT 1,
        created_at TEXT DEFAULT (datetime('now'))
      );

      CREATE TABLE questions (
        id INTEGER PRIMARY KEY,
        topic_id INTEGER NOT NULL,
        question_text TEXT NOT NULL,
        explanation TEXT,
        difficulty TEXT DEFAULT 'medium',
        is_active INTEGER DEFAULT 1,
        created_at TEXT DEFAULT (datetime('now'))
      );

      CREATE TABLE answer_choices (
        id INTEGER PRIMARY KEY,
        question_id INTEGER NOT NULL,
        choice_text TEXT NOT NULL,
        is_correct INTEGER DEFAULT 0
      );

      CREATE TABLE exam_attempts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        guest_id TEXT NOT NULL,
        config_id INTEGER NOT NULL,
        deadline_at TEXT NOT NULL,
        started_at TEXT DEFAULT (datetime('now')),
        submitted_at TEXT,
        total_questions INTEGER DEFAULT 0,
        correct_answers INTEGER DEFAULT 0,
        incorrect_answers INTEGER DEFAULT 0,
        unanswered INTEGER DEFAULT 0,
        score_percentage REAL DEFAULT 0.0,
        status TEXT DEFAULT 'in_progress',
        created_at TEXT DEFAULT (datetime('now'))
      );

      CREATE TABLE attempt_questions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        attempt_id INTEGER NOT NULL,
        question_id INTEGER NOT NULL,
        question_order INTEGER NOT NULL,
        choice_order TEXT NOT NULL
      );

      CREATE TABLE attempt_answers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        attempt_id INTEGER,
        attempt_question_id INTEGER UNIQUE NOT NULL,
        selected_choice_id INTEGER,
        is_correct INTEGER DEFAULT 0,
        answered_at TEXT DEFAULT (datetime('now'))
      );

      CREATE TABLE admins (
        id INTEGER PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        full_name TEXT,
        is_active INTEGER DEFAULT 1,
        created_at TEXT DEFAULT (datetime('now'))
      );
    `);

    // Load seed data if available
    if (fs.existsSync(seedDataPath)) {
      const data = JSON.parse(fs.readFileSync(seedDataPath, 'utf-8'));
      
      const insertEd = fallbackDb.prepare('INSERT INTO reviewer_editions (id, title, year, description, is_active) VALUES (?, ?, ?, ?, ?)');
      for (const ed of data.editions) insertEd.run(ed.id, ed.title, ed.year, ed.description, ed.is_active);

      const insertLvl = fallbackDb.prepare('INSERT INTO exam_levels (id, reviewer_id, name, description, is_active) VALUES (?, ?, ?, ?, ?)');
      for (const lvl of data.levels) insertLvl.run(lvl.id, lvl.reviewer_id, lvl.name, lvl.description, lvl.is_active);

      const insertSub = fallbackDb.prepare('INSERT INTO subjects (id, level_id, name, description, is_active) VALUES (?, ?, ?, ?, ?)');
      for (const s of data.subjects) insertSub.run(s.id, s.level_id, s.name, s.description, s.is_active);

      const insertTop = fallbackDb.prepare('INSERT INTO topics (id, subject_id, name, description, is_active) VALUES (?, ?, ?, ?, ?)');
      for (const t of data.topics) insertTop.run(t.id, t.subject_id, t.name, t.description, t.is_active);

      const insertCfg = fallbackDb.prepare('INSERT INTO exam_configs (id, reviewer_id, level_id, subject_id, total_questions, time_limit_minutes, passing_percentage, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
      for (const c of data.configs) insertCfg.run(c.id, c.reviewer_id, c.level_id, c.subject_id, c.total_questions, c.time_limit_minutes, c.passing_percentage, c.is_active);

      const insertAdm = fallbackDb.prepare('INSERT INTO admins (id, username, email, password_hash, full_name, is_active) VALUES (?, ?, ?, ?, ?, ?)');
      for (const a of data.admins) insertAdm.run(a.id, a.username, a.email, a.password_hash, a.full_name, a.is_active);

      const insertQ = fallbackDb.prepare('INSERT INTO questions (id, topic_id, question_text, explanation, difficulty, is_active) VALUES (?, ?, ?, ?, ?, ?)');
      for (const q of data.questions) insertQ.run(q.id, q.topic_id, q.question_text, q.explanation, q.difficulty, q.is_active);

      const insertCh = fallbackDb.prepare('INSERT INTO answer_choices (id, question_id, choice_text, is_correct) VALUES (?, ?, ?, ?)');
      for (const ch of data.choices) insertCh.run(ch.id, ch.question_id, ch.choice_text, ch.is_correct);

      console.log(`[DB FALLBACK] Successfully loaded ${data.questions.length} CSE questions into embedded store.`);
    }
  } catch (err) {
    console.error('[DB FALLBACK ERROR]', err);
  }
}

// Convert MySQL SQL dialect to SQLite where necessary
function adaptSql(sql) {
  let s = sql
    .replace(/\bRAND\(\)/gi, 'RANDOM()')
    .replace(/\bNOW\(\)/gi, "datetime('now')");
  return s;
}

// Fallback execution handler
function runFallbackQuery(sql, params = []) {
  if (!fallbackDb) initFallbackDb();
  const trimmed = sql.trim();
  const upper = trimmed.toUpperCase();

  // Handle ON DUPLICATE KEY UPDATE in attempt_answers
  if (upper.startsWith('INSERT INTO ATTEMPT_ANSWERS') && upper.includes('ON DUPLICATE KEY UPDATE')) {
    const qid = params[0];
    const cid = params[1];
    const isCor = params[2];
    const existing = fallbackDb.prepare('SELECT id FROM attempt_answers WHERE attempt_question_id = ?').get(qid);
    if (existing) {
      fallbackDb.prepare('UPDATE attempt_answers SET selected_choice_id = ?, is_correct = ?, answered_at = datetime(\'now\') WHERE attempt_question_id = ?').run(cid, isCor, qid);
    } else {
      fallbackDb.prepare('INSERT INTO attempt_answers (attempt_question_id, selected_choice_id, is_correct, answered_at) VALUES (?, ?, ?, datetime(\'now\'))').run(qid, cid, isCor);
    }
    return [{ insertId: existing ? existing.id : 1, affectedRows: 1 }, []];
  }

  // Handle batch INSERT INTO attempt_questions ... VALUES ?
  if (upper.startsWith('INSERT INTO ATTEMPT_QUESTIONS') && Array.isArray(params[0]) && Array.isArray(params[0][0])) {
    const rows = params[0];
    const stmt = fallbackDb.prepare('INSERT INTO attempt_questions (attempt_id, question_id, question_order, choice_order) VALUES (?, ?, ?, ?)');
    for (const r of rows) {
      stmt.run(r[0], r[1], r[2], r[3]);
    }
    return [{ affectedRows: rows.length, insertId: 1 }, []];
  }

  const adapted = adaptSql(trimmed);

  if (upper.startsWith('SELECT')) {
    const stmt = fallbackDb.prepare(adapted);
    const rows = stmt.all(...params);
    return [rows, []];
  } else if (upper.startsWith('INSERT')) {
    const stmt = fallbackDb.prepare(adapted);
    const info = stmt.run(...params);
    return [{ insertId: Number(info.lastInsertRowid), affectedRows: info.changes }, []];
  } else if (upper.startsWith('UPDATE') || upper.startsWith('DELETE')) {
    const stmt = fallbackDb.prepare(adapted);
    const info = stmt.run(...params);
    return [{ affectedRows: info.changes }, []];
  } else {
    fallbackDb.exec(adapted);
    return [{}, []];
  }
}

// Attempt MySQL Pool connection
try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'civil_service_reviewer',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 2000,
  });

  pool.getConnection()
    .then((conn) => {
      isMySqlActive = true;
      console.log('[DB] Connected to MySQL database:', process.env.DB_NAME || 'civil_service_reviewer');
      conn.release();
    })
    .catch((err) => {
      isMySqlActive = false;
      console.log('[DB NOTICE] MySQL not detected on port 3306 (' + err.code + '). Using embedded store fallback.');
      initFallbackDb();
    });
} catch (e) {
  isMySqlActive = false;
  initFallbackDb();
}

// Unified export supporting both MySQL and fallback
module.exports = {
  isMySql: () => isMySqlActive,
  async query(sql, params = []) {
    if (isMySqlActive && pool) {
      try {
        return await pool.query(sql, params);
      } catch (err) {
        console.error('[DB Query Error]', err.message);
        throw err;
      }
    }
    return runFallbackQuery(sql, params);
  },
  async getConnection() {
    if (isMySqlActive && pool) {
      return await pool.getConnection();
    }
    // Mock connection object for transactions
    return {
      async beginTransaction() {},
      async commit() {},
      async rollback() {},
      release() {},
      async query(sql, params = []) {
        return runFallbackQuery(sql, params);
      }
    };
  }
};
