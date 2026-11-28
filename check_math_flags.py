import json

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

t_map = {t['id']: t for t in data['topics']}
s_map = {s['id']: s for s in data['subjects']}

math_questions = []
for q in data['questions']:
    t = t_map.get(q['topic_id'])
    s = s_map.get(t['subject_id'])
    if s['name'] == 'Numerical Ability' and s['level_id'] == 5:
        math_questions.append((q['id'], q['question_text']))

print(f"Total math questions in Level 5: {len(math_questions)}")
for qid, qtext in math_questions:
    txt = qtext.lower()
    if any(k in txt for k in ['arbitral', 'award', 'treaty', 'maritime', 'unclos', 'asean', 'peace']):
        print(f"  Flagged: ID {qid}: {qtext}")
