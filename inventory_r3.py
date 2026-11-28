import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

# Sort by ID
items.sort(key=lambda x: x['id'])

with open('r3_detailed_inventory.txt', 'w', encoding='utf-8') as f:
    for it in items:
        f.write(f"ID:{it['id']:4d} | Level:{it['level_id']} | Subj:{it['subject']:<20} | Top:{it['topic']:<25}\n")
        f.write(f"  Q: {it['question']}\n")
        f.write(f"  Choices: {it['choices']}\n")
        f.write(f"  Correct: {it['correct']}\n")
        f.write(f"  Expl: {it['explanation']}\n\n")

print(f"Written {len(items)} questions to r3_detailed_inventory.txt")
print(f"ID range: min={items[0]['id']}, max={items[-1]['id']}")
