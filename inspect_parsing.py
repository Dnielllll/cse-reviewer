import fitz
import re

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

def inspect_section(start_page, end_page, title):
    print(f"\n==================== {title} (Pages {start_page}-{end_page}) ====================")
    for pno in range(start_page - 1, min(start_page + 1, end_page)):
        page = doc[pno]
        print(f"--- Page {pno+1} ---")
        blocks = page.get_text("blocks")
        for b in blocks[:8]:
            text = b[4].strip()
            if text:
                print(f"[{b[0]:.1f}, {b[1]:.1f}] {repr(text[:80])}")

inspect_section(4, 20, "Math Word Problems")
inspect_section(21, 25, "Data Sufficiency")
inspect_section(26, 33, "Alphabetizing")
inspect_section(34, 41, "Synonyms")
inspect_section(50, 57, "Single-Word Analogy")
inspect_section(66, 72, "Identifying Errors")
inspect_section(100, 105, "Kasingkahulugan")
inspect_section(138, 142, "Constitution")
inspect_section(143, 152, "Inductive Reasoning")
