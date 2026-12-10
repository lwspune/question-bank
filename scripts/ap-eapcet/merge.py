"""Fold a batch of transcribed questions into data/<paper>.questions.json.

    python -P -E scripts/ap-eapcet/merge.py <paper> <batch.json>

The batch is a JSON list of questions (the format README.md step 3 names). A question already
in the file is replaced by the batch's copy, so a re-read batch overwrites its earlier draft.
Prints which question numbers are still missing from 1-160.
"""
import json
import os
import sys

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def main():
    paper, batch = sys.argv[1], sys.argv[2]
    path = os.path.join(REPO, "scripts", "ap-eapcet", "data", f"{paper}.questions.json")
    year = int(paper.split("-")[1] if paper.startswith("ts-") else paper[:4])
    data = json.load(open(path, encoding="utf-8")) if os.path.exists(path) else {"year": year, "questions": []}
    new = json.load(open(batch, encoding="utf-8"))
    byn = {q["n"]: q for q in data["questions"]}
    for q in new:
        if not isinstance(q.get("n"), int):
            sys.exit(f"a question without a number: {str(q)[:80]}")
        byn[q["n"]] = q
    data["questions"] = [byn[n] for n in sorted(byn)]
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write("\n")
    missing = [n for n in range(1, 161) if n not in byn]
    print(f"{paper}: {len(byn)} questions; added/replaced {sorted(q['n'] for q in new)}; missing {len(missing)}" + (f" (first {missing[:5]})" if missing else ""))


if __name__ == "__main__":
    main()
