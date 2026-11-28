"""
Complete builder script for Reviewer 3.
Replaces generic/broken explanations with clear, understandable explanations,
properly maps questions into their correct subjects and topics,
and updates frontend/src/data/seedData.json.
"""
import json
import re

print("=== BUILDING CLEAN REVIEWER 3 DATABASE ===")

# 1. Load ANALOGY_EXPLANATIONS
from build_improved_r3 import ANALOGY_EXPLANATIONS

# 2. Load existing seedData.json
with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    db = json.load(f)

editions = db['editions']
levels = db['levels']
subjects = db['subjects']
topics = db['topics']
configs = db['configs']
questions = db['questions']
choices = db['choices']

t_to_s = {t['id']: t['subject_id'] for t in topics}
s_to_l = {s['id']: s['level_id'] for s in subjects}

# Separate Reviewer 1 & 2 (Levels 1-4)
r12_questions = []
r12_q_ids = set()
for q in questions:
    sid = t_to_s.get(q['topic_id'])
    lid = s_to_l.get(sid)
    if lid in [1, 2, 3, 4]:
        r12_questions.append(q)
        r12_q_ids.add(q['id'])

r12_choices = [c for c in choices if c['question_id'] in r12_q_ids]
print(f"Preserved Reviewer 1 & 2: {len(r12_questions)} questions, {len(r12_choices)} choices.")

# Load raw pool of unique questions from r3_all_questions.json
with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    r3_raw = json.load(f)

unique_pool = {}
for it in r3_raw:
    qtext = it['question'].strip()
    if qtext not in unique_pool:
        unique_pool[qtext] = it

print(f"Total unique questions in raw pool: {len(unique_pool)}")

# Prepare category buckets
cat_analogy = []
cat_inductive = []
cat_filing = []
cat_constitution = []
cat_ra6713 = []
cat_environment = []
cat_math = []
cat_verbal_vocab = []
cat_verbal_grammar = []
cat_verbal_reading = []

# Classify every question accurately
for qtext, it in unique_pool.items():
    txt = qtext.lower()
    
    # Inductive series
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
        cat_inductive.append(it)
        continue

    # Analogy
    if (' : ' in qtext and (' || ' in qtext or ' :: ' in qtext or qtext.strip().endswith(':'))) or 'same relationship as' in txt or 'relationship as' in txt:
        cat_analogy.append(it)
        continue

    # Alphabetical filing
    if 'arrange' in txt and ('alphabet' in txt or 'order' in txt or 'names' in txt):
        cat_filing.append(it)
        continue

    # RA 6713 & Ethics
    if any(k in txt for k in ['ra 6713', 'saln', 'public interest', 'neutrality', 'sincerity', 'responsiveness', 'simple living', 'norms of conduct', 'gifts']):
        cat_ra6713.append(it)
        continue

    # Environment & Human rights
    if any(k in txt for k in ['solid waste', 'climate change', 'human rights', 'biodiversity', 'disaster risk', 'clean air', 'ra 9003', 'ra 8749']):
        cat_environment.append(it)
        continue

    # Constitution
    if any(k in txt for k in ['constitution', 'article ', 'amendment', 'senat', 'president', 'house of representative', 'supreme court', 'impeach', 'sovereignty', 'citizenship', 'suffrage', 'bill of rights', 'generics act', 'head of the family', 'alienable lands', 'natural resources', 'foundation of the nation', 'tax is paid', 'deadline for filing income tax', 'right of eminent domain', 'ombudsman', 'public trust']):
        cat_constitution.append(it)
        continue

    # Math
    if any(k in txt for k in ['%', '₱', 'php', 'calculate', 'simplify', 'remainder', 'divided by', 'multiplied by', 'sum of', 'product of', 'ratio', 'fraction', 'perimeter', 'meters', 'equation', 'solve for x', 'value of x', 'nearest thousands', 'divisible by', 'folders in', 'clerk inspects']):
        cat_math.append(it)
        continue

    # Verbal
    if 'closest in meaning' in txt or 'synonym' in txt or 'antonym' in txt or 'means' in txt:
        cat_verbal_vocab.append(it)
    elif 'read the passage' in txt or 'selection' in txt or 'according to the passage' in txt or len(qtext) > 180:
        cat_verbal_reading.append(it)
    else:
        cat_verbal_grammar.append(it)

print(f"Classification counts:")
print(f"  Analogy: {len(cat_analogy)}")
print(f"  Inductive: {len(cat_inductive)}")
print(f"  Filing: {len(cat_filing)}")
print(f"  Constitution: {len(cat_constitution)}")
print(f"  RA 6713: {len(cat_ra6713)}")
print(f"  Environment: {len(cat_environment)}")
print(f"  Math: {len(cat_math)}")
print(f"  Verbal Vocab: {len(cat_verbal_vocab)}")
print(f"  Verbal Reading: {len(cat_verbal_reading)}")
print(f"  Verbal Grammar: {len(cat_verbal_grammar)}")
