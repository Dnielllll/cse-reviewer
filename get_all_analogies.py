import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

unique_qs = {}
for it in items:
    qtext = it['question'].strip()
    if qtext not in unique_qs:
        unique_qs[qtext] = it

analogy_qs = []
for qtext, it in unique_qs.items():
    txt = qtext.lower()
    expl = it['explanation'].lower()
    if (' : ' in qtext and (' || ' in qtext or ' :: ' in qtext or qtext.strip().endswith(':'))) or 'same relationship' in txt or 'relationship as' in txt or 'analogy' in expl:
        analogy_qs.append(it)

print(f"Total analogy questions: {len(analogy_qs)}")

with open('analogy_questions_for_fixing.json', 'w', encoding='utf-8') as f:
    json.dump(analogy_qs, f, indent=2, ensure_ascii=False)

print("Saved to analogy_questions_for_fixing.json")
