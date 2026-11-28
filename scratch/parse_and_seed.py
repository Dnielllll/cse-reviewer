import os
import re
import json
import uuid

# Paths
base_dir = r"C:\Projects\cse-reviewer"
scratch_dir = r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\scratch"

master_txt = os.path.join(scratch_dir, "2027_Master.txt")
prosub_txt = os.path.join(scratch_dir, "2027_ProSub.txt")
review2026_txt = os.path.join(scratch_dir, "2026_Review.txt")

with open(master_txt, "r", encoding="utf-8") as f:
    master_content = f.read()

with open(prosub_txt, "r", encoding="utf-8") as f:
    prosub_content = f.read()

with open(review2026_txt, "r", encoding="utf-8") as f:
    review2026_content = f.read()

print("Loaded text files successfully.")

# Structure of Editions
# 1: 2027 CS Exam Reviewer Master Edition
# 2: CSE 2027 Professional and Sub-Professional Reviewer
# 3: CSE 2026 Reviewer Examination Professional and Sub-Professional

# Levels:
# 1: Professional Level (code: pro)
# 2: Sub-Professional Level (code: sub_pro)

# Let's parse questions from "SOLUTIONS & EXPLANATIONS" and regular questions
def parse_solutions_and_explanations(text):
    # Pattern: \n(\d+)\.\s*(.*?)\nCorrect Answer:\s*([A-Ea-e])\.\s*(.*?)\n(.*?)(?=\n\d+\.|\Z)
    items = []
    # Find all solutions sections
    sol_sections = re.findall(r'SOLUTIONS\s*&\s*EXPLANATIONS.*?(?=ANSWER KEY|CIVIL SERVICE|\Z)', text, re.DOTALL | re.I)
    print(f"Found {len(sol_sections)} solution sections")
    for sec in sol_sections:
        # Match each question in this section
        q_matches = re.finditer(r'(?:^|\n)(\d+)\.\s*(.*?)\n\s*Correct Answer:\s*([A-Da-d])\.?\s*(.*?)\n\s*(.*?)(?=(?:\n\d+\.|\Z))', sec, re.DOTALL)
        for qm in q_matches:
            q_num = int(qm.group(1))
            q_text = qm.group(2).strip()
            correct_letter = qm.group(3).upper()
            correct_text = qm.group(4).strip()
            explanation = qm.group(5).strip()
            # Clean up page markers
            q_text = re.sub(r'---\s*Page\s*\d+\s*---', '', q_text).strip()
            explanation = re.sub(r'---\s*Page\s*\d+\s*---', '', explanation).strip()
            if len(q_text) > 10:
                items.append({
                    "q_num": q_num,
                    "question": q_text,
                    "correct_letter": correct_letter,
                    "correct_text": correct_text,
                    "explanation": explanation
                })
    return items

# Also parse standard questions with A, B, C, D choices:
def parse_standard_questions(text):
    # Pattern: \n(\d+)\.\s*(.*?)\n[Aa]\.?\s*(.*?)\n[Bb]\.?\s*(.*?)\n[Cc]\.?\s*(.*?)\n[Dd]\.?\s*(.*?)(?=\n\d+\.|\Z)
    questions = []
    matches = re.finditer(r'(?:^|\n)(\d+)\.\s*(.*?)\n[Aa]\.?\s*(.*?)\n[Bb]\.?\s*(.*?)\n[Cc]\.?\s*(.*?)\n[Dd]\.?\s*(.*?)(?=(?:\n\d+\.|\Z))', text, re.DOTALL)
    for m in matches:
        num = int(m.group(1))
        q_text = m.group(2).strip()
        opt_a = m.group(3).strip()
        opt_b = m.group(4).strip()
        opt_c = m.group(5).strip()
        opt_d = m.group(6).strip()
        # Clean page markers
        q_text = re.sub(r'---\s*Page\s*\d+\s*---', '', q_text).strip()
        opt_d = re.sub(r'---\s*Page\s*\d+\s*---', '', opt_d).strip()
        if len(q_text) > 8 and not "Identify the part" in q_text and len(opt_a) > 0 and len(opt_b) > 0:
            questions.append({
                "num": num,
                "question": q_text,
                "choices": [
                    {"letter": "A", "text": opt_a},
                    {"letter": "B", "text": opt_b},
                    {"letter": "C", "text": opt_c},
                    {"letter": "D", "text": opt_d}
                ]
            })
    return questions

master_solutions = parse_solutions_and_explanations(master_content)
master_qs = parse_standard_questions(master_content)
prosub_qs = parse_standard_questions(prosub_content)
review2026_qs = parse_standard_questions(review2026_content)

print(f"Master solutions: {len(master_solutions)}")
print(f"Master questions: {len(master_qs)}")
print(f"ProSub questions: {len(prosub_qs)}")
print(f"2026 Review questions: {len(review2026_qs)}")

# Also look for Answer keys to pair with questions
def parse_answer_key(text):
    # Matches patterns like 1. A \n 2. B
    ak_sections = re.findall(r'ANSWER KEY.*?(?=SOLUTIONS|\Z)', text, re.DOTALL | re.I)
    answers = {}
    for sec in ak_sections:
        pairs = re.findall(r'(\d+)\.\s*([A-Da-d])\b', sec)
        for num, let in pairs:
            answers[int(num)] = let.upper()
    return answers

master_keys = parse_answer_key(master_content)
print(f"Master answer keys parsed: {len(master_keys)}")

# Let's inspect some of the questions
if master_qs:
    print("Sample Q1:", master_qs[0])
