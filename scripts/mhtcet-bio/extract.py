"""MHT-CET PCB Biology: the 100 Biology questions of one shift's ExamGOAL PDF, from its text layer.

python -P -E scripts/mhtcet-bio/extract.py <shift id>   (e.g. 2026-apr-21-s1)

Writes data/<id>.draft.json (n, text, options A-D, figure flag) and, apart, data/<id>.pdfkey.json
(the PDF's Biology key). Solve from the draft before opening the pdfkey: the key is a third
party's, a cross-check, never the source of an answer. Refuses unless it finds exactly 100
questions of four options each and 100 key entries.

A two-list match question becomes a GFM table: its rows print as "(A). left" then "(I). right",
interleaved, while an option prints as "(A) text" with no dot, so the two never mix.
"""
import json
import re
import sys
from pathlib import Path

import fitz

ROOT = Path(r"C:\Vilas\PYQVault\PYQs\MHT-CET\PCB_examgoal")
DATA = Path(__file__).parent / "data"
MONTHS = {"apr": "april", "may": "may"}

NOISE = re.compile(
    r"^(ExamGOAL|P Y Q  P D F|Open solution|Biology|100 questions|MCQ \(Single Correct Answer\)|"
    r"Keep practising.*|Chapter-wise PYQs.*|Google Play|GET IT ON|MHT CET \(PCB\).*examgoal\.com|"
    r"Solutions: questions\.examside\.com.*|Chemistry|Physics|50 questions)$"
)
# A list row prints "(A). text" or "(A) text"; the options are told apart as the LAST (A)-(D) run.
ROW_L = re.compile(r"^\(([A-D]|[a-d]|[P-S])\)\.?\s+(.*)$")
ROW_R = re.compile(r"^\(((?:I|II|III|IV|V|VI)|[1-6]|[p-s])\)\.?\s+(.*)$")
OPTION = re.compile(r"^\(([A-D])\)(?!\.)\s*", re.M)
# A line that starts its own paragraph rather than continuing the sentence above.
BREAK = re.compile(r"^(Statement|Assertion|Reason|Choose|Select the|Given below|In the light|\([ivx]+\)|\([a-d]\)\s|[a-d]\)|[IVX]+\.\s)")


def pdf_for(shift):
    year, mon, day, s = shift.split("-")
    when = "morning" if s == "s1" else "evening"
    d = int(day)
    suffix = "th" if 10 <= d % 100 <= 20 else {1: "st", 2: "nd", 3: "rd"}.get(d % 10, "th")
    for n in (f"MHT_CET_PCB_{year}-{d}{suffix}-{MONTHS[mon]}-{when}.pdf", f"MHT_CET_PCB_{year}-{d}th-{MONTHS[mon]}-{when}.pdf"):
        if (ROOT / n).exists():
            return ROOT / n
    raise SystemExit(f"no PDF for {shift}")


def table(lines, i):
    """lines[i] == 'List I': returns (markdown table, index after the table)."""
    j = next(x for x in range(i + 1, len(lines)) if lines[x].startswith("List II"))
    k = j + 1
    while k < len(lines) and not ROW_L.match(lines[k]):
        k += 1
    left, right = " ".join(lines[i:j]), " ".join(lines[j:k])
    rows = []
    while k < len(lines) and not lines[k].startswith(("Choose", "Select")):
        l = lines[k]
        if ROW_L.match(l) and (not rows or rows[-1][1] is not None):
            rows.append([l, None])
        elif ROW_R.match(l) and rows and rows[-1][1] is None:
            rows[-1][1] = l
        elif rows:
            if rows[-1][1] is None:
                rows[-1][0] += " " + l
            else:
                rows[-1][1] += " " + l
        else:
            break
        k += 1
    md = "\n".join([f"| {left} | {right} |", "|---|---|"] + [f"| {a} | {b or ''} |" for a, b in rows])
    return md, k


def blanks(t):
    """A printed blank (a run of hyphens, sometimes broken by a space) as one uniform blank."""
    return "\n".join(l if l.startswith("|") else re.sub(r"-{3,}(?:\s*-+)*", "______", l) for l in t.split("\n"))


def stem_text(lines):
    lines = [l.strip() for l in lines if l.strip()]
    paras, i = [], 0
    while i < len(lines):
        l = lines[i]
        if l.startswith("List I") and not l.startswith("List II") and any(x.startswith("List II") for x in lines[i : i + 4]):
            md, i = table(lines, i)
            paras.append(md)
            paras.append("")  # the next line opens a new paragraph
            continue
        if paras and paras[-1] and not paras[-1].startswith("|") and not BREAK.match(l):
            paras[-1] += " " + l
        else:
            if paras and paras[-1] == "":
                paras.pop()
            paras.append(l)
        i += 1
    paras = [re.sub(r"[ \t]+", " ", p) for p in paras if p != ""]
    return "\n\n".join(paras)


