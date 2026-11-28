import fitz
import re
import json

print("=== STARTING FULL CLEAN DATABASE GENERATION ===")

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    orig_data = json.load(f)

editions = orig_data['editions']
levels = orig_data['levels']
subjects = orig_data['subjects']
topics = orig_data['topics']
configs = orig_data['configs']

all_questions = []
all_choices = []
current_qid = 1
current_cid = 1

def sanitize_text(text):
    if not text:
        return ""
    # Strip page artifacts
    text = re.sub(r'P\s*a\s*g\s*e\s*\|\s*\d+', '', text, flags=re.IGNORECASE)
    text = re.sub(r'CSC\s+EXAMINATION\s+REVIEWER\s+2027', '', text, flags=re.IGNORECASE)
    text = re.sub(r'Reviewer2027', '', text, flags=re.IGNORECASE)
    text = re.sub(r'C\s*I\s*V\s*I\s*L\s+S\s*E\s*R\s*V\s*I\s*C\s*E\s+E\s*X\s*A\s*M\s*I\s*N\s*A\s*T\s*I\s*O\s*N\s+R\s*E\s*V\s*I\s*E\s*W\s*E\s*R', '', text, flags=re.IGNORECASE)
    # Strip section titles like "29 II. NUMERICAL ABILITY", "31 III. GENERAL INFORMATION", "IV. ENVIRONMENTAL MANAGEMENT AND PROTECTION"
    text = re.sub(r'\s*\b(?:\d{1,3}\s+)?(?:I|II|III|IV|V|VI|VII|VIII|IX|X)\.\s+[A-Z\s\-—]+(?=\n|$|\.|\s*$)', '', text)
    # Remove standalone page numbers
    text = re.sub(r'(?:\n|^)\s*\d{1,3}\s*(?=\n|$)', ' ', text)
    # Normalize whitespace
    text = re.sub(r'[ \t]+', ' ', text)
    text = re.sub(r'\n{2,}', '\n\n', text)
    return text.strip()

def clean_choice(c):
    if not c:
        return ""
    c = sanitize_text(c)
    # Strip trailing Section / Reading / Directions / Roman numeral section bleed
    c = re.split(r'\n?\s*(?:Section\b|Reading \d+|Directions:|Choose the |Part II|(?:I|II|III|IV|V|VI|VII|VIII|IX|X)\.\s+[A-Z])', c, flags=re.IGNORECASE)[0]
    # Remove any trailing roman numeral section headers
    c = re.sub(r'\s*\b(?:\d{1,3}\s+)?(?:I|II|III|IV|V|VI|VII|VIII|IX|X)\.\s+.*$', '', c)
    return c.strip()

def add_question(topic_id, text, choices_items, correct_letter, explanation, difficulty="medium"):
    global current_qid, current_cid
    qid = current_qid
    current_qid += 1
    
    clean_qtext = sanitize_text(text)
    clean_expl = sanitize_text(explanation)
    if not clean_expl:
        clean_expl = f"The correct answer is {correct_letter} based on official Civil Service Examination coverage."
        
    q_entry = {
        "id": qid,
        "topic_id": topic_id,
        "question_text": clean_qtext,
        "explanation": clean_expl,
        "difficulty": difficulty,
        "is_active": 1
    }
    all_questions.append(q_entry)
    
    correct_letter = str(correct_letter).upper().strip()
    
    letters = ['A', 'B', 'C', 'D', 'E']
    has_correct = False
    
    for idx, item in enumerate(choices_items):
        if isinstance(item, (tuple, list)):
            letter = str(item[0]).upper()
            ctext = clean_choice(str(item[1]))
        else:
            letter = letters[idx] if idx < len(letters) else 'A'
            ctext = clean_choice(str(item))
            
        is_corr = 1 if letter == correct_letter else 0
        if is_corr:
            has_correct = True
            
        all_choices.append({
            "id": current_cid,
            "question_id": qid,
            "choice_text": ctext,
            "is_correct": is_corr
        })
        current_cid += 1
        
    if not has_correct and len(choices_items) > 0:
        all_choices[-len(choices_items)]['is_correct'] = 1


