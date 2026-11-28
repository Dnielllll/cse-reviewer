import json

with open("pdf_2026_parsed_clean.json", "r", encoding="utf-8") as f:
    d = json.load(f)

for k, v in d.items():
    print(f"\n=== {k.upper()} ({len(v)}) ===")
    for it in v[:5]:
        print(f"  #{it['num']}: {it['question'][:75]} -> [{it['correct']}] {dict(it['choices']).get(it['correct'])}")
        print(f"       All choices: {it['choices']}")
