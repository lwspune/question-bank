"""
Our blind answers (each solution's closing "**Answer: ...**") against every booklet set's column
of WBJEEB's final key (data/key-<year>.json, keyparse.py).

    python -P -E scripts/wbjee/compare.py <paper>

Prints how many questions agree with each set (the booklet's own set agrees with nearly all; the
others with about a quarter), then every question where ours differs from the CONFIGURED set's
key (config.ts PAPERS). Each one is solved again before anything is settled. Run it only after
the whole paper is solved blind.
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).parent


def ours_of(solution: str) -> str:
    said = re.findall(r"\*\*Answer:\s*([^*]+)\*\*", solution)
    return "".join(sorted(set(re.findall(r"[A-D]", said[-1])))) if said else "?"


def configured_set(paper: str) -> str:
    text = (HERE / "config.ts").read_text(encoding="utf-8")
    m = re.search(rf'"{paper}":\s*\{{\s*set:\s*(null|"([A-D])")', text)
    if not m:
        sys.exit(f"{paper}: not in config.ts PAPERS")
    return m.group(2)


def main():
    paper = sys.argv[1]
    year, kind = paper.split("-")
    side = "maths" if kind == "maths" else "pc"
    qs = json.load(open(HERE / "data" / f"{paper}.questions.json", encoding="utf-8"))["questions"]
    key = json.load(open(HERE / "data" / f"key-{year}.json", encoding="utf-8"))[side]
    ours = {q["n"]: ours_of(q.get("solution") or "") for q in qs}
    agree = {s: sum(1 for n, a in ours.items() if key[s].get(str(n)) == a) for s in "ABCD"}
    print(f"{paper}: {len(qs)} solved; agreement by set: {agree}")
    s = configured_set(paper)
    diff = [f"Q{n}: ours {a}, key {key[s][str(n)]}" for n, a in sorted(ours.items()) if key[s][str(n)] != a]
    print(f"set {s}: {len(diff)} differ")
    for d in diff:
        print("  " + d)


if __name__ == "__main__":
    main()
