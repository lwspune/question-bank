"""
NTA's CUET (UG) 2024 OFFLINE (OMR) final key, PDF -> one plain table.

    python -P scripts/cuet/omr_key.py <key.pdf> <out.tsv>

The offline key prints, per page, one subject and medium: 4 booklets (A-D), each in
two columns of "Q.No  Key" (Q1-45, then Q46-50). `pdftotext -layout` scrambles it
(columns drift, "6 1" prints as "61"), so this reads each word's position: a word
belongs to the column whose "Q.No" header it sits under. Output, tab-separated:

    page  code  subject  medium  date(YYYY-MM-DD)  booklet  q  key

key is "1".."4", "2,3" (either accepted) or "Drop". A booklet holds Q1-N (50; General
Test 60; Mathematics 85: core 15 + two sections of 35). Some subjects print TWO pages
for one medium and date with different keys (Chemistry English, 15 May): `page` tells
them apart, and the TS lane (parseOmrKey in lib.ts) refuses a booklet found on more
than one page unless the paper pins its page.
"""
import re
import sys

import fitz  # PyMuPDF

BOOKLETS = "AABBCCDD"


def page_rows(page):
    words = page.get_text("words")
    text = " ".join(w[4] for w in words)
    sub = re.search(r"Subject\s*:\s*(\d{3})\s*-\s*(.+?)\s*\(([^)]+)\)", text)
    date = re.search(r"Exam Date\s*:\s*(\d{2})\.(\d{2})\.(\d{4})", text)
    heads = sorted(w[0] for w in words if w[4] == "Q.No")
    if not sub or not date or len(heads) != 8:
        return None, []
    code, name, medium = sub.group(1), sub.group(2).strip(), sub.group(3).strip()
    iso = f"{date.group(3)}-{date.group(2)}-{date.group(1)}"
    head_y = max(w[1] for w in words if w[4] == "Book")
    lines = {}
    for w in words:
        if w[1] <= head_y + 2:
            continue
        lines.setdefault(round(w[1]), []).append(w)
    out = []
    for y in sorted(lines):
        if any(w[4] == "Page" for w in lines[y]):
            continue  # the footer "Page N"
        for k, hx in enumerate(heads):
            q = [w[4] for w in lines[y] if hx - 6 <= w[0] <= hx + 14 and re.fullmatch(r"\d{1,2}", w[4])]
            v = [w[4] for w in lines[y] if hx + 20 <= w[0] <= hx + 60 and re.fullmatch(r"\d(?:,\d)*|Drop|DROP", w[4])]
            if not q and not v:
                continue
            if len(q) != 1 or len(v) != 1:
                raise SystemExit(f"page {page.number + 1} y={y} column {k}: cannot read q={q} key={v}")
            out.append((page.number + 1, code, name, medium, iso, BOOKLETS[k], int(q[0]), "Drop" if v[0].lower() == "drop" else v[0]))
    return (code, medium), out


def main():
    src, dst = sys.argv[1], sys.argv[2]
    doc = fitz.open(src)
    rows = []
    skipped = []
    for page in doc:
        head, r = page_rows(page)
        if head is None:
            skipped.append(page.number + 1)
        rows.extend(r)
    seen = {}
    for r in rows:
        seen.setdefault((r[0], r[1], r[3], r[4], r[5]), []).append(r[6])
    bad = [k for k, qs in seen.items() if sorted(qs) != list(range(1, max(qs) + 1))]
    with open(dst, "w", encoding="utf-8", newline="\n") as f:
        f.write("page\tcode\tsubject\tmedium\tdate\tbooklet\tq\tkey\n")
        for r in rows:
            f.write("\t".join(str(x) for x in r) + "\n")
    print(f"{len(rows)} entries, {len(seen)} booklets, pages without a key table: {skipped or 'none'}")
    if bad:
        print(f"{len(bad)} booklet(s) not holding Q1-N exactly once: {bad[:10]}")


if __name__ == "__main__":
    main()
