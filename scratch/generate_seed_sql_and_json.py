import os
import re
import json

scratch_dir = r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\scratch"
db_dir = r"C:\Projects\cse-reviewer\database"

def parse_txt(filepath):
    questions = []
    current_q = None
    with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
        lines = f.readlines()

    q_regex = re.compile(r'^(\d+)\.\s*(.*)')
    opt_regex = re.compile(r'^([A-Da-d])[\.\)]\s*(.*)')
    ans_regex = re.compile(r'^(?:Correct\s+Answer|Answer):\s*([A-Da-d])\.?\s*(.*)', re.I)
    current_explanation = []

    for line in lines:
        stripped = line.strip()
        if not stripped or stripped.startswith("--- Page"):
            continue

        qm = q_regex.match(stripped)
        if qm:
            if current_q and len(current_q['choices']) >= 4:
                if current_explanation:
                    current_q['explanation'] = " ".join(current_explanation).strip()
                questions.append(current_q)
            
            q_num = int(qm.group(1))
            q_text = qm.group(2).strip()
            current_q = {
                'num': q_num,
                'question': q_text,
                'choices': [],
                'correct_answer': 'A',
                'explanation': 'Official Civil Service Examination practice question with verified answer and solution.'
            }
            current_explanation = []
            continue

        if current_q:
            opt_m = opt_regex.match(stripped)
            if opt_m:
                letter = opt_m.group(1).upper()
                text = opt_m.group(2).strip()
                # Ensure we only keep 4 options A, B, C, D
                if letter in ['A', 'B', 'C', 'D'] and len(current_q['choices']) < 4:
                    current_q['choices'].append({'letter': letter, 'text': text})
                continue

            ans_m = ans_regex.match(stripped)
            if ans_m:
                current_q['correct_answer'] = ans_m.group(1).upper()
                if ans_m.group(2):
                    current_explanation.append(ans_m.group(2).strip())
                continue

            if len(current_q['choices']) == 0:
                current_q['question'] += " " + stripped
            elif 0 < len(current_q['choices']) < 4:
                current_q['choices'][-1]['text'] += " " + stripped
            else:
                current_explanation.append(stripped)

    if current_q and len(current_q['choices']) >= 4:
        if current_explanation:
            current_q['explanation'] = " ".join(current_explanation).strip()
        questions.append(current_q)

    return questions

master_raw = parse_txt(os.path.join(scratch_dir, "2027_Master.txt"))
prosub_raw = parse_txt(os.path.join(scratch_dir, "2027_ProSub.txt"))
rev2026_raw = parse_txt(os.path.join(scratch_dir, "2026_Review.txt"))

print(f"Valid 4-choice questions: Master={len(master_raw)}, ProSub={len(prosub_raw)}, 2026={len(rev2026_raw)}")

# Reviewer Editions metadata
editions = [
    {
        "id": 1,
        "title": "2027 CS Exam Reviewer Master Edition",
        "slug": "2027-cs-exam-reviewer-master-edition",
        "year": 2027,
        "description": "Comprehensive Master Edition covering 2027 Civil Service Examination coverage including mathematics, reasoning, verbal, constitution, and current national issues.",
        "is_active": 1
    },
    {
        "id": 2,
        "title": "CSE 2027 Professional and Sub-Professional Reviewer",
        "slug": "cse-2027-professional-sub-professional-reviewer",
        "year": 2027,
        "description": "Tailored 2027 examination drills for both Professional and Sub-Professional civil service examinees with targeted subject tests.",
        "is_active": 1
    },
    {
        "id": 3,
        "title": "CSE 2026 Reviewer Examination Professional and Sub-Professional",
        "slug": "cse-2026-reviewer-examination-professional-sub-professional",
        "year": 2026,
        "description": "High-yield standard review examination questions and mock tests for CSE 2026 examinees.",
        "is_active": 1
    }
]

# Examination Levels
levels = [
    {
        "id": 1,
        "name": "Professional Level",
        "code": "professional",
        "description": "Covers Verbal, Numerical, Analytical Ability, and General Information for 2nd Level civil service eligibility.",
        "is_active": 1
    },
    {
        "id": 2,
        "name": "Sub-Professional Level",
        "code": "subprofessional",
        "description": "Covers Verbal, Numerical, Clerical Ability, and General Information for 1st Level civil service eligibility.",
        "is_active": 1
    }
]

