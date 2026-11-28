import json

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

t_map = {t['id']: t for t in data['topics']}
s_map = {s['id']: s for s in data['subjects']}

q_by_topic = {}
for q in data['questions']:
    tid = q['topic_id']
    q_by_topic[tid] = q_by_topic.get(tid, 0) + 1

r3_subjects = [s for s in data['subjects'] if s['level_id'] in [5, 6]]
for s in r3_subjects:
    print(f"\nSubject ID {s['id']}: {s['name']} (Level {s['level_id']})")
    sub_topics = [t for t in data['topics'] if t['subject_id'] == s['id']]
    for t in sub_topics:
        count = q_by_topic.get(t['id'], 0)
        print(f"  Topic ID {t['id']}: {t['name']} -> {count} questions")
