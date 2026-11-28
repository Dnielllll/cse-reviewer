import os
import json

db_dir = r"C:\Projects\cse-reviewer\database"
with open(os.path.join(db_dir, "seed_data.json"), "r", encoding="utf-8") as f:
    data = json.load(f)

editions = data["editions"]
raw_questions = data["questions"]

# Let's create exam_levels explicitly per reviewer edition
# 3 reviewer editions x 2 levels (Professional & Sub-Professional) = 6 level records
new_levels = []
level_id = 1
level_map = {} # (edition_id, 'pro'|'sub') -> level_id

for ed in editions:
    pro_id = level_id
    new_levels.append({
        "id": pro_id,
        "reviewer_id": ed["id"],
        "name": "Professional Level",
        "description": "For 2nd-level government positions. Covers Verbal, Numerical, and Analytical Ability, plus General Information.",
        "is_active": 1
    })
    level_map[(ed["id"], "pro")] = pro_id
    level_id += 1

    sub_id = level_id
    new_levels.append({
        "id": sub_id,
        "reviewer_id": ed["id"],
        "name": "Sub-Professional Level",
        "description": "For 1st-level clerical and administrative positions. Covers Verbal, Numerical, and Clerical Ability, plus General Information.",
        "is_active": 1
    })
    level_map[(ed["id"], "sub")] = sub_id
    level_id += 1

# Now create subjects per level
# Professional gets Verbal, Numerical, Analytical, General Info
# Sub-Professional gets Verbal, Numerical, Clerical, General Info
new_subjects = []
subject_id = 1
subject_map = {} # (level_id, 'code') -> subject_id

base_subjects_pro = [
    {"code": "verbal", "name": "Verbal Ability", "desc": "Word Meaning, Sentence Completion, Error Recognition, and Reading Comprehension"},
    {"code": "numerical", "name": "Numerical Ability", "desc": "Basic Operations, Number Sequence, and Word Problems"},
    {"code": "analytical", "name": "Analytical Ability", "desc": "Word Analogy, Symbolic Logic, Assumptions, and Abstract Reasoning"},
    {"code": "general_info", "name": "General Information", "desc": "Philippine Constitution, RA 6713, Human Rights, Environmental Protection"}
]

base_subjects_sub = [
    {"code": "verbal", "name": "Verbal Ability", "desc": "Word Meaning, Sentence Completion, Error Recognition, and Reading Comprehension"},
    {"code": "numerical", "name": "Numerical Ability", "desc": "Basic Operations, Number Sequence, and Word Problems"},
    {"code": "clerical", "name": "Clerical Ability", "desc": "Alphabetical Filing, Spelling, and Office Procedures"},
    {"code": "general_info", "name": "General Information", "desc": "Philippine Constitution, RA 6713, Human Rights, Environmental Protection"}
]

for lvl in new_levels:
    is_pro = "Professional Level" in lvl["name"] and "Sub" not in lvl["name"]
    subj_list = base_subjects_pro if is_pro else base_subjects_sub
    for bs in subj_list:
        new_subjects.append({
            "id": subject_id,
            "level_id": lvl["id"],
            "name": bs["name"],
            "description": bs["desc"],
            "is_active": 1
        })
        subject_map[(lvl["id"], bs["code"])] = subject_id
        subject_id += 1

# Topics per subject
new_topics = []
topic_id = 1
topic_map = {} # (subject_id, topic_name) -> topic_id

