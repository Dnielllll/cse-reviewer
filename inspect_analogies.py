import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

analogy_qs = [it for it in items if it['subject'] == 'Analytical Ability' and it['topic'] == 'Word Analogy']
print(f"Total Word Analogy questions in Level 5: {len(analogy_qs)}")

for idx, q in enumerate(analogy_qs):
    print(f"[{idx+1}] ID:{q['id']} | Q: {q['question']}")
    print(f"    Choices: {q['choices']}")
    print(f"    Correct: {q['correct']}")
    print(f"    Current Expl: {q['explanation']}")
