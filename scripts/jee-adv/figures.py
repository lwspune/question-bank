"""
JEE Advanced lane: each question's figure, cut from the paper PDF, as one image.

    python -P -E scripts/jee-adv/figures.py 2026-p1

Reads scripts/jee-adv/data/<paper>.figures.json: {"<n>": {"boxes": [[page, top, bottom, left, right], ...],
"grid": "ABCD"}}, page 1-based and the rest fractions of the page. One box is cut as it is; several
are stacked, or with "grid" laid two to a row under their printed labels ((A)-(D) for picture
options, (P)-(S) for a picture list). Writes <ROOT>/figures/<paper>/Q<nn>.png (white background,
trimmed to the ink) and sheet.png, every figure labelled. LOOK at the sheet before committing.
"""
import json
import sys
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(r"C:\Vilas\PYQVault\PYQs\JEE_Advanced")
DATA = Path(__file__).parent / "data"
DPI = 200
PAD = 16
LABEL_FONT = ImageFont.truetype("arial.ttf", 30)


def trim(im):
    gray = ImageOps.invert(im.convert("L")).point(lambda v: 255 if v > 24 else 0)
    box = gray.getbbox()
    if not box:
        return im
    x0, y0, x1, y1 = box
    return im.crop((max(0, x0 - PAD), max(0, y0 - PAD), min(im.width, x1 + PAD), min(im.height, y1 + PAD)))


def strip_frame(im):
    """White out a question box's border lines caught at the crop's edges (GATE lane's rule)."""
    import numpy as np

    a = np.array(im.convert("RGB"))
    for _ in range(3):
        ink = a.min(axis=2) < 235
        h, w = ink.shape
        cols = [x for x in range(w) if (x < 0.12 * w or x > 0.88 * w) and ink[:, x].mean() > 0.85]
        rows = [y for y in range(h) if (y < 0.12 * h or y > 0.88 * h) and ink[y, :].mean() > 0.85]
        if not cols and not rows:
            break
        a[:, cols] = 255
        a[rows, :] = 255
    return Image.fromarray(a)


def cut(doc, box, keep_frame=False):
    """keep_frame: the figure's own edge is a full-width line (a box drawn in it), so do not strip it."""
    page, top, bottom, left, right = box
    p = doc[page - 1]
    r = p.rect
    clip = fitz.Rect(r.width * left, r.height * top, r.width * right, r.height * bottom)
    pix = p.get_pixmap(dpi=DPI, clip=clip)
    im = trim(Image.frombytes("RGB", (pix.width, pix.height), pix.samples))
    return im if keep_frame else trim(strip_frame(im))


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


def main(paper):
    year, p = paper.split("-p")
    spec = json.loads((DATA / f"{paper}.figures.json").read_text(encoding="utf-8"))
    doc = fitz.open(ROOT / "papers" / f"{year}_{p}_English.pdf")
    out_dir = ROOT / "figures" / paper
    out_dir.mkdir(parents=True, exist_ok=True)
    made = []
    for n in sorted(spec, key=int):
        s = spec[n]
        parts = [cut(doc, b, s.get("keepFrame", False)) for b in s["boxes"]]
        im = grid(parts, s["grid"]) if s.get("grid") else (parts[0] if len(parts) == 1 else stack(parts))
        path = out_dir / f"Q{int(n):02d}.png"
        im.save(path, optimize=True)
        made.append((int(n), im))
    # The sheet: every figure under its number, to LOOK at.
    width = 1400
    tiles = []
    for n, im in made:
        scale = min(1.0, (width - 2 * PAD) / im.width)
        t = im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))))
        tile = Image.new("RGB", (width, t.height + 56), "white")
        ImageDraw.Draw(tile).text((PAD, 6), f"Q{n}", fill="red", font=LABEL_FONT)
        tile.paste(t, (PAD, 48))
        tiles.append(tile)
    if tiles:
        stack(tiles).save(out_dir / "sheet.png")
    print(f"{paper}: {len(made)} figure(s) -> {out_dir}")


if __name__ == "__main__":
    main(sys.argv[1])
