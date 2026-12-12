"""
Booklet pages for reading, and gridded zooms for placing a figure's crop box.

  python -P -E scripts/wbjee/pages.py render <paper> [dpi]          # work/<paper>/p<NN>.png, every page
  python -P -E scripts/wbjee/pages.py zoom <paper> <page> <top> <bottom> <out.png>

<paper> is "2024-maths" or "2024-pc"; pages are 1-based as the PDF counts them. `zoom` cuts the
band top..bottom (fractions of the page height) at 200 dpi and draws a grid every 0.05 of the
PAGE (labelled), so a figure's box can be read off as page fractions for crop.box.

The booklets are scans (2023 has a text layer, but its Bengali is a legacy font and its symbols
are broken), so every question is read from these pictures.
"""
import sys
from pathlib import Path

import fitz
from PIL import Image, ImageDraw

ROOT = Path("C:/Vilas/PYQVault/PYQs/WBJEE")


def pdf_of(paper: str) -> Path:
    year, kind = paper.split("-")
    return ROOT / "papers" / f"{year}_{'Maths' if kind == 'maths' else 'PhysChem'}.pdf"


def render(paper: str, dpi: int = 120):
    out = ROOT / "work" / paper
    out.mkdir(parents=True, exist_ok=True)
    doc = fitz.open(pdf_of(paper))
    for i, page in enumerate(doc, start=1):
        page.get_pixmap(dpi=dpi).save(out / f"p{i:02d}.png")
    print(f"{paper}: {len(doc)} pages -> {out}")


def zoom(paper: str, page_no: int, top: float, bottom: float, dest: str):
    doc = fitz.open(pdf_of(paper))
    page = doc[page_no - 1]
    r = page.rect
    clip = fitz.Rect(r.x0, r.y0 + top * r.height, r.x1, r.y0 + bottom * r.height)
    pix = page.get_pixmap(dpi=200, clip=clip)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    d = ImageDraw.Draw(img)
    W, H = img.size
    page_h = H / (bottom - top)
    for k in range(0, 21):
        x = int(W * k / 20)
        d.line([(x, 0), (x, H)], fill=(255, 0, 0) if k % 2 == 0 else (255, 170, 170), width=1)
        d.text((x + 2, 2), f"{k / 20:.2f}", fill=(255, 0, 0))
    f = (int(top * 20) + 1) / 20
    while f < bottom:
        y = int((f - top) * page_h)
        d.line([(0, y), (W, y)], fill=(0, 0, 255), width=1)
        d.text((2, y + 2), f"{f:.2f}", fill=(0, 0, 255))
        f = round(f + 0.05, 2)
    img.save(dest)
    print(f"{dest}: page {page_no}, {top}-{bottom}")


def main():
    cmd = sys.argv[1]
    if cmd == "render":
        render(sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 120)
    elif cmd == "zoom":
        zoom(sys.argv[2], int(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5]), sys.argv[6])
    else:
        sys.exit("usage: pages.py render <paper> [dpi] | zoom <paper> <page> <top> <bottom> <out.png>")


if __name__ == "__main__":
    main()
