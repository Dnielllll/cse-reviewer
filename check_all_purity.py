import json

with open('frontend/src/data/seedData.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

t_map = {t['id']: t for t in data['topics']}
s_map = {s['id']: s for s in data['subjects']}

for q in data['questions']:
    t = t_map.get(q['topic_id'])
    s = s_map.get(t['subject_id'])
    lid = s['level_id']
    if lid not in [5, 6]:
        continue
    qtext = q['question_text']
    txt = qtext.lower()
    
    # Check if Verbal has math
    if s['name'] == 'Verbal Ability':
        if any(w in txt for w in ['find the product', 'find the quotient', 'simplify:', '123 x 0.1', 'evaluate:']):
            print(f"[Math in Verbal Alert] ID {q['id']}: {qtext[:60]}")
            
    # Check if Analytical (Level 5) has non-analogy/non-inductive
    if s['name'] == 'Analytical Ability':
        if not ((' : ' in qtext) or (' || ' in qtext) or ('relationship' in txt) or any(c.isdigit() for c in qtext[:15]) or any(c.isupper() for c in qtext[:10])):
            print(f"[Non-Analytical in Analytical Alert] ID {q['id']}: {qtext[:60]}")

    # Check if Clerical (Level 6) has non-filing
    if s['name'] == 'Clerical Ability':
        if not ('arrange' in txt or 'alphabet' in txt or 'filing' in txt):
            print(f"[Non-Clerical in Clerical Alert] ID {q['id']}: {qtext[:60]}")

print("Purity check complete.")
