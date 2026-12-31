"""
Read the source's own answer key from the last pages of a BITSAT PDF into
data/bitsat/<year>.pass2.json: the SECOND reading of every answer. It is a third party's key, not
BITS's, so lib.ts treats it as a second pass (a disagreement needs a ruling), never as the key.

    python -P -E scripts/inst/bitsat_key.py 2026

Run it only after that year's blind solve is written.
"""
import json
import os
import re
import sys

import fitz

HERE = os.path.dirname(os.path.abspath(__file__))
year = sys.argv[1]
doc = fitz.open(f"C:/Vilas/PYQVault/PYQs/BITSAT/examgoal/BITSAT_{year}.pdf")
start = next(i for i, p in enumerate(doc) if i > 5 and re.search(r"^\s*Answer Key\s*$", p.get_text(), re.M))
text = "\n".join(doc[i].get_text() for i in range(start, len(doc)))
# "67. A, C" = the source marks two right; "57. Scan QR" = it marks none ("?"): both go to a ruling
found = {}
for n, a in re.findall(r"(\d{1,3})\.\s*([A-D](?:, ?[A-D])*|Scan QR)\b", text):
    a = "?" if a == "Scan QR" else a.replace(" ", "")
    n = int(n)
    if n in found and found[n] != a:
        sys.exit(f"Q{n}: read as {found[n]} and {a}")
    found[n] = a
missing = [n for n in range(1, 131) if n not in found]
if missing or len(found) != 130:
    sys.exit(f"{year}: {len(found)} answers, missing {missing}\n{text[:600]!r}")
out = os.path.join(HERE, "data", "bitsat", f"{year}.pass2.json")
json.dump(dict(sorted(found.items())), open(out, "w", encoding="utf-8", newline="\n"))
print(f"{year}: 130 answers -> {out}")
