"""
One AILET BA LLB paper out of NLU Delhi's booklet: passages, questions and options,
never retyped.

    python -P -E scripts/ailet/extract.py <year>    # writes scripts/ailet/data/<year>.questions.json

Why a script and not a transcriber: most AILET questions hang off a long passage
(published prose), and a model that writes such a passage out verbatim is stopped by
the output filter. So the words come from the page: the text layer for 2026-2027, the
Windows OCR word boxes (work/ocr/<year>/pNNN.lines.json, scripts/clat/ocr.ps1) for the
2018-2025 scans. OCR is a DRAFT: every question is proofread against its page picture
and corrections go in data/<year>.fixes.json, never into this output.

How a page is read:
  - rows: the OCR engine's own lines (they follow a skewed scan), merged with any line
    beside them at the same height (a question number, a second option column);
    for a text layer, word boxes grouped by baseline.
  - a row starting with the NEXT question number at the left opens a question;
  - "(a)".."(d)" / "a)".."d)" in order open options; a later label than the one
    expected opens it anyway and the skipped option is left empty (an anomaly);
  - text after a finished question that sits left of its options, or before the first
    question, is a BLOCK: it becomes the passage of the questions that follow, up to
    the range it names ("Directions (Q. 13 - Q. 19)", "Questions 1-5"), else up to the
    next block or the end of the section. A short block naming no range and matching
    a years.json `instructions` phrase is a general instruction, kept apart.
Each row records its page and height so a question's crop can be cut for proofreading.
"""
import json
import re
import sys
from pathlib import Path

import fitz

ROOT = Path(r"C:\Vilas\PYQVault\PYQs\AILET")
HERE = Path(__file__).parent
YEARS = json.loads((HERE / "years.json").read_text(encoding="utf-8"))["years"]

QNUM = re.compile(r"^(\d{1,3})[.,;:e']?$")
LABEL = re.compile(r"^\(?([A-Da-d])\)$")
# OCR misreads of an option label, accepted only for the label expected next.
LABEL_ALIAS = {"(8)": "B", "(0)": "D", "(e)": "C", "(cl)": "D", "(o)": "D", "(Ð)": "D", "(D": "D", "(c": "C", "(b": "B", "(a": "A", "(d": "D", "(A": "A", "(B": "B", "(C": "C"}
ROMAN_TOKEN = re.compile(r"^(?:[IVXL]+|l|Il|Ill|lI|lV|Vl|Vll|lX|Xl)\.$")
LIST_MARK = re.compile(r"^(?:[IVX]+\.|Ill\.|l\.|\d+\.|\([ivx]+\)|\([a-d1-9]\)|[ivx]+\.|Statement|Statements|Assertion|Reason|Conclusion|Conclusions|Argument|Arguments|Premise|Fact|Principle|Facts|Legal Principle|Factual Situation|Decision)\b")
RANGE = re.compile(r"(?:Q(?:uestion)?s?\.?\s*(?:Nos?\.?)?\s*)?(\d{1,3})\s*(?:[-\u2013\u2014\ufffd]+|to|and)\s*(?:Q\.?\s*)?(\d{1,3})")
SECTION_TITLE = re.compile(r"^\s*(?:SECTION|PART)\s*[-\u2013\ufffd:]?\s*[A-EIV12]*\b.*$", re.I)
FURNITURE = re.compile(r"^(?:LLB|BALLB\s*\(Hons\.\)|-?\s*\d{1,2}\s*-?|\.?\d{1,2}|[^\w\s]{1,3}|\*+|[A-Za-z]{1,2}\.?|SPACE FOR ROUGH WORK|FOR ROUGH WORK)$", re.I)
ROUGH = re.compile(r"ROUGH\s*WORK", re.I)


DIGITISH = str.maketrans({"I": "1", "l": "1", "O": "0", "o": "0", "S": "5", "B": "8"})


def qnum(tok):
    """A question number token: "57." (also "57," "57"), or an OCR misread of a
    number of two or more figures ("IO." for 10, "1l." for 11). A lone "I." or "l."
    is a Roman numeral, never question 1."""
    m = QNUM.match(tok)
    if m:
        return int(m.group(1))
    m = re.match(r"^([0-9IlOoSB]{2,3})[.,]?$", tok)
    if m and (any(c.isdigit() for c in m.group(1)) or any(c in "Oo" for c in m.group(1))):
        v = m.group(1).translate(DIGITISH)
        if v.isdigit():
            return int(v)
    return None


