-- ============================================================
-- Civil Service Reviewer Hub
-- Database: civil_service_reviewer
-- ============================================================

CREATE DATABASE IF NOT EXISTS civil_service_reviewer
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE civil_service_reviewer;

-- ============================================================
-- 1. REVIEWER EDITIONS
-- ============================================================
CREATE TABLE reviewer_editions (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  examination_year YEAR NOT NULL,
  cover_image VARCHAR(500) DEFAULT NULL,
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 2. EXAM LEVELS
-- ============================================================
CREATE TABLE exam_levels (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reviewer_edition_id INT UNSIGNED NOT NULL,
  level_name VARCHAR(100) NOT NULL,
  description TEXT,
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_level_edition
    FOREIGN KEY (reviewer_edition_id) REFERENCES reviewer_editions(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX idx_edition (reviewer_edition_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 3. SUBJECTS
-- ============================================================
CREATE TABLE subjects (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reviewer_edition_id INT UNSIGNED NOT NULL,
  exam_level_id INT UNSIGNED NOT NULL,
  subject_name VARCHAR(200) NOT NULL,
  description TEXT,
  sort_order INT UNSIGNED DEFAULT 0,
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_subject_edition
    FOREIGN KEY (reviewer_edition_id) REFERENCES reviewer_editions(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_subject_level
    FOREIGN KEY (exam_level_id) REFERENCES exam_levels(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX idx_edition_level (reviewer_edition_id, exam_level_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 4. TOPICS
-- ============================================================
CREATE TABLE topics (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  subject_id INT UNSIGNED NOT NULL,
  topic_name VARCHAR(200) NOT NULL,
  description TEXT,
  sort_order INT UNSIGNED DEFAULT 0,
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_topic_subject
    FOREIGN KEY (subject_id) REFERENCES subjects(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX idx_subject (subject_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 5. QUESTIONS
-- ============================================================
CREATE TABLE questions (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  topic_id INT UNSIGNED NOT NULL,
  question_text TEXT NOT NULL,
  difficulty ENUM('easy','medium','hard') DEFAULT 'medium',
  explanation TEXT,
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_question_topic
    FOREIGN KEY (topic_id) REFERENCES topics(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  FULLTEXT INDEX ft_question (question_text),
  INDEX idx_topic (topic_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 6. ANSWER CHOICES
-- ============================================================
CREATE TABLE answer_choices (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  question_id INT UNSIGNED NOT NULL,
  choice_label CHAR(1) NOT NULL COMMENT 'A, B, C, or D',
  choice_text TEXT NOT NULL,
  is_correct TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_choice_question
    FOREIGN KEY (question_id) REFERENCES questions(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX idx_question (question_id),
  UNIQUE KEY uq_question_label (question_id, choice_label)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 7. EXAM CONFIGURATIONS
-- ============================================================
CREATE TABLE exam_configs (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reviewer_edition_id INT UNSIGNED NOT NULL,
  exam_level_id INT UNSIGNED NOT NULL,
  subject_id INT UNSIGNED NOT NULL,
  total_questions INT UNSIGNED NOT NULL DEFAULT 20,
  time_limit_minutes INT UNSIGNED NOT NULL DEFAULT 30,
  passing_percentage DECIMAL(5,2) NOT NULL DEFAULT 70.00,
  randomize_questions TINYINT(1) NOT NULL DEFAULT 1,
  randomize_choices TINYINT(1) NOT NULL DEFAULT 1,
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_config_edition
    FOREIGN KEY (reviewer_edition_id) REFERENCES reviewer_editions(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_config_level
    FOREIGN KEY (exam_level_id) REFERENCES exam_levels(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_config_subject
    FOREIGN KEY (subject_id) REFERENCES subjects(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  UNIQUE KEY uq_config (reviewer_edition_id, exam_level_id, subject_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 8. EXAM ATTEMPTS
-- ============================================================
CREATE TABLE exam_attempts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  guest_id VARCHAR(100) NOT NULL,
  exam_config_id INT UNSIGNED NOT NULL,
  started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  submitted_at TIMESTAMP NULL,
  deadline_at TIMESTAMP NOT NULL,
  total_questions INT UNSIGNED NOT NULL DEFAULT 0,
  correct_answers INT UNSIGNED NOT NULL DEFAULT 0,
  incorrect_answers INT UNSIGNED NOT NULL DEFAULT 0,
  unanswered INT UNSIGNED NOT NULL DEFAULT 0,
  score_percentage DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  status ENUM('in_progress','submitted','expired','cancelled') NOT NULL DEFAULT 'in_progress',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_attempt_config
    FOREIGN KEY (exam_config_id) REFERENCES exam_configs(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX idx_guest (guest_id),
  INDEX idx_status (status),
  INDEX idx_config (exam_config_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 9. ATTEMPT QUESTIONS (randomized order)
-- ============================================================
CREATE TABLE attempt_questions (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  attempt_id INT UNSIGNED NOT NULL,
  question_id INT UNSIGNED NOT NULL,
  question_order INT UNSIGNED NOT NULL,
  choice_order JSON NOT NULL COMMENT 'Array of answer_choice IDs in randomized order',
  CONSTRAINT fk_aq_attempt
    FOREIGN KEY (attempt_id) REFERENCES exam_attempts(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_aq_question
    FOREIGN KEY (question_id) REFERENCES questions(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  UNIQUE KEY uq_attempt_question (attempt_id, question_id),
  INDEX idx_attempt (attempt_id),
  INDEX idx_order (attempt_id, question_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 10. ATTEMPT ANSWERS
-- ============================================================
CREATE TABLE attempt_answers (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  attempt_question_id INT UNSIGNED NOT NULL,
  selected_choice_id INT UNSIGNED NULL COMMENT 'NULL = unanswered',
  is_correct TINYINT(1) NOT NULL DEFAULT 0,
  answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_aa_attempt_question
    FOREIGN KEY (attempt_question_id) REFERENCES attempt_questions(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_aa_choice
    FOREIGN KEY (selected_choice_id) REFERENCES answer_choices(id)
    ON DELETE SET NULL ON UPDATE CASCADE,
  UNIQUE KEY uq_attempt_question_answer (attempt_question_id),
  INDEX idx_aq (attempt_question_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 11. ADMINS
-- ============================================================
CREATE TABLE admins (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(200),
  role ENUM('super_admin','admin') NOT NULL DEFAULT 'admin',
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  last_login_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_username (username),
  UNIQUE KEY uq_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
