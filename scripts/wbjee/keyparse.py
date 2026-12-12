"""
Read WBJEEB's final answer key PDF (text layer) into every booklet set's answers.

  python -P -E scripts/wbjee/keyparse.py <year>      # writes data/key-<year>.json

The key prints one table per page: four Mathematics set columns (question numbers) and the
final answer, then the same for Physics & Chemistry. Rows run in one set's order, so each
row is (4 numbers, answer) on the Maths side and/or the PC side. "W" = withdrawn (every
candidate gets the marks); a multi-letter answer ("AC") is a Category-3 set.

Output: {"maths": {"A": {"1": "C", ...}, "B": ..., "C": ..., "D": ...}, "pc": {...}}, set
letters in printed column order (2022-2026 print "Set A".."Set D"; 2023 prints symbols, the
first being the square, our booklets' set). Refuses unless every set covers 1..75 / 1..80
exactly once.
"""
import json
import re
import sys
from pathlib import Path

import fitz

SRC = Path(r"C:\Vilas\PYQVault\PYQs\WBJEE\keys")
OUT = Path(__file__).parent / "data"
SETS = ["A", "B", "C", "D"]
NUM = re.compile(r"^\d{1,2}$")
ANS = re.compile(r"^[ABCDW,/&-]+$")


def rows_of(page):
    """The table's rows: words clustered by their vertical centre (a gap over 5 pt starts a row)."""
    words = []
    for x0, y0, x1, y1, w, *_ in page.get_text("words"):
        w = w.strip()
        if w and (NUM.match(w) or ANS.match(w)):
            words.append(((y0 + y1) / 2, x0, w))
    words.sort()
    rows, cur, last = [], [], None
    for y, x, w in words:
        if last is not None and y - last > 5:
            rows.append(sorted((x, w) for _, x, w in cur))
            cur = []
        cur.append((y, x, w))
        last = y
    if cur:
        rows.append(sorted((x, w) for _, x, w in cur))
    return rows


def groups(toks):
    """(x of first number, [4 numbers], answer) groups in a row."""
    gs, nums, x_first, ans = [], [], None, []
    for x, w in toks:
        if NUM.match(w):
            if ans:
                gs.append((x_first, nums, "".join(ans)))
                nums, ans, x_first = [], [], None
            if not nums:
                x_first = x
            nums.append(int(w))
        else:
            if len(nums) == 4:
                ans.append(w)
            # a stray letter (a header "A" in "Set A") before four numbers is ignored
    if nums and ans:
        gs.append((x_first, nums, "".join(ans)))
    return [g for g in gs if len(g[1]) == 4]


def main():
    year = sys.argv[1]
    doc = fitz.open(SRC / f"{year}_final_key.pdf")
    all_groups = []
    for page in doc:
        for toks in rows_of(page):
            all_groups.extend(groups(toks))
    xs = sorted(g[0] for g in all_groups)
    # Two x clusters: the Maths Set A column and the PC Set A column.
    gap = max(range(1, len(xs)), key=lambda i: xs[i] - xs[i - 1])
    split = (xs[gap - 1] + xs[gap]) / 2
    out = {"maths": {s: {} for s in SETS}, "pc": {s: {} for s in SETS}}
    for x, nums, ans in all_groups:
        side = "maths" if x < split else "pc"
        ans = ans.replace(",", "").replace("/", "").replace("&", "").replace("-", "")  # 2022 prints "-B-D" for B and D
        for s, n in zip(SETS, nums):
            if str(n) in out[side][s]:
                sys.exit(f"{year} {side} set {s}: Q{n} twice")
            out[side][s][str(n)] = ans
    problems = []
    for side, total in (("maths", 75), ("pc", 80)):
        for s in SETS:
            got = sorted(int(n) for n in out[side][s])
            if got != list(range(1, total + 1)):
                missing = sorted(set(range(1, total + 1)) - set(got))
                problems.append(f"{side} set {s}: {len(got)} questions, missing {missing[:10]}")
        # every set must carry the same multiset of answers (same questions, reordered)
        bags = {s: sorted(out[side][s].values()) for s in SETS}
        if len({json.dumps(b) for b in bags.values()}) != 1:
            problems.append(f"{side}: the four sets do not carry the same answers")
    if problems:
        sys.exit("REFUSING:\n  " + "\n  ".join(problems))
    for side in out:
        for s in SETS:
            out[side][s] = dict(sorted(out[side][s].items(), key=lambda kv: int(kv[0])))
    OUT.mkdir(exist_ok=True)
    (OUT / f"key-{year}.json").write_text(json.dumps(out, indent=1) + "\n", encoding="utf-8")
    multi = {side: sum(1 for a in out[side]["A"].values() if len(a) > 1 and a != "W") for side in out}
    wd = {side: [n for n, a in out[side]["A"].items() if "W" in a] for side in out}
    print(f"{year}: maths 75 + pc 80 per set; multi-letter answers {multi}; withdrawn (set A numbers) {wd}")


if __name__ == "__main__":
    main()
