import json

with open('r3_all_questions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

items.sort(key=lambda x: x['id'])

ranges = []
cur_start = items[0]['id']
cur_end = items[0]['id']
cur_top = items[0]['topic']
cur_subj = items[0]['subject']
cur_lvl = items[0]['level_id']
count = 1

for it in items[1:]:
    if it['topic'] == cur_top and it['subject'] == cur_subj and it['level_id'] == cur_lvl:
        cur_end = it['id']
        count += 1
    else:
        ranges.append((cur_start, cur_end, count, cur_lvl, cur_subj, cur_top))
        cur_start = it['id']
        cur_end = it['id']
        cur_top = it['topic']
        cur_subj = it['subject']
        cur_lvl = it['level_id']
        count = 1
ranges.append((cur_start, cur_end, count, cur_lvl, cur_subj, cur_top))

for r in ranges:
    print(f"IDs {r[0]:3d}-{r[1]:3d} ({r[2]:2d} qs) | Level {r[3]} | {r[4]:<22} | {r[5]}")