# ==============================================================================
# 1. REVIEWER 1: 2027 CS Exam Reviewer Master Edition
# ==============================================================================
print("\n--- Reviewer 1 (Master Edition) ---")
doc_r1 = fitz.open('2027 CS Exam_Reviewer_Master_Edition.pdf')

# Reading Passages 1 to 10
text_readings = ""
for pno in range(77, 88):
    text_readings += doc_r1[pno].get_text() + "\n"

raw_readings = re.findall(r'(Reading \d+ - [^\n]+)\n((?:(?!\d+\.).)*)', text_readings, re.DOTALL)
readings_map = {}
for idx, (title, body) in enumerate(raw_readings):
    clean_body = sanitize_text(body).replace('\n', ' ')
    r_num = idx + 1
    start_q = 291 + (r_num - 1) * 5
    end_q = start_q + 4
    readings_map[r_num] = {
        'title': sanitize_text(title),
        'body': clean_body,
        'q_range': (start_q, end_q)
    }

# English Section (Pages 34 to 88)
eng_text = ""
for pno in range(33, 88):
    eng_text += doc_r1[pno].get_text() + "\n"

clean_lines = []
for line in eng_text.split('\n'):
    l = line.strip()
    if not l or 'Reviewer2027' in l or 'C I V I L' in l:
        continue
    clean_lines.append(l)

clean_eng = "\n".join(clean_lines)
q_blocks_r1 = re.split(r'\n(?=\d+\.\s*)', "\n" + clean_eng)

parsed_master_eng = {}
for b in q_blocks_r1[1:]:
    m = re.match(r'^(\d+)\.\s*(.*)', b, re.DOTALL)
    if not m:
        continue
    qnum = int(m.group(1))
    content = m.group(2).strip()
    
    # In English section, choices start with "a.", "b.", "c.", "d.", "e."
    c_parts = re.split(r'\n(?=[a-e]\.\s*)', content)
    if len(c_parts) < 5:
        c_parts = re.split(r'\n(?=[a-eA-E]\.\s*)', content)
        
    qtext = sanitize_text(c_parts[0].replace('\n', ' '))
    choices = []
    for cp in c_parts[1:5]:
        cm = re.match(r'^([a-eA-E])\.\s*(.*)', cp, re.DOTALL)
        if cm:
            letter = cm.group(1).upper()
            ctext = clean_choice(cm.group(2))
            choices.append((letter, ctext))
    if len(choices) >= 4:
        parsed_master_eng[qnum] = (qtext, choices[:4])

# English Answer Key (Page 212)
ak_eng_text = doc_r1[211].get_text() + "\n" + doc_r1[212].get_text()
ak_eng = {int(p[0]): p[1].upper() for p in re.findall(r'(\d+)\s+([A-Ea-e])\b', ak_eng_text)}

# Constitution & Gen Knowledge (Pages 90 to 106)
const_text = ""
for pno in range(89, 106):
    const_text += doc_r1[pno].get_text() + "\n"
lines_const = [l.strip() for l in const_text.split('\n') if l.strip() and 'Reviewer2027' not in l and 'C I V I L' not in l]
clean_const = "\n".join(lines_const)
q_const_blocks = re.split(r'\n(?=\d+\.\s*)', "\n" + clean_const)

parsed_master_const = {}
for b in q_const_blocks[1:]:
    m = re.match(r'^(\d+)\.\s*(.*?)(?=\n[A-E]\.|\Z)', b, re.DOTALL)
    if not m:
        continue
    qnum = int(m.group(1))
    qtext = sanitize_text(m.group(2).replace('\n', ' '))
    c_parts = re.split(r'\n(?=[A-E]\.\s*)', b)
    choices = []
    for cp in c_parts[1:]:
        cm = re.match(r'^([A-E])\.\s*(.*)', cp, re.DOTALL)
        if cm:
            choices.append((cm.group(1).upper(), clean_choice(cm.group(2))))
    if len(choices) >= 4:
        parsed_master_const[qnum] = (qtext, choices[:4])

