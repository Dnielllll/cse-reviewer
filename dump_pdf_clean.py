import fitz
import re

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

def dump_pages_sorted(start_p, end_p, out_file):
    with open(out_file, 'w', encoding='utf-8') as f:
        for pno in range(start_p - 1, end_p):
            page = doc[pno]
            f.write(f"\n=== PAGE {pno+1} ===\n")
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
                                "bold": is_bold,
                                "italic": is_italic
                            })
            # sort by y0 bucket (6pt) then x0
            spans.sort(key=lambda s: (round(s["y0"] / 5) * 5, s["x0"]))
            cur_y = None
            line = []
            for s in spans:
                yb = round(s["y0"] / 5) * 5
                if cur_y is None or abs(yb - cur_y) > 4:
                    if line:
                        f.write(" ".join(line) + "\n")
                    line = []
                    cur_y = yb
                t = s["text"].strip()
                if s["red"]:
                    t = f"<<RED:{t}>>"
                elif s["bold"] and s["italic"]:
                    t = f"***{t}***"
                line.append(t)
            if line:
                f.write(" ".join(line) + "\n")

dump_pages_sorted(34, 49, "pdf_syn_ant.txt")
dump_pages_sorted(50, 65, "pdf_analogy.txt")
dump_pages_sorted(66, 83, "pdf_errors_para_usage.txt")
dump_pages_sorted(84, 99, "pdf_reading.txt")
dump_pages_sorted(4, 25, "pdf_math_ds.txt")
dump_pages_sorted(26, 33, "pdf_alpha.txt")
dump_pages_sorted(138, 152, "pdf_const_inductive.txt")
print("Dumped all PDF sections cleanly.")
