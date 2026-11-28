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
        math_questions.append((q['id'], q['question_text'], q['explanation']))

non_math_in_num = []
for qid, qtext, expl in math_questions:
    txt = qtext.lower()
    if any(k in txt for k in ['greenhouse', 'electricity use', 'fossil-fuel', 'air pollution', 'waste', 'ordinance', 'citizen']):
        non_math_in_num.append((qid, qtext))

print(f"Non-math found in Numerical Ability: {len(non_math_in_num)}")
for qid, qtext in non_math_in_num:
    print(f"  ID {qid}: {qtext[:80]}")
