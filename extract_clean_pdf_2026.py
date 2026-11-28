import fitz
import re
import json

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

def get_clean_text_with_markers(start_p, end_p):
    out_lines = []
    for pno in range(start_p - 1, end_p):
        page = doc[pno]
        spans = []
        for b in page.get_text("dict")["blocks"]:
            if "lines" in b:
                for l in b["lines"]:
                    for s in l["spans"]:
                        txt = s["text"]
                        if not txt.strip():
                            continue
                        c = s["color"]
                        r = (c >> 16) & 255
                        g = (c >> 8) & 255
                        b_val = c & 255
                        is_red = (r > 150 and g < 80 and b_val < 80)
                        is_bold = bool(s["flags"] & 16)
                        is_italic = bool(s["flags"] & 2)
                        spans.append({
                            "x0": s["bbox"][0],
                            "y0": s["bbox"][1],
                            "text": txt,
                            "red": is_red,
                            "bi": is_bold and is_italic
                        })
        # Sort by y0 (2pt tolerance via clustering) then x0
        spans.sort(key=lambda s: (s["y0"], s["x0"]))
        lines_grouped = []
        for s in spans:
            if not lines_grouped or abs(s["y0"] - lines_grouped[-1][0]["y0"]) > 5.0:
                lines_grouped.append([s])
            else:
                lines_grouped[-1].append(s)
        for grp in lines_grouped:
            grp.sort(key=lambda s: s["x0"])
            parts = []
            for s in grp:
                t = s["text"].strip()
                if re.match(r'^P\s*a\s*g\s*e\s*\|?\s*\d*$', t):
                    continue
                if t.startswith('| ') and len(t) < 6:
                    continue
                if s["red"]:
                    t = f"<<RED:{t}>>"
                elif s["bi"]:
                    t = f"**{t}**"
                parts.append(t)
            line_str = " ".join(parts).strip()
            if line_str and not re.match(r'^P\s*a\s*g\s*e\s*\|\s*\d+$', line_str):
                out_lines.append(line_str)
    return "\n".join(out_lines)

def clean_markers(s):
    s = re.sub(r'<<RED:(.*?)>>', r'\1', s)
    s = re.sub(r'\*\*(.*?)\*\*', r'\1', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s

def has_red_content(raw):
    segs = re.findall(r'<<RED:(.*?)>>', raw)
    return any(clean_markers(seg).strip() not in ['', '.', 'a.', 'b.', 'c.', 'd.', 'e.'] for seg in segs)

def parse_mcq_section(start_p, end_p, stop_before=None, allow_e=False):
    txt = get_clean_text_with_markers(start_p, end_p)
    if stop_before:
        idx = txt.find(stop_before)
        if idx != -1:
            txt = txt[:idx]
    # Remove section titles & directions lines
    lines = []
    for l in txt.split('\n'):
        if re.match(r'^\*{0,2}(Directions|P a g e)', l, re.I):
            continue
        lines.append(l)
    joined = "\n".join(lines)
    blocks = re.split(r'\n(?=\d+\.\s+)', '\n' + joined)
    results = []
    letters_re = r'[a-e]' if allow_e else r'[a-d]'
    for b in blocks:
        b = b.strip()
        m = re.match(r'^(\d+)\.\s+(.*)', b, re.DOTALL)
        if not m:
            continue
        qnum = int(m.group(1))
        body = m.group(2).strip()
        first_a = re.search(r'(?:^|\n|\s)(?:<<RED:)?a\.(?:>>)?\s', body)
        if not first_a:
            continue
        qtext_raw = body[:first_a.start()].strip()
        c_raw = body[first_a.start():].strip()
        c_splits = re.split(rf'(?:^|\s)(?=(?:<<RED:)?{letters_re}\.(?:>>)?\s)', ' ' + c_raw)
        ch_list = []
        corr = None
        for cs in c_splits:
            cs = cs.strip()
            if not cs:
                continue
            cm = re.match(rf'^(?:<<RED:)?({letters_re})\.(?:>>)?\s*(.*)', cs, re.DOTALL)
            if not cm:
                continue
            let = cm.group(1).upper()
            val_raw = cm.group(2).strip()
            if has_red_content(val_raw):
                corr = let
            val_clean = clean_markers(val_raw)
            # Clean spaced-out letters like "i ndi ffere nt" only if broken? Keep normal words
            ch_list.append((let, val_clean))
        qtext_clean = re.sub(r'<<RED:(.*?)>>', r'\1', qtext_raw)
        qtext_clean = re.sub(r'\s+', ' ', qtext_clean).strip()
        # Reject items with empty choices or missing answer
        if len(ch_list) >= 4 and corr and all(len(v) > 0 for _, v in ch_list):
            results.append({
                'num': qnum,
                'question': qtext_clean,
                'choices': ch_list,
                'correct': corr
            })
    return results

const_items = parse_mcq_section(138, 143, stop_before="Inductive Reasoning")
inductive_items = parse_mcq_section(144, 152, stop_before="Abstract Reasoning")
alpha_items = parse_mcq_section(26, 33)
syn_items = parse_mcq_section(34, 41)
ant_items = parse_mcq_section(42, 49)
single_analogy = parse_mcq_section(50, 57)
double_analogy = parse_mcq_section(58, 65)
usage_items = parse_mcq_section(76, 83)

print(f"Constitution: {len(const_items)}")
print(f"Inductive: {len(inductive_items)}")
print(f"Alphabetizing: {len(alpha_items)}")
print(f"Synonyms: {len(syn_items)}")
print(f"Antonyms: {len(ant_items)}")
print(f"Single Analogy: {len(single_analogy)}")
print(f"Double Analogy: {len(double_analogy)}")
print(f"Correct Usage: {len(usage_items)}")

with open("pdf_2026_parsed_clean.json", "w", encoding="utf-8") as f:
    json.dump({
        "constitution": const_items,
        "inductive": inductive_items,
        "alphabetizing": alpha_items,
        "synonyms": syn_items,
        "antonyms": ant_items,
        "single_analogy": single_analogy,
        "double_analogy": double_analogy,
        "correct_usage": usage_items
    }, f, indent=2, ensure_ascii=False)