def load_rows(year, cfg, pno, doc):
    """Rows of one page: [{'page','x','y','top','bottom','words':[(x0,y0,x1,y1,text)]}]."""
    if cfg.get("ocr"):
        f = ROOT / "work" / "ocr" / year / f"p{pno:03d}.lines.json"
        if not f.exists():
            raise SystemExit(f"{year} p{pno}: no OCR lines; run scripts/clat/ocr.ps1 -Lines over work/ocr/{year}")
        lines = [ln for ln in json.loads(f.read_text(encoding="utf-8-sig"))["lines"] if ln]
        lines = [[tuple(w) for w in ln] for ln in lines]
        # a label read glued to its first word ("(A)Blue", ")D(Hari"): split it off
        split = []
        for ln in lines:
            ws = []
            for w in ln:
                m = re.match(r"^(\([A-D]\)|\)[A-D]\()(\S.*)$", w[4])
                if m:
                    cut = w[0] + (w[2] - w[0]) * 3 / max(len(w[4]), 3)
                    ws.append((w[0], w[1], cut, w[3], m.group(1)))
                    ws.append((cut + 7, w[1], w[2] + 7, w[3], m.group(2)))
                else:
                    ws.append(w)
            split.append(ws)
        lines = split
    else:
        page = doc[pno - 1]
        width = page.rect.width
        # set symbols and ornaments printed in the side margins ("H", "*") stay out
        ws = [w[:5] for w in page.get_text("words") if w[4].strip() and not (w[2] < 50 or w[0] > width - 45)]
        ws.sort(key=lambda w: ((w[1] + w[3]) / 2, w[0]))
        lines = []
        for w in ws:
            yc = (w[1] + w[3]) / 2
            if lines and abs((lines[-1][0][1] + lines[-1][0][3]) / 2 - yc) <= 3:
                lines[-1].append(w)
            else:
                lines.append([w])
    # merge lines that sit at the same height and do not overlap horizontally
    items = []
    for ln in lines:
        ln = sorted(ln, key=lambda w: w[0])
        yc = sum((w[1] + w[3]) / 2 for w in ln) / len(ln)
        h = max(w[3] - w[1] for w in ln)
        items.append({"yc": yc, "h": h, "x0": ln[0][0], "x1": ln[-1][2], "words": list(ln)})
    items.sort(key=lambda r: r["yc"])
    rows = []
    for it in items:
        joined = False
        for r in rows[-3:]:
            if abs(r["yc"] - it["yc"]) <= max(3.5, 0.45 * min(r["h"], it["h"])):
                overlap = any(not (w[2] < v[0] or w[0] > v[2]) for w in it["words"] for v in r["words"])
                if not overlap:
                    r["words"] = sorted(r["words"] + it["words"], key=lambda w: w[0])
                    r["x0"] = min(r["x0"], it["x0"])
                    joined = True
                    break
        if not joined:
            rows.append(dict(it))
    if cfg.get("inkLabels"):
        ink_labels(year, pno, rows)
    out = []
    for r in rows:
        out.append({
            "page": pno,
            "x": r["words"][0][0],
            "y": r["yc"],
            "top": min(w[1] for w in r["words"]),
            "bottom": max(w[3] for w in r["words"]),
            "words": r["words"],
            "text": " ".join(w[4] for w in r["words"]).strip(),
        })
    return out


JUNK = re.compile(r"^(?:M|H|\*|-\s*\d{1,2}\s*-|\d{1,2}|LLB|BALLB|\(Hons\.\))$")


