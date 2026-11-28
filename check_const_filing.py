import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

const_seen = set()
unique_const = []
for it in items:
    if 'Philippine Constitution review item from 2026 Reviewer' in it['explanation']:
        q = it['question'].strip()
        if q not in const_seen:
            const_seen.add(q)
            unique_const.append(it)

print(f"Unique constitution questions count: {len(unique_const)}")
for idx, it in enumerate(unique_const[:15]):
    print(f"{idx+1}. Q: {it['question']} | Correct: {it['correct']}")

filing_seen = set()
unique_filing = []
for it in items:
    if 'Alphabetical Filing' in it['explanation']:
        q = it['question'].strip()
        if q not in filing_seen:
            filing_seen.add(q)
            unique_filing.append(it)

print(f"\nUnique filing questions count: {len(unique_filing)}")
for idx, it in enumerate(unique_filing[:10]):
    print(f"{idx+1}. Q: {it['question']} | Correct: {it['correct']}")
