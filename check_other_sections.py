import fitz

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

def print_page_text(pno):
    print(f"\n--- Page {pno} ---")
    lines = [l.strip() for l in doc[pno-1].get_text().split("\n") if l.strip()]
    for l in lines[:25]:
        print(l)

print_page_text(34) # Synonyms start
print_page_text(35)
print_page_text(50) # Single-Word Analogy start
print_page_text(51)
print_page_text(138) # Constitution start
print_page_text(139)
print_page_text(144) # Inductive start
