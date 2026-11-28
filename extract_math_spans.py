import fitz
import re
import json

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

# Extract text with red marks from pages 4 to 20 (0-indexed 3 to 19)
math_items = []

for pno in range(3, 20):
    page = doc[pno]
    text_dict = page.get_text("dict")
    # collect spans
    spans = []
    for b in text_dict["blocks"]:
        if "lines" in b:
            for l in b["lines"]:
                for s in l["spans"]:
                    c = s["color"]
                    r = (c >> 16) & 255
                    g = (c >> 8) & 255
                    b_val = c & 255
                    is_red = (r > 150 and g < 80 and b_val < 80)
                    spans.append({
                        "bbox": s["bbox"],
                        "text": s["text"],
                        "is_red": is_red
                    })
    # sort spans by y0 then x0
    spans.sort(key=lambda s: (round(s["bbox"][1] / 6) * 6, s["bbox"][0]))
    page_txt = ""
    for s in spans:
        red_mark = " [CORRECT_RED] " if s["is_red"] else " "
        page_txt += s["text"] + red_mark
    math_items.append(page_txt)

full_math = "\n".join(math_items)
print("Extracted math text length:", len(full_math))
with open("math_extracted_raw.txt", "w", encoding="utf-8") as f:
    f.write(full_math)
print("Saved to math_extracted_raw.txt")
