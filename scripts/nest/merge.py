"""Fold a batch of transcribed questions into data/<paper>.questions.json.

    python -P -E scripts/nest/merge.py <paper> <batch.json>

The batch is a JSON list of questions (README.md, "The loop"). A question already in the file is
replaced by the batch's copy, so a re-read batch overwrites its earlier draft. Prints the count
and the gaps in 1..max.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def main():
    paper, batch = sys.argv[1], sys.argv[2]
    path = os.path.join(HERE, "data", f"{paper}.questions.json")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    data = json.load(open(path, encoding="utf-8")) if os.path.exists(path) else {"paper": paper, "questions": []}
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
    top = max(byn) if byn else 0
    gaps = [n for n in range(1, top + 1) if n not in byn]
    print(f"{paper}: {len(byn)} questions; added/replaced {sorted(q['n'] for q in new)}; gaps {gaps or 'none'}")


if __name__ == "__main__":
    main()
