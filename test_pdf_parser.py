import re
import json

def parse_standard_mcq(txt, allow_e=False):
    # Remove page headers
    txt = re.sub(r'=== PAGE \d+ ===\s*P a g e \| \d+', '', txt)
    lines = [l.strip() for l in txt.split('\n') if l.strip()]
    joined = '\n'.join(lines)
    
    # Split by question number at start of line
    blocks = re.split(r'\n(?=\d+\.\s+)', '\n' + joined)
    items = []
    choice_pat = r'(?:^|\s)(?:<<RED:)?([a-e])\.(?:>>)?\s*' if allow_e else r'(?:^|\s)(?:<<RED:)?([a-d])\.(?:>>)?\s*'
    
    for b in blocks:
        b = b.strip()
        m = re.match(r'^(\d+)\.\s+(.*)', b, re.DOTALL)
        if not m:
            continue
        qnum = int(m.group(1))
        body = m.group(2).strip()
        
        # Find choice markers
        # Wait: ensure a. b. c. d. are option markers
        matches = list(re.finditer(r'(?:^|\n|\s)(?:<<RED:)?([a-e])\.(?:>>)?\s*(.+?)(?=(?:\n|\s)(?:<<RED:)?[a-e]\.(?:>>)?\s|\Z)', body, re.DOTALL))
        # Filter to contiguous letters starting with 'a'
        # Better: find the first occurrence of 'a.' (or '<<RED:a.')
        first_a = re.search(r'(?:^|\n|\s)(?:<<RED:)?a\.(?:>>)?\s', body)
        if not first_a:
            continue
        qtext = body[:first_a.start()].strip()
        choices_part = body[first_a.start():].strip()
        
        # Extract each choice a, b, c, d (, e)
        c_splits = re.split(r'(?:^|\s)(?=(?:<<RED:)?[a-e]\.(?:>>)?\s)', ' ' + choices_part)
        parsed_choices = []
        correct_letter = None
        for cs in c_splits:
            cs = cs.strip()
            if not cs:
                continue
            cm = re.match(r'^(?:<<RED:)?([a-e])\.(?:>>)?\s*(.*)', cs, re.DOTALL)
            if not cm:
                continue
            let = cm.group(1).upper()
            raw_ctext = cm.group(2).strip()
            # Check if raw_ctext contains <<RED:...>> with actual text
            red_segs = re.findall(r'<<RED:(.*?)>>', raw_ctext)
            has_red_text = any(seg.strip() for seg in red_segs)
            clean_ctext = re.sub(r'<<RED:(.*?)>>', r'\1', raw_ctext)
            clean_ctext = re.sub(r'\*\*\*(.*?)\*\*\*', r'\1', clean_ctext)
            clean_ctext = re.sub(r'\s+', ' ', clean_ctext).strip()
            if has_red_text:
                correct_letter = let
            parsed_choices.append((let, clean_ctext))
            
        qtext_clean = re.sub(r'<<RED:(.*?)>>', r'\1', qtext)
        qtext_clean = re.sub(r'\*\*\*(.*?)\*\*\*', r'**\1**', qtext_clean)
        qtext_clean = re.sub(r'\s+', ' ', qtext_clean).strip()
        
        if len(parsed_choices) >= 4 and correct_letter and len(qtext_clean) > 2:
            items.append({
                'num': qnum,
                'question': qtext_clean,
                'choices': parsed_choices,
                'correct_letter': correct_letter
            })
    return items

for fname, label in [
    ('pdf_alpha.txt', 'Alphabetizing'),
    ('pdf_const_inductive.txt', 'Const+Inductive'),
    ('pdf_syn_ant.txt', 'Syn+Ant'),
    ('pdf_analogy.txt', 'Analogy'),
    ('pdf_errors_para_usage.txt', 'Usage+Para+Errors')
]:
    with open(fname, 'r', encoding='utf-8') as f:
        txt = f.read()
    res = parse_standard_mcq(txt, allow_e=True)
    print(f"{label:<20}: parsed {len(res)} clean items with red answers")
    if res:
        s = res[0]
        print(f"  Sample: {s['question'][:60]} | Ans: {s['correct_letter']} -> {dict(s['choices']).get(s['correct_letter'])}")
