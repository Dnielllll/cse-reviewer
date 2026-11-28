import json

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

t_to_s = {t['id']: t['subject_id'] for t in data['topics']}
s_to_l = {s['id']: s['level_id'] for s in data['subjects']}
t_map = {t['id']: t for t in data['topics']}
s_map = {s['id']: s for s in data['subjects']}

choices_by_q = {}
for c in data['choices']:
    qid = c['question_id']
    if qid not in choices_by_q:
        choices_by_q[qid] = []
    choices_by_q[qid].append(c)

r3_qs = []
for q in data['questions']:
    sid = t_to_s.get(q['topic_id'])
    lid = s_to_l.get(sid)
    if lid in [5, 6]:
        r3_qs.append(q)

print(f"Total R3 questions: {len(r3_qs)}")

# Let's inspect unique questions (since some might be duplicated across level 5 and 6)
unique_qtexts = set()
for q in r3_qs:
    unique_qtexts.add(q['question_text'].strip())

print(f"Unique question texts in R3: {len(unique_qtexts)}")

# Write all unique questions and their details to a text file for inspection
with open('r3_all_questions.json', 'w', encoding='utf-8') as f:
    out = []
    for q in r3_qs:
        cs = choices_by_q.get(q['id'], [])
        correct = [c['choice_text'] for c in cs if c.get('is_correct') == 1]
        out.append({
            'id': q['id'],
            'level_id': s_to_l.get(t_to_s.get(q['topic_id'])),
            'subject': s_map.get(t_to_s.get(q['topic_id']), {}).get('name'),
            'topic': t_map.get(q['topic_id'], {}).get('name'),
            'question': q['question_text'],
            'choices': [c['choice_text'] for c in cs],
            'correct': correct[0] if correct else '',
            'explanation': q.get('explanation', '')
        })
    json.dump(out, f, indent=2, ensure_ascii=False)

print("Saved to r3_all_questions.json")
