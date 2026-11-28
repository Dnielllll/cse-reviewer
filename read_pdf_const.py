import fitz

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

# Read pages 138 to 143 (0-indexed 137 to 142)
for pno in range(137, 143):
    page = doc[pno]
    print(f"\n==================== Page {pno+1} ====================")
    blocks = page.get_text("blocks")
    blocks_sorted = sorted(blocks, key=lambda b: (b[1], b[0]))
    for b in blocks_sorted:
        t = b[4].strip()
        if t and not t.startswith("P a g e"):
            print(t)
