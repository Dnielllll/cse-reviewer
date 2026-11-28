import json

with open('unique_const.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

for idx, it in enumerate(items):
    print(f"{idx+1}. Q: {it['question'][:75]} | Correct: {it['correct']} | Expl: {it['explanation'][:60]}")
