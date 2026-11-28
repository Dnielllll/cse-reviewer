import fitz

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")
page = doc[137] # page 138

blocks = page.get_text("blocks")
# sort by y0
blocks_sorted = sorted(blocks, key=lambda b: (b[1], b[0]))
for b in blocks_sorted:
    txt = b[4].strip()
    if txt and not txt.startswith("P a g e"):
        print(f"y={b[1]:.1f}: {repr(txt)}")
