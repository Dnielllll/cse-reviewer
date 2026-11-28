import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

# Find all items where explanation has 'Word Analogy:' or 'analogy' or question is analogy
analogy_list = []
seen = set()
for it in items:
    q = it['question'].strip()
    if (' || ' in q or ' : ' in q) and ('same relationship' in it['explanation'] or 'analogy' in it['explanation'].lower() or 'relationship' in q.lower()):
        if q not in seen:
            seen.add(q)
            analogy_list.append(it)

print(f"Total unique analogy questions found: {len(analogy_list)}")
for idx, a in enumerate(analogy_list):
    print(f"--- Q{idx+1} ---")
    print(f"Question: {a['question']}")
    print(f"Choices: {a['choices']}")
    print(f"Correct: {a['correct']}")
