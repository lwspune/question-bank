"""
Read CUSAT's printed answer key (the "SI No. / Key" table on the last page or pages of each
CUSAT CAT PDF) into data/cusat/<paper>.key.json.

    py -P -E scripts/inst/cusat_key.py 2024-s1 2024_BTech_Shift1.pdf

The table's text comes out as one token per cell, column by column; the reader keeps only
"<number> <letter>" pairs after the table head and refuses unless the numbers run 1..N
with no gap or repeat. N is printed, never assumed: it is the paper's question count.
"""
import json
import os
import re
import sys

import fitz

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = "C:/Vilas/PYQVault/PYQs/CUSAT_CAT"


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    paper, pdf = sys.argv[1], sys.argv[2]
    doc = fitz.open(os.path.join(ROOT, pdf))
    text = "\n".join(p.get_text() for p in doc)
    # The title varies ("Answer Key", "KEY (PROVISIONAL)", "ANSWER BOOK", none in 2024), but every
    # table's first column head is "SI No." or "SI" / "No" on two lines.
    m = re.search(r"\bSI\s*\n?\s*No\.?\s*\n", text)
    if not m:
        sys.exit(f"{paper}: no key table (no 'SI No' column head)")
    at = m.start()
    provisional = "PROVISIONAL" in text[max(0, at - 200):].upper()
    tokens = [t.strip() for t in text[at:].split("\n") if t.strip()]
    key = {}
    i = 0
    while i + 1 < len(tokens):
        a, b = tokens[i], tokens[i + 1]
        if re.fullmatch(r"\d{1,3}", a) and re.fullmatch(r"[A-D]|X|\*", b):
            n = int(a)
            if n in key and key[n] != b:
                sys.exit(f"{paper}: Q{n} keyed twice ({key[n]}, {b})")
            key[n] = b
            i += 2
        else:
            i += 1
    n_max = max(key)
    missing = [n for n in range(1, n_max + 1) if n not in key]
    if missing:
        sys.exit(f"{paper}: key has gaps at {missing[:10]}")
    out = os.path.join(HERE, "data", "cusat", f"{paper}.key.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        json.dump({str(n): key[n] for n in range(1, n_max + 1)}, f)
        f.write("\n")
    counts = {c: sum(1 for v in key.values() if v == c) for c in "ABCD"}
    print(f"{paper}: {n_max} answers {counts}{' PROVISIONAL' if provisional else ''} -> {out}")


if __name__ == "__main__":
    main()
