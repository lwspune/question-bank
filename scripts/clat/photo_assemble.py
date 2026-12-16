"""
CLAT 2027 (Set O) into data/2027.questions.json, from PHOTOS of the printed booklet.

    python -P scripts/clat/photo_assemble.py 2027

The Consortium posts its typeset booklets with the provisional key (9 Dec 2026);
until then the only copy was a set of phone photos. OCR reads their words well but
not their layout (on a curled page it read a column of option labels apart from the
options and dropped some), so the paper is built from two readings:

  - QUESTIONS AND OPTIONS were typed from the photos, exactly as printed
    (C:\\Vilas\\PYQVault\\PYQs\\CLAT\\transcribe\\<year>\\q*.json), with each passage's first and
    last words. They are short and the setters' own text.
  - PASSAGES come from OCR (ocr\\<year>\\pNNN.words.json, photo_words.py), cut out of
    the page text between those first and last words, so nobody types a passage
    (extracts from published works stop a model's output).

Two cross-checks go into the run's report, never silently into the file:
  - every typed stem and option against the OCR text of its question;
  - every passage against a SECOND OCR reading (the unstraightened photo), word by
    word. A word the two readings disagree on is looked at on the photo and, if
    misread, corrected as a find in data/<year>.fixes.json like every other year.
"""
import difflib
import json
import re
import sys
from pathlib import Path

ROOT = Path(r"C:\Vilas\PYQVault\PYQs\CLAT")
HERE = Path(__file__).parent
QUOTES = str.maketrans({"‘": "'", "’": "'", "“": '"', "”": '"'})


def _norm(t: str) -> str:
    return re.sub(r"[^0-9a-z]", "", t.translate(QUOTES).lower())


def _flat(rows):
    """Every token with a non-empty normal form: (row, index in row, normal form)."""
    out = []
    for i, r in enumerate(rows):
        for j, t in enumerate(r.split()):
            n = _norm(t)
            if n:
                out.append((i, j, n))
    return out


def _match(flat, words, start, need=0.8):
    """Index in `flat` where `words` begin, at or after `start`; None if absent."""
    target = [_norm(w) for w in words.split() if _norm(w)]
    k = len(target)
    if not k:
        return None
    goal = "".join(target)

    def score(i):
        return difflib.SequenceMatcher(None, "".join(t[2] for t in flat[i:i + k]), goal).ratio()

    for i in range(start, len(flat) - k + 1):
        if score(i) >= need:
            best = max(range(i, min(i + 3, len(flat) - k + 1)), key=score)
            return best
    return None


def find_span(rows, first_words, last_words, start_row=0):
    """[[row, token], [row, token]] from the first of `first_words` to the last of
    `last_words` (inclusive), searching from `start_row`; None when either is absent."""
    flat = _flat(rows)
    s0 = next((i for i, t in enumerate(flat) if t[0] >= start_row), len(flat))
    a = _match(flat, first_words, s0)
    if a is None:
        return None
    b = _match(flat, last_words, a)
    if b is None:
        return None
    k = len([w for w in last_words.split() if _norm(w)])
    end = flat[b + k - 1]
    return [[flat[a][0], flat[a][1]], [end[0], end[1]]]


def _join(prev: str, nxt: str) -> str:
    if not prev:
        return nxt
    if prev.endswith("-") and nxt[:1].islower() and len(prev) > 1 and prev[-2].isalpha():
        return prev[:-1] + nxt
    return prev + " " + nxt


def span_text(rows, span, breaks=()):
    """The text of a span, rows joined (a hyphen at a line end joins the word); a row
    index in `breaks` opens a new paragraph."""
    (r0, t0), (r1, t1) = span
    out = ""
    for i in range(r0, r1 + 1):
        toks = rows[i].split()
        lo = t0 if i == r0 else 0
        hi = t1 + 1 if i == r1 else len(toks)
        piece = " ".join(toks[lo:hi])
        if not piece:
            continue
        if i in breaks and out:
            out += "\n\n" + piece
        else:
            out = _join(out, piece)
    return out


def smart_quotes(t: str) -> str:
    """Straight quotes as the booklet prints them: one opens at the start, after a
    space, a dash or an opening bracket; anything else closes (an apostrophe is a
    closing single quote)."""
    out = []
    for i, ch in enumerate(t):
        if ch in "\"'":
            opens = i == 0 or t[i - 1] in " \n([{–—"
            ch = ("“" if opens else "”") if ch == '"' else ("‘" if opens else "’")
        out.append(ch)
    return "".join(out)


def word_diffs(x: str, y: str):
    """[[word in x, word in y]] where two readings disagree ('' = missing), ignoring
    quote style, case and punctuation."""
    a = [t for t in (_norm(w) for w in x.split()) if t]
    b = [t for t in (_norm(w) for w in y.split()) if t]
    out = []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == "equal":
            continue
        xs, ys = a[i1:i2], b[j1:j2]
        for k in range(max(len(xs), len(ys))):
            out.append([xs[k] if k < len(xs) else "", ys[k] if k < len(ys) else ""])
    return out


# ---------------------------------------------------------------- the run

