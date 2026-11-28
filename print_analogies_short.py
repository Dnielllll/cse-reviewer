import json

with open('analogy_questions_for_fixing.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

for idx, it in enumerate(items):
    print(f"{idx+1}. Q: {it['question']} | Correct: {it['correct']}")
