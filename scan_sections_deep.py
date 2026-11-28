import fitz
import re

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

for pno in range(len(doc)):
    text = doc[pno].get_text()
    for line in text.split("\n"):
        l = line.strip()
        if re.search(r"^(MATHEMATICS|Word Problems|Data Sufficiency|Clerical|Alphabetizing|Synonyms|Antonyms|Single-Word Analogy|Double-Word Analogy|Identifying Errors|Paragraph Development|Correct Usage|Reading Comprehension|Kasingkahulugan|Kasalungat|Kawikaan|Wastong Gamit|Pagkilala sa Mali|Pag-unawa sa Binasa|Pagtatalata|Constitution|Inductive Reasoning|Abstract Reasoning)", l, re.IGNORECASE):
            print(f"Page {pno+1}: {l}")