def ink_labels(year, pno, rows):
    """2018-2020 scans: OCR often drops a printed option letter ("(A)") that sits
    alone in a column left of the option text. A row indented to the option column,
    with nothing read to its left but ink on the page there, starts an option: a
    placeholder label goes in front of it. Rows at the question column never qualify."""
    from PIL import Image

    img = Image.open(ROOT / "work" / "ocr" / year / f"p{pno:03d}.png").convert("L")
    k = img.width / 595.0
    hits = []
    for i, r in enumerate(rows):
        w0 = r["words"][0]
        if r["x0"] < 125 or LABEL.match(w0[4]) or w0[4] in LABEL_ALIAS or label_of(w0[4], "A"):
            continue
        x0, x1 = r["x0"] - 42, r["x0"] - 6
        top, bot = min(w[1] for w in r["words"]), max(w[3] for w in r["words"])
        box = img.crop((int(x0 * k), int(top * k), int(x1 * k), int(bot * k)))
        ink = box.point(lambda v: 255 if v < 110 else 0)
        dark = ink.histogram()[255]
        bb = ink.getbbox()
        # a label "(A)" is wide; a list number "2." beside a wrapped line is not
        if dark >= 60 and bb and (bb[2] - bb[0]) / k >= 14:
            hits.append([i, dark, x0, x1, top, bot])
    # a label printed between two lines inks both: it belongs to the darker one
    def labelled(j):
        return 0 <= j < len(rows) and bool(label_of(rows[j]["words"][0][4], "A") or LABEL.match(rows[j]["words"][0][4]) or rows[j]["words"][0][4] in LABEL_ALIAS)

    def near(a, b):
        ra, rb = rows[a], rows[b]
        return min(w[1] for w in rb["words"]) - max(w[3] for w in ra["words"]) < 6

    # a label OCR did read sits on the neighbouring line: the ink is that label
    hits = [h for h in hits if not ((labelled(h[0] - 1) and near(h[0] - 1, h[0])) or (labelled(h[0] + 1) and near(h[0], h[0] + 1)))]
    keep = []
    for h in hits:
        if keep and keep[-1][0] == h[0] - 1 and h[4] - keep[-1][5] < 6:
            if h[1] > keep[-1][1]:
                keep[-1] = h
            continue
        keep.append(h)
    for i, dark, x0, x1, top, bot in keep:
        r = rows[i]
        r["words"] = [(x0 + 4, top, x1 - 4, bot, INK_LABEL)] + r["words"]
        r["x0"] = x0 + 4


def is_furniture(row, height):
    t = row["text"].strip()
    if not t or ROUGH.search(t):
        return True
    if all(JUNK.match(w[4]) for w in row["words"]):
        return True
    if SECTION_TITLE.match(t) and len(t) < 90:
        return True
    edge = row["y"] < 0.12 * height or row["y"] > 0.93 * height
    return edge and len(t) <= 22 and bool(FURNITURE.match(t))


INK_LABEL = "\u2063(?)"  # a label the page shows but OCR did not read (see ink_labels)


def label_of(tok, expect):
    if tok == INK_LABEL:
        return expect
    m = re.match(r"^\)([A-D])\($", tok)  # 2020's scan reads "(B)" mirrored as ")B("
    if m:
        return m.group(1)
    m = LABEL.match(tok)
    if m:
        return m.group(1).upper()
    a = LABEL_ALIAS.get(tok)
    return a if a == expect else None


def split_options(words, expect):
    """Split a row's words at option labels from `expect` on. Returns ([(label, text)], lead_text, skipped)."""
    pieces, lead, skipped = [], [], []
    cur = None
    for i, w in enumerate(words):
        lab = label_of(w[4], expect) if expect <= "D" else None
        gap = (w[0] - words[i - 1][2]) if i else 99
        if lab and lab >= expect and (i == 0 or gap > 6):
            while expect < lab:
                skipped.append(expect)
                pieces.append([expect, []])
                expect = chr(ord(expect) + 1)
            cur = [lab, []]
            pieces.append(cur)
            expect = chr(ord(lab) + 1)
            continue
        (cur[1] if cur else lead).append(w[4])
    return [(l, " ".join(t)) for l, t in pieces], " ".join(lead), skipped


def join_text(prev, nxt):
    if not prev:
        return nxt
    if prev.endswith("-") and nxt[:1].islower() and len(prev) > 1 and prev[-2].isalpha():
        return prev[:-1] + nxt
    return prev + " " + nxt


ROMAN = {"I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"}
ROMAN_ORDER = {r: i + 1 for i, r in enumerate(["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"])}
LIST_NEXT = {"&", "and", "follows", "follow", "only", "Only", "are", "is"}