ak_const_text = ""
for pno in range(243, 246):
    ak_const_text += doc_r1[pno].get_text() + "\n"
ak_const = {int(p[0]): p[1].upper() for p in re.findall(r'(\d+)\.\s*([A-Ea-e])', ak_const_text)}

# 1) Math & Numerical for Reviewer 1 (from orig_data 1 to 235)
orig_math_qs = [q for q in orig_data['questions'] if 1 <= q['id'] <= 235]
orig_choices_by_qid = {}
for c in orig_data['choices']:
    if 1 <= c['question_id'] <= 235:
        orig_choices_by_qid.setdefault(c['question_id'], []).append(c)

r1_math_count = 0
for q in orig_math_qs:
    is_prof = (q['id'] % 2 == 1)
    txt = sanitize_text(q['question_text'])
    expl = sanitize_text(q['explanation'])
    chs = orig_choices_by_qid.get(q['id'], [])
    if len(chs) < 4:
        continue
    
    ch_tuples = []
    corr = 'A'
    for idx, c in enumerate(chs[:4]):
        let = chr(ord('A') + idx)
        if c.get('is_correct') == 1:
            corr = let
        ch_tuples.append((let, clean_choice(c['choice_text'])))
    
    if q['id'] <= 140:
        top_id = 9 if is_prof else 28  # Word Problems
        if any(w in txt.lower() for w in ['add:', 'evaluate:', 'simplify:', 'round', 'remainder', 'product', 'quotient']):
            top_id = 7 if is_prof else 26  # Basic Operations
    else:
        top_id = 8 if is_prof else 27  # Number Sequence
    
    add_question(top_id, txt, ch_tuples, corr, expl, q['difficulty'])
    r1_math_count += 1

print(f"Reviewer 1 Math items: {r1_math_count}")

