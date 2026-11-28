import re

with open("math_extracted_raw.txt", "r", encoding="utf-8") as f:
    text = f.read()

# Normalize spacing
text = re.sub(r'P\s*a\s*g\s*e\s*\|\s*\d+', '', text)
text = re.sub(r'MATHEMATICS\s+Word Problems and Operations', '', text)
text = re.sub(r'Directions\s*:Analyzeandsolveeachproblemcarefully\.\s*Choose the correct answer\.', '', text)

# Split by question number
blocks = re.split(r'\n(?=\d+\.\s+)', text)
print(f"Total blocks: {len(blocks)}")

for idx, b in enumerate(blocks[:8]):
    print(f"=== BLOCK {idx} ===")
    print(b[:200])
