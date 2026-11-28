import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    raw = json.load(f)

seen = set()
uniq = []
for r in raw:
    q = r['question'].strip()
    if q not in seen:
        seen.add(q)
        uniq.append(r)

with open('r3_unique_check.txt', 'w', encoding='utf-8') as f:
    for i, u in enumerate(uniq, 1):
        subj = u['subject']
        top = u['topic']
        q = u['question']
        ch = u['choices']
        corr = u['correct']
        expl = u['explanation']
        f.write(f"{i:3d}. [{subj} | {top}] {q}\n     Choices: {ch} | Corr: {corr}\n     OrigExpl: {expl}\n\n")

print(f"Wrote {len(uniq)} unique items to r3_unique_check.txt")
