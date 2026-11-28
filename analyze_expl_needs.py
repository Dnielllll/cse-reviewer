import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

# Group items needing better explanations
analogy_items = []
const_items = []
filing_items = []
other_generic_items = []

for item in items:
    expl = item['explanation']
    if 'Word Analogy: Identify the relationship' in expl or 'Word analogy drill' in expl:
        analogy_items.append(item)
    elif 'Philippine Constitution review item from 2026 Reviewer' in expl:
        const_items.append(item)
    elif 'Alphabetical Filing: Names are arranged' in expl or 'Alphabetical filing' in expl:
        filing_items.append(item)
    elif len(expl) < 40 or 'drill from' in expl or 'review item' in expl:
        other_generic_items.append(item)

print(f"Analogy items needing explanation: {len(analogy_items)}")
print(f"Constitution items needing explanation: {len(const_items)}")
print(f"Filing items needing explanation: {len(filing_items)}")
print(f"Other generic items: {len(other_generic_items)}")

# Print unique analogy questions
seen = set()
unique_analogy = []
for it in analogy_items:
    q = it['question'].strip()
    if q not in seen:
        seen.add(q)
        unique_analogy.append(it)

print(f"\nUnique analogy questions count: {len(unique_analogy)}")
for idx, it in enumerate(unique_analogy[:15]):
    print(f"{idx+1}. Q: {it['question']} | Correct: {it['correct']}")
