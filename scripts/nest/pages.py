"""
Pages of a NEST paper for reading, one sheet per question, and gridded zooms for crop boxes.

  python -P -E scripts/nest/pages.py map <paper>              # the page runs: where each section starts, its language
  python -P -E scripts/nest/pages.py build <paper>            # work/<paper>/q/<n>.png (+ .txt draft, boldkey.json)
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
    elif a[:1] == ["page"]:
        cmd_page(a[1], int(a[2]), int(a[3]) if len(a) > 3 else 110)
    elif a[:1] == ["zoom"]:
        cmd_zoom(a[1], int(a[2]), float(a[3]), float(a[4]), a[5])
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