def _roman(t):
    r = t.replace("l", "I").replace("i", "I")
    return r if r in ROMAN else None


def ocr_tidy(s):
    """Windows OCR reads the Roman numerals of statement lists as l / ll / Ill / lV,
    lower-cases match-option letters (c-ll) and reads AI as Al. Fixed here, before any
    hand fix, because they recur on every page."""
    # a printed colon after "option" and a bullet before a series read as a bullet or U+FFFD
    s = re.sub(r"(option)\s*[\u2022\ufffd]", r"\1:", s)
    s = re.sub(r"^[\u2022\ufffd]\s*", "", s)
    # the 2022 and 2024 scans read the letters "gy" as U and "olo" as 010 (technology -> techn010U)
    s = re.sub(r"(?<=[a-z])010U\b", "ology", s)
    s = re.sub(r"(?<=[a-z])U\b", "gy", s)
    s = re.sub(r"\bV R\b", "VR", s)
    # the 2023 scan reads the grave accent of vis-a-vis as a ring, and loses the space after it
    s = re.sub(r"vis-[\u00e5\u00e0\ufffd]-vis", "vis-\u00e0-vis", s)
    s = re.sub(r"vis-\u00e0-vis(?=[A-Z])", "vis-\u00e0-vis ", s)
    s = re.sub(r"(?<=\s)I V\.(?= )", "IV.", s)
    # match pairs: A-ill, c-ll, l-c, IV- B, Ill-D
    def pair(m):
        a, b = m.group(1), m.group(3)
        ra, rb = _roman(a), _roman(b)
        la = a.upper() if len(a) == 1 and a.upper() in "ABCD" else None
        lb = b.upper() if len(b) == 1 and b.upper() in "ABCD" else None
        if la and rb:
            return f"{la}-{rb}"
        if ra and lb:
            return f"{ra}-{lb}"
        return m.group(0)
    s = re.sub(r"(?<![A-Za-z])([A-Za-z]{1,4})(\s?-\s?)([A-Za-z]{1,4})(?![A-Za-z])", pair, s)
    parts = re.split(r"(\s+)", s)
    words = [(i, p) for i, p in enumerate(parts) if p and not p.isspace()]
    for k, (i, t) in enumerate(words):
        m = re.fullmatch(r"(\(?)([lIiV]{1,4})([.,;:)]*)", t)
        if not m or not ("l" in m.group(2) or m.group(2) in ("ill",)):
            continue
        r = _roman(m.group(2))
        nxt = words[k + 1][1] if k + 1 < len(words) else ""
        prv = parts[words[k - 1][0]] if k else ""
        listy = bool(m.group(3)) or nxt in LIST_NEXT or prv.endswith(",") or prv in LIST_NEXT or prv in ("Both",) or not nxt
        if r and (m.group(2) != "Ill" or listy):
            parts[i] = m.group(1) + r + m.group(3)
    s = "".join(parts)
    s = re.sub(r"(?<![A-Za-z])\(Al\)", "(AI)", s)
    s = re.sub(r"(?<![A-Za-z])Al(?=\s+[a-z])", "AI", s)
    s = re.sub(r"(?<![A-Za-z])l(?=[A-Z]{2,})", "I", s)
    return s