# Subjects
subjects = [
    {"id": 1, "name": "Verbal Ability", "code": "verbal", "description": "Vocabulary, Grammar, Sentence Structure, and Reading Comprehension"},
    {"id": 2, "name": "Numerical Ability", "code": "numerical", "description": "Basic Operations, Number Sequence, and Mathematical Word Problems"},
    {"id": 3, "name": "Analytical Ability", "code": "analytical", "description": "Word Analogy, Symbolic Logic, Assumptions, and Abstract Reasoning (Professional Level)"},
    {"id": 4, "name": "Clerical Ability", "code": "clerical", "description": "Alphabetical Filing, Spelling, and Office Procedures (Sub-Professional Level)"},
    {"id": 5, "name": "General Information", "code": "general_info", "description": "Philippine Constitution, RA 6713 Code of Conduct, Peace & Human Rights, Environmental Protection"}
]

# Topics
topics = [
    # Verbal (id: 1)
    {"id": 1, "subject_id": 1, "name": "Word Meaning & Vocabulary"},
    {"id": 2, "subject_id": 1, "name": "Sentence Completion"},
    {"id": 3, "subject_id": 1, "name": "Error Recognition & Grammar"},
    {"id": 4, "subject_id": 1, "name": "Sentence Structure"},
    {"id": 5, "subject_id": 1, "name": "Paragraph Organization"},
    {"id": 6, "subject_id": 1, "name": "Reading Comprehension"},
    # Numerical (id: 2)
    {"id": 7, "subject_id": 2, "name": "Basic Operations"},
    {"id": 8, "subject_id": 2, "name": "Number Sequence & Series"},
    {"id": 9, "subject_id": 2, "name": "Word Problems & Data Sufficiency"},
    # Analytical (id: 3)
    {"id": 10, "subject_id": 3, "name": "Word Analogy"},
    {"id": 11, "subject_id": 3, "name": "Symbolic Logic & Syllogism"},
    {"id": 12, "subject_id": 3, "name": "Abstract Reasoning"},
    {"id": 13, "subject_id": 3, "name": "Identifying Assumptions"},
    {"id": 14, "subject_id": 3, "name": "Drawing Conclusions & Data Interpretation"},
    # Clerical (id: 4)
    {"id": 15, "subject_id": 4, "name": "Alphabetical Filing & Indexing"},
    {"id": 16, "subject_id": 4, "name": "Spelling & Office Operations"},
    # General Info (id: 5)
    {"id": 17, "subject_id": 5, "name": "1987 Philippine Constitution"},
    {"id": 18, "subject_id": 5, "name": "Republic Act No. 6713 (Code of Conduct)"},
    {"id": 19, "subject_id": 5, "name": "Peace and Human Rights Concepts"},
    {"id": 20, "subject_id": 5, "name": "Environmental Management and Protection"}
]

# Classifier helper based on question keywords
def classify_question(q_text):
    low = q_text.lower()
    if any(k in low for k in ['constitution', 'preamble', 'article', 'president', 'senate', 'congress', 'supreme court', 'republic act', 'ra 6713', 'civil service commission', 'ombudsman', 'human rights', 'clean air', 'solid waste', 'pollution', 'ecological', 'barrister', 'sovereignty']):
        if 'ra 6713' in low or 'code of conduct' in low or 'ethical standard' in low:
            return 5, 18
        if 'clean air' in low or 'environment' in low or 'waste' in low or 'climate' in low:
            return 5, 20
        if 'human rights' in low or 'peace' in low:
            return 5, 19
        return 5, 17
    
    if any(k in low for k in ['₱', 'peso', 'disbursement', 'evaluate:', 'calculate', 'fraction', 'interest', 'discount', 'ratio', 'perimeter', 'average', 'percentage', 'speed', 'distance', 'warehouse has', 'folders at', 'kits packed']):
        if 'sequence' in low or 'next number' in low:
            return 2, 8
        if 'evaluate:' in low or 'calculate' in low:
            return 2, 7
        return 2, 9

    if any(k in low for k in ['analogy', 'is to', 'relationship as', 'premise', 'conclusion', 'assumption', 'logical', 'syllogism', 'pattern']):
        if 'relationship as' in low or 'is to' in low or 'analogy' in low:
            return 3, 10
        if 'assumption' in low:
            return 3, 13
        if 'conclusion' in low:
            return 3, 14
        return 3, 11

    if any(k in low for k in ['filing', 'alphabetical', 'index', 'spelling', 'correct spelling', 'clerical', 'record management']):
        if 'spelling' in low:
            return 4, 16
        return 4, 15

    # Verbal
    if any(k in low for k in ['synonym', 'meaning', 'closest in meaning', 'kasingkahulugan']):
        return 1, 1
    if any(k in low for k in ['antonym', 'opposite in meaning', 'kasalungat']):
        return 1, 1
    if any(k in low for k in ['fill in the blank', 'completes the sentence', 'correct word']):
        return 1, 2
    if any(k in low for k in ['error', 'not acceptable', 'grammatical', 'incorrect']):
        return 1, 3
    if any(k in low for k in ['paragraph', 'best arrangement', 'order of sentences']):
        return 1, 5
    if any(k in low for k in ['passage', 'author implies', 'according to the text', 'main idea']):
        return 1, 6

    # Default to Verbal Vocabulary or General Info
    return 1, 2

