import fitz

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")
page = doc[4] # page 5

text_dict = page.get_text("dict")
for b_idx, b in enumerate(text_dict["blocks"]):
    if "lines" in b:
        for l in b["lines"]:
            line_txt = "".join(s["text"] for s in l["spans"])
            is_red = any((s["color"] >> 16) & 255 > 150 and (s["color"] & 255) < 80 for s in l["spans"])
            print(f"b{b_idx} [{l['bbox'][0]:.1f}, {l['bbox'][1]:.1f}, {l['bbox'][2]:.1f}, {l['bbox'][3]:.1f}] (red={is_red}): {repr(line_txt)}")
