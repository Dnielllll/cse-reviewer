import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

unique_qs = {}
for it in items:
    qtext = it['question'].strip()
    if qtext not in unique_qs:
        unique_qs[qtext] = it

cats = {
    'analogy': [],
    'filing': [],
    'constitution_geninfo': [],
    'math': [],
    'verbal': []
}

for qtext, it in unique_qs.items():
    txt = qtext.lower()
    expl = it['explanation'].lower()
    
    if (' : ' in qtext and (' || ' in qtext or ' :: ' in qtext or qtext.strip().endswith(':'))) or 'same relationship' in txt or 'relationship as' in txt or 'analogy' in expl:
        cats['analogy'].append(it)
    elif 'arrange' in txt and ('alphabet' in txt or 'order' in txt or 'names' in txt or 'records' in txt):
        cats['filing'].append(it)
    elif any(k in txt for k in ['constitution', 'article ', 'amendment', 'senat', 'president', 'house of representative', 'supreme court', 'impeach', 'ra 6713', 'saln', 'public trust', 'sovereignty', 'ombudsman', 'citizenship', 'suffrage', 'bill of rights', 'climate change', 'waste management', 'human rights', 'generics act', 'head of the family', 'tax is paid', 'alienable lands', 'natural resources', 'foundation of the nation', 'public interest', 'neutrality', 'sincerity', 'responsiveness', 'patriotism', 'democracy', 'solid waste', 'biodiversity']):
        cats['constitution_geninfo'].append(it)
    elif any(k in txt for k in ['%', '₱', 'php', 'calculate', 'simplify', 'remainder', 'divided by', 'multiplied by', 'sum of', 'product of', 'ratio', 'fraction', 'perimeter', 'meters', 'kilometers', 'discount', 'interest', 'average', 'equation', 'solve for x', 'value of x', 'nearest thousands', 'divisible by', 'temperature change', 'folders in', 'clerk inspects']):
        cats['math'].append(it)
    else:
        cats['verbal'].append(it)

for k, v in cats.items():
    print(f"{k:<25}: {len(v)} unique questions")
