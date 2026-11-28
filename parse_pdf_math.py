import re
import json

with open("math_extracted_raw.txt", "r", encoding="utf-8") as f:
    text = f.read()

# Normalize spacing
text = re.sub(r'P\s*a\s*g\s*e\s*\|\s*\d+', '', text)
text = re.sub(r'MATHEMATICS\s+Word Problems and Operations', '', text)
text = re.sub(r'Directions\s*:Analyzeandsolveeachproblemcarefully\.\s*Choose the correct answer\.', '', text)

# Split by question number
raw_chunks = re.split(r'(?<=\s)(?=\d+\.\s+)', text)

parsed_math = []
for chunk in raw_chunks:
    chunk = chunk.strip()
    if not chunk:
        continue
    m = re.match(r'^(\d+)\.\s*(.*?)(?=\s+[a-d]\.|\Z)', chunk, re.DOTALL)
    if not m:
        continue
    qnum = int(m.group(1))
    qtext = m.group(2).strip()
    
    # Extract choices a, b, c, d
    # Match pattern: a. ... b. ... c. ... d. ...
    c_matches = list(re.finditer(r'([a-d])\.\s*(.*?)(?=\s+[a-d]\.|\Z)', chunk, re.DOTALL))
    choices = []
    correct_text = ""
    for cm in c_matches:
        let = cm.group(1)
        ctext = cm.group(2).strip()
        is_red = '[CORRECT_RED]' in ctext
        clean_c = ctext.replace('[CORRECT_RED]', '').strip()
        choices.append(clean_c)
        if is_red:
            correct_text = clean_c
            
    if len(choices) >= 2 and len(qtext) > 5:
        # Clean qtext
        clean_q = qtext.replace('[CORRECT_RED]', '').strip()
        parsed_math.append({
            "num": qnum,
            "question": clean_q,
            "choices": choices[:4],
            "correct": correct_text or choices[0]
        })

print(f"Parsed {len(parsed_math)} math items.")
with open("parsed_pdf_math.json", "w", encoding="utf-8") as f:
    json.dump(parsed_math, f, indent=2, ensure_ascii=False)
print("Saved to parsed_pdf_math.json")
