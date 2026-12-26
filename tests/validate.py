#!/usr/bin/env python3
"""Validate ExamPass HK question bank and static assets."""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
errors = []

with open(os.path.join(ROOT, "questions.json"), encoding="utf-8") as f:
    data = json.load(f)

subjects = data.get("subjects", [])
if len(subjects) != 25:
    errors.append(f"subjects={len(subjects)} expected 25")

total = 0
ids = set()
for s in subjects:
    if s["id"] in ids:
        errors.append(f"duplicate subject id {s['id']}")
    ids.add(s["id"])
    qs = s.get("questions", [])
    minimum = 15 if s["id"] in ("property", "gas", "tourguide", "window") else 50
    if len(qs) < minimum:
        errors.append(f"{s['id']} questions={len(qs)} expected >={minimum}")
    total += len(qs)
    for i, q in enumerate(qs):
        if not q.get("q") or not q.get("explain"):
            errors.append(f"{s['id']}#{i} empty stem/explain")
        opts = q.get("options", [])
        if len(opts) != 4 or len(set(opts)) != 4:
            errors.append(f"{s['id']}#{i} options not 4 distinct")
        if q.get("answer") not in (0, 1, 2, 3):
            errors.append(f"{s['id']}#{i} bad answer {q.get('answer')}")
        if q.get("difficulty") not in (1, 2, 3):
            errors.append(f"{s['id']}#{i} bad difficulty {q.get('difficulty')}")

for name in ["index.html", "styles.css", "app.js", "features.js", "sw.js", "manifest.webmanifest",
             "README.md", "LICENSE", "version.json", "icon.svg",
             "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"]:
    if not os.path.exists(os.path.join(ROOT, name)):
        errors.append(f"missing {name}")

manifest = json.load(open(os.path.join(ROOT, "manifest.webmanifest"), encoding="utf-8"))
for key in ["name", "short_name", "start_url", "display", "icons"]:
    if key not in manifest:
        errors.append(f"manifest missing {key}")

# Secret / private-data scan over text files
patterns = [r"sk-[A-Za-z0-9]{20,}", r"ghp_[A-Za-z0-9]{20,}", r"github_pat_[A-Za-z0-9_]{20,}",
            r"AKIA[0-9A-Z]{16}", r"-----BEGIN [A-Z ]*PRIVATE KEY-----",
            r"(?i)(api[_-]?key|password|secret)\s*[:=]\s*['\"][^'\"]{8,}['\"]"]
for dirpath, _, files in os.walk(ROOT):
    if "tests" in dirpath:
        continue
    for fn in files:
        if fn.endswith((".html", ".js", ".css", ".json", ".md", ".webmanifest", ".svg")):
            text = open(os.path.join(dirpath, fn), encoding="utf-8", errors="ignore").read()
            for pat in patterns:
                if re.search(pat, text):
                    errors.append(f"secret pattern {pat} in {fn}")

stems = [q["q"] for s in subjects for q in s["questions"]]
if len(stems) != len(set(stems)):
    errors.append(f"duplicate question stems: {len(stems)-len(set(stems))}")
print(f"subjects={len(subjects)} questions={total}")
for s in subjects:
    print(f"  {s['id']}: {len(s['questions'])}")
if errors:
    print("FAIL")
    for e in errors:
        print(" -", e)
    sys.exit(1)
print("OK: question bank, assets, manifest and secret scan all pass")
