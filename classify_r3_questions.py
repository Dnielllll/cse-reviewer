import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

print(f"Total items in r3_all_questions.json: {len(items)}")

# Check question types
by_real_type = {
    'math': [],
    'analogy': [],
    'filing': [],
    'constitution_geninfo': [],
    'verbal_grammar': [],
    'verbal_reading': [],
    'verbal_vocab': [],
    'other': []
}

for it in items:
    q = it['question']
    txt = q.lower()
    
    # Analogy pattern: has " : " or " :: " or " || "
    if (' : ' in q and (' || ' in q or ' :: ' in q or q.strip().endswith(':'))) or 'analogy' in txt:
        by_real_type['analogy'].append(it)
    elif 'arrange' in txt and ('alphabet' in txt or 'order' in txt or 'names' in txt):
        by_real_type['filing'].append(it)
    elif any(k in txt for k in ['constitution', 'article ', 'amendment', 'senat', 'president', 'house of representative', 'supreme court', 'impeach', 'ra 6713', 'saln', 'public trust', 'sovereignty', 'ombudsman', 'citizenship', 'suffrage', 'bill of rights', 'climate change', 'waste management', 'human rights']):
        by_real_type['constitution_geninfo'].append(it)
    elif any(k in txt for k in ['%', '₱', 'php', 'calculate', 'simplify', 'remainder', 'divided by', 'multiplied by', 'sum of', 'product of', 'ratio', 'fraction', 'perimeter', 'meters', 'kilometers', 'discount', 'interest', 'average', 'equation', 'solve for x', 'value of x']):
        by_real_type['math'].append(it)
    elif 'read the passage' in txt or 'selection' in txt or 'according to the passage' in txt or len(q) > 250:
        by_real_type['verbal_reading'].append(it)
    elif 'closest in meaning' in txt or 'synonym' in txt or 'antonym' in txt or 'means' in txt:
        by_real_type['verbal_vocab'].append(it)
    elif 'error' in txt or 'underline' in txt or 'correct sentence' in txt or '____' in txt:
        by_real_type['verbal_grammar'].append(it)
    else:
        by_real_type['other'].append(it)

for k, v in by_real_type.items():
    print(f"{k:<25}: {len(v)} questions")

print("\nSample 'other' questions:")
for it in by_real_type['other'][:10]:
    print(f"  ID {it['id']} | Current Topic: {it['topic']} | Q: {it['question'][:80]}")
