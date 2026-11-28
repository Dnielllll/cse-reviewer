import fitz
import re

doc = fitz.open(r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795358923083_b5397ae7.pdf")

# Let's inspect math questions from pages 4 to 20
math_text = ""
for pno in range(3, 20):
    math_text += doc[pno].get_text() + "\n"

# Clean text
lines = [l.strip() for l in math_text.split('\n') if l.strip()]
full_txt = "\n".join(lines)

# Split by question number pattern: "\n1. ", "\n2. ", ...
q_blocks = re.split(r'\n(?=\d+\.\s+)', "\n" + full_txt)
print(f"Total math question blocks extracted: {len(q_blocks) - 1}")

for b in q_blocks[1:6]:
    print("--------------------------------------------------")
    print(b[:150])
