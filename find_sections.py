import fitz

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

# Let's search for headers in the pages to map every section and its page numbers
headers = []
for pno in range(len(doc)):
    text = doc[pno].get_text()
    lines = [line.strip() for line in text.split("\n") if line.strip()]
    first_few = " | ".join(lines[:4])
    # check for section title keywords
    keywords = [
        "MATHEMATICS", "Word Problems", "Data Sufficiency",
        "FILIPINO", "Kasingkahulugan", "Kasalungat", "Mga Kawikaan", "Wastong Gamit", "Pagkilala sa Mali", "Pag-unawa sa Binasa", "Pagtatalata",
        "ENGLISH", "Alphabetizing", "Synonyms", "Antonyms", "Single-Word Analogy", "Double-Word Analogy", "Identifying Errors", "Paragraph Development", "Correct Usage", "Reading Comprehension",
        "PHILIPPINE CONSTITUTION", "INDUCTIVE REASONING", "ABSTRACT REASONING"
    ]
    matched = [k for k in keywords if k.lower() in text.lower()[:300]]
    if matched:
        headers.append((pno + 1, matched, lines[:3]))

for h in headers[:40]:
    print(h)
