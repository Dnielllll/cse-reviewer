import json

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

t_to_s = {t['id']: t['subject_id'] for t in data['topics']}
s_to_l = {s['id']: s['level_id'] for s in data['subjects']}

q_r3 = []
for q in data['questions']:
    sid = t_to_s.get(q['topic_id'])
    lid = s_to_l.get(sid)
    if lid in [5, 6]:
        q_r3.append(q)

print(f"Total questions in Reviewer 3: {len(q_r3)}")

# Group by explanation prefix / pattern
expl_patterns = {}
for q in q_r3:
    expl = q.get('explanation', '').strip()
    prefix = expl.split('.')[0] if '.' in expl else expl[:40]
    expl_patterns[prefix] = expl_patterns.get(prefix, 0) + 1

print("\nExplanation patterns breakdown (Top 25):")
for p, count in sorted(expl_patterns.items(), key=lambda x: x[1], reverse=True)[:25]:
    print(f"[{count:3d}] {p}")
