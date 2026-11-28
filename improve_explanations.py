import json
import re

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

questions = data['questions']
choices = data['choices']
topics = data['topics']
subjects = data['subjects']

# Build lookup maps
topic_map = {t['id']: t for t in topics}
subject_map = {s['id']: s for s in subjects}

# Build choices by question
choices_by_q = {}
for c in choices:
    qid = c['question_id']
    if qid not in choices_by_q:
        choices_by_q[qid] = []
    choices_by_q[qid].append(c)

def get_correct_choice(q_id):
    cs = choices_by_q.get(q_id, [])
    for c in cs:
        if c.get('is_correct') == 1:
            return c.get('choice_text', '')
    return ''

def get_all_choices_text(q_id):
    cs = choices_by_q.get(q_id, [])
    return [c.get('choice_text', '') for c in cs]

# ============================================================
# IMPROVE EXPLANATIONS
# ============================================================

fixed_count = 0

for q in questions:
    expl = q.get('explanation', '')
    qtext = q.get('question_text', '')
    topic_id = q.get('topic_id')
    topic = topic_map.get(topic_id, {})
    topic_name = topic.get('name', '')
    correct = get_correct_choice(q['id'])
    all_choices = get_all_choices_text(q['id'])

    new_expl = None

    # ---- WORD ANALOGY ----
    if expl == 'Word analogy drill from Master Reviewer.':
        # Extract the analogy pair from question text
        # Pattern: "WORD1 : WORD2 ::"  or "WORD1 : WORD2 AS"
        m = re.search(r'([A-Z][A-Z\s\-]+)\s*:\s*([A-Z][A-Z\s\-]+)\s*::', qtext, re.IGNORECASE)
        if m:
            w1 = m.group(1).strip()
            w2 = m.group(2).strip()
            new_expl = (
                f"Word Analogy: Identify the relationship between '{w1}' and '{w2}', "
                f"then find the pair among the choices that best expresses the same relationship. "
                f"The correct answer is: {correct}."
            )
        else:
            new_expl = (
                f"Word Analogy: Identify the relationship between the first pair of words, "
                f"then select the choice that expresses the same relationship. "
                f"The correct answer is: {correct}."
            )

    # ---- ALPHABETICAL FILING / CLERICAL ----
    elif expl == 'Alphabetical filing and clerical ordering drill.':
        new_expl = (
            f"Alphabetical Filing: Names are arranged alphabetically letter by letter, "
            f"comparing surnames first, then given names. Disregard spaces, hyphens, and "
            f"punctuation when comparing. The correct answer is: {correct}."
        )

    # ---- VOCABULARY / WORD MEANING ----
    elif expl == 'Vocabulary and word meaning drill from Master Reviewer.':
        # Try to extract the target word
        m = re.search(r'"([^"]+)"|"([^"]+)"|([A-Z]{4,})\s+means', qtext)
        target_word = ''
        if m:
            target_word = (m.group(1) or m.group(2) or m.group(3) or '').strip()
        
        if target_word:
            new_expl = (
                f"Vocabulary: '{target_word}' is closest in meaning to '{correct}'. "
                f"This tests your knowledge of English word meanings as used in formal and professional contexts."
            )
        else:
            new_expl = (
                f"Vocabulary: The correct answer is '{correct}'. "
                f"This tests your knowledge of English word meanings, synonyms, and antonyms "
                f"as used in formal written and professional contexts."
            )

    # ---- SENTENCE COMPLETION ----
    elif expl == 'Sentence completion and correct usage drill.':
        new_expl = (
            f"Sentence Completion: Choose the word or phrase that best completes the sentence "
            f"grammatically and contextually. The correct answer is '{correct}', which fits the "
            f"sentence's meaning, grammar, and tone in formal English."
        )

    # ---- PARAGRAPH ORGANIZATION ----
    elif expl == 'Paragraph development and organization drill.':
        new_expl = (
            f"Paragraph Organization: Arrange the sentences in a logical sequence that creates "
            f"a coherent paragraph — beginning with a topic sentence, followed by supporting details, "
            f"and ending with a conclusion or transition. The correct order is: {correct}."
        )

    # ---- ERROR RECOGNITION ----
    elif expl == 'Sentence error identification drill from Master Reviewer.':
        part_map = {'Part A': 'A', 'Part B': 'B', 'Part C': 'C', 'Part D': 'D'}
        part_label = part_map.get(correct, correct)
        
        # Try to identify what kind of error
        grammar_hints = {
            'subject-verb': ['agree', 'agrees', 'is', 'are', 'was', 'were', 'has', 'have'],
            'pronoun': ['who', 'whom', 'their', 'his', 'her', 'its', 'they', 'them'],
            'verb tense': ['had', 'have', 'has', 'will', 'would', 'should'],
        }
        new_expl = (
            f"Error Recognition: {correct} contains a grammatical, spelling, or usage error "
            f"that is not acceptable in formal written English. "
            f"Examine each labeled part carefully for subject-verb agreement, pronoun usage, "
            f"verb tense, word choice, or punctuation errors."
        )

    # ---- READING COMPREHENSION ----
    elif expl == 'Reading comprehension question based on official passage.':
        new_expl = (
            f"Reading Comprehension: The answer is based on the information provided in the "
            f"reading passage. Re-read the relevant section carefully. "
            f"The correct answer is: {correct}."
        )

    # ---- GENERAL INFORMATION ----
    elif expl == 'General Information drill from Master Reviewer.':
        # Try to identify the topic from question text keywords
        qlow = qtext.lower()
        
        if any(kw in qlow for kw in ['constitution', 'article', 'section', 'republic act 7160', 'bill of rights', 'sovereignty', 'philippine', '1987']):
            new_expl = (
                f"Philippine Constitution (1987): {correct}. "
                f"The 1987 Philippine Constitution defines the fundamental law, rights of citizens, "
                f"structure of government, and powers of state institutions."
            )
        elif any(kw in qlow for kw in ['ra 6713', 'code of conduct', 'government employee', 'saln', 'public official', 'norms of conduct', 'eight norms']):
            new_expl = (
                f"RA 6713 (Code of Conduct and Ethical Standards): {correct}. "
                f"RA 6713 governs the conduct and ethical standards of public officials and employees, "
                f"including SALN filing, gift prohibitions, and norms of conduct."
            )
        elif any(kw in qlow for kw in ['human rights', 'udhr', 'universal declaration', 'right to', 'freedom of', 'civil right']):
            new_expl = (
                f"Human Rights: {correct}. "
                f"The Universal Declaration of Human Rights (UDHR, 1948) and Philippine laws "
                f"protect fundamental human rights and freedoms."
            )
        elif any(kw in qlow for kw in ['environment', 'ecological', 'pollution', 'solid waste', 'ra 9003', 'ra 8749', 'clean air', 'biodiversity', 'climate']):
            new_expl = (
                f"Environmental Protection: {correct}. "
                f"Philippine environmental laws (RA 9003 — Ecological Solid Waste Management, "
                f"RA 8749 — Clean Air Act) mandate waste management and pollution control standards."
            )
        elif any(kw in qlow for kw in ['rizal', 'bonifacio', 'aguinaldo', 'independence', 'revolution', 'colonial', 'spanish', 'american', 'historical']):
            new_expl = (
                f"Philippine History: {correct}. "
                f"Philippine history covers the colonial period, the revolution, independence, "
                f"and the development of the Philippine republic."
            )
        elif any(kw in qlow for kw in ['ra ', 'republic act', 'batas', 'law', 'statute', 'act no']):
            new_expl = (
                f"Philippine Laws and Governance: {correct}. "
                f"This question tests knowledge of key Philippine laws and their provisions "
                f"relevant to civil service and public administration."
            )
        else:
            new_expl = (
                f"General Information: {correct}. "
                f"This covers Philippine Constitution, laws (RA 6713, RA 9003), human rights, "
                f"environment, and Philippine history relevant to civil service examinations."
            )

    if new_expl:
        q['explanation'] = new_expl
        fixed_count += 1

print(f"Fixed {fixed_count} generic explanations.")

# Save updated data
with open('frontend/src/data/seedData.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, separators=(',', ':'))

print("seedData.json saved successfully.")

# Verify: count remaining generics
remaining = [q for q in data['questions'] if q.get('explanation','') in [
    'Word analogy drill from Master Reviewer.',
    'Alphabetical filing and clerical ordering drill.',
    'Vocabulary and word meaning drill from Master Reviewer.',
    'Sentence completion and correct usage drill.',
    'Paragraph development and organization drill.',
    'Sentence error identification drill from Master Reviewer.',
    'Reading comprehension question based on official passage.',
    'General Information drill from Master Reviewer.',
]]
print(f"Remaining generic explanations: {len(remaining)}")
