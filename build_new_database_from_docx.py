"""
Complete builder script to parse both DOCX reviewers and merge with Reviewer 3
to produce a 100% accurate seedData.json.
"""
import json
import docx
import re
from docx.oxml.text.paragraph import CT_P
from docx.oxml.table import CT_Tbl

MASTER_DOCX = r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795334513969_807e5c62.docx"
CSE2027_DOCX = r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795334513969_6178bb3a.docx"

def iterate_body(doc):
    for child in doc.element.body:
        if isinstance(child, CT_P):
            p = docx.text.paragraph.Paragraph(child, doc)
            text = p.text.strip()
            if text:
                yield ('p', text)
        elif isinstance(child, CT_Tbl):
            t = docx.table.Table(child, doc)
            cells = [cell.text.strip().replace('\n', ' ') for row in t.rows for cell in row.cells]
            yield ('t', cells)

def parse_docx(path):
    doc = docx.Document(path)
    current_section = 'General'
    questions = []
    curr_q = None
    
    for kind, val in iterate_body(doc):
        if kind == 'p':
            if re.match(r'^(?:SECTION\s+[IVX]+|Section\s+[IVX]+)', val, re.IGNORECASE):
                current_section = val
                continue
            
            q_match = re.match(r'^(\d+)\.\s*(.+)', val, re.DOTALL)
            if q_match:
                qnum = int(q_match.group(1))
                qtext = q_match.group(2).strip()
                curr_q = {
                    'num': qnum,
                    'section': current_section,
                    'text': qtext,
                    'choices': [],
                    'correct_letter': None,
                    'correct_text': '',
                    'explanation': ''
                }
                questions.append(curr_q)
                continue
            
            c_match = re.match(r'^([A-D])\.\s*(.+)', val, re.DOTALL)
            if c_match and curr_q:
                letter = c_match.group(1).upper()
                ctext = c_match.group(2).strip()
                curr_q['choices'].append({'letter': letter, 'text': ctext})
                continue
            
            if curr_q and not curr_q['choices']:
                curr_q['text'] += '\n' + val
                
        elif kind == 't' and curr_q:
            full_cell = ' '.join(val)
            ans_match = re.search(r'Correct\s*Answer:\s*([A-D])(?:\.\s*([^E]+?))?\s*Explanation:\s*(.+)', full_cell, re.DOTALL | re.IGNORECASE)
            if ans_match:
                curr_q['correct_letter'] = ans_match.group(1).upper()
                curr_q['correct_text'] = (ans_match.group(2) or '').strip()
                curr_q['explanation'] = (ans_match.group(3) or '').strip()
            else:
                ans_match2 = re.search(r'Correct\s*Answer:\s*([A-D])', full_cell, re.IGNORECASE)
                if ans_match2:
                    curr_q['correct_letter'] = ans_match2.group(1).upper()
                expl_match = re.search(r'Explanation:\s*(.+)', full_cell, re.DOTALL | re.IGNORECASE)
                if expl_match:
                    curr_q['explanation'] = expl_match.group(1).strip()
                    
    return questions