def list_breaks(s):
    """Put each item of a printed I. II. III. list on its own line, and break before
    Statement:/Conclusion:/Principle:/Facts: labels. OCR joins them into one line.
    Markers are taken only in sequence (I. then II. then III.), so a stray "I." in prose
    is left alone."""
    out, pos = s, 0
    for mk in ["I", "II", "III", "IV", "V", "VI", "VII"]:
        m = re.compile(r"(?<=\S) (" + mk + r"\. )(?=\S)").search(out, pos)
        if not m:
            break
        out = out[: m.start()] + "\n" + out[m.start() + 1 :]
        pos = m.start() + 1
    if pos == 0 and not re.search(r"(?:^|\n)I\. ", out):
        out = s
    pos2 = 0
    for mk in ["I", "II", "III", "IV", "V", "VI"]:
        m = re.compile(r"(?<=\S) (" + mk + r"\) )(?=\S)").search(out, pos2)
        if not m:
            break
        out = out[: m.start()] + "\n" + out[m.start() + 1 :]
        pos2 = m.start() + 1
    # a lower-case i. ii. iii. list, only when "ii." follows "i." (so "i.e." stays)
    if re.search(r"(?:^|\s)i\. .*\sii\. ", out, re.S):
        pos3 = 0
        for mk in ["i", "ii", "iii", "iv", "v", "vi"]:
            m = re.compile(r"(?<=\S) (" + mk + r"\. )(?=[A-Z])").search(out, pos3)
            if not m:
                break
            out = out[: m.start()] + "\n" + out[m.start() + 1 :]
            pos3 = m.start() + 1
    # numbered items (1) (2) (3) printed one per line
    # an item starts with a capital: "(1) A conclusion", never "both (1) and (2)"
    if re.search(r"\(1\) [A-Z].*\(2\) [A-Z]", out):
        for k in range(1, 8):
            out = re.sub(r"(?<=\S) (?=\(" + str(k) + r"\) [A-Z])", "\n", out, count=1)
    out = re.sub(r"(?<=\S) (?=(?:Conclusions?|Statements?|Principles?|Facts?|Assumptions?|Arguments?)\s?:)", "\n", out)
    # legal-aptitude items (2018-2021) print PRINCIPLE and FACTS as their own paragraphs
    out = re.sub(r"(?<=\S) (?=(?:PRINCIPLE(?: \d)?|FACTS) ?:)", "\n\n", out)
    out = re.sub(r"(?:^|(?<=\n))(PRINCIPLE(?: \d)?|FACTS) ?:", r"**\1** :", out)
    # numbered assumptions "1. ... 2. ..." printed one per line
    if re.search(r"Assumptions? ?:", out):
        out = re.sub(r"(?<=:) (?=1 ?\. [A-Z])", "\n", out, count=1)
        out = re.sub(r"(?<=\S) (?=[2-4]\. [A-Z])", "\n", out)
    out = re.sub(r"Legal\nPrinciples? ?:", lambda m: m.group(0).replace("\n", " "), out)
    out = re.sub(r"(?<=[.?]) (?=Based on the (?:above|given|information))", "\n", out)
    # a capitalised prompt straight after a lowercase word (no full stop) is a printed line break
    out = re.sub(r"(?<=[a-z0-9).?]) (?=(?:Which (?:one )?of the (?:following|conclusions)|Select the (?:correct|most)|Choose the (?:correct|most|appropriate)|Identify the) )", "\n", out)
    return out


OPT_NUMERAL = {"1": "I", "11": "II", "111": "III", "l": "I", "ll": "II", "lll": "III", "lv": "IV", "lV": "IV",
               "Iv": "IV", "1V": "IV", "I": "I", "II": "II", "III": "III", "IV": "IV", "V": "V", "VI": "VI"}
ROMAN_WORDS = {"only", "Only", "and", "Both", "both", "follow", "follows", "Follows", "Follow"}


def roman_option(s):
    """An option made only of statement numerals ("1, 11, lv." / "Both 1 & 11 follow.") is
    read with digits and l for I. Map them, but only when every word is a numeral or one of
    a few joining words, so a real number in prose is never touched."""
    parts = re.split(r"(\s+|,|&|\.)", s)
    words = [w for w in parts if w and not re.fullmatch(r"\s+|,|&|\.", w)]
    if not words or not any(w in OPT_NUMERAL and re.search(r"[1l]", w) for w in words):
        return s
    if not all(w in OPT_NUMERAL or w in ROMAN_WORDS for w in words):
        return s
    return "".join(OPT_NUMERAL.get(w, w) for w in parts)


def tidy(s, ocr=False):
    if ocr:
        s = list_breaks(roman_option(ocr_tidy(s)))
    s = s.replace("\ufffd", "\u2013")
    s = re.sub(r"`\s?(?=\d)", "\u20b9", s)
    s = re.sub(r"[ \t]+", " ", s)
    return s.strip()