def main(shift):
    doc = fitz.open(pdf_for(shift))
    lines, pages = [], []
    for k, p in enumerate(doc):
        if k == 0:
            continue
        t = p.get_text()
        if re.search(r"^1\. [A-D]$", t, re.M):
            break
        pages.append(p)
        # A figure's own labels (a graph's "max", "K") are in the text layer too; drop the text
        # blocks that sit inside a figure, or they land in the next question's options.
        art = [fitz.Rect(i["bbox"]) for i in p.get_image_info() if 60 <= i["bbox"][1] <= 0.9 * p.rect.height]
        for b in p.get_text("blocks", sort=True):
            r = fitz.Rect(b[:4])
            if b[6] == 0 and not any(a.contains(fitz.Point((r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2)) for a in art):
                lines += [l.rstrip() for l in b[4].split("\n")]
    text = "\n".join(l for l in lines if l.strip() and not NOISE.match(l.strip()))
    blocks = re.split(r"^Q(\d+)\.\s*$", text, flags=re.M)
    qs = []
    for i in range(1, len(blocks), 2):
        n = int(blocks[i])
        if n > 100:
            break
        body = blocks[i + 1].strip()
        starts = [m.start() for m in OPTION.finditer(body) if m.group(1) == "A"]
        cut = starts[-1] if starts else len(body)
        parts = OPTION.split(body[cut:])
        opts = {parts[j]: " ".join(parts[j + 1].split()) for j in range(1, len(parts), 2)}
        stem = blanks(stem_text(body[:cut].split("\n")))
        qs.append({"n": n, "text": stem, "options": [blanks(opts.get(L, "")) for L in "ABCD"]})
    # A figure: an image on the page (beyond the publisher's logo), credited to the question above it.
    figs = set()
    for p in pages:
        heads = []
        for blk in p.get_text("dict")["blocks"]:
            for ln in blk.get("lines", []):
                m = re.match(r"Q(\d+)\.", "".join(sp["text"] for sp in ln["spans"]))
                if m:
                    heads.append((ln["bbox"][1], int(m.group(1))))
        for info in p.get_image_info():
            y = info["bbox"][1]
            if y < 60 or y > 0.9 * p.rect.height:  # the publisher's header art and footer logo
                continue
            above = [n for (top, n) in heads if top <= y]
            if above and info["bbox"][3] - info["bbox"][1] > 25 and max(above) <= 100:
                figs.add(max(above))
    # Maths the text layer lacks (F2, CO2, a ratio): drawn as small filled paths in the text colour.
    glyphs = set()
    last = 0
    for p in pages:
        heads = []
        for blk in p.get_text("dict")["blocks"]:
            for ln in blk.get("lines", []):
                m = re.match(r"Q(\d+)\.", "".join(sp["text"] for sp in ln["spans"]))
                if m:
                    heads.append((ln["bbox"][1], int(m.group(1))))
        for dr in p.get_drawings():
            r, fill = dr["rect"], dr.get("fill")
            if not fill or r.height > 15 or r.width > 40 or r.y0 < 60 or r.y0 > 0.9 * p.rect.height:
                continue
            if max(fill) > 0.3:  # coloured art, not text-coloured glyphs
                continue
            above = [n for (top, n) in heads if top <= r.y0]
            n = max(above) if above else last
            if n and n <= 100:
                glyphs.add(n)
        if heads:
            last = max(n for _, n in heads)
    for q in qs:
        q["figure"] = q["n"] in figs
        q["math"] = q["n"] in glyphs
    key_text = "\n".join(p.get_text() for p in doc)
    # A letter, or None where the PDF prints no letter ("Scan QR": 2025 9 Apr S1 Q93).
    key = {int(n): (a if re.fullmatch(r"[A-D]", a) else None) for n, a in re.findall(r"^(\d+)\. ([A-D]|Scan QR)$", key_text, re.M) if int(n) <= 100}
    issues = []
    if [q["n"] for q in qs] != list(range(1, 101)):
        issues.append(f"found {len(qs)} questions, not 1-100")
    issues += [f"Q{q['n']}: an option is empty" for q in qs if not all(q["options"]) and not q["math"] and not q["figure"]]
    issues += [f"Q{q['n']}: a list row has no partner" for q in qs if re.search(r"\|\s*\|$", q["text"], re.M)]
    issues += [f"Q{q['n']}: a list has no rows" for q in qs if re.search(r"^\|---\|---\|$(?!\n\|)", q["text"], re.M)]
    if sorted(key) != list(range(1, 101)):
        issues.append(f"key has {len(key)} Biology entries, not 100")
    if issues:
        raise SystemExit("\n".join(issues))
    DATA.mkdir(exist_ok=True)
    (DATA / f"{shift}.draft.json").write_text(json.dumps(qs, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    (DATA / f"{shift}.pdfkey.json").write_text(json.dumps({str(n): key[n] for n in sorted(key)}) + "\n", encoding="utf-8")
    print(f"{shift}: 100 questions, {len(figs)} with a figure {sorted(figs)}, {len(glyphs)} with drawn maths {sorted(glyphs)}; key written apart")


if __name__ == "__main__":
    main(sys.argv[1])