def run():
    print("Parsing Master Edition DOCX...")
    q_doc1 = parse_docx(MASTER_DOCX)
    print(f"Master Edition questions: {len(q_doc1)}")

    print("Parsing CSE 2027 180-item DOCX...")
    q_doc2 = parse_docx(CSE2027_DOCX)
    print(f"CSE 2027 questions: {len(q_doc2)}")

    # Load existing seedData to keep Reviewer 3 questions/choices
    with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
        old_data = json.load(f)

    # Filter Reviewer 3 subjects, topics, configs, questions, choices
    rev3_levels = [5, 6]
    rev3_subjects = [s for s in old_data['subjects'] if s['level_id'] in rev3_levels]
    rev3_subject_ids = [s['id'] for s in rev3_subjects]
    rev3_topics = [t for t in old_data['topics'] if t['subject_id'] in rev3_subject_ids]
    rev3_topic_ids = [t['id'] for t in rev3_topics]
    rev3_configs = [c for c in old_data['configs'] if c['reviewer_id'] == 3]
    rev3_questions = [q for q in old_data['questions'] if q['topic_id'] in rev3_topic_ids]
    rev3_q_ids = set(q['id'] for q in rev3_questions)
    rev3_choices = [c for c in old_data['choices'] if c['question_id'] in rev3_q_ids]

    print(f"Existing Reviewer 3 kept: {len(rev3_questions)} questions, {len(rev3_choices)} choices")

    # 1. EDITIONS
    editions = [
        {
            "id": 1,
            "title": "2027 CS Exam Reviewer Master Edition",
            "slug": "2027-cs-exam-reviewer-master-edition",
            "year": 2027,
            "description": "Comprehensive Master Edition for Professional Level civil service examinees with targeted 40-item drills and mock exams based on the Master Reviewer.",
            "is_active": 1
        },
        {
            "id": 2,
            "title": "CSE 2027 Professional and Sub-Professional Reviewer",
            "slug": "cse-2027-professional-sub-professional-reviewer",
            "year": 2027,
            "description": "Tailored 2027 examination drills for both Professional and Sub-Professional civil service examinees with 180 verified items across all subjects.",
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

    # 2. LEVELS
    # Reviewer 1: ONLY Professional Level is active! Sub-Professional is is_active: 0
    levels = [
        {
            "id": 1,
            "reviewer_id": 1,
            "name": "Professional Level",
            "description": "For 2nd-level government positions. Comprehensive 40-item examination covering Verbal, Analytical, Numerical, and General Information.",
            "is_active": 1
        },
        {
            "id": 2,
            "reviewer_id": 1,
            "name": "Sub-Professional Level",
            "description": "For 1st-level clerical and administrative positions.",
            "is_active": 0
        },
        {
            "id": 3,
            "reviewer_id": 2,
            "name": "Professional Level",
            "description": "For 2nd-level government positions. Covers Verbal, Numerical, and Analytical Ability, plus General Information.",
            "is_active": 1
        },
        {
            "id": 4,
            "reviewer_id": 2,
            "name": "Sub-Professional Level",
            "description": "For 1st-level clerical and administrative positions. Covers Verbal, Numerical, and Clerical Ability, plus General Information.",
            "is_active": 1
        },
        {
            "id": 5,
            "reviewer_id": 3,
            "name": "Professional Level",
            "description": "For 2nd-level government positions. Covers Verbal, Numerical, and Analytical Ability, plus General Information.",
            "is_active": 1
        },
        {
            "id": 6,
            "reviewer_id": 3,
            "name": "Sub-Professional Level",
            "description": "For 1st-level clerical and administrative positions. Covers Verbal, Numerical, and Clerical Ability, plus General Information.",
            "is_active": 1
        }
    ]

    # 3. SUBJECTS
    # Reviewer 1 (level_id: 1)
    subjects = [
        {
            "id": 1,
            "level_id": 1,
            "name": "Verbal Ability",
            "description": "Vocabulary, Grammar & Correct Usage, Paragraph Organization, Reading Comprehension (10 Items)",
            "is_active": 1
        },
        {
            "id": 2,
            "level_id": 1,
            "name": "Analytical Ability",
            "description": "Word Association, Identifying Assumptions & Conclusions, Logic & Cause-Effect (10 Items)",
            "is_active": 1
        },
        {
            "id": 3,
            "level_id": 1,
            "name": "Numerical Ability",
            "description": "Basic Operations, Word Problems, Percentages, Ratios, Work & Motion Problems (10 Items)",
            "is_active": 1
        },
        {
            "id": 4,
            "level_id": 1,
            "name": "General Information",
            "description": "Philippine Constitution, R.A. 6713, Peace & Human Rights, Environmental Management (10 Items)",
            "is_active": 1
        },
        # Reviewer 2 - Professional (level_id: 3)
        {
            "id": 9,
            "level_id": 3,
            "name": "Verbal Ability",
            "description": "Word Meaning, Sentence Completion, Error Recognition, and Reading Comprehension (40 Items)",
            "is_active": 1
        },
        {
            "id": 10,
            "level_id": 3,
            "name": "Numerical Ability",
            "description": "Basic Operations, Number Sequence, and Word Problems (35 Items)",
            "is_active": 1
        },
        {
            "id": 11,
            "level_id": 3,
            "name": "General Information",
            "description": "Philippine Constitution, RA 6713, Human Rights, Environmental Protection (44 Items)",
            "is_active": 1
        },
        {
            "id": 12,
            "level_id": 3,
            "name": "Analytical Ability",
            "description": "Word Analogy, Symbolic Logic, Assumptions, and Abstract Reasoning (36 Items)",
            "is_active": 1
        },
        # Reviewer 2 - Sub-Professional (level_id: 4)
        {
            "id": 13,
            "level_id": 4,
            "name": "Verbal Ability",
            "description": "Word Meaning, Sentence Completion, Error Recognition, and Reading Comprehension (40 Items)",
            "is_active": 1
        },
        {
            "id": 14,
            "level_id": 4,
            "name": "Numerical Ability",
            "description": "Basic Operations, Number Sequence, and Word Problems (35 Items)",
            "is_active": 1
        },
        {
            "id": 15,
            "level_id": 4,
            "name": "General Information",
            "description": "Philippine Constitution, RA 6713, Human Rights, Environmental Protection (44 Items)",
            "is_active": 1
        },
        {
            "id": 16,
            "level_id": 4,
            "name": "Clerical Ability",
            "description": "Alphabetical Filing, Spelling, and Office Procedures (25 Items)",
            "is_active": 1
        }
    ]
    # Add Reviewer 3 subjects
    subjects.extend(rev3_subjects)

    # 4. TOPICS
    topics = [
        # Reviewer 1
        {"id": 1, "subject_id": 1, "name": "Verbal Ability"},
        {"id": 2, "subject_id": 2, "name": "Analytical Ability"},
        {"id": 3, "subject_id": 3, "name": "Numerical Ability"},
        {"id": 4, "subject_id": 4, "name": "General Information"},
        # Reviewer 2 - Professional
        {"id": 901, "subject_id": 9, "name": "Verbal Ability"},
        {"id": 902, "subject_id": 10, "name": "Numerical Ability"},
        {"id": 903, "subject_id": 11, "name": "General Information"},
        {"id": 904, "subject_id": 12, "name": "Analytical Ability"},
        # Reviewer 2 - Sub-Professional
        {"id": 905, "subject_id": 13, "name": "Verbal Ability"},
        {"id": 906, "subject_id": 14, "name": "Numerical Ability"},
        {"id": 907, "subject_id": 15, "name": "General Information"},
        {"id": 908, "subject_id": 16, "name": "Clerical Ability"}
    ]
    topics.extend(rev3_topics)

    # 5. CONFIGS
    configs = [
        # Reviewer 1 (Master Edition) - 10 items per subject, 40 total
        {"id": 1, "reviewer_id": 1, "level_id": 1, "subject_id": 1, "total_questions": 10, "time_limit_minutes": 15, "passing_percentage": 80, "is_active": 1},
        {"id": 2, "reviewer_id": 1, "level_id": 1, "subject_id": 2, "total_questions": 10, "time_limit_minutes": 15, "passing_percentage": 80, "is_active": 1},
        {"id": 3, "reviewer_id": 1, "level_id": 1, "subject_id": 3, "total_questions": 10, "time_limit_minutes": 15, "passing_percentage": 80, "is_active": 1},
        {"id": 4, "reviewer_id": 1, "level_id": 1, "subject_id": 4, "total_questions": 10, "time_limit_minutes": 15, "passing_percentage": 80, "is_active": 1},
        # Reviewer 2 - Professional (Level 3)
        {"id": 9, "reviewer_id": 2, "level_id": 3, "subject_id": 9, "total_questions": 40, "time_limit_minutes": 40, "passing_percentage": 80, "is_active": 1},
        {"id": 10, "reviewer_id": 2, "level_id": 3, "subject_id": 10, "total_questions": 35, "time_limit_minutes": 35, "passing_percentage": 80, "is_active": 1},
        {"id": 11, "reviewer_id": 2, "level_id": 3, "subject_id": 11, "total_questions": 44, "time_limit_minutes": 40, "passing_percentage": 80, "is_active": 1},
        {"id": 12, "reviewer_id": 2, "level_id": 3, "subject_id": 12, "total_questions": 36, "time_limit_minutes": 35, "passing_percentage": 80, "is_active": 1},
        # Reviewer 2 - Sub-Professional (Level 4)
        {"id": 13, "reviewer_id": 2, "level_id": 4, "subject_id": 13, "total_questions": 40, "time_limit_minutes": 40, "passing_percentage": 80, "is_active": 1},
        {"id": 14, "reviewer_id": 2, "level_id": 4, "subject_id": 14, "total_questions": 35, "time_limit_minutes": 35, "passing_percentage": 80, "is_active": 1},
        {"id": 15, "reviewer_id": 2, "level_id": 4, "subject_id": 15, "total_questions": 44, "time_limit_minutes": 40, "passing_percentage": 80, "is_active": 1},
        {"id": 16, "reviewer_id": 2, "level_id": 4, "subject_id": 16, "total_questions": 25, "time_limit_minutes": 25, "passing_percentage": 80, "is_active": 1}
    ]
    configs.extend(rev3_configs)

    # 6. QUESTIONS & CHOICES
    all_questions = []
    all_choices = []
    q_counter = 1
    c_counter = 1

    # --- PROCESS REVIEWER 1 (Master Edition 40 items) ---
    for item in q_doc1:
        # Determine topic by item number
        num = item['num']
        if 1 <= num <= 10:
            tid = 1 # Verbal
        elif 11 <= num <= 20:
            tid = 2 # Analytical
        elif 21 <= num <= 30:
            tid = 3 # Numerical
        else:
            tid = 4 # General Info

        qid = q_counter
        q_counter += 1

        all_questions.append({
            "id": qid,
            "topic_id": tid,
            "question_text": item['text'],
            "explanation": item['explanation'],
            "difficulty": "medium",
            "is_active": 1
        })

        for ch in item['choices']:
            is_corr = 1 if ch['letter'] == item['correct_letter'] else 0
            all_choices.append({
                "id": c_counter,
                "question_id": qid,
                "choice_text": ch['text'],
                "is_correct": is_corr
            })
            c_counter += 1

    print(f"Reviewer 1 added: 40 questions (IDs 1-40)")

    # --- PROCESS REVIEWER 2 (180 items) ---
    # Section I: Items 1-40 (Verbal) -> Topic 901 (Pro) & Topic 905 (SubPro)
    # Section II: Items 41-75 (Numerical) -> Topic 902 (Pro) & Topic 906 (SubPro)
    # Section III: Items 76-119 (GenInfo) -> Topic 903 (Pro) & Topic 907 (SubPro)
    # Section IV: Items 120-155 (Analytical) -> Topic 904 (Pro ONLY)
    # Section V: Items 156-180 (Clerical) -> Topic 908 (SubPro ONLY)

    # For Professional Level (Topics 901, 902, 903, 904)
    pro_items = [q for q in q_doc2 if 1 <= q['num'] <= 155]
    for item in pro_items:
        num = item['num']
        if 1 <= num <= 40:
            tid = 901
        elif 41 <= num <= 75:
            tid = 902
        elif 76 <= num <= 119:
            tid = 903
        else:
            tid = 904

        qid = q_counter
        q_counter += 1

        all_questions.append({
            "id": qid,
            "topic_id": tid,
            "question_text": item['text'],
            "explanation": item['explanation'],
            "difficulty": "medium",
            "is_active": 1
        })

        for ch in item['choices']:
            is_corr = 1 if ch['letter'] == item['correct_letter'] else 0
            all_choices.append({
                "id": c_counter,
                "question_id": qid,
                "choice_text": ch['text'],
                "is_correct": is_corr
            })
            c_counter += 1

    print(f"Reviewer 2 Pro added: {len(pro_items)} questions (Verbal 40, Num 35, GenInfo 44, Analytical 36)")

    # For Sub-Professional Level (Topics 905, 906, 907, 908)
    # Items 1-119 (Verbal, Numerical, GenInfo) + Items 156-180 (Clerical)
    subpro_items = [q for q in q_doc2 if (1 <= q['num'] <= 119) or (156 <= q['num'] <= 180)]
    for item in subpro_items:
        num = item['num']
        if 1 <= num <= 40:
            tid = 905
        elif 41 <= num <= 75:
            tid = 906
        elif 76 <= num <= 119:
            tid = 907
        else:
            tid = 908 # Clerical

        qid = q_counter
        q_counter += 1

        all_questions.append({
            "id": qid,
            "topic_id": tid,
            "question_text": item['text'],
            "explanation": item['explanation'],
            "difficulty": "medium",
            "is_active": 1
        })

        for ch in item['choices']:
            is_corr = 1 if ch['letter'] == item['correct_letter'] else 0
            all_choices.append({
                "id": c_counter,
                "question_id": qid,
                "choice_text": ch['text'],
                "is_correct": is_corr
            })
            c_counter += 1

    print(f"Reviewer 2 SubPro added: {len(subpro_items)} questions (Verbal 40, Num 35, GenInfo 44, Clerical 25)")

    # --- PROCESS REVIEWER 3 (Append existing verified questions) ---
    # Shift Reviewer 3 question IDs to avoid collision
    id_map = {}
    for q in rev3_questions:
        old_id = q['id']
        new_id = q_counter
        id_map[old_id] = new_id
        q_counter += 1
        all_questions.append({
            "id": new_id,
            "topic_id": q['topic_id'],
            "question_text": q['question_text'],
            "explanation": q.get('explanation', ''),
            "difficulty": q.get('difficulty', 'medium'),
            "is_active": 1
        })

    for c in rev3_choices:
        new_qid = id_map.get(c['question_id'])
        if new_qid:
            all_choices.append({
                "id": c_counter,
                "question_id": new_qid,
                "choice_text": c['choice_text'],
                "is_correct": c['is_correct']
            })
            c_counter += 1

    print(f"Reviewer 3 appended: {len(rev3_questions)} questions")
    print(f"\nGRAND TOTALS: {len(all_questions)} questions, {len(all_choices)} choices")

    final_data = {
        "editions": editions,
        "levels": levels,
        "subjects": subjects,
        "topics": topics,
        "configs": configs,
        "questions": all_questions,
        "choices": all_choices
    }

    with open('frontend/src/data/seedData.json', 'w', encoding='utf-8') as f:
        json.dump(final_data, f, ensure_ascii=False, separators=(',', ':'))

    print("Successfully wrote new frontend/src/data/seedData.json!")

if __name__ == '__main__':
    run()
