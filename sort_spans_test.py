import fitz

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

for pno in [3, 4]:
    page = doc[pno]
    print(f"\n==================== Page {pno+1} ====================")
    spans = []
    text_dict = page.get_text("dict")
    for b in text_dict["blocks"]:
        if "lines" in b:
            for l in b["lines"]:
                for s in l["spans"]:
                    color = s["color"]
                    r = (color >> 16) & 255
                    g = (color >> 8) & 255
                    b_val = color & 255
                    is_red = r > 150 and g < 80 and b_val < 80
                    spans.append({
                        "bbox": s["bbox"],
                        "text": s["text"],
                        "flags": s["flags"],
                        "is_red": is_red,
                        "color": f"#{color:06x}"
                    })
    # Sort spans by y0 (with small tolerance) and then x0
    # Group spans into lines by similar y
    spans.sort(key=lambda s: (round(s["bbox"][1] / 6) * 6, s["bbox"][0]))
    
    current_y = None
    line_parts = []
    for s in spans:
        y_group = round(s["bbox"][1] / 6) * 6
        if current_y is None or abs(y_group - current_y) > 4:
            if line_parts:
                print("".join(line_parts))
            line_parts = []
            current_y = y_group
        red_str = f" [RED: {s['text']}]" if s["is_red"] else s["text"]
        line_parts.append(red_str + " ")
    if line_parts:
        print("".join(line_parts))