for s in new_subjects:
    s_name = s["name"]
    t_names = []
    if s_name == "Verbal Ability":
        t_names = ["Word Meaning", "Sentence Completion", "Error Recognition", "Sentence Structure", "Paragraph Organization", "Reading Comprehension"]
    elif s_name == "Numerical Ability":
        t_names = ["Basic Operations", "Number Sequence", "Word Problems"]
    elif s_name == "Analytical Ability":
        t_names = ["Word Analogy", "Symbolic Logic", "Abstract Reasoning", "Identifying Assumptions", "Drawing Conclusions", "Data Interpretation"]
    elif s_name == "Clerical Ability":
        t_names = ["Alphabetical Filing", "Spelling", "Clerical Procedures"]
    elif s_name == "General Information":
        t_names = ["Philippine Constitution", "Republic Act No. 6713", "Peace and Human Rights", "Environmental Management and Protection"]

    for tn in t_names:
        new_topics.append({
            "id": topic_id,
            "subject_id": s["id"],
            "name": tn,
            "description": f"CSE review drills on {tn}",
            "is_active": 1
        })
        topic_map[(s["id"], tn)] = topic_id
        topic_id += 1

# Exam Configs: each (reviewer, level, subject) gets a config
new_configs = []
config_id = 1
for lvl in new_levels:
    subjs_for_lvl = [s for s in new_subjects if s["level_id"] == lvl["id"]]
    for s in subjs_for_lvl:
        new_configs.append({
            "id": config_id,
            "reviewer_id": lvl["reviewer_id"],
            "level_id": lvl["id"],
            "subject_id": s["id"],
            "total_questions": 20,
            "time_limit_minutes": 30,
            "passing_percentage": 70.00,
            "is_active": 1
        })
        config_id += 1

# Now remap questions and answer choices onto the new topics and subjects
remapped_questions = []
remapped_choices = []
q_counter = 1
choice_counter = 1

# Distribute questions across the reviewer editions and their respective levels/subjects
for q in raw_questions:
    ed_id = q["reviewer_edition_id"]
    # Determine if pro or sub
    subj_id_orig = q["subject_id"] # 1: Verbal, 2: Numerical, 3: Analytical, 4: Clerical, 5: GenInfo
    
    target_levels = []
    if subj_id_orig == 3: # Analytical -> Pro only
        target_levels = [level_map[(ed_id, "pro")]]
    elif subj_id_orig == 4: # Clerical -> Sub only
        target_levels = [level_map[(ed_id, "sub")]]
    else: # Both Pro and Sub
        target_levels = [level_map[(ed_id, "pro")], level_map[(ed_id, "sub")]]

    for target_lvl in target_levels:
        # Find matching subject for this level
        code_map = {1: "verbal", 2: "numerical", 3: "analytical", 4: "clerical", 5: "general_info"}
        sc = code_map[subj_id_orig]
        target_subj = subject_map.get((target_lvl, sc))
        if not target_subj:
            continue
        # Find matching topic in that subject
        topics_in_subj = [t for t in new_topics if t["subject_id"] == target_subj]
        target_topic = topics_in_subj[q["id"] % len(topics_in_subj)]["id"]

        new_q_id = q_counter
        q_counter += 1

        remapped_questions.append({
            "id": new_q_id,
            "topic_id": target_topic,
            "question_text": q["question_text"],
            "explanation": q["explanation"],
            "difficulty": "medium",
            "is_active": 1
        })

        for ch in q["choices"]:
            remapped_choices.append({
                "id": choice_counter,
                "question_id": new_q_id,
                "choice_text": ch["choice_text"],
                "is_correct": ch["is_correct"]
            })
            choice_counter += 1

print(f"Generated {len(new_levels)} levels, {len(new_subjects)} subjects, {len(new_topics)} topics, {len(new_configs)} configs")
print(f"Generated {len(remapped_questions)} questions and {len(remapped_choices)} choices")

sync_dataset = {
    "editions": editions,
    "levels": new_levels,
    "subjects": new_subjects,
    "topics": new_topics,
    "configs": new_configs,
    "questions": remapped_questions,
    "choices": remapped_choices,
    "admins": data["admins"]
}

with open(os.path.join(db_dir, "sync_dataset.json"), "w", encoding="utf-8") as f:
    json.dump(sync_dataset, f, indent=2, ensure_ascii=False)

print("Saved sync_dataset.json successfully.")
