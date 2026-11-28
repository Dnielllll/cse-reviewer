import json
import re

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

questions = data['questions']
choices = data['choices']
topics = data['topics']
subjects = data['subjects']
levels = data['levels']

# Build lookup maps
topic_map = {t['id']: t for t in topics}
subject_map = {s['id']: s for s in subjects}
level_map = {l['id']: l for l in levels}

# Build choices by question
choices_by_q = {}
for c in choices:
    qid = c['question_id']
    if qid not in choices_by_q:
        choices_by_q[qid] = []
    choices_by_q[qid].append(c)

# =============================================================
# 1. DIAGNOSE: Find questions in wrong subject
# =============================================================
print("=== SUBJECT-TOPIC MAPPING ===")
for s in subjects:
    s_topics = [t for t in topics if t['subject_id'] == s['id']]
    tids = [t['id'] for t in s_topics]
    q_count = len([q for q in questions if q['topic_id'] in tids])
    lv = level_map.get(s['level_id'], {})
    print(f"Sub {s['id']} [{s['name']}] level={s['level_id']} ({lv.get('name','')}) topics={tids} Qs={q_count}")

print()

# =============================================================
# 2. DIAGNOSE: Find math questions in verbal topics
# =============================================================
# Verbal topics for all reviewers
verbal_subjects = [s for s in subjects if 'Verbal' in s['name']]
verbal_topic_ids = []
for vs in verbal_subjects:
    for t in topics:
        if t['subject_id'] == vs['id']:
            verbal_topic_ids.append(t['id'])

print(f"Verbal topic IDs: {verbal_topic_ids}")

math_patterns = [
    r'\d+,\d{3}.*(?:increase|decrease|percent|%)',
    r'(?:salary|wage|pay).*\$?\d',
    r'\d+\s*(?:km|mph|kph)',
    r'(?:compute|calculate|find)\s+the\s+(?:area|perimeter|volume|sum|product|difference)',
    r'(?:ratio|proportion)\s+of\s+\d',
    r'worker.*(?:rate|day|hour)',
    r'(?:arithmetic|geometric)\s+sequence',
    r'What\s+is\s+\d+%',
    r'increases\s+by\s+\d+\.?\d*%',
]

math_in_verbal = []
for q in questions:
    if q['topic_id'] in verbal_topic_ids:
        for pat in math_patterns:
            if re.search(pat, q['question_text'], re.IGNORECASE):
                math_in_verbal.append(q)
                break

print(f"\nMath questions found in verbal topics: {len(math_in_verbal)}")
for q in math_in_verbal[:20]:
    t = topic_map.get(q['topic_id'], {})
    print(f"  QID={q['id']} topic={q['topic_id']} ({t.get('name','')}) subj={t.get('subject_id','')}: {q['question_text'][:100]}")

# =============================================================
# 3. DIAGNOSE: Find reading passage bleeding into choices
# =============================================================
print("\n=== CHOICES WITH READING PASSAGE TEXT (>120 chars) ===")
long_choices = []
for c in choices:
    if len(c.get('choice_text', '')) > 120:
        long_choices.append(c)

print(f"Total choices with >120 chars: {len(long_choices)}")
for c in long_choices[:10]:
    q = next((x for x in questions if x['id'] == c['question_id']), {})
    print(f"  ChoiceID={c['id']} QID={c['question_id']} topic={q.get('topic_id','?')}: {c['choice_text'][:200]}")

# =============================================================
# 4. DIAGNOSE: Generic explanations
# =============================================================
generic_patterns = {
    'analogy': 'Word analogy drill from Master Reviewer.',
    'clerical': 'Alphabetical filing and clerical ordering drill.',
    'vocabulary': 'Vocabulary and word meaning drill from Master Reviewer.',
    'sentence_completion': 'Sentence completion and correct usage drill.',
    'paragraph_org': 'Paragraph development and organization drill.',
    'error_recognition': 'Sentence error identification drill from Master Reviewer.',
    'reading_comprehension': 'Reading comprehension question based on official passage.',
    'general_info': 'General Information drill from Master Reviewer.',
    'grammar': 'Grammar and sentence structure drill from Master Reviewer.',
    'numerical': 'Numerical ability question from Master Reviewer.',
    'clerical2': 'Clerical ability question from Master Reviewer.',
}

print("\n=== GENERIC EXPLANATION COUNTS ===")
for key, pattern in generic_patterns.items():
    count = len([q for q in questions if q.get('explanation', '') == pattern])
    print(f"  '{pattern[:60]}': {count} questions")

total_generic = len([q for q in questions if any(q.get('explanation', '') == p for p in generic_patterns.values())])
print(f"\nTotal questions with generic explanations: {total_generic} / {len(questions)}")