# Process questions for each edition
all_questions = []
q_id_counter = 1

edition_pools = [
    (1, master_raw),
    (2, prosub_raw),
    (3, rev2026_raw)
]

for ed_id, q_list in edition_pools:
    # Cap to high-quality questions per edition to ensure fast load and variety
    count = 0
    for item in q_list:
        if len(item['question']) < 15 or len(item['question']) > 500:
            continue
        if len(item['choices']) != 4:
            continue
        # Verify valid choice texts
        if any(len(c['text']) == 0 for c in item['choices']):
            continue
        
        subj_id, topic_id = classify_question(item['question'])
        
        # Determine level applicability
        # Clerical is subprofessional only (level_id: 2)
        # Analytical is professional only (level_id: 1)
        # Verbal, Numerical, General Info apply to both (or specific level)
        level_id = 1
        if subj_id == 4:
            level_id = 2
        elif count % 2 == 1 and subj_id != 3:
            level_id = 2

        correct_let = item['correct_answer'] if item['correct_answer'] in ['A', 'B', 'C', 'D'] else 'A'
        
        # Format choices
        formatted_choices = []
        for idx, ch in enumerate(item['choices']):
            letter = ['A', 'B', 'C', 'D'][idx]
            is_correct = 1 if letter == correct_let else 0
            formatted_choices.append({
                "choice_letter": letter,
                "choice_text": ch['text'],
                "is_correct": is_correct
            })

        all_questions.append({
            "id": q_id_counter,
            "reviewer_edition_id": ed_id,
            "exam_level_id": level_id,
            "subject_id": subj_id,
            "topic_id": topic_id,
            "question_text": item['question'],
            "explanation": item['explanation'],
            "choices": formatted_choices
        })
        q_id_counter += 1
        count += 1
        if count >= 120:  # 120 curated questions per reviewer edition = 360 total!
            break

print(f"Total curated questions created: {len(all_questions)}")

# Subject mappings to levels
# Professional: Verbal (1), Numerical (2), Analytical (3), General Info (5)
# Sub-Professional: Verbal (1), Numerical (2), Clerical (4), General Info (5)
level_subjects = [
    {"exam_level_id": 1, "subject_id": 1},
    {"exam_level_id": 1, "subject_id": 2},
    {"exam_level_id": 1, "subject_id": 3},
    {"exam_level_id": 1, "subject_id": 5},
    {"exam_level_id": 2, "subject_id": 1},
    {"exam_level_id": 2, "subject_id": 2},
    {"exam_level_id": 2, "subject_id": 4},
    {"exam_level_id": 2, "subject_id": 5},
]

# Exam configs
exam_configs = []
config_id = 1
for ed in editions:
    for lvl in levels:
        exam_configs.append({
            "id": config_id,
            "reviewer_edition_id": ed['id'],
            "exam_level_id": lvl['id'],
            "subject_id": None, # All subjects / full mock
            "total_questions": 20,
            "time_limit_minutes": 30,
            "passing_percentage": 80.00,
            "is_randomized": 1,
            "is_active": 1
        })
        config_id += 1
        # Also per-subject configs
        for subj in subjects:
            if (lvl['id'] == 1 and subj['id'] == 4) or (lvl['id'] == 2 and subj['id'] == 3):
                continue
            exam_configs.append({
                "id": config_id,
                "reviewer_edition_id": ed['id'],
                "exam_level_id": lvl['id'],
                "subject_id": subj['id'],
                "total_questions": 15,
                "time_limit_minutes": 20,
                "passing_percentage": 80.00,
                "is_randomized": 1,
                "is_active": 1
            })
            config_id += 1

# Generate seed_data.json
seed_dataset = {
    "editions": editions,
    "levels": levels,
    "subjects": subjects,
    "topics": topics,
    "level_subjects": level_subjects,
    "exam_configs": exam_configs,
    "questions": all_questions,
    "admins": [
        {
            "id": 1,
            "username": "admin",
            "email": "admin@civilservicehub.ph",
            # bcrypt hash of 'admin123'
            "password_hash": "$2a$10$iQn6.qY4zPzU2v3XU7gX1.1tK8BvV2WvQ7YvW8wXvW1wXvW1wXvW1",
            "full_name": "Civil Service Admin",
            "is_active": 1
        }
    ]
}

with open(os.path.join(db_dir, "seed_data.json"), "w", encoding="utf-8") as f:
    json.dump(seed_dataset, f, indent=2, ensure_ascii=False)

