"""
Rebuild Reviewer 3 (Levels 5 and 6) with:
1. Accurate topics and subjects (Analytical Ability for Pro, Clerical Ability for Sub-Pro)
2. Accurate question assignment (no miscategorization)
3. 100% understandable, meaningful explanations (no generic templates)
"""
import json
import re

print("Starting clean rebuild of Reviewer 3...")

# Load seedData.json
with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

editions = data['editions']
levels = data['levels']
subjects = data['subjects']
topics = data['topics']
configs = data['configs']
questions = data['questions']
choices = data['choices']

# Separate questions and choices for Reviewer 1 & 2 vs Reviewer 3
# Level 1-4 belong to Reviewer 1 & 2
# Level 5-6 belong to Reviewer 3
t_to_s = {t['id']: t['subject_id'] for t in topics}
s_to_l = {s['id']: s['level_id'] for s in subjects}

r12_q = []
r3_q = []

for q in questions:
    sid = t_to_s.get(q['topic_id'])
    lid = s_to_l.get(sid)
    if lid in [1, 2, 3, 4]:
        r12_q.append(q)
    elif lid in [5, 6]:
        r3_q.append(q)

r12_q_ids = set(q['id'] for q in r12_q)
r3_q_ids = set(q['id'] for q in r3_q)

r12_c = [c for c in choices if c['question_id'] in r12_q_ids]
r3_c = [c for c in choices if c['question_id'] in r3_q_ids]

print(f"Preserved Reviewer 1 & 2 questions: {len(r12_q)}, choices: {len(r12_c)}")
print(f"Reviewer 3 questions to rebuild: {len(r3_q)}, choices: {len(r3_c)}")
