import os
import json

db_dir = r"C:\Projects\cse-reviewer\database"
with open(os.path.join(db_dir, "sync_dataset.json"), "r", encoding="utf-8") as f:
    data = json.load(f)

def esc(s):
    if s is None:
        return "NULL"
    return "'" + str(s).replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ").replace("\r", "") + "'"

lines = [
    "-- ====================================================================",
    "-- Civil Service Reviewer Hub - Database Seed Script",
    "-- ====================================================================",
    "USE civil_service_reviewer;",
    "SET FOREIGN_KEY_CHECKS = 0;",
    "TRUNCATE TABLE answer_choices;",
    "TRUNCATE TABLE attempt_answers;",
    "TRUNCATE TABLE attempt_questions;",
    "TRUNCATE TABLE exam_attempts;",
    "TRUNCATE TABLE exam_configs;",
    "TRUNCATE TABLE questions;",
    "TRUNCATE TABLE topics;",
    "TRUNCATE TABLE subjects;",
    "TRUNCATE TABLE exam_levels;",
    "TRUNCATE TABLE reviewer_editions;",
    "TRUNCATE TABLE admins;",
    "SET FOREIGN_KEY_CHECKS = 1;",
    ""
]

# Editions
lines.append("-- Reviewer Editions")
for ed in data["editions"]:
    lines.append(f"INSERT INTO reviewer_editions (id, title, year, description, is_active) VALUES ({ed['id']}, {esc(ed['title'])}, {ed['year']}, {esc(ed['description'])}, {ed['is_active']});")
lines.append("")

# Levels
lines.append("-- Exam Levels")
for lvl in data["levels"]:
    lines.append(f"INSERT INTO exam_levels (id, reviewer_id, name, description, is_active) VALUES ({lvl['id']}, {lvl['reviewer_id']}, {esc(lvl['name'])}, {esc(lvl['description'])}, {lvl['is_active']});")
lines.append("")

# Subjects
lines.append("-- Subjects")
for s in data["subjects"]:
    lines.append(f"INSERT INTO subjects (id, level_id, name, description, is_active) VALUES ({s['id']}, {s['level_id']}, {esc(s['name'])}, {esc(s['description'])}, {s['is_active']});")
lines.append("")

# Topics
lines.append("-- Topics")
for t in data["topics"]:
    lines.append(f"INSERT INTO topics (id, subject_id, name, description, is_active) VALUES ({t['id']}, {t['subject_id']}, {esc(t['name'])}, {esc(t['description'])}, {t['is_active']});")
lines.append("")

# Configs
lines.append("-- Exam Configs")
for c in data["configs"]:
    lines.append(f"INSERT INTO exam_configs (id, reviewer_id, level_id, subject_id, total_questions, time_limit_minutes, passing_percentage, is_active) VALUES ({c['id']}, {c['reviewer_id']}, {c['level_id']}, {c['subject_id']}, {c['total_questions']}, {c['time_limit_minutes']}, {c['passing_percentage']}, {c['is_active']});")
lines.append("")

# Admins
lines.append("-- Admin Account (admin / admin123)")
for a in data["admins"]:
    lines.append(f"INSERT INTO admins (id, username, email, password_hash, full_name, is_active) VALUES ({a['id']}, {esc(a['username'])}, {esc(a['email'])}, '{a['password_hash']}', {esc(a['full_name'])}, 1);")
lines.append("")

# Questions
lines.append("-- Questions")
for q in data["questions"]:
    lines.append(f"INSERT INTO questions (id, topic_id, question_text, explanation, difficulty, is_active) VALUES ({q['id']}, {q['topic_id']}, {esc(q['question_text'])}, {esc(q['explanation'])}, {esc(q['difficulty'])}, {q['is_active']});")
lines.append("")

# Answer Choices
lines.append("-- Answer Choices")
for ch in data["choices"]:
    lines.append(f"INSERT INTO answer_choices (id, question_id, choice_text, is_correct) VALUES ({ch['id']}, {ch['question_id']}, {esc(ch['choice_text'])}, {ch['is_correct']});")

with open(os.path.join(db_dir, "seed.sql"), "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print(f"Generated seed.sql with {len(lines)} lines.")
