import os
import re
import json

scratch_dir = r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\scratch"

def parse_txt_line_by_line(filepath):
    questions = []
    current_q = None
    
    with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
        lines = f.readlines()

    q_regex = re.compile(r'^(\d+)\.\s*(.*)')
    opt_regex = re.compile(r'^([A-Da-d])[\.\)]\s*(.*)')
    ans_regex = re.compile(r'^(?:Correct\s+Answer|Answer):\s*([A-Da-d])\.?\s*(.*)', re.I)

    mode = "search"
    current_explanation = []

    for line in lines:
        stripped = line.strip()
        if not stripped or stripped.startswith("--- Page"):
            continue

        # Check question start
        qm = q_regex.match(stripped)
        if qm:
            if current_q and len(current_q['choices']) >= 2:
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
                'explanation': 'Official CSE exam question with answer key.'
            }
            current_explanation = []
            mode = "question"
            continue

        if current_q:
            opt_m = opt_regex.match(stripped)
            if opt_m:
                letter = opt_m.group(1).upper()
                text = opt_m.group(2).strip()
                current_q['choices'].append({'letter': letter, 'text': text})
                continue

            ans_m = ans_regex.match(stripped)
            if ans_m:
                current_q['correct_answer'] = ans_m.group(1).upper()
                if ans_m.group(2):
                    current_explanation.append(ans_m.group(2).strip())
                continue

            # Continuation of question or explanation or option
            if len(current_q['choices']) == 0:
                current_q['question'] += " " + stripped
            elif len(current_q['choices']) > 0 and len(current_q['choices']) < 4:
                # Continuation of last choice
                current_q['choices'][-1]['text'] += " " + stripped
            else:
                current_explanation.append(stripped)

    if current_q and len(current_q['choices']) >= 2:
        if current_explanation:
            current_q['explanation'] = " ".join(current_explanation).strip()
        questions.append(current_q)

    return questions

master_qs = parse_txt_line_by_line(os.path.join(scratch_dir, "2027_Master.txt"))
prosub_qs = parse_txt_line_by_line(os.path.join(scratch_dir, "2027_ProSub.txt"))
rev2026_qs = parse_txt_line_by_line(os.path.join(scratch_dir, "2026_Review.txt"))

print(f"Parsed Master questions: {len(master_qs)}")
print(f"Parsed ProSub questions: {len(prosub_qs)}")
print(f"Parsed 2026 Review questions: {len(rev2026_qs)}")

if master_qs:
    print("\nSample Master Q:")
    print("Question:", master_qs[0]['question'])
    print("Choices:", master_qs[0]['choices'])
    print("Answer:", master_qs[0]['correct_answer'])
    print("Explanation:", master_qs[0]['explanation'])
