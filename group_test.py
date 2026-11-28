import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

# Unique questions by text
unique_dict = {}
for it in items:
    txt = it['question'].strip()
    if txt not in unique_dict:
        unique_dict[txt] = it

print(f"Total unique questions available for R3: {len(unique_dict)}")

# Group unique items by their intended topic
grouped = {
    'analogy': [],
    'inductive': [],
    'constitution': [],
    'ra6713_geninfo': [],
    'filing': [],
    'math': [],
    'verbal_grammar': [],
    'verbal_reading': [],
    'verbal_vocab': []
}

for qtext, it in unique_dict.items():
    txt = qtext.lower()
    
    # 1. Inductive reasoning: number or letter series
    if any(qtext.strip().startswith(p) for p in [
        '3 6 9 12 15', 'C E G I K', 'I K M O Q', 'B D F H J', '10 17 26 37', '37 50 65 82',
        '3 9 5 25', 'AB EF IJ MN', 'ZY WV TS QP', 'DC HG LK PO', '1 2 5 6 11', '4 9 5 11 6',
        '6 12 36 72', 'A C C F F F', '1 2 6 12 36', 'H H L L P P', 'E F H G I J', '6 12 7 11',
        'A C F J O', 'B DE GHI', 'A B C D E F', 'N O P Q R S', '3 8 48 55', '16 12 17 11',
        '29 58 29 145', 'MZ KX IV GT', 'LO KP JQ IR', 'G F I H K', 'AZ BY CX DW', '396 384 370',
        '15 17 18 21', '7 21 14 42', '314 321 322', 'F21 H19 K16', 'I18 K16 M14', 'BO DQ FS HU',
        'BC PQ EF HU', 'E4 G6 I8 K10', 'DQ4 GT7 CP3', 'AN1 CP3 ER5', 'A1 C3 E5', 'A26 C24 EF21',
        'J10 L12 N14', '8R 6T 4V', 'J1017 L1215', 'AC FH KM', '1516 1819', '1121 2242',
        'aa33bb cc77dd', 'b9b9 c7c7', '2 3 5 8 13 21', '1 5 2 10 3 15'
    ]):
        grouped['inductive'].append(it)
        
    # 2. Word analogy
    elif (' : ' in qtext and (' || ' in qtext or ' :: ' in qtext or qtext.strip().endswith(':'))) or 'same relationship' in txt or 'relationship as' in txt:
        grouped['analogy'].append(it)
        
    # 3. Alphabetical filing
    elif 'arrange' in txt and ('alphabet' in txt or 'order' in txt or 'names' in txt):
        grouped['filing'].append(it)
        
    # 4. Constitution
    elif any(k in txt for k in ['constitution', 'article ', 'amendment', 'senat', 'president', 'house of representative', 'supreme court', 'impeach', 'sovereignty', 'citizenship', 'suffrage', 'bill of rights', 'generics act', 'head of the family', 'alienable lands', 'natural resources', 'foundation of the nation', 'tax is paid', 'deadline for filing income tax', 'right of eminent domain']):
        grouped['constitution'].append(it)
        
    # 5. RA 6713, Ethics, Environmental, Human rights
    elif any(k in txt for k in ['ra 6713', 'saln', 'public trust', 'ombudsman', 'public interest', 'neutrality', 'sincerity', 'responsiveness', 'patriotism', 'democracy', 'solid waste', 'climate change', 'human rights', 'biodiversity', 'disaster risk', 'public office']):
        grouped['ra6713_geninfo'].append(it)
        
    # 6. Math
    elif any(k in txt for k in ['%', '₱', 'php', 'calculate', 'simplify', 'remainder', 'divided by', 'multiplied by', 'sum of', 'product of', 'ratio', 'fraction', 'perimeter', 'meters', 'equation', 'solve for x', 'value of x', 'nearest thousands', 'divisible by', 'folders in', 'clerk inspects']):
        grouped['math'].append(it)
        
    # 7. Verbal: Reading
    elif 'read the passage' in txt or 'selection' in txt or 'according to the passage' in txt or 'paragraph' in txt or len(qtext) > 200:
        grouped['verbal_reading'].append(it)
        
    # 8. Verbal: Vocab
    elif 'closest in meaning' in txt or 'synonym' in txt or 'antonym' in txt or 'means' in txt:
        grouped['verbal_vocab'].append(it)
        
    # 9. Verbal: Grammar
    else:
        grouped['verbal_grammar'].append(it)

for k, v in grouped.items():
    print(f"{k:<20}: {len(v)} questions")
