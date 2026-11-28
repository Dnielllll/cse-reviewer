import fitz
import re

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

print("=== PAGE 3 FULL TEXT ===")
print(doc[2].get_text())

# Let's inspect pages where headings appear
for i in range(len(doc)):
    txt = doc[i].get_text()
    lines = [l.strip() for l in txt.split("\n") if l.strip()]
    for l in lines[:5]:
        if any(w in l.upper() for w in [
            "MATHEMATICS", "OPERATIONS", "DATA SUFFICIENCY", "CLERICAL", "ALPHABETIZING",
            "SYNONYMS", "ANTONYMS", "ANALOGY", "IDENTIFYING ERRORS", "PARAGRAPH",
            "CORRECT USAGE", "READING COMPREHENSION", "KASINGKAHULUGAN", "KASALUNGAT",
            "KAWIKAAN", "WASTONG GAMIT", "PAGKILALA SA MALI", "PAG-UNAWA SA BINASA",
            "PAGTATALATA", "CONSTITUTION", "INDUCTIVE REASONING", "ABSTRACT REASONING"
        ]):
            print(f"Page {i+1}: {l}")
