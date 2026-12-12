"""Render one Karnataka II PUC paper's pages, or print its text layer.

    py scripts/kseab-puc/render.py <paperId> [--dpi=150]          # question paper pages
    py scripts/kseab-puc/render.py <paperId> --scheme             # the scheme of evaluation's pages
    py scripts/kseab-puc/render.py <paperId> --text[=a-b]         # the paper's text layer, pages a..b (1-based)
    py scripts/kseab-puc/render.py <paperId> --scheme --text      # the scheme's text layer

Writes scripts/kseab-puc/out/<paperId>/pNN.png (or out/<paperId>-scheme/) and
contact.png, a labelled thumbnail sheet: one look shows where the Kannada print
ends and the English begins.

The paper id is "<year>-<code>-EX<n>", e.g. 2026-33-EX1 (lib.ts filesFor). The
PDFs carry a text layer; the English text is usually clean, the Kannada is a
legacy font and extracts as garbage. The page IMAGE is the source of record:
the text layer drops maths set as drawings and some option letters, so read the
page wherever the text looks incomplete. Read the SCHEME only after the blind
pass is written (lane README).

Uses `py` (PyMuPDF lives in the user site-packages), never `python -I`.
"""
import os
import re
import sys

import pymupdf
from PIL import Image, ImageDraw

SOURCE_ROOT = r"C:\Vilas\PYQVault\PYQs\Karnataka_PUC\PYQPs"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out")


def pdf_for(paper_id: str, scheme: bool = False) -> str:
    m = re.fullmatch(r"(20\d\d)-(\d{2})-EX(\d)", paper_id)
    if not m:
        sys.exit(f"bad paper id {paper_id!r}: want e.g. 2026-33-EX1")
    year, code, exam = m.groups()
    kind = "MP" if scheme else "QP"
    return os.path.join(SOURCE_ROOT, f"{code}_{kind}_EX{exam}_{int(year) + 1}.pdf")


def render(paper_id: str, dpi: int, scheme: bool) -> None:
    doc = pymupdf.open(pdf_for(paper_id, scheme))
    out = os.path.join(OUT, paper_id + ("-scheme" if scheme else ""))
    os.makedirs(out, exist_ok=True)
    thumbs = []
    for i, page in enumerate(doc, start=1):
        page.get_pixmap(dpi=dpi).save(os.path.join(out, f"p{i:02d}.png"))
        t = page.get_pixmap(dpi=30)
        img = Image.frombytes("RGB", (t.width, t.height), t.samples)
        ImageDraw.Draw(img).text((6, 6), f"p{i}", fill=(220, 0, 0))
        thumbs.append(img)
    cols = 8
    w = max(t.width for t in thumbs)
    h = max(t.height for t in thumbs)
    rows = (len(thumbs) + cols - 1) // cols
    sheet = Image.new("RGB", (w * cols, h * rows), "white")
    for k, t in enumerate(thumbs):
        sheet.paste(t, ((k % cols) * w, (k // cols) * h))
    sheet.save(os.path.join(out, "contact.png"))
    print(f"{paper_id}{' scheme' if scheme else ''}: {doc.page_count} pages -> {out}")


def text(paper_id: str, scheme: bool, rng: str) -> None:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    doc = pymupdf.open(pdf_for(paper_id, scheme))
    a, b = 1, doc.page_count
    if rng:
        a, b = (int(x) for x in rng.split("-"))
    for i in range(a - 1, min(b, doc.page_count)):
        print(f"=== p{i + 1}")
        print(doc[i].get_text().rstrip())


if __name__ == "__main__":
    args = sys.argv[1:]
    ids = [a for a in args if not a.startswith("--")]
    if len(ids) != 1:
        sys.exit(__doc__)
    scheme = "--scheme" in args
    dpi = next((int(a.split("=")[1]) for a in args if a.startswith("--dpi=")), 150)
    t = next((a for a in args if a.startswith("--text")), None)
    if t is not None:
        text(ids[0], scheme, t.split("=")[1] if "=" in t else "")
    else:
        render(ids[0], dpi, scheme)
