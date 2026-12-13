"""
Pages of a NEST paper for reading, one sheet per question, and gridded zooms for crop boxes.

  python -P -E scripts/nest/pages.py map <paper>              # the page runs: where each section starts, its language
  python -P -E scripts/nest/pages.py build <paper>            # work/<paper>/q/<n>.png (+ .txt draft, boldkey.json)
  python -P -E scripts/nest/pages.py tcs <paper>              # TCS master sheet: q/NN.png + tickkey.json (2018, 2022-2023)
  python -P -E scripts/nest/pages.py resp <paper> Biology,Chemistry,Mathematics,Physics
                                                              # response sheet, one run per subject (2019-2021)
  python -P -E scripts/nest/pages.py page <paper> <page> [dpi] # one whole page -> work/<paper>/p<NNN>.png
  python -P -E scripts/nest/pages.py zoom <paper> <page> <top> <bottom> <out.png>

`build` needs work/<paper>/runs.json: one entry per run of questions (a run restarts at 1), in
page order, as `map` printed them: {"start": <first page>, "subject": "Biology", "lang": "en"|"hi"}.
Each question's sheet stacks its English page(s), trimmed to the ink, above its Hindi page(s),
so one picture holds both prints. The .txt is the English text layer, a draft only: maths and
symbols in it are broken, so the picture is what is transcribed. boldkey.json (2024 papers): the
option printed in bold on each English question, NEST's key there.

Pages are 1-based as the PDF counts them.
"""
import json
import re
import sys
from pathlib import Path

import fitz
from PIL import Image, ImageChops, ImageDraw

ROOT = Path("C:/Vilas/PYQVault/PYQs/NEST")
FILES = {
    "2018": "NEST-18.pdf",
    "2019-s1": "NEST-2019-Session-1.pdf", "2019-s2": "NEST-2019-Session-2.pdf",
    "2020-s1": "NEST-2020-Session-1.pdf", "2020-s2": "NEST-2020-Session-2.pdf",
    "2021-s1": "NEST-2021-Session-1.pdf", "2021-s2": "NEST-2021-Session-2.pdf",
    "2022-s1": "NEST-2022-Session-1.pdf", "2022-s2": "NEST-2022-Session-2.pdf",
    "2023-s1": "NEST-2023-Session-1.pdf", "2023-s2": "NEST-2023-Session-2.pdf",
    "2024-s1": "NEST-2024-Session-1.pdf", "2024-s2": "NEST-2024-Session-2.pdf",
    "2025": "NEST-25.pdf", "2026": "NEST-26.pdf",
}
ORDER = ["General", "Biology", "Chemistry", "Mathematics", "Physics"]
DEVA = re.compile("[\u0900-\u097F]")
QSTART = re.compile(r"^\s*(\d{1,2})\.\s")


def doc(paper):
    return fitz.open(ROOT / FILES[paper])


def work(paper):
    p = ROOT / "work" / paper
    p.mkdir(parents=True, exist_ok=True)
    return p


def runs_of(d):
    """[(start page 1-based, lang, [(page, qno)]), ...]: a run restarts when the number falls back to 1."""
    runs, cur, last = [], None, 0
    for i, page in enumerate(d, start=1):
        t = page.get_text().strip()
        m = QSTART.match(t) or re.search(r"^\s*(1)\.\s", t, re.M)
        if not m:
            if cur:
                cur[2].append((i, None))
            continue
        n = int(m.group(1))
        if n == 1 or cur is None or n < last:
            cur = [i, "hi" if len(DEVA.findall(t)) > 20 else "en", []]
            runs.append(cur)
        cur[2].append((i, n))
        last = n
    return runs


def cmd_map(paper):
    d = doc(paper)
    for start, lang, pages in runs_of(d):
        qs = [n for _, n in pages if n]
        snippet = d[start - 1].get_text().strip().replace("\n", " ")[:70]
        print(f"start p{start:3}  {lang}  q{qs[0]}-{qs[-1]} ({len(qs)})  {snippet}")


def trimmed(page, dpi=110):
    """The page rendered and cut to its ink, without the 'Page N' footer."""
    pix = page.get_pixmap(dpi=dpi)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    foot = [b for b in page.get_text("blocks") if re.fullmatch(r"\s*Page \d+\s*", b[4])]
    if foot:
        y = int(min(b[1] for b in foot) * dpi / 72) - 4
        img = img.crop((0, 0, img.width, max(y, 1)))
    bbox = ImageChops.difference(img, Image.new("RGB", img.size, "white")).getbbox()
    if bbox:
        l, t, r, b = bbox
        img = img.crop((max(l - 8, 0), max(t - 8, 0), min(r + 8, img.width), min(b + 8, img.height)))
    return img