def _page_rows(year: str):
    """OCR rows of every page, in reading order: [(page, text, top)]."""
    sys.path.insert(0, str(HERE))
    from extract import SECTION_TITLE, rows_of

    out = []
    src = ROOT / "ocr" / year
    for f in sorted(src.glob("p*.words.json")):
        pno = int(f.name[1:4])
        for r in rows_of([tuple(w) for w in json.loads(f.read_text(encoding="utf-8"))], pno):
            if SECTION_TITLE.match(r["text"].strip()):
                continue
            out.append((pno, r["text"], r["top"]))
    return out


def _second_reading(year: str):
    """The unstraightened photo's OCR, normalised the same way: a second reading."""
    sys.path.insert(0, str(HERE))
    from extract import SECTION_TITLE, rows_of
    from photo_words import normalise_page

    out = []
    for f in sorted((ROOT / "ocr" / year / "photo").glob("p*.lines.json")):
        pno = int(f.name[1:4])
        d = json.loads(f.read_text(encoding="utf-8-sig"))
        words = normalise_page(d["lines"], 0)
        for r in rows_of([tuple(w) for w in words], pno):
            if not SECTION_TITLE.match(r["text"].strip()):
                out.append((pno, r["text"], r["top"]))
    return out


def run(year: str):
    cfg = json.loads((HERE / "years.json").read_text(encoding="utf-8"))["years"][year]
    typed = {"passages": [], "rows": [], "printNotes": []}
    for f in sorted((ROOT / "transcribe" / year).glob("q*.json")):
        d = json.loads(f.read_text(encoding="utf-8"))
        for k in typed:
            typed[k] += d.get(k, [])
    typed["rows"].sort(key=lambda r: int(r["ref"]))

    page_rows = _page_rows(year)
    texts = [t for _, t, _ in page_rows]
    second = [t for _, t, _ in _second_reading(year)]
    report = []
    passages = []
    pid = {}
    cursor = 0
    for n, p in enumerate(typed["passages"], 1):
        span = find_span(texts, p["firstWords"], p["lastWords"], cursor)
        if span is None:
            report.append(f"PASSAGE {p['numeral']}: first/last words not found in the OCR text")
            continue
        (r0, _), (r1, _) = span
        # a paragraph opens where the line gap is wider than a line and a half
        breaks = {i for i in range(r0 + 1, r1 + 1)
                  if page_rows[i][0] == page_rows[i - 1][0] and page_rows[i][2] - page_rows[i - 1][2] > 1.5 * 13.5
                  and texts[i - 1].rstrip().endswith((".", "?", "!", "”", '"', ":", ")", "]"))}
        text = smart_quotes(span_text(texts, span, breaks))
        cursor = r1 + 1
        pid[p["numeral"]] = f"P{n:02d}"
        passages.append({"id": f"P{n:02d}", "printed": p["numeral"], "page": page_rows[r0][0], "text": text})
        alt = find_span(second, p["firstWords"], p["lastWords"])
        if alt is None:
            report.append(f"PASSAGE {p['numeral']}: not found in the second reading; proofread it whole")
        else:
            for d in word_diffs(text, span_text(second, alt)):
                report.append(f"PASSAGE {p['numeral']} ({pid[p['numeral']]}): OCR reads '{d[0]}', second reading '{d[1]}'")

    sections = cfg["sections"]
    rows = []
    for r in typed["rows"]:
        ref = int(r["ref"])
        sec = next(name for name, a, b in sections if a <= ref <= b)
        rows.append({"ref": r["ref"], "section": sec, "page": next((p["page"] for p in passages if p["printed"] == r["passage"]), 0),
                     "passage": pid.get(r["passage"]), "text": r["text"], "options": r["options"]})

    # typed question vs the OCR text between its number and the next
    flat_all = " \n ".join(texts)
    for i, r in enumerate(rows):
        m = re.search(rf"(?:^|\s){r['ref']}[^\w\s]?\s", flat_all)
        nxt = re.search(rf"(?:^|\s){int(r['ref']) + 1}[^\w\s]?\s", flat_all[m.end():]) if m else None
        if not m:
            report.append(f"Q{r['ref']}: its number was not found in the OCR text; proofread it whole")
            continue
        ocr = flat_all[m.end(): m.end() + nxt.start()] if nxt else flat_all[m.end(): m.end() + 1500]
        ocr = re.sub(r"\([A-Da-d]\)", " ", ocr)
        typed_q = " ".join([r["text"], *r["options"]])
        diffs = [d for d in word_diffs(typed_q, ocr) if d[0]]  # OCR text past the options is the next passage
        for d in diffs:
            report.append(f"Q{r['ref']}: typed '{d[0]}', OCR '{d[1]}'")

    out = {"year": int(year), "source": f"{cfg['pdf']} (photos of the printed Set {cfg.get('set', 'A')} booklet): questions typed, passages OCR",
           "passages": passages, "rows": rows, "directions": [], "anomalies": []}
    (HERE / "data" / f"{year}.questions.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    rep = ROOT / "transcribe" / year / "report.txt"
    rep.write_text("\n".join(report + ["", "PRINT NOTES:"] + typed["printNotes"]) + "\n", encoding="utf-8")
    print(f"{year}: {len(rows)} questions, {len(passages)} passages -> data/{year}.questions.json; {len(report)} report lines -> {rep}")


if __name__ == "__main__":
    run(sys.argv[1])
