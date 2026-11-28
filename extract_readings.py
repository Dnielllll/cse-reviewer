import fitz
import re

doc = fitz.open('2027 CS Exam_Reviewer_Master_Edition.pdf')

text_78_88 = ""
for pno in range(77, 88):
    text_78_88 += doc[pno].get_text() + "\n"

# Find all "Reading X - <Title>\n<Passage text>\n(?=\d+\.)"
readings = re.findall(r'(Reading \d+ - [^\n]+)\n((?:(?!\d+\.).)*)', text_78_88, re.DOTALL)
print(f"Found {len(readings)} readings:")
for title, body in readings:
    clean_body = body.replace('\n', ' ').strip()
    print(f"\n=== {title} ===")
    print(clean_body[:150] + "...")
