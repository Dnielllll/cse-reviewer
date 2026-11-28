import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

print(f"Loaded {len(items)} questions from r3_all_questions.json")

# Map unique questions by question_text
unique_qs = {}
for it in items:
    qtext = it['question'].strip()
    if qtext not in unique_qs:
        unique_qs[qtext] = it

print(f"Unique questions count: {len(unique_qs)}")
