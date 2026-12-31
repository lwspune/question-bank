"""Print one chapter draft for reading. python scripts/ncert/middle-show.py <id> [full|brief]

brief = the whole stem, the whole solution of a HARD question, the answer line of the rest.
"""
import json, re, sys
mode = sys.argv[2] if len(sys.argv) > 2 else "brief"
d = json.load(open(f"scripts/ncert/data/{sys.argv[1]}.exercise.json", encoding="utf8"))
o = json.load(open(f"scripts/ncert/data/middle/{sys.argv[1]}.json", encoding="utf8"))
try: figs = {f["ref"] for f in json.load(open(f"scripts/ncert/data/{sys.argv[1]}.fig.json", encoding="utf8"))}
except FileNotFoundError: figs = set()
print(o["chapterNo"], o["chapterName"], "|", "; ".join(o["subtopics"]))
print("SKIPPED", "; ".join(f"{s['ref']}: {s['why']}" for s in o.get("skipped", [])))
last = None
for r in d:
    c = r.get("context") or ""
    print("##", r["ref"], r["difficulty"][0] + ("F" if r["ref"] in figs else ""), "" if c == last else c + " ||", r["stem"], *(f"({x['label']}) {x['text']}" for x in r.get("options", [])), r.get("answer", ""))
    last = c
    s = r["solution"]
    if mode == "brief" and r["difficulty"] != "HARD":
        i = s.rfind("**Answer")
        s = s[i:] if i > 0 else s[:420]
    print("=>", re.sub(r"\s*\n\s*", " / ", s))
