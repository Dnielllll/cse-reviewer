import json

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

t_to_s = {t['id']: t['subject_id'] for t in data['topics']}
s_to_l = {s['id']: s['level_id'] for s in data['subjects']}

q_by_level = {5: [], 6: []}
for q in data['questions']:
    sid = t_to_s.get(q['topic_id'])
    lid = s_to_l.get(sid)
    if lid in q_by_level:
        q_by_level[lid].append(q)

print(f"Level 5 questions: {len(q_by_level[5])}")
print(f"Level 6 questions: {len(q_by_level[6])}")

# Check Word Analogy questions
analogy_qs = [q for q in q_by_level[5] + q_by_level[6] if 'analogy' in q.get('explanation', '').lower() or 'analogy' in q.get('question_text', '').lower()]
print(f"Total analogy questions found: {len(analogy_qs)}")
for q in analogy_qs[:8]:
    print("--------------------------------------------------")
    print(f"ID: {q['id']}, Topic: {q['topic_id']}")
    print(f"Question: {q['question_text']}")
    print(f"Explanation: {q['explanation']}")
