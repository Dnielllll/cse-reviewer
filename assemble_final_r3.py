import json
from collections import Counter

from r3_data_verbal import VERBAL_QUESTIONS
from r3_data_numerical import NUMERICAL_QUESTIONS
from r3_data_analytical_clerical import ANALYTICAL_QUESTIONS, CLERICAL_QUESTIONS
from r3_data_geninfo import GENINFO_QUESTIONS

SEED_PATH = 'frontend/src/data/seedData.json'

with open(SEED_PATH, 'r', encoding='utf-8') as f:
    seed = json.load(f)

# Preserve Reviewer 1 (Level 1) and Reviewer 2 (Levels 3 & 4) untouched
# Remove all existing questions and choices belonging to Reviewer 3 (Levels 5 & 6)
r3_topic_ids = {t['id'] for t in seed['topics'] if t.get('level_id') in (5, 6)}
if not r3_topic_ids:
    # Fallback: determine via subjects
    r3_subject_ids = {s['id'] for s in seed['subjects'] if s.get('level_id') in (5, 6)}
    r3_topic_ids = {t['id'] for t in seed['topics'] if t.get('subject_id') in r3_subject_ids}

print(f"Found {len(r3_topic_ids)} Reviewer 3 topics: {sorted(r3_topic_ids)}")

preserved_questions = [q for q in seed['questions'] if q['topic_id'] not in r3_topic_ids]
preserved_q_ids = {q['id'] for q in preserved_questions}
preserved_choices = [c for c in seed['choices'] if c['question_id'] in preserved_q_ids]

next_q_id = max((q['id'] for q in preserved_questions), default=0) + 1
next_c_id = max((c['id'] for c in preserved_choices), default=0) + 1

# Topic mappings:
# Level 5 (Professional):
#   Verbal (Subject 17):
#     71: word_meaning, 72: sentence_completion, 73: error_recognition,
#     74: sentence_structure, 75: paragraph_organization, 76: reading_comprehension
#   Numerical (Subject 18):
#     77: basic_operations, 78: number_sequence, 79: word_problems
#   Analytical (Subject 19):
#     80: word_analogy, 81: symbolic_logic, 82: abstract_reasoning,
#     83: identifying_assumptions, 84: drawing_conclusions, 85: data_interpretation
#   General Information (Subject 20):
#     86: philippine_constitution, 87: ra_6713, 88: peace_human_rights, 89: environmental_management

# Level 6 (Sub-Professional):
#   Verbal (Subject 21):
#     90: word_meaning, 91: sentence_completion, 92: error_recognition,
#     93: sentence_structure, 94: paragraph_organization, 95: reading_comprehension
#   Numerical (Subject 22):
#     96: basic_operations, 97: number_sequence, 98: word_problems
#   Clerical (Subject 23):
#     99: alphabetical_filing, 100: spelling, 101: clerical_procedures
#   General Information (Subject 24):
#     102: philippine_constitution, 103: ra_6713, 104: peace_human_rights, 105: environmental_management

LEVEL5_MAP = {
    'word_meaning': 71,
    'sentence_completion': 72,
    'error_recognition': 73,
    'sentence_structure': 74,
    'paragraph_organization': 75,
    'paragraph_org': 75,
    'reading_comprehension': 76,
    'reading_comp': 76,
    'basic_operations': 77,
    'number_sequence': 78,
    'word_problems': 79,
    'word_analogy': 80,
    'symbolic_logic': 81,
    'abstract_reasoning': 82,
    'identifying_assumptions': 83,
    'drawing_conclusions': 84,
    'data_interpretation': 85,
    'philippine_constitution': 86,
    'ra_6713': 87,
    'peace_human_rights': 88,
    'environmental_management': 89,
    'environment': 89,
}

LEVEL6_MAP = {
    'word_meaning': 90,
    'sentence_completion': 91,
    'error_recognition': 92,
    'sentence_structure': 93,
    'paragraph_organization': 94,
    'paragraph_org': 94,
    'reading_comprehension': 95,
    'reading_comp': 95,
    'basic_operations': 96,
    'number_sequence': 97,
    'word_problems': 98,
    'alphabetical_filing': 99,
    'spelling': 100,
    'clerical_procedures': 101,
    'philippine_constitution': 102,
    'ra_6713': 103,
    'peace_human_rights': 104,
    'environmental_management': 105,
    'environment': 105,
}

new_questions = []
new_choices = []

def add_items(items, topic_map):
    global next_q_id, next_c_id
    for item in items:
        t_key = item['topic']
        if t_key not in topic_map:
            raise ValueError(f"Unknown topic key: {t_key}")
        tid = topic_map[t_key]
        choices = item['choices']
        ans = item['ans']
        assert len(choices) in (4, 5), f"Expected 4 or 5 choices for {item['q'][:40]}, got {len(choices)}"
        assert ans in choices, f"Answer '{ans}' not in choices {choices} for {item['q'][:40]}"
        assert len(set(choices)) == len(choices), f"Duplicate choices in {choices} for {item['q'][:40]}"
        assert item['expl'] and len(item['expl'].strip()) > 15, f"Missing/short explanation for {item['q'][:40]}"

        q_id = next_q_id
        next_q_id += 1
        new_questions.append({
            'id': q_id,
            'topic_id': tid,
            'question_text': item['q'],
            'explanation': item['expl'],
            'difficulty': 'medium',
        })
        for c_text in choices:
            new_choices.append({
                'id': next_c_id,
                'question_id': q_id,
                'choice_text': c_text,
                'is_correct': 1 if c_text == ans else 0,
            })
            next_c_id += 1

# Populate Level 5 (Professional)
add_items(VERBAL_QUESTIONS, LEVEL5_MAP)
add_items(NUMERICAL_QUESTIONS, LEVEL5_MAP)
add_items(ANALYTICAL_QUESTIONS, LEVEL5_MAP)
add_items(GENINFO_QUESTIONS, LEVEL5_MAP)

# Populate Level 6 (Sub-Professional)
add_items(VERBAL_QUESTIONS, LEVEL6_MAP)
add_items(NUMERICAL_QUESTIONS, LEVEL6_MAP)
add_items(CLERICAL_QUESTIONS, LEVEL6_MAP)
add_items(GENINFO_QUESTIONS, LEVEL6_MAP)

seed['questions'] = preserved_questions + new_questions
seed['choices'] = preserved_choices + new_choices

with open(SEED_PATH, 'w', encoding='utf-8') as f:
    json.dump(seed, f, indent=2, ensure_ascii=False)

print(f"Preserved questions: {len(preserved_questions)}")
print(f"Added Reviewer 3 questions: {len(new_questions)}")
print(f"Total questions in seedData.json: {len(seed['questions'])}")

# Validation
counts = Counter(q['topic_id'] for q in new_questions)
for tid in sorted(r3_topic_ids):
    print(f"  Topic {tid}: {counts[tid]} questions")
    assert counts[tid] >= 6, f"Topic {tid} has fewer than 6 questions!"

forbidden_phrases = [
    "conforms to standard English grammar",
    "Solving step-by-step",
    "based on the 1987 Philippine Constitution",
    "Analyze the mathematical",
    "Identify the relationship between the first pair of words",
]
for q in new_questions:
    for phrase in forbidden_phrases:
        assert phrase not in q['explanation'], f"Forbidden generic phrase found in Q{q['id']}: {q['explanation']}"

print("All validation checks PASSED!")
