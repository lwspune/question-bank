"""
KCET lane: each figure question's picture, pulled out of the ExamGOAL paper as one image.

    python -P -E scripts/kcet/figures.py 2026-physics

The figure is an image embedded in the page and ExamGOAL's watermark is a separate layer drawn
over it, so the embedded image is clean: it is saved as it is, never a crop of the rendered page
(the MHT-CET Biology lane's finding). The ExamGOAL file prints Chemistry, Mathematics, Physics as
questions 1-60, 61-120, 121-180; a paper's n is its own 1-60.

Layout of a question with several pictures, by default: pictures in the options column (x0 > 45)
are options A-D laid two to a row under their labels; a picture at the stem's margin is the stem's,
stacked above them. data/<paper>.figures.json may override: {"<n>": {"skip": [k...], "labels": "ABCD"}}
(k = 0-based picture index in reading order). Writes <ROOT>/figures/<paper>/Q<nn>.png and
sheet.png, every figure labelled. LOOK at the sheet before committing.
"""
import json
import re
import sys
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(r"C:\Vilas\PYQVault\PYQs\KCET")
DATA = Path(__file__).parent / "data"
OFFSET = {"chemistry": 0, "mathematics": 60, "physics": 120}
PAD = 16
PALE = 170  # a pixel whose darkest channel is above this is watermark tint or paper
LABEL_FONT = ImageFont.truetype("arial.ttf", 30)


def clean(doc, xref):
    """The picture on white, its transparency applied, pale tint removed, ink in grey."""
    pix = fitz.Pixmap(doc, xref)
    smask = doc.extract_image(xref).get("smask")
    if pix.n > 3 or pix.alpha:
        pix = fitz.Pixmap(fitz.csRGB, pix)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    if smask:
        m = fitz.Pixmap(doc, smask)
        mask = Image.frombytes("L", (m.width, m.height), m.samples).resize(img.size)
        img = Image.composite(img, Image.new("RGB", img.size, "white"), mask)
    gray = img.convert("RGB").point(lambda v: v)
    out = Image.new("L", img.size, 255)
    src, dst = gray.load(), out.load()
    for y in range(img.height):
        for x in range(img.width):
            v = min(src[x, y])
            dst[x, y] = 255 if v > PALE else v
    return out.convert("RGB")


def stack(parts):
    w = max(p.width for p in parts)
    h = sum(p.height for p in parts) + PAD * (len(parts) - 1)
    out = Image.new("RGB", (w, h), "white")
    y = 0
    for p in parts:
        out.paste(p, (0, y))
        y += p.height + PAD
    return out


def grid(parts, labels):
    cell_w = max(p.width for p in parts) + 2 * PAD
    cell_h = max(p.height for p in parts) + 56
    rows = (len(parts) + 1) // 2
    out = Image.new("RGB", (cell_w * 2, cell_h * rows), "white")
    draw = ImageDraw.Draw(out)
    for k, p in enumerate(parts):
        x, y = (k % 2) * cell_w, (k // 2) * cell_h
        draw.text((x + PAD, y + 6), f"({labels[k]})", fill="black", font=LABEL_FONT)
        out.paste(p, (x + PAD, y + 48))
    return out


def pictures(doc, lo, hi):
    """{n (1-60): [(x0, xref), ...]} in reading order, for ExamGOAL questions lo+1..hi."""
    found = {}
    last = None
    for p in doc:
        heads = []
        for blk in p.get_text("dict")["blocks"]:
            for ln in blk.get("lines", []):
                m = re.match(r"Q(\d+)\.", "".join(sp["text"] for sp in ln["spans"]))
                if m:
                    heads.append((ln["bbox"][1], int(m.group(1))))
        for info in sorted(p.get_image_info(xrefs=True), key=lambda i: (i["bbox"][1], i["bbox"][0])):
            x0, y0, x1, y1 = info["bbox"]
            if y0 < 60 or y0 > 0.9 * p.rect.height or y1 - y0 <= 20 or x0 > 480:
                continue  # header art, footer logo, the QR codes
            above = [n for (top, n) in heads if top <= y0]
            n = max(above) if above else last
            if n and lo < n <= hi:
                found.setdefault(n - lo, []).append((x0, info["xref"]))
        if heads:
            last = max(n for _, n in heads)
    return found


def main(paper):
    year, subject = paper.split("-")
    lo = OFFSET[subject]
    spec_file = DATA / f"{paper}.figures.json"
    spec = json.loads(spec_file.read_text(encoding="utf-8")) if spec_file.exists() else {}
    doc = fitz.open(ROOT / "examgoal" / f"KCET_{year}.pdf")
    out_dir = ROOT / "figures" / paper
    out_dir.mkdir(parents=True, exist_ok=True)
    made = []
    for n, pics in sorted(pictures(doc, lo, lo + 60).items()):
        s = spec.get(str(n), {})
        pics = [p for k, p in enumerate(pics) if k not in s.get("skip", [])]
        if not pics:
            continue
        imgs = [(x0, clean(doc, xref)) for x0, xref in pics]
        stem = [im for x0, im in imgs if x0 <= 45]
        opts = [im for x0, im in imgs if x0 > 45]
        if len(imgs) == 1:
            im = imgs[0][1]
        else:
            parts = stem + ([grid(opts, s.get("labels", "ABCD"))] if len(opts) > 1 else opts)
            im = parts[0] if len(parts) == 1 else stack(parts)
        im.save(out_dir / f"Q{n:02d}.png", optimize=True)
        made.append((n, im, len(stem), len(opts)))
    width = 1200
    tiles = []
    for n, im, ns, no in made:
        scale = min(1.0, (width - 2 * PAD) / im.width)
        t = im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))))
        tile = Image.new("RGB", (width, t.height + 56), "white")
        ImageDraw.Draw(tile).text((PAD, 6), f"Q{n}  (stem {ns}, options {no})", fill="red", font=LABEL_FONT)
        tile.paste(t, (PAD, 48))
        tiles.append(tile)
    if tiles:
        stack(tiles).save(out_dir / "sheet.png")
    print(f"{paper}: {len(made)} figure(s) -> {out_dir}: " + ", ".join(f"Q{n}({ns}+{no})" for n, _, ns, no in made))


if __name__ == "__main__":
    main(sys.argv[1])