def stack(images, gap=14):
    w = max(i.width for i in images)
    h = sum(i.height for i in images) + gap * (len(images) - 1)
    out = Image.new("RGB", (w, h), "white")
    y = 0
    dr = ImageDraw.Draw(out)
    for k, i in enumerate(images):
        out.paste(i, (0, y))
        y += i.height
        if k < len(images) - 1:
            dr.line([(0, y + gap // 2), (w, y + gap // 2)], fill=(200, 0, 0), width=2)
            y += gap
    return out


def bold_option(page):
    """The option letter whose label span is bold (2024: NEST's key), or None."""
    hits = []
    for b in page.get_text("dict")["blocks"]:
        for line in b.get("lines", []):
            for s in line["spans"]:
                m = re.match(r"\s*([A-D])\.", s["text"])
                if m and (s["flags"] & 16 or "Bold" in s["font"]):
                    hits.append(m.group(1))
    return hits[0] if len(hits) == 1 else (hits or None)


def cmd_build(paper):
    d = doc(paper)
    out = work(paper)
    spec = json.loads((out / "runs.json").read_text(encoding="utf-8"))
    runs = runs_of(d)
    starts = {r[0]: r for r in runs}
    pages = {}  # (subject, printed) -> {"en": [pages], "hi": [pages]}
    for s in spec:
        run = starts.get(s["start"])
        if not run:
            sys.exit(f"runs.json: no run starts on page {s['start']} (pages.py map {paper})")
        cur = None
        for pg, n in run[2]:
            if n:
                cur = pages.setdefault((s["subject"], n), {"en": [], "hi": []})
            if cur is not None:
                cur[s["lang"]].append(pg)
    qdir = out / "q"
    qdir.mkdir(exist_ok=True)
    subjects = [s for s in ORDER if any(k[0] == s for k in pages)]
    numbered = [(subj, k[1]) for subj in subjects for k in sorted(pages) if k[0] == subj]
    bold = {}
    for n, (subj, printed) in enumerate(numbered, start=1):
        p = pages[(subj, printed)]
        imgs = [trimmed(d[pg - 1]) for pg in p["en"] + p["hi"]]
        stack(imgs).save(qdir / f"{n:02d}.png")
        txt = "\n".join(d[pg - 1].get_text() for pg in p["en"])
        (qdir / f"{n:02d}.txt").write_text(f"[{subj} {printed}] pages en {p['en']} hi {p['hi']}\n{txt}", encoding="utf-8")
        if p["en"]:
            bold[n] = bold_option(d[p["en"][0] - 1])
    (out / "boldkey.json").write_text(json.dumps(bold, indent=0), encoding="utf-8")
    print(f"{paper}: {len(numbered)} questions -> {qdir}; subjects {subjects}")


QHEAD = re.compile(r"Question Number\s*:\s*(\d+).*?Question Type\s*:\s*(\w+)")
MARKS = re.compile(r"Correct Marks\s*:\s*([\d.]+)\s*Wrong Marks\s*:\s*([\d.]+)")
OPTID = re.compile(r"^\s*\d{6,}\.\s*$")
GROUP = re.compile(r"\((\d+)\s*to\s*(\d+)\)")


def tcs_items(d):
    """Every question header, section title, marks line and option id of a TCS master sheet, in order."""
    items = []
    for i, page in enumerate(d, start=1):
        blocks = [b for b in page.get_text("dict")["blocks"] if b["type"] == 0]
        blocks.sort(key=lambda b: (round(b["bbox"][1]), b["bbox"][0]))
        k = 0
        while k < len(blocks):
            b = blocks[k]
            spans = [s for l in b["lines"] for s in l["spans"]]
            text = " ".join(s["text"] for s in spans).strip()
            y0, y1 = b["bbox"][1], b["bbox"][3]
            if text.startswith("Question Number"):
                # the header wraps over two or three blocks: join until "Option Orientation"
                full, j = text, k
                while "Orientation" not in full and j + 1 < len(blocks):
                    j += 1
                    full += " " + " ".join(s["text"] for l in blocks[j]["lines"] for s in l["spans"])
                m = QHEAD.search(full)
                items.append({"kind": "q", "page": i, "y": y0, "n": int(m.group(1)), "type": m.group(2)})
                # 2022 prints the marks line inside the header block, so the join swallows it
                mm = MARKS.search(full)
                if mm:
                    items.append({"kind": "marks", "page": i, "y": y0, "correct": float(mm.group(1)), "wrong": float(mm.group(2))})
                k = j + 1
                continue
            m = MARKS.search(text)
            if m:
                items.append({"kind": "marks", "page": i, "y": y0, "correct": float(m.group(1)), "wrong": float(m.group(2))})
            elif text in ORDER or (len(spans) == 1 and spans[0]["size"] > 13 and text and not OPTID.match(text)):
                items.append({"kind": "title", "page": i, "y": y0, "text": text})
            elif OPTID.match(text):
                c = spans[0]["color"]
                r, g = (c >> 16) & 255, (c >> 8) & 255
                items.append({"kind": "opt", "page": i, "y": y0, "y1": y1, "ok": g > r})
            elif text.endswith("Options :"):
                items.append({"kind": "optstart", "page": i, "y": y0})
            elif "Question Numbers" in text and GROUP.search(text):
                # 2018: a passage shared by several questions, printed before the first of them
                lo, hi = map(int, GROUP.search(text).groups())
                items.append({"kind": "group", "page": i, "y": y0, "lo": lo, "hi": hi})
            k += 1
        # 2018 prints no option ids: each option is a full-width picture with its tick drawn in it
        for b in page.get_text("dict")["blocks"]:
            x0, y0, x1, y1 = b["bbox"]
            if b["type"] == 1 and x1 - x0 > 400 and y1 - y0 > 5:
                items.append({"kind": "img", "page": i, "y": y0, "y1": y1, "x0": x0})
    items.sort(key=lambda it: (it["page"], round(it["y"])))
    return items


def tick_of(img, dpi, it):
    """True for a green tick, False for a red cross, None if neither: read off the picture's left edge."""
    s = dpi / 72
    box = (int(it["x0"] * s), int(it["y"] * s), int((it["x0"] + 20) * s), int(it["y1"] * s))
    green = red = 0
    for r, g, b in img.crop(box).getdata():
        if g > r + 60 and g > b + 30:
            green += 1
        elif r > g + 60 and r > b + 60:
            red += 1
    return True if green > red and green > 4 else False if red > 4 else None


def save_sheet(qdir, idx, parts):
    """q/NN.png stacked from page slices, and q/NN.map.json saying where each slice came from."""
    sheet = stack([p["img"] for p in parts])
    sheet.save(qdir / f"{idx:02d}.png")
    segs, y = [], 0
    for p in parts:
        h = p["img"].height
        segs.append({"page": p["page"], "top": p["top"], "bot": p["bot"], "y0": y, "y1": y + h})
        y += h + 14
    (qdir / f"{idx:02d}.map.json").write_text(json.dumps({"width": sheet.width, "segments": segs}), encoding="utf-8")


RESP_Q = re.compile(r"^Q\.(\d+)$")
RESP_OPT = re.compile(r"^(\d)\.\s*$")
RESP_BOX = ("Question Type", "Question ID", "Status", "Chosen Option", "Marks :")
# 2019's response sheets embed their fonts with a shifted encoding ("Q.1" reads "o4="), the same
# swap on every page and both sessions. Enough of it to find heads, options, boxes and passages;
# the pictures are what is transcribed, so the rest of the text never needs decoding.
CIPHER = {"2019-s1", "2019-s2"}
CIPHER_TABLE = str.maketrans({
    "o": "Q", "4": ".", "F": ":", "3": "-", "6": "0", "=": "1", ">": "2", "?": "3", "@": "4", "A": "5",
    "B": "6", "C": "7", "D": "8", "E": "9", "\u00b6": "u", "\u00ea": "e", "\u00a7": "s",
    "\u2022": "t", "\u00ee": "i", "\u2020": "o", "\u00fc": "n", "r": "T", "\u221e": "y",
    "\u00b0": "p", "a": "I", "V": "D", "q": "S", "\u00dc": "a", "U": "C", "\u00ec": "h",
    "m": "O", "e": "M", "\u00a3": "r", "\u00f1": "k", "\u00fb": "m", "\u00eb": "f",
})


def cmd_resp(paper, subjects, dpi=110):
    """Candidate response sheets (2019-2021): 'Q.N', options numbered 1-4 in green (NEST's key) or
    red, the candidate's status box below; one question per page (2021) or several (2020, browser
    prints with a header and footer line). The sheet keeps each question and its options only: the
    participant details above the first 'Q.N' and every status box are never cut. Content above a
    page's first 'Q.N' continues the question before it. `subjects` names each run (the number
    restarts at 1)."""
    d = doc(paper)
    out = work(paper)
    qdir = out / "q"
    qdir.mkdir(exist_ok=True)
    qs = []
    dec = (lambda t: t.translate(CIPHER_TABLE)) if paper in CIPHER else (lambda t: t)

    def qtype(text):
        ty = re.search(r"Question Type\s*:\s*(\w+)", dec(text))
        return ty.group(1) if ty else None

    for i, page in enumerate(d, start=1):
        spans = [s for b in page.get_text("dict")["blocks"] if b["type"] == 0 for l in b["lines"] for s in l["spans"]]
        for sp in spans:
            sp["text"] = dec(sp["text"])
        H = page.rect.height
        heads = sorted((s for s in spans if RESP_Q.match(s["text"].strip())), key=lambda s: s["bbox"][1])
        # every line of a status box (it can split across pages, so any of them may come first)
        boxes = sorted((s["bbox"][1] for s in spans if s["text"].startswith(RESP_BOX)))
        foot = next((s for s in spans if re.fullmatch(r"Page \d+/\d+", s["text"].strip())), None)
        # a browser print carries a header line (y < 14) and a footer line (within 20 of the bottom)
        hdr = [s["bbox"][3] for s in spans if s["bbox"][3] < 14]
        ftr = [s["bbox"][1] for s in spans if s["bbox"][1] > H - 20]
        page_top = max(hdr) + 2 if hdr else 0
        page_bot = foot["bbox"][1] - 4 if foot else (min(ftr) - 4 if ftr else H)
        if not heads and not qs:
            continue  # the cover: participant details, never read
        # (record, top, bottom): content above the first head belongs to the question before it
        segs = []
        # a spill-over always ends in its status box, so content above the first head counts only
        # when a box sits above it (or the page has no head at all)
        first = heads[0]["bbox"][1] if heads else page_bot
        under = [y for y in boxes if y < first]
        if qs and (not heads or under):
            segs.append((qs[-1], page_top, (under[0] - 6) if under else page_bot))
            if qs[-1]["type"] is None:  # its status box spilled onto this page
                qs[-1]["type"] = qtype(page.get_text(clip=fitz.Rect(0, 0, page.rect.width, first)))
        comps = [s["bbox"][1] for s in spans if s["text"].strip() == "Comprehension:"]
        for k, h in enumerate(heads):
            y0 = h["bbox"][1]
            nxt = heads[k + 1]["bbox"][1] if k + 1 < len(heads) else None
            # 2020 prints a comprehension question's passage above its Q.N, after the box before it
            floor = max([page_top] + [y for y in boxes if y < y0] + [g["bbox"][1] for g in heads[:k]])
            passage = [c for c in comps if floor < c < y0]
            y0 = min(passage) if passage else y0
            below = [y for y in boxes if y > y0 and (nxt is None or y < nxt)]
            y1 = (below[0] - 6) if below else ((nxt - 4) if nxt is not None else page_bot)
            rec = {"n": int(RESP_Q.match(h["text"].strip()).group(1)), "type": None, "opts": [], "parts": [], "pages": []}
            # this question's type is printed in the first status box under its head
            region = fitz.Rect(0, y0, page.rect.width, (nxt - 1) if nxt is not None else H)
            rec["type"] = qtype(page.get_text(clip=region))
            qs.append(rec)
            segs.append((rec, y0, y1))
        pix = page.get_pixmap(dpi=dpi)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        sc = dpi / 72
        for rec, top, bottom in segs:
            for s in spans:
                if RESP_OPT.match(s["text"]) and top <= s["bbox"][1] < bottom:
                    c = s["color"]
                    rec["opts"].append((c >> 8) & 255 > (c >> 16) & 255)
            t, b = max(int(top * sc) - 4, 0), min(int(bottom * sc), img.height)
            if b - t > 8:
                rec["parts"].append({"img": img.crop((0, t, img.width, b)), "page": i, "top": t / img.height, "bot": b / img.height})
            rec["pages"].append(i)
    runs, cur = [], None
    for q in qs:
        if q["n"] == 1 or cur is None:
            cur = []
            runs.append(cur)
        cur.append(q)
    if len(runs) != len(subjects):
        sys.exit(f"{paper}: {len(runs)} runs of questions, {len(subjects)} subjects given")
    key, idx = {}, 0
    for subj, run in zip(subjects, runs):
        for q in run:
            idx += 1
            save_sheet(qdir, idx, q["parts"])
            ok = ["ABCDEFGH"[j] for j, g in enumerate(q["opts"]) if g]
            key[idx] = ok[0] if len(ok) == 1 and q["type"] == "MCQ" else ok
            (qdir / f"{idx:02d}.txt").write_text(
                f"[{subj} {q['n']}] {q['type']} pages {q['pages']} options {len(q['opts'])} key {key[idx]}\n", encoding="utf-8")
        types = [q["type"] for q in run]
        print(f"  {subj}: {len(run)} q, MCQ {types.count('MCQ')}, MSQ {types.count('MSQ')}")
    (out / "tickkey.json").write_text(json.dumps(key, indent=0), encoding="utf-8")
    odd = [i for i in range(1, idx + 1) if not key[i]]
    four = [i for i, q in enumerate([q for r in runs for q in r], 1) if len(q["opts"]) != 4]
    print(f"{paper}: {idx} questions -> {qdir}; no tick: {odd or 'none'}; not 4 options: {four or 'none'}")


def cmd_tcs(paper, dpi=110):
    """TCS master sheets (2018-2023): one sheet per question + tickkey.json + the section summary."""
    d = doc(paper)
    out = work(paper)
    qdir = out / "q"
    qdir.mkdir(exist_ok=True)
    items = tcs_items(d)
    renders = {}

    def page_img(i):
        if i not in renders:
            pix = d[i - 1].get_pixmap(dpi=dpi)
            renders[i] = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        return renders[i]

    def slice_(i, y0, y1):
        img = page_img(i)
        s = dpi / 72
        top, bot = max(int(y0 * s) - 4, 0), min(int(y1 * s) + 2, img.height)
        if bot - top <= 8:
            return None
        return {"img": img.crop((0, top, img.width, bot)), "page": i, "top": top / img.height, "bot": bot / img.height}

    def slices(it, end):
        endp, endy = (end["page"], end["y"]) if end else (len(d), d[-1].rect.height)
        out_ = []
        for pg in range(it["page"], endp + 1):
            sl = slice_(pg, it["y"] if pg == it["page"] else 0, endy if pg == endp else d[pg - 1].rect.height)
            if sl:
                out_.append(sl)
        return out_

    qs, section, shared = [], None, {}
    for k, it in enumerate(items):
        if it["kind"] == "title":
            section = it["text"]
        if it["kind"] == "group":
            nxt = next((x for x in items[k + 1:] if x["kind"] == "q"), None)
            for n in range(it["lo"], it["hi"] + 1):
                shared[n] = slices(it, nxt)
        if it["kind"] != "q":
            continue
        end = next((x for x in items[k + 1:] if x["kind"] in ("q", "title", "group")), None)
        marks = next((x for x in items[k + 1:] if x["kind"] == "marks"), None)
        span = items[k + 1:(items.index(end) if end else len(items))]
        opts = [x for x in span if x["kind"] == "opt"]
        if not opts:
            start = next((j for j, x in enumerate(span) if x["kind"] == "optstart"), None)
            if start is not None:
                # the first four pictures: a section name printed as a picture can follow the last option
                opts = [{**x, "ok": tick_of(page_img(x["page"]), dpi, x)} for x in span[start + 1:] if x["kind"] == "img"][:4]
        endp, endy = (end["page"], end["y"]) if end else (len(d), d[-1].rect.height)
        parts = []
        for pg in range(it["page"], endp + 1):
            y0 = it["y"] if pg == it["page"] else 0
            y1 = endy if pg == endp else d[pg - 1].rect.height
            sl = slice_(pg, y0, y1)
            if sl:
                parts.append(sl)
        qs.append({"n": it["n"], "section": section, "type": it["type"], "marks": marks, "opts": opts,
                   "pages": list(range(it["page"], endp + 1)), "parts": shared.get(it["n"], []) + parts})
    key = {}
    for idx, q in enumerate(qs, start=1):
        save_sheet(qdir, idx, q["parts"])
        ok = ["ABCDEFGH"[j] for j, o in enumerate(q["opts"]) if o["ok"]]
        if any(o["ok"] is None for o in q["opts"]):
            ok = []  # an unreadable tick: report the question as odd rather than guess
        key[idx] = ok[0] if len(ok) == 1 and q["type"] == "MCQ" else ok
        mk = q["marks"]
        (qdir / f"{idx:02d}.txt").write_text(
            f"[{q['section']} {q['n']}] {q['type']} +{mk['correct']}/-{mk['wrong']} pages {q['pages']} options {len(q['opts'])} key {key[idx]}\n",
            encoding="utf-8")
    (out / "tickkey.json").write_text(json.dumps(key, indent=0), encoding="utf-8")
    summary = []
    for q in qs:
        sig = (q["section"], q["type"], q["marks"]["correct"], q["marks"]["wrong"])
        if summary and summary[-1][0] == sig:
            summary[-1][1] += 1
        else:
            summary.append([sig, 1])
    for sig, c in summary:
        print(f"  {sig[0]}: {c} x {sig[1]} +{sig[2]}/-{sig[3]}")
    odd = [i for i, q in enumerate(qs, 1) if len(q["opts"]) != 4 or not key[i]]
    print(f"{paper}: {len(qs)} questions -> {qdir}; odd (not 4 options or no tick): {odd or 'none'}")


def sheet_box(paper, nn, box):
    """A crop drawn on a TCS sheet (q/NN.png pixels, l t r b) as figures.py's {page, box} in page fractions."""
    m = json.loads((work(paper) / "q" / f"{nn:02d}.map.json").read_text(encoding="utf-8"))
    l, t, r, b = box
    for sg in m["segments"]:
        if sg["y0"] <= t < sg["y1"]:
            h = sg["y1"] - sg["y0"]
            f = lambda y: round(sg["top"] + (min(max(y, sg["y0"]), sg["y1"]) - sg["y0"]) / h * (sg["bot"] - sg["top"]), 4)
            return {"page": sg["page"], "box": [round(l / m["width"], 4), f(t), round(r / m["width"], 4), f(b)]}
    raise SystemExit(f"Q{nn}: y {t} is outside the sheet")


def cmd_page(paper, page_no, dpi=110):
    d = doc(paper)
    dest = work(paper) / f"p{page_no:03d}.png"
    d[page_no - 1].get_pixmap(dpi=dpi).save(dest)
    print(dest)


def cmd_zoom(paper, page_no, top, bottom, dest):
    page = doc(paper)[page_no - 1]
    r = page.rect
    clip = fitz.Rect(r.x0, r.y0 + top * r.height, r.x1, r.y0 + bottom * r.height)
    pix = page.get_pixmap(dpi=200, clip=clip)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    dr = ImageDraw.Draw(img)
    W, H = img.size
    page_h = H / (bottom - top)
    for k in range(0, 21):
        x = int(W * k / 20)
        dr.line([(x, 0), (x, H)], fill=(255, 0, 0) if k % 2 == 0 else (255, 170, 170), width=1)
        dr.text((x + 2, 2), f"{k / 20:.2f}", fill=(255, 0, 0))
    f = (int(top * 20) + 1) / 20
    while f < bottom:
        y = int((f - top) * page_h)
        dr.line([(0, y), (W, y)], fill=(0, 0, 255), width=1)
        dr.text((2, y + 2), f"{f:.2f}", fill=(0, 0, 255))
        f = round(f + 0.05, 2)
    img.save(dest)
    print(f"{dest}: page {page_no}, {top}-{bottom}")


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    a = sys.argv[1:]
    if a[:1] == ["map"]:
        cmd_map(a[1])
    elif a[:1] == ["build"]:
        cmd_build(a[1])
    elif a[:1] == ["tcs"]:
        cmd_tcs(a[1])
    elif a[:1] == ["resp"]:
        cmd_resp(a[1], a[2].split(","))
    elif a[:1] == ["sheetbox"]:
        print(json.dumps(sheet_box(a[1], int(a[2]), [float(v) for v in a[3:7]])))
    elif a[:1] == ["page"]:
        cmd_page(a[1], int(a[2]), int(a[3]) if len(a) > 3 else 110)
    elif a[:1] == ["zoom"]:
        cmd_zoom(a[1], int(a[2]), float(a[3]), float(a[4]), a[5])
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
