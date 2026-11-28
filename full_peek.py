"""
Full extraction script for both DOCX files.
Peeks at ALL paragraphs to find section headers and answer keys.
"""
import docx
import re

MASTER_DOCX = r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795334513969_807e5c62.docx"
CSE2027_DOCX = r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795334513969_6178bb3a.docx"

def get_all_paragraphs(path):
    doc = docx.Document(path)
    return [p.text.strip() for p in doc.paragraphs if p.text.strip()]

print("=== MASTER EDITION: All paragraphs ===")
master = get_all_paragraphs(MASTER_DOCX)
print(f"Total: {len(master)}")
for i, p in enumerate(master):
    print(f"[{i+1:3d}] {p[:160]}")

print("\n\n=== CSE 2027 180 items: Last 200 paragraphs ===")
cse2027 = get_all_paragraphs(CSE2027_DOCX)
print(f"Total: {len(cse2027)}")
# Print section headers and answer key area
for i, p in enumerate(cse2027):
    if any(kw in p.upper() for kw in ['SECTION', 'ANSWER KEY', 'ANSWER', 'KEY', 'NUMERICAL', 'VERBAL', 'ANALYTICAL', 'GENERAL', 'CLERICAL']):
        print(f"[{i+1:3d}] *** {p[:160]}")
    elif i >= len(cse2027) - 50:
        print(f"[{i+1:3d}] {p[:160]}")