def extract(year):
    cfg = YEARS[year]
    doc = fitz.open(ROOT / cfg["pdf"])
    sections = cfg["sections"]
    n = max(b for _, _, b in sections)
    instr = [re.compile(p, re.I) for p in cfg.get("instructions", [])]
    # questions whose printed number OCR lost: {"page", "y", "n"}, matched to the row nearest y
    force_q = cfg.get("forceQ", [])
    # rows that open with the next number but are a numbered line inside a passage
    not_q = cfg.get("notQ", [])

    def is_not_q(pno, y):
        return any(f["page"] == pno and abs(f["y"] - y) <= 6 for f in not_q)

    absent = set(cfg.get("absent", []))
    # text of a question that cannot be kept (its options were on a lost page):
    # {"page", "y0", "y1"}, rows with y0 <= y <= y1 are dropped
    skip = cfg.get("skip", [])

    def section_of(ref):
        for name, a, b in sections:
            if a <= ref <= b:
                return name
        raise SystemExit(f"Q{ref} in no section")

    blocks = []        # {id, page, y, paras:[...], beforeRef}
    questions = []     # {ref, page, y0, y1, pages, stem:[...], options:{}, blockId}
    instructions = []
    anomalies = []
    cur_q = None
    cur_block = None
    open_kind = None
    cur_opt = None
    opt_x = None
    expect_q = 1
    last = None
    next_passage = 1   # the printed numeral the next passage should carry
    starts = []        # (page, x, ref, y) of each question start, to flag one far right of its column

    for pno in range(cfg["pages"][0], cfg["pages"][1] + 1):
        height = doc[pno - 1].rect.height if not cfg.get("ocr") else 842.0
        page_rows = load_rows(year, cfg, pno, doc)
        # the question column of THIS page (odd and even pages of a scan sit at
        # different offsets): the leftmost row opening with a plausible next number
        cands = [r["x"] for r in page_rows if (v := qnum(r["words"][0][4])) is not None and expect_q <= v <= expect_q + 25 and not is_not_q(pno, r["y"])]
        qx = min(cands) if cands else None
        for row in page_rows:
            if is_furniture(row, height):
                continue
            if any(k["page"] == pno and k["y0"] <= row["y"] <= k["y1"] for k in skip):
                continue
            words = row["words"]
            first = words[0][4]
            text = row["text"]

            # question start: the next number, at the question column
            while expect_q in absent:
                expect_q += 1
            v = qnum(first)
            # OCR read the full stop as a figure ("541" for "54.") or lost a
            # leading figure ("08." for "108."): accepted only for the number expected
            bare = re.sub(r"[.,;:se']+$", "", first)
            consumed = 1
            if v != expect_q and (bare in (f"{expect_q}1", f"{expect_q}l", f"{expect_q}I") or (expect_q >= 100 and bare == str(expect_q)[1:])):
                v = expect_q
            # a stray mark before the number ("H18.") or the number split in two ("1 14.")
            if v != expect_q and re.sub(r"^[A-Za-z(']", "", bare) == str(expect_q):
                v = expect_q
            if v != expect_q and len(words) > 1 and re.sub(r"[.,;:se']+$", "", first + words[1][4]) == str(expect_q):
                v, consumed = expect_q, 2
            forced = next((f["n"] for f in force_q if f["page"] == pno and abs(f["y"] - row["y"]) <= 6), None)
            is_q = forced == expect_q or (v == expect_q and qx is not None and row["x"] <= qx + 12 and not is_not_q(pno, row["y"]))
            if forced is not None and forced != expect_q:
                anomalies.append(f"forceQ p{pno} y{round(row['y'])} names Q{forced} but Q{expect_q} is next")
            if is_q:
                if cur_block is not None:
                    cur_block["beforeRef"] = expect_q
                    cur_block = None
                starts.append((pno, row["x"], expect_q, round(row["y"])))
                cur_q = {"ref": expect_q, "page": pno, "y0": row["top"], "y1": row["bottom"], "pages": [pno], "stem": [""], "options": {}, "block": blocks[-1]["id"] if blocks else None}
                questions.append(cur_q)
                expect_q += 1
                rest = words[consumed:] if v == expect_q - 1 else words
                opts, lead, skipped = split_options(rest, "A") if rest else ([], "", [])
                cur_q["stem"][-1] = lead
                open_kind = "stem"
                for l, t in opts:
                    cur_q["options"][l] = t
                    cur_opt = l
                    open_kind = "option"
                if skipped:
                    anomalies.append(f"Q{cur_q['ref']}: option(s) {skipped} not found by OCR")
                last = row
                continue

            # a section heading or a "Directions (Q. a - Q. b)" line always opens a block, even
            # when OCR lost the options above it (2019: Q106-112 ran into Q105's options)
            if open_kind in ("stem", "option") and re.match(r"^(?:\u2063\(\?\) )?(?:SECTION\b|D[a-z]{1,3}ections? \(Q)", text or ""):
                open_kind = "block"
                cur_block = None

            # options
            if cur_q is not None and open_kind in ("stem", "option") and len(cur_q["options"]) < 4:
                expect = chr(ord("A") + len(cur_q["options"]))
                lab = label_of(first, expect)
                if lab and lab >= expect:
                    opts, lead, skipped = split_options(words, expect)
                    for l, t in opts:
                        cur_q["options"][l] = t
                        cur_opt = l
                    if skipped:
                        anomalies.append(f"Q{cur_q['ref']}: option(s) {skipped} not found by OCR")
                    opt_x = words[1][0] if len(words) > 1 else row["x"] + 20
                    open_kind = "option"
                    cur_q["y1"] = max(cur_q["y1"], row["bottom"]) if cur_q["page"] == pno else cur_q["y1"]
                    if pno not in cur_q["pages"]:
                        cur_q["pages"].append(pno)
                    last = row
                    continue
                if open_kind == "option":
                    opts, lead, skipped = split_options(words, expect)
                    if opts and not lead:
                        for l, t in opts:
                            cur_q["options"][l] = t
                            cur_opt = l
                        if skipped:
                            anomalies.append(f"Q{cur_q['ref']}: option(s) {skipped} not found by OCR")
                        last = row
                        continue

            # the next printed passage numeral ("VI.") at the column always opens a block,
            # even when OCR lost the options above it (2023: options that are letters)
            if open_kind in ("stem", "option") and ROMAN_TOKEN.match(first) and ROMAN_ORDER.get(_roman(first.rstrip(".")) or "") == next_passage and qx is not None and row["x"] <= qx + 12:
                open_kind = "block"
                cur_block = None
            # a finished question followed by text left of its options: a new block
            # (unless it starts in lower case: the last option running on, where the
            # scan shifted the margin or a glued label hid where the option text starts)
            run_on = re.match(r"[a-z]", text or "")
            if open_kind == "option" and len(cur_q["options"]) == 4 and opt_x is not None and row["x"] < opt_x - 8 and not run_on:
                open_kind = "block"
                cur_block = None
            if open_kind is None:
                open_kind = "block"

            if open_kind == "block":
                if cur_block is None:
                    cur_block = {"id": f"P{len(blocks) + 1:02d}", "page": pno, "y": row["top"], "paras": [""], "beforeRef": None, "lastPage": pno, "y1": row["bottom"]}
                    blocks.append(cur_block)
                    t = text
                    if ROMAN_TOKEN.match(first):
                        cur_block["printed"] = _roman(first.rstrip(".")) or first.rstrip(".")
                        next_passage = ROMAN_ORDER.get(_roman(cur_block["printed"]) or "", 0) + 1
                        t = " ".join(w[4] for w in words[1:])
                    cur_block["paras"][-1] = t
                else:
                    gap = row["top"] - last["bottom"] if last and last["page"] == pno else 0
                    prev = cur_block["paras"][-1]
                    ended = prev.rstrip().endswith((".", "?", "!", "\u201d", '"', ":", ")"))
                    if ended and (gap > 6 or re.match(r"^(?:[ivx]+\.|\d+\.|[IVX]+\.|\(\w\))", text)):
                        cur_block["paras"].append(text)
                    else:
                        cur_block["paras"][-1] = join_text(prev, text)
                    cur_block["lastPage"] = pno
                    cur_block["y1"] = row["bottom"]
            elif open_kind == "stem":
                if LIST_MARK.match(text):
                    cur_q["stem"].append(text)
                else:
                    cur_q["stem"][-1] = join_text(cur_q["stem"][-1], text)
                if pno not in cur_q["pages"]:
                    cur_q["pages"].append(pno)
            elif open_kind == "option":
                cur_q["options"][cur_opt] = join_text(cur_q["options"][cur_opt], text)
                if pno not in cur_q["pages"]:
                    cur_q["pages"].append(pno)
            last = row

    # block coverage: from the question after it to its named range, else to the next block, within a section
    passages, cover = [], {}
    for i, b in enumerate(blocks):
        text = tidy("\n\n".join(p.strip() for p in b["paras"] if p.strip()), cfg.get("ocr"))
        # a bare section heading ("SECTION - E : MATHEMATICS") is page furniture, not a passage
        if re.fullmatch(r"(?:\u2063\(\?\) )?SECTION\W*[A-E]?\W*[A-Z ]*", text):
            continue
        start = b["beforeRef"]
        if start is None:
            anomalies.append(f"{b['id']} p{b['page']}: text after the last question: {text[:70]}")
            continue
        # the range may follow a general "Directions:" paragraph (2020's legal sets)
        named = None
        for rm in RANGE.finditer(text[:400]):
            if int(rm.group(1)) == start and int(rm.group(2)) >= start:
                named = int(rm.group(2))
                break
        if not named and (any(p.search(text) for p in instr)):
            instructions.append({"beforeRef": str(start), "text": text})
            continue
        nxt = next((x["beforeRef"] for x in blocks[i + 1:] if x["beforeRef"]), n + 1)
        end = named if named else nxt - 1
        sec = section_of(start)
        # 2023 prints each passage's English questions and then its Reasoning ones,
        # so there a passage runs on across the section change
        while not cfg.get("passageSpansSections") and end > start and section_of(end) != sec:
            end -= 1
        passages.append({"id": b["id"], "printed": b.get("printed"), "page": b["page"], "y": b["y"], "lastPage": b["lastPage"], "y1": b["y1"], "refs": [start, end], "text": text})
        for r in range(start, end + 1):
            if named:
                cover[r] = b["id"]  # a set named "For Questions 31-36" beats the passage around it
            else:
                cover.setdefault(r, b["id"])

    have = {q["ref"] for q in questions}
    missing = [r for r in range(1, n + 1) if r not in have and r not in absent]
    if missing:
        anomalies.append(f"questions not found: {missing}")
    # a start well right of the usual question column on pages of the same parity is
    # usually a numbered line inside a passage (2023's "1. If it is sunny...")
    for parity in (0, 1):
        xs = sorted(x for p_, x, _, _ in starts if p_ % 2 == parity)
        if xs:
            med = xs[len(xs) // 2]
            for p_, x, ref, y in starts:
                if p_ % 2 == parity and x > med + 15:
                    anomalies.append(f"Q{ref} starts at x{round(x)} (column x{round(med)}), p{p_} y{y}: a passage line? add notQ")
    rows = []
    for q in questions:
        opts = [tidy(q["options"].get(l, ""), cfg.get("ocr")) for l in "ABCD"]
        if any(not o for o in opts):
            anomalies.append(f"Q{q['ref']}: empty option(s) {[l for l, o in zip('ABCD', opts) if not o]}")
        rows.append({
            "ref": str(q["ref"]),
            "section": section_of(q["ref"]),
            "page": q["page"],
            "pages": q["pages"],
            "y": round(q["y0"], 1),
            "passage": cover.get(q["ref"]),
            "text": tidy("\n".join(s.strip() for s in q["stem"] if s.strip()), cfg.get("ocr")),
            "options": opts,
        })
    out = {
        "year": int(year),
        "source": f"{cfg['pdf']} pages {cfg['pages'][0]}-{cfg['pages'][1]}" + (f" (Set {cfg['set']})" if cfg.get("set") else ""),
        "passages": passages,
        "instructions": instructions,
        "rows": rows,
        "anomalies": anomalies,
    }
    dest = HERE / "data" / f"{year}.questions.json"
    dest.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    per = {}
    for r in rows:
        per[r["section"]] = per.get(r["section"], 0) + 1
    print(f"{year}: {len(rows)} questions, {len(passages)} passages, {len(instructions)} instructions, {len(anomalies)} anomalies -> {dest.name}")
    print("  by section:", per)
    for a in anomalies[:80]:
        print("  !", a)


if __name__ == "__main__":
    for y in sys.argv[1:]:
        extract(y)
