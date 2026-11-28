import json

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Check all subjects, topics, levels
print("=== LEVELS ===")
for lv in data['levels']:
    print(f"  Level {lv['id']}: {lv['name']} (reviewer_id={lv['reviewer_id']})")

print("\n=== SUBJECTS per reviewer ===")
for rv in data['reviewers']:
    subs = [s for s in data['subjects'] if any(lv['reviewer_id'] == rv['id'] for lv in data['levels'] if lv['id'] == s['level_id'])]
    print(f"Reviewer {rv['id']}: {rv['name'][:40]}")
    for s in subs:
        print(f"  Subject {s['id']}: {s['name']} (level_id={s['level_id']})")

# Check questions in reviewer 2 verbal topics (topics 36-41 and 55-60)
verbal_topic_ids = [36,37,38,39,40,41,55,56,57,58,59,60]
qs_in_verbal = [q for q in data['questions'] if q['topic_id'] in verbal_topic_ids]
print(f"\nTotal Qs in reviewer-2 verbal topics: {len(qs_in_verbal)}")

# Find math-like
math_kw = ['salary', 'percent', 'increases by', 'km/h', 'speed', 'rate per', 'compute the', 'calculate', 
           'sum of', 'product of', 'ratio', 'probability', 'integer', 'digit', 'fraction', '124,000', '7.5%',
           'What is 20%', 'What percent', 'how many', 'worker', 'distance', 'time and']
math_qs = [q for q in qs_in_verbal if any(kw.lower() in q['question_text'].lower() for kw in math_kw)]
print(f"Math-like Qs found in verbal topics: {len(math_qs)}")
for q in math_qs[:20]:
    print(f"  QID={q['id']} topic={q['topic_id']}: {q['question_text'][:130]}")

# Look for the exact salary question
print("\n=== Salary / 124000 questions ===")
for q in data['questions']:
    if '124' in q['question_text'] or '7.5%' in q['question_text']:
        print(f"  QID={q['id']} topic={q['topic_id']}: {q['question_text'][:130]}")

# Check reading comprehension questions with passage in choices
print("\n=== RC questions where choices have long text (>100 chars) ===")
rc_topic_ids = [6,21,41,60,76,95]  # all RC topics
rc_qs = [q for q in data['questions'] if q['topic_id'] in rc_topic_ids]
choices_with_passage = []
for q in rc_qs:
    q_choices = [c for c in data['choices'] if c['question_id'] == q['id']]
    for c in q_choices:
        if len(c['choice_text']) > 100:
            choices_with_passage.append((q['id'], c['id'], c['choice_text'][:200]))
print(f"RC choices with long text: {len(choices_with_passage)}")
for qid, cid, text in choices_with_passage[:10]:
    print(f"  QID={qid} ChoiceID={cid}: {text}")
