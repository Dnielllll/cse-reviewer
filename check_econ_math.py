import json

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

t_map = {t['id']: t for t in data['topics']}
s_map = {s['id']: s for s in data['subjects']}

math_questions = []
for q in data['questions']:
    t = t_map.get(q['topic_id'])
    s = s_map.get(t['subject_id'])
    if s['name'] == 'Numerical Ability' and s['level_id'] in [5, 6]:
        math_questions.append((q['id'], q['question_text']))

econ_current_in_math = []
for qid, qtext in math_questions:
    txt = qtext.lower()
    if any(k in txt for k in ['year-on-year', 'sector', 'headline inflation', 'bsp', 'policy rate', 'psa reported', 'q1 2026', 'q2 2026', 'posted']):
        econ_current_in_math.append((qid, qtext))

print(f"Economic current events in math: {len(econ_current_in_math)}")
for qid, qtext in econ_current_in_math:
    print(f"  ID {qid}: {qtext}")