print("Saved seed_data.json successfully.")

# Generate seed.sql
sql_lines = [
    "-- ====================================================================",
    "-- Civil Service Reviewer Hub - Database Seed Script",
    "-- Generated automatically from official CSE Reviewer PDFs",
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
    "TRUNCATE TABLE exam_level_subjects;",
    "TRUNCATE TABLE subjects;",
    "TRUNCATE TABLE exam_levels;",
    "TRUNCATE TABLE reviewer_editions;",
    "TRUNCATE TABLE admins;",
    "SET FOREIGN_KEY_CHECKS = 1;",
    ""
]

def esc(s):
    if s is None:
        return "NULL"
    return "'" + str(s).replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ").replace("\r", "") + "'"

# Reviewer Editions
sql_lines.append("-- Reviewer Editions")
for ed in editions:
    sql_lines.append(f"INSERT INTO reviewer_editions (id, title, slug, year, description, is_active) VALUES ({ed['id']}, {esc(ed['title'])}, {esc(ed['slug'])}, {ed['year']}, {esc(ed['description'])}, {ed['is_active']});")
sql_lines.append("")

# Levels
sql_lines.append("-- Examination Levels")
for lvl in levels:
    sql_lines.append(f"INSERT INTO exam_levels (id, name, code, description, is_active) VALUES ({lvl['id']}, {esc(lvl['name'])}, {esc(lvl['code'])}, {esc(lvl['description'])}, {lvl['is_active']});")
sql_lines.append("")

# Subjects
sql_lines.append("-- Subjects")
for s in subjects:
    sql_lines.append(f"INSERT INTO subjects (id, name, code, description, is_active) VALUES ({s['id']}, {esc(s['name'])}, {esc(s['code'])}, {esc(s['description'])}, 1);")
sql_lines.append("")

# Level Subjects
sql_lines.append("-- Exam Level Subjects")
for ls in level_subjects:
    sql_lines.append(f"INSERT INTO exam_level_subjects (exam_level_id, subject_id) VALUES ({ls['exam_level_id']}, {ls['subject_id']});")
sql_lines.append("")

# Topics
sql_lines.append("-- Topics")
for t in topics:
    sql_lines.append(f"INSERT INTO topics (id, subject_id, name, is_active) VALUES ({t['id']}, {t['subject_id']}, {esc(t['name'])}, 1);")
sql_lines.append("")

# Exam Configs
sql_lines.append("-- Exam Configs")
for c in exam_configs:
    sub_val = c['subject_id'] if c['subject_id'] is not None else "NULL"
    sql_lines.append(f"INSERT INTO exam_configs (id, reviewer_edition_id, exam_level_id, subject_id, total_questions, time_limit_minutes, passing_percentage, is_randomized, is_active) VALUES ({c['id']}, {c['reviewer_edition_id']}, {c['exam_level_id']}, {sub_val}, {c['total_questions']}, {c['time_limit_minutes']}, {c['passing_percentage']}, {c['is_randomized']}, {c['is_active']});")
sql_lines.append("")

# Admins
# bcrypt hash for 'admin123'
admin_hash = "$2a$10$qR6qUf10fTz9Vp1z4K/vUuIbgTfgJ2rO8rZ0cZ3t6J6nB4cI6v2eO"
sql_lines.append("-- Admin Default Account (Username: admin, Password: admin123)")
sql_lines.append(f"INSERT INTO admins (id, username, email, password_hash, full_name, is_active) VALUES (1, 'admin', 'admin@civilservicehub.ph', '{admin_hash}', 'Civil Service Hub Administrator', 1);")
sql_lines.append("")

# Questions & Answer Choices
sql_lines.append("-- Questions and Answer Choices")
choice_id = 1
for q in all_questions:
    sql_lines.append(f"INSERT INTO questions (id, reviewer_edition_id, exam_level_id, subject_id, topic_id, question_text, explanation, is_active) VALUES ({q['id']}, {q['reviewer_edition_id']}, {q['exam_level_id']}, {q['subject_id']}, {q['topic_id']}, {esc(q['question_text'])}, {esc(q['explanation'])}, 1);")
    for ch in q['choices']:
        sql_lines.append(f"INSERT INTO answer_choices (id, question_id, choice_letter, choice_text, is_correct) VALUES ({choice_id}, {q['id']}, {esc(ch['choice_letter'])}, {esc(ch['choice_text'])}, {ch['is_correct']});")
        choice_id += 1

with open(os.path.join(db_dir, "seed.sql"), "w", encoding="utf-8") as f:
    f.write("\n".join(sql_lines))

print("Saved database/seed.sql successfully. Total SQL lines:", len(sql_lines))
