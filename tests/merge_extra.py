#!/usr/bin/env python3
"""Merge extra/*.json question additions into questions.json (v1.4.0)."""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = json.load(open(os.path.join(ROOT, "questions.json"), encoding="utf-8"))
by_id = {s["id"]: s for s in data["subjects"]}
errors = []

for g in range(1, 8):
    path = os.path.join(ROOT, "extra", f"extra-g{g}.json")
    if not os.path.exists(path):
        errors.append(f"missing {path}"); continue
    extra = json.load(open(path, encoding="utf-8"))
    for sid, payload in extra["subjects"].items():
        s = by_id.get(sid)
        if not s:
            errors.append(f"unknown subject {sid}"); continue
        existing_q = {q["q"] for q in s["questions"]}
        diffs = payload.get("existingDifficulty", [])
        for i, q in enumerate(s["questions"][:10]):
            if "difficulty" not in q:
                q["difficulty"] = diffs[i] if i < len(diffs) and diffs[i] in (1,2,3) else 1
                q.setdefault("scenario", False)
        added = 0
        for q in payload["new"]:
            if q["q"] in existing_q:
                errors.append(f"{sid} duplicate stem: {q['q'][:40]}"); continue
            existing_q.add(q["q"])
            s["questions"].append({
                "q": q["q"], "options": q["options"], "answer": q["answer"],
                "explain": q["explain"], "topic": q["topic"],
                "difficulty": q.get("difficulty", 1), "scenario": bool(q.get("scenario", False)),
            })
            added += 1
        print(sid, "added", added, "total", len(s["questions"]))

new_path = os.path.join(ROOT, "extra", "extra-new.json")
if os.path.exists(new_path):
    extra = json.load(open(new_path, encoding="utf-8"))
    for s in extra["subjects"]:
        if s["id"] in by_id:
            print(s["id"], "already present, skip"); continue
        s["topics"] = s.get("topics") or sorted({q["topic"] for q in s["questions"]})
        data["subjects"].append(s)
        by_id[s["id"]] = s
        print(s["id"], "new subject", len(s["questions"]))

for s in data["subjects"]:
    s["topics"] = sorted({q["topic"] for q in s["questions"] if q.get("topic")})

data["version"] = "1.4.0"
data["updated"] = "2026-12-26"
if errors:
    print("ERRORS:"); [print(" -", e) for e in errors]; sys.exit(1)
with open(os.path.join(ROOT, "questions.json"), "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
total = sum(len(s["questions"]) for s in data["subjects"])
print(f"subjects={len(data['subjects'])} questions={total}")
