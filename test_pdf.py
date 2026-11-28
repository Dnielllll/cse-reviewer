import fitz

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")
print("Total pages:", len(doc))

for pno in range(3, 8):
    page = doc[pno]
    text_dict = page.get_text("dict")
    print(f"=== PAGE {pno+1} ===")
    for b in text_dict["blocks"]:
        if "lines" in b:
            for l in b["lines"]:
                line_str = ""
                for s in l["spans"]:
                    color = s["color"]
                    c_hex = f"#{color:06x}"
                    # check if red
                    r = (color >> 16) & 255
                    g = (color >> 8) & 255
                    b_val = color & 255
                    is_red = r > 150 and g < 80 and b_val < 80
                    flag_bold = bool(s["flags"] & 2)
                    mark = " [RED]" if is_red else ""
                    line_str += f"{s['text']}{mark} "
                if line_str.strip():
                    print(line_str)
