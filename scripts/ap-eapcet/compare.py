"""
Our blind answers (the solution's closing "**Answer: (X)**") against the ticks (APSCHE's for
AP, TGCHE's for a "ts-" paper). A question TGCHE dropped shows as "dropped".

    python -P -E scripts/ap-eapcet/compare.py <paper>

Prints every question where they differ: each one is solved again before anything is settled.
"""
import json, re, sys

def main():
    paper = sys.argv[1]
    ROOT = "C:/Vilas/PYQVault/PYQs/" + ("TS_EAPCET" if paper.startswith("ts-") else "AP_EAPCET")
    qs = json.load(open(f"scripts/ap-eapcet/data/{paper}.questions.json", encoding="utf-8"))["questions"]
    manifest = json.load(open(f"{ROOT}/work/{paper}/manifest.json", encoding="utf-8"))
    ticks = {m["n"]: m["correct"] for m in manifest}
    dropped = {m["n"] for m in manifest if m.get("dropped")}
    diff = []
    for q in qs:
        ours = re.search(r"\*\*Answer: \(([A-D])\)\*\*\s*$", q["solution"]).group(1)
        tick = "dropped" if q["n"] in dropped else "ABCD"[ticks[q["n"]][0] - 1] if len(ticks[q["n"]]) == 1 else "?"
        if ours != tick:
            diff.append(f"Q{q['n']}: ours {ours}, tick {tick}")
    print(f"{paper}: {len(qs)} compared, {len(diff)} differ")
    for d in diff:
        print("  " + d)


if __name__ == "__main__":
    main()
