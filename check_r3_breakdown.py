import json

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

t_map = {t['id']: t for t in data['topics']}
s_map = {s['id']: s for s in data['subjects']}
c_by_q = {}
for c in data['choices']:
    c_by_q.setdefault(c['question_id'], []).append(c)

r3_questions = []
for q in data['questions']:
    t = t_map.get(q['topic_id'])
    if not t:
        continue
    s = s_map.get(t['subject_id'])
    if not s:
        continue
    if s['level_id'] in [5, 6]:
        r3_questions.append((s['level_id'], s['name'], t['name'], q))

print(f"Total questions in Reviewer 3: {len(r3_questions)}")
levels_count = {}
for lid, sname, tname, q in r3_questions:
    key = (lid, sname, tname)
    levels_count[key] = levels_count.get(key, 0) + 1

for k, v in sorted(levels_count.items()):
    print(f"Level {k[0]} | Subject: {k[1]:<20} | Topic: {k[2]:<30} -> {v} questions")
