import json

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    db = json.load(f)

t_map = {t['id']: t for t in db['topics']}
s_map = {s['id']: s for s in db['subjects']}
c_by_q = {}
for c in db['choices']:
    c_by_q.setdefault(c['question_id'], []).append(c)

r3_l5 = []
for q in db['questions']:
    t = t_map.get(q['topic_id'])
    s = s_map.get(t['subject_id'])
    if s['level_id'] == 5:
        cs = c_by_q.get(q['id'], [])
        corr = next((c['choice_text'] for c in cs if c['is_correct'] == 1), '')
        r3_l5.append({
            'id': q['id'],
            'subj': s['name'],
            'topic': t['name'],
            'q': q['question_text'],
            'choices': [c['choice_text'] for c in cs],
            'corr': corr,
            'expl': q['explanation']
        })

r3_l6 = []
for q in db['questions']:
    t = t_map.get(q['topic_id'])
    s = s_map.get(t['subject_id'])
    if s['level_id'] == 6:
        cs = c_by_q.get(q['id'], [])
        corr = next((c['choice_text'] for c in cs if c['is_correct'] == 1), '')
        r3_l6.append({
            'id': q['id'],
            'subj': s['name'],
            'topic': t['name'],
            'q': q['question_text'],
            'choices': [c['choice_text'] for c in cs],
            'corr': corr,
            'expl': q['explanation']
        })

with open('audit_r3_l5.txt', 'w', encoding='utf-8') as f:
    for item in r3_l5:
        f.write(f"[{item['subj']} | {item['topic']}] ID:{item['id']}\n")
        f.write(f"Q: {item['q']}\n")
        f.write(f"Choices: {item['choices']} | Corr: {item['corr']}\n")
        f.write(f"Expl: {item['expl']}\n\n")

# Count generic explanations
generics = [
    "conforms to standard English grammar",
    "Solving step-by-step using fundamental operations",
    "based on the 1987 Philippine Constitution and relevant statutory",
    "Analyze the mathematical or alphabetical pattern",
    "governs ethical public service. The correct answer",
    "Environmental and Human Rights protection coverage"
]
for g in generics:
    cnt5 = sum(1 for x in r3_l5 if g in x['expl'])
    cnt6 = sum(1 for x in r3_l6 if g in x['expl'])
    print(f"Generic '{g[:40]}...': L5={cnt5}, L6={cnt6}")

print(f"\nL5 total: {len(r3_l5)}, L6 total: {len(r3_l6)}")
print("\nSample Verbal L5 questions:")
for x in [i for i in r3_l5 if i['subj'] == 'Verbal Ability'][:25]:
    print(f"  ID {x['id']}: {x['q'][:90]} -> {x['corr']} || {x['expl'][:60]}")
