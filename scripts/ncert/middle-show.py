"""Print one chapter draft for reading. python scripts/ncert/middle-show.py <id> [full]"""
import json, sys
d = json.load(open(f"scripts/ncert/data/{sys.argv[1]}.exercise.json", encoding="utf8"))
last = None
for r in d:
    c = r.get("context") or ""
    print("##", r["ref"], "|", r["difficulty"][0], "|", "" if c == last else c, "||", r["stem"], *(f"({o['label']}) {o['text']}" for o in r.get("options", [])), r.get("answer", ""))
    last = c
    s = r["solution"].replace("\n", " / ")
    print("=>", s if len(sys.argv) > 2 else s[:700])
