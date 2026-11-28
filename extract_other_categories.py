import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

const_qs = []
filing_qs = []
math_qs = []

for it in items:
    q = it['question']
    txt = q.lower()
    expl = it['explanation']
    if 'Philippine Constitution review item from 2026' in expl or any(k in txt for k in ['constitution', 'article ', 'amendment', 'senat', 'president', 'house of representative', 'supreme court', 'impeach', 'ra 6713', 'saln', 'public trust', 'sovereignty', 'ombudsman', 'citizenship', 'suffrage', 'bill of rights', 'generics act', 'head of the family', 'alienable lands', 'foundation of the nation']):
        if not any(k in txt for k in ['statistics', 'roads', 'food', 'water', 'immunity', 'prices', 'principal', 'books']):
            const_qs.append(it)
    elif 'arrange' in txt and ('alphabet' in txt or 'order' in txt or 'names' in txt):
        filing_qs.append(it)
    elif any(k in txt for k in ['%', '₱', 'php', 'calculate', 'simplify', 'remainder', 'divided by', 'multiplied by', 'sum of', 'product of', 'ratio', 'fraction', 'perimeter', 'meters', 'equation', 'solve for x', 'value of x', 'nearest thousands', 'divisible by', 'folders in']):
        math_qs.append(it)

print(f"Constitution/GenInfo found: {len(const_qs)}")
print(f"Filing found: {len(filing_qs)}")
print(f"Math found: {len(math_qs)}")

# Save unique questions to json for generating comprehensive explanations
def get_unique(list_items):
    seen = set()
    res = []
    for it in list_items:
        q = it['question'].strip()
        if q not in seen:
            seen.add(q)
            res.append(it)
    return res

u_const = get_unique(const_qs)
u_filing = get_unique(filing_qs)
u_math = get_unique(math_qs)

print(f"Unique Const: {len(u_const)}")
print(f"Unique Filing: {len(u_filing)}")
print(f"Unique Math: {len(u_math)}")

with open('unique_const.json', 'w', encoding='utf-8') as f:
    json.dump(u_const, f, indent=2, ensure_ascii=False)
with open('unique_filing.json', 'w', encoding='utf-8') as f:
    json.dump(u_filing, f, indent=2, ensure_ascii=False)
with open('unique_math.json', 'w', encoding='utf-8') as f:
    json.dump(u_math, f, indent=2, ensure_ascii=False)

print("Saved unique items!")