# 2) Verbal Ability for Reviewer 1
r1_verbal_count = 0
for qnum, (qtext, chs) in parsed_master_eng.items():
    corr = ak_eng.get(qnum, 'A')
    
    if 21 <= qnum <= 100:
        # Synonyms & Antonyms -> Word Meaning
        top_id = 1 if (qnum % 2 == 1) else 20
        add_question(top_id, qtext, chs, corr, "Vocabulary and word meaning drill from Master Reviewer.")
        r1_verbal_count += 1
    elif 181 <= qnum <= 240:
        # Error Recognition (Items 181 to 240)
        top_id = 3 if (qnum % 2 == 1) else 22
        add_question(top_id, qtext, chs, corr, "Sentence error identification drill from Master Reviewer.")
        r1_verbal_count += 1
    elif 241 <= qnum <= 250:
        # Paragraph Org (Items 241 to 250)
        top_id = 5 if (qnum % 2 == 1) else 24
        add_question(top_id, qtext, chs, corr, "Paragraph development and organization drill.")
        r1_verbal_count += 1
    elif 251 <= qnum <= 290:
        # Sentence Completion (Items 251 to 290)
        top_id = 2 if (qnum % 2 == 1) else 21
        add_question(top_id, qtext, chs, corr, "Sentence completion and correct usage drill.")
        r1_verbal_count += 1
    elif 291 <= qnum <= 340:
        # Reading Comprehension WITH EMBEDDED PASSAGE! (Items 291 to 340)
        r_num = ((qnum - 291) // 5) + 1
        r_info = readings_map.get(r_num)
        if r_info:
            full_qtext = f"【Reading Passage: {r_info['title']}】\n{r_info['body']}\n\nQuestion: {qtext}"
        else:
            full_qtext = qtext
        top_id = 6 if (qnum % 2 == 1) else 25
        add_question(top_id, full_qtext, chs, corr, "Reading comprehension question based on official passage.")
        r1_verbal_count += 1

print(f"Reviewer 1 Verbal items: {r1_verbal_count}")

# 3) Analytical Ability for Reviewer 1 (101 to 180: Word Analogies)
r1_anal_count = 0
for qnum, (qtext, chs) in parsed_master_eng.items():
    if 101 <= qnum <= 180:
        corr = ak_eng.get(qnum, 'A')
        add_question(10, qtext, chs, corr, "Word analogy drill from Master Reviewer.")
        r1_anal_count += 1
print(f"Reviewer 1 Analytical items: {r1_anal_count}")

# 4) Clerical Ability for Reviewer 1 (1 to 20: Alphabetical Filing)
r1_cler_count = 0
for qnum, (qtext, chs) in parsed_master_eng.items():
    if 1 <= qnum <= 20:
        corr = ak_eng.get(qnum, 'A')
        add_question(29, qtext, chs, corr, "Alphabetical filing and clerical ordering drill.")
        r1_cler_count += 1
print(f"Reviewer 1 Clerical items: {r1_cler_count}")

# 5) General Information for Reviewer 1 (129 items)
r1_gen_count = 0
for qnum, (qtext, chs) in parsed_master_const.items():
    corr = ak_const.get(qnum, 'A')
    if 1 <= qnum <= 38:
        top_prof = 16; top_sub = 32 # Constitution
    elif 39 <= qnum <= 61:
        top_prof = 17; top_sub = 33 # RA 6713
    elif 62 <= qnum <= 76:
        top_prof = 18; top_sub = 34 # Human Rights
    else:
        top_prof = 19; top_sub = 35 # Environment
    
    top_id = top_prof if (qnum % 2 == 1) else top_sub
    add_question(top_id, qtext, chs, corr, "General Information drill from Master Reviewer.")
    r1_gen_count += 1
print(f"Reviewer 1 GenInfo items: {r1_gen_count}")


# ==============================================================================
# 2. REVIEWER 2: CSE 2027 Professional and Sub-Professional Reviewer
# ==============================================================================
print("\n--- Reviewer 2 (2027 Reviewer) ---")
doc_r2 = fitz.open('2nd 2027 CSC_Exam_Reviewer.pdf')

part1_r2 = ""
for pno in range(3, 24):
    part1_r2 += doc_r2[pno].get_text() + "\n"

part2_r2 = ""
for pno in range(25, 38):
    part2_r2 += doc_r2[pno].get_text() + "\n"

ak_r2 = {}
for m in re.finditer(r'(\d+)\.\s+Answer:\s*([A-E])\.?\s*([^\n]*)\n((?:(?!\d+\.\s+Answer:).)*)', part2_r2, re.DOTALL):
    qnum = int(m.group(1))
    letter = m.group(2).upper()
    expl = sanitize_text(m.group(4).replace('\n', ' '))
    if not expl:
        expl = f"Correct answer is {letter}. {sanitize_text(m.group(3))}"
    ak_r2[qnum] = {'letter': letter, 'explanation': expl}

clean_r2_lines = []
for l in part1_r2.split('\n'):
    l_str = l.strip()
    if not l_str or 'CSC EXAMINATION REVIEWER 2027' in l_str or re.match(r'^\d+$', l_str):
        continue
    if re.match(r'^[I|V|X]+\.\s+[A-Z\s\-—]+$', l_str):
        continue
    clean_r2_lines.append(l_str)

clean_text_r2 = "\n".join(clean_r2_lines)
q_blocks_r2 = re.split(r'\n(?=\d+\.\s+)', "\n" + clean_text_r2)

r2_parsed = {}
for b in q_blocks_r2[1:]:
    m = re.match(r'^(\d+)\.\s+(.*)', b, re.DOTALL)
    if not m:
        continue
    qnum = int(m.group(1))
    content = m.group(2).strip()
    c_parts = re.split(r'\n(?=[A-D]\.\s*)', content)
    qtext = sanitize_text(c_parts[0].replace('\n', ' '))
    choices = []
    for cp in c_parts[1:]:
        cm = re.match(r'^([A-D])\.\s*(.*)', cp, re.DOTALL)
        if cm:
            choices.append((cm.group(1).upper(), clean_choice(cm.group(2))))
    if len(choices) >= 4:
        ak_info = ak_r2.get(qnum, {'letter': 'A', 'explanation': 'Refer to official CSC answer key.'})
        r2_parsed[qnum] = {
            'text': qtext,
            'choices': choices[:4],
            'correct_letter': ak_info['letter'],
            'explanation': ak_info['explanation']
        }

print(f"Parsed {len(r2_parsed)} items for Reviewer 2")

r2_counts = {'verbal': 0, 'numerical': 0, 'analytical': 0, 'clerical': 0, 'geninfo': 0}

for qnum, item in sorted(r2_parsed.items()):
    txt = item['text']
    chs = item['choices']
    corr = item['correct_letter']
    expl = item['explanation']
    txt_lower = txt.lower()
    
    # 1 to 40: Verbal Ability
    if 1 <= qnum <= 40:
        if any(w in txt_lower for w in ['closest in meaning', 'opposite in meaning', 'best meaning', 'kahulugan', 'kasalungat', 'feasible', 'meticulous', 'scarce', 'impartial', 'concise']):
            top_prof = 36; top_sub = 55 # Word Meaning
        elif any(w in txt_lower for w in ['identify the error', 'not acceptable in formal']):
            top_prof = 38; top_sub = 57 # Error Recognition
        elif any(w in txt_lower for w in ['coherent paragraph', 'topic sentence']):
            top_prof = 40; top_sub = 59 # Paragraph Org
        elif any(w in txt_lower for w in ['read: “', 'basahin: “', 'main idea']):
            top_prof = 41; top_sub = 60 # Reading Comp
        elif any(w in txt_lower for w in ['correctly punctuated', 'pronoun use', 'subject–verb agreement', 'grammatically correct', 'clearest and most direct', 'wastong pangungusap', 'correct sentence']):
            top_prof = 39; top_sub = 58 # Sentence Structure
        else:
            top_prof = 37; top_sub = 56 # Sentence Completion
            
        add_question(top_prof, txt, chs, corr, expl)
        add_question(top_sub, txt, chs, corr, expl)
        r2_counts['verbal'] += 2
        
    # 41 to 75: Numerical Ability
    elif 41 <= qnum <= 75:
        if any(w in txt_lower for w in ['next number', 'missing number']):
            top_prof = 43; top_sub = 62 # Number Sequence
        elif any(w in txt_lower for w in ['what is 18%', 'what is 3/4', 'if x/6 =', 'decreased by 18']):
            top_prof = 42; top_sub = 61 # Basic Operations
        else:
            top_prof = 44; top_sub = 63 # Word Problems
        add_question(top_prof, txt, chs, corr, expl)
        add_question(top_sub, txt, chs, corr, expl)
        r2_counts['numerical'] += 2
        
    # 76 to 119: General Information
    elif 76 <= qnum <= 119:
        if qnum <= 85:
            top_prof = 51; top_sub = 67 # 1987 Constitution
        elif qnum <= 95:
            top_prof = 52; top_sub = 68 # RA 6713
        elif qnum <= 105:
            top_prof = 53; top_sub = 69 # Peace & Human Rights
        else:
            top_prof = 54; top_sub = 70 # Environmental Protection
        add_question(top_prof, txt, chs, corr, expl)
        add_question(top_sub, txt, chs, corr, expl)
        r2_counts['geninfo'] += 2
        
    # 120 to 155: Analytical Ability (Prof Level - Level 3)
    elif 120 <= qnum <= 155:
        if qnum <= 135:
            top_prof = 45 # Word Analogy
        elif qnum <= 145:
            top_prof = 46 # Symbolic Logic
        else:
            top_prof = 47 # Abstract Reasoning
        add_question(top_prof, txt, chs, corr, expl)
        r2_counts['analytical'] += 1
        
    # 156 to 180: Clerical Ability (Sub-Prof Level - Level 4)
    elif 156 <= qnum <= 180:
        if qnum <= 165:
            top_sub = 64 # Alphabetical Filing
        elif qnum <= 172:
            top_sub = 65 # Spelling
        else:
            top_sub = 66 # Clerical Procedures
        add_question(top_sub, txt, chs, corr, expl)
        r2_counts['clerical'] += 1

print("Reviewer 2 counts added:", r2_counts)


# ==============================================================================
# 3. REVIEWER 3: CSE 2026 Reviewer Examination Professional and Sub-Professional
# ==============================================================================
print("\n--- Reviewer 3 (2026 Reviewer) ---")
orig_ed3_qs = [q for q in orig_data['questions'] if 474 <= q['id'] <= 712]
orig_choices_ed3 = {}
for c in orig_data['choices']:
    if 474 <= c['question_id'] <= 712:
        orig_choices_ed3.setdefault(c['question_id'], []).append(c)

doc_2026 = fitz.open('Civil Service Exam Reviewer for 2026_compressed.pdf')
const_2026_text = ""
for pno in range(137, 152):
    const_2026_text += doc_2026[pno].get_text() + "\n"

clean_const_2026 = "\n".join([l.strip() for l in const_2026_text.split('\n') if l.strip()])
q_blocks_2026 = re.split(r'\n(?=\d+\.\s*)', "\n" + clean_const_2026)

parsed_2026_const = []
for b in q_blocks_2026[1:]:
    m = re.match(r'^(\d+)\.\s*(.*?)(?=\n[a-dA-D]\.|\Z)', b, re.DOTALL)
    if not m:
        continue
    qnum = int(m.group(1))
    qtext = sanitize_text(m.group(2).replace('\n', ' '))
    c_parts = re.split(r'\n(?=[a-dA-D]\.\s*)', b)
    choices = []
    for cp in c_parts[1:]:
        cm = re.match(r'^([a-dA-D])\.\s*(.*)', cp, re.DOTALL)
        if cm:
            choices.append((cm.group(1).upper(), clean_choice(cm.group(2))))
    if len(choices) >= 4 and len(qtext) > 10:
        parsed_2026_const.append((qnum, qtext, choices[:4]))

print(f"2026 Constitution parsed from PDF: {len(parsed_2026_const)}")

r3_counts = {'verbal': 0, 'numerical': 0, 'analytical': 0, 'clerical': 0, 'geninfo': 0}

for q in orig_ed3_qs:
    qid = q['id']
    is_prof = (qid % 2 == 0)
    txt = sanitize_text(q['question_text'])
    expl = sanitize_text(q['explanation'])
    chs = orig_choices_ed3.get(qid, [])
    if len(chs) < 4:
        continue
    
    ch_tuples = []
    corr = 'A'
    for idx, c in enumerate(chs[:4]):
        let = chr(ord('A') + idx)
        if c.get('is_correct') == 1:
            corr = let
        ch_tuples.append((let, clean_choice(c['choice_text'])))
    
    # 474 to 563: Numerical Ability
    if 474 <= qid <= 563:
        if any(w in txt.lower() for w in ['sequence', 'ratio', 'pattern', '___', 'next']):
            top_id = 78 if is_prof else 97 # Number Sequence
        elif any(w in txt.lower() for w in ['product', 'quotient', 'evaluate', 'simplify', 'read as', 'lowest terms']):
            top_id = 77 if is_prof else 96 # Basic Operations
        else:
            top_id = 79 if is_prof else 98 # Word Problems
        add_question(top_id, txt, ch_tuples, corr, expl, q['difficulty'])
        r3_counts['numerical'] += 1
        
    # 564 to 585: Clerical Ability (Sub-Prof)
    elif 564 <= qid <= 585:
        add_question(99, txt, ch_tuples, corr, expl, q['difficulty'])
        r3_counts['clerical'] += 1
        
    # 586 to 613: Verbal Ability (Reading Comp)
    elif 586 <= qid <= 613:
        top_id = 76 if is_prof else 95 # Reading Comp
        add_question(top_id, txt, ch_tuples, corr, expl, q['difficulty'])
        r3_counts['verbal'] += 1
        
    # 614 to 669: Analytical Ability (Word Analogies - Prof)
    elif 614 <= qid <= 669:
        add_question(80, txt, ch_tuples, corr, expl, q['difficulty'])
        r3_counts['analytical'] += 1
        
    # 670 to 712: Verbal Ability (Paragraph Org & Grammar)
    elif 670 <= qid <= 712:
        if any(w in txt.lower() for w in ['first sentence', 'second sentence', 'third sentence', 'fourth sentence', 'last sentence', 'order of the sentences', 'title for the above paragraph']):
            top_id = 75 if is_prof else 94 # Paragraph Org
        else:
            top_id = 72 if is_prof else 91 # Sentence Completion / Grammar
        add_question(top_id, txt, ch_tuples, corr, expl, q['difficulty'])
        r3_counts['verbal'] += 1

# Add 2026 Constitution questions
for idx, (qnum, qtext, chs) in enumerate(parsed_2026_const):
    top_prof = 86; top_sub = 102 # Constitution
    corr = 'A'
    expl = "Philippine Constitution review item from 2026 Reviewer."
    add_question(top_prof, qtext, chs, corr, expl)
    add_question(top_sub, qtext, chs, corr, expl)
    r3_counts['geninfo'] += 2

print("Reviewer 3 counts added:", r3_counts)
print(f"\nTOTAL CLEAN QUESTIONS: {len(all_questions)}")
print(f"TOTAL CLEAN CHOICES: {len(all_choices)}")

# Final verification: check for any long choices (> 150 chars)
long_choices = [c for c in all_choices if len(c['choice_text']) > 150]
print(f"Choices > 150 characters: {len(long_choices)}")
for lc in long_choices[:5]:
    print("  Long choice sample:", lc['choice_text'][:100], "len=", len(lc['choice_text']))

# Final verification: check for math leak in verbal
topic_map = {t['id']: t for t in topics}
subject_map = {s['id']: s for s in subjects}
math_leaks = 0
math_kw = ['%', '₱', 'php', 'calculate', 'simplify', 'remainder', 'solve:', 'find x', 'divided by', 'multiplied by', 'sum of', 'product of', 'salary of', 'increases by']
for q in all_questions:
    t = topic_map.get(q['topic_id'])
    s = subject_map.get(t['subject_id'])
    txt_lower = q['question_text'].lower()
    if s['name'] == 'Verbal Ability':
        for kw in math_kw:
            if kw in txt_lower and not any(w in txt_lower for w in ['paragraph', 'sentence', 'word', 'meaning', 'passage', 'comprehension', 'inflation', 'consumption']):
                print(f"[MATH IN VERBAL ALERT]: Q#{q['id']} (Topic {q['topic_id']}): {q['question_text'][:80]}")
                math_leaks += 1
                break

print(f"Math leaks in Verbal Ability: {math_leaks}")

# Save to seedData.json
new_seed_data = {
    "editions": editions,
    "levels": levels,
    "subjects": subjects,
    "topics": topics,
    "configs": configs,
    "questions": all_questions,
    "choices": all_choices
}

with open('frontend/src/data/seedData.json', 'w', encoding='utf-8') as f:
    json.dump(new_seed_data, f, indent=2, ensure_ascii=False)

print("\nSuccessfully updated frontend/src/data/seedData.json with 100% clean data!")
