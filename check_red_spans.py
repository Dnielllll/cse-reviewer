import fitz

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")
page = doc[137] # page 138

for b in page.get_text("dict")["blocks"]:
    if "lines" in b:
        for l in b["lines"]:
            for s in l["spans"]:
                color = s["color"]
                r = (color >> 16) & 255
                g = (color >> 8) & 255
                b_val = color & 255
                is_red = r > 150 and g < 80 and b_val < 80
                if is_red:
                    print(f"RED SPAN at y={s['bbox'][1]:.1f}: {repr(s['text'])}")
