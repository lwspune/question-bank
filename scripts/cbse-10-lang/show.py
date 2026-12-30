"""Read a drafted paper: python -P scripts/cbse-10-lang/show.py <id> [--full] [--fresh]
Compact by default: options and answers, no passages. Copied rows are skipped."""
import json, sys
sys.stdout.reconfigure(encoding="utf8")
full = "--full" in sys.argv
for pid in [a for a in sys.argv[1:] if not a.startswith("--")]:
    d = json.load(open(f"scripts/cbse-10-lang/data/{pid}.questions.json", encoding="utf8"))
    print("=====", pid)
    seen = set()
    for q in d["questions"]:
        if "copyOf" in q:
            continue
        c = q.get("context")
        if full and c and c not in seen:
            seen.add(c); print("\n[CTX]", c)
        lesson = "" if q["chapter"] in ("Reading Comprehension", "Grammar", "Writing Skills") else f' <{q["chapter"]}>'
        print(f'\n{q["ref"]} [{q["marks"]}]{lesson} {q["stem"]}' + (f'  !!{q["_flag"]}' if q.get("_flag") else "") + (f'  FIG {q["_figure"]}' if q.get("_figure") else ""))
        if q.get("options"):
            print("   " + " | ".join(("*" if o["label"] == q.get("answer") else "") + o["label"] + " " + o["text"] for o in q["options"]))
            print("  =", q["solution"].split("\n\nThis is option")[0].split("\n\nसही विकल्प")[0])
        else:
            print("  =", q["solution"])
