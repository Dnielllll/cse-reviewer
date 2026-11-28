import fitz

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

# Inductive reasoning starts on page 143/144 to 152
print("=== Scanning Inductive Reasoning (pages 144 to 152) ===")
for pno in range(143, 153):
    page = doc[pno]
    print(f"\n--- Page {pno+1} ---")
    blocks = page.get_text("blocks")
    blocks_sorted = sorted(blocks, key=lambda b: (b[1], b[0]))
    for b in blocks_sorted:
        t = b[4].strip()
        if t and not t.startswith("P a g e") and not t.startswith("Directions"):
            # print first 120 chars
            print(t[:120].replace('\n', ' '))
