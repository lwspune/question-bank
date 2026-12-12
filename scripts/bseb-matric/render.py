"""Render one Bihar Board Class 10 paper's pages (image scans: no text layer).

    py scripts/bseb-matric/render.py <paperId> [--dpi=110] [--pages=a-b]

Writes scripts/bseb-matric/out/<paperId>/pNN.png and contact.png, a labelled
thumbnail sheet. The paper id is "<year>-<code>-<set>", e.g. 2026-110-D
(config.ts PAPERS names its file). The scan prints each question in Hindi, then
English: transcribe the English. A reader's pen ticks are not the board's.

Uses `py` (PyMuPDF lives in the user site-packages), never `python -I`.
"""
import os
import re
import sys

import pymupdf
from PIL import Image, ImageDraw

SOURCE_ROOT = r"C:\Vilas\PYQVault\PYQs\Bihar_Board_10\PYQPs"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out")


def pdf_for(paper_id: str) -> str:
    """The source file, read from config.ts PAPERS so the two never disagree."""
    if not re.fullmatch(r"20\d\d-\d{3}-[A-J]", paper_id):
        sys.exit(f"bad paper id {paper_id!r}: want e.g. 2026-110-D")
    cfg = open(os.path.join(HERE, "config.ts"), encoding="utf-8").read()
    m = re.search(r'"' + re.escape(paper_id) + r'":\s*\{[^}]*file:\s*"([^"]+)"', cfg)
    if not m:
        sys.exit(f"{paper_id} is not in config.ts PAPERS")
    return os.path.join(SOURCE_ROOT, m.group(1))


def render(paper_id: str, dpi: int, rng: str) -> None:
    doc = pymupdf.open(pdf_for(paper_id))
    out = os.path.join(OUT, paper_id)
    os.makedirs(out, exist_ok=True)
    a, b = 1, doc.page_count
    if rng:
        a, b = (int(x) for x in rng.split("-"))
    thumbs = []
    for i in range(a, min(b, doc.page_count) + 1):
        page = doc[i - 1]
        page.get_pixmap(dpi=dpi).save(os.path.join(out, f"p{i:02d}.png"))
        t = page.get_pixmap(dpi=20)
        img = Image.frombytes("RGB", (t.width, t.height), t.samples)
        ImageDraw.Draw(img).text((4, 4), f"p{i}", fill=(220, 0, 0))
        thumbs.append(img)
    if not rng:
        cols = 10
        w = max(t.width for t in thumbs)
        h = max(t.height for t in thumbs)
        rows = (len(thumbs) + cols - 1) // cols
        sheet = Image.new("RGB", (w * cols, h * rows), "white")
        for k, t in enumerate(thumbs):
            sheet.paste(t, ((k % cols) * w, (k // cols) * h))
        sheet.save(os.path.join(out, "contact.png"))
    print(f"{paper_id}: pages {a}-{min(b, doc.page_count)} of {doc.page_count} at {dpi} dpi -> {out}")


if __name__ == "__main__":
    args = sys.argv[1:]
    ids = [x for x in args if not x.startswith("--")]
    if len(ids) != 1:
        sys.exit(__doc__)
    dpi = next((int(x.split("=")[1]) for x in args if x.startswith("--dpi=")), 110)
    rng = next((x.split("=")[1] for x in args if x.startswith("--pages=")), "")
    render(ids[0], dpi, rng)
