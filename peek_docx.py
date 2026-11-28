"""
Peek at the structure of both DOCX files to understand formatting.
"""
import docx
import re

MASTER_DOCX = r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795334513969_807e5c62.docx"
CSE2027_DOCX = r"C:\Users\Daniel\.gemini\antigravity\brain\5c690dc0-61a1-4365-a169-fa0cb5d946bc\.user_uploaded\media_1795334513969_6178bb3a.docx"

def peek_docx(path, label, limit=120):
    print(f"\n{'='*60}")
    print(f"FILE: {label}")
    print(f"{'='*60}")
    doc = docx.Document(path)
    paragraphs = [p.text.strip() for p in doc.paragraphs if p.text.strip()]
    print(f"Total non-empty paragraphs: {len(paragraphs)}")
    print(f"\nFirst {limit} paragraphs:")
    for i, p in enumerate(paragraphs[:limit]):
        print(f"  [{i+1:3d}] {p[:120]}")
    return paragraphs

master_paras = peek_docx(MASTER_DOCX, "2027 CS EXAM REVIEWER MASTER EDITION")
cse2027_paras = peek_docx(CSE2027_DOCX, "CSE 2027 Professional and Sub-Professional 180 items")
