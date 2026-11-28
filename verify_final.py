import json

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

t_map = {t['id']: t for t in data['topics']}
s_map = {s['id']: s for s in data['subjects']}

subjs_by_level = {}
for q in data['questions']:
    t = t_map.get(q['topic_id'])
    s = s_map.get(t['subject_id'])
    lid = s['level_id']
    if lid in [5, 6]:
        key = (lid, s['name'], t['name'])
        subjs_by_level[key] = subjs_by_level.get(key, 0) + 1

print("=== REVIEWER 3 (LEVELS 5 & 6) BREAKDOWN ===")
for (lid, sname, tname), count in sorted(subjs_by_level.items()):
    lvl_str = "Professional (Level 5)" if lid == 5 else "Sub-Professional (Level 6)"
    print(f"[{lvl_str}] {sname:<20} -> {tname:<32}: {count:3d} items")

# Check for generic templates
questions = data['questions']
bad_analogy = [q for q in questions if 'Identify the relationship between the first pair of words' in q['explanation']]
bad_const = [q for q in questions if 'review item from 2026 Reviewer' in q['explanation']]

print(f"\nRemaining generic analogy templates: {len(bad_analogy)}")
print(f"Remaining generic constitution templates: {len(bad_const)}")

# Sample explanations from different areas in R3
print("\n=== SAMPLE EXPLANATIONS FROM REVIEWER 3 ===")
analogy_sample = next((q for q in questions if q['topic_id'] == 80), None)
if analogy_sample:
    print(f"\n[Word Analogy Sample]")
    print(f"Q: {analogy_sample['question_text']}")
    print(f"Expl: {analogy_sample['explanation']}")

const_sample = next((q for q in questions if q['topic_id'] == 86), None)
if const_sample:
    print(f"\n[Constitution Sample]")
    print(f"Q: {const_sample['question_text']}")
    print(f"Expl: {const_sample['explanation']}")

filing_sample = next((q for q in questions if q['topic_id'] == 99), None)
if filing_sample:
    print(f"\n[Alphabetical Filing Sample]")
    print(f"Q: {filing_sample['question_text']}")
    print(f"Expl: {filing_sample['explanation']}")

math_sample = next((q for q in questions if q['topic_id'] == 79), None)
if math_sample:
    print(f"\n[Math Word Problem Sample]")
    print(f"Q: {math_sample['question_text']}")
    print(f"Expl: {math_sample['explanation']}")
