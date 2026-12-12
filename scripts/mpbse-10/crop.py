"""Crop every figure a MP Board Class 10 transcription names.

    py scripts/mpbse-10/crop.py <paperId> --sheet=<png path outside the repo> [--pad=0.01]

Reads scripts/mpbse-10/data/<paperId>.questions.json; for each question with a
`figure` {page, region: [left, top, right, bottom] as page fractions}, renders
that page of the source scan at 220 dpi and writes
scripts/mpbse-10/figures/<paperId>/<ref>.png. Also writes every crop on one sheet
with its ref (--sheet, e.g. into the session scratchpad): LOOK at it every
time. No line of question or option text may show beside the figure, and no
label may be clipped. A reader's mark inside the box goes in the figure's
`mask` (boxes as page fractions), painted white. A photographed page whose
crop carries the printed serial watermark (light grey) gets `ink`: a grey
level; the crop turns grey and everything lighter than it turns white, so the
dark lines and labels stay and the watermark and tinted paper go.

Uses `py` (PyMuPDF lives in the user site-packages), never `python -I`.
"""
import json
import os
import re
import sys

import pymupdf
from PIL import Image, ImageDraw

SOURCE_ROOT = r"C:\Vilas\PYQVault\PYQs\MP_Board_10\PYQPs"
HERE = os.path.dirname(os.path.abspath(__file__))


def pdf_for(paper_id: str) -> str:
    """The source file, read from config.ts PAPERS so the two never disagree."""
    if not re.fullmatch(r"20\d\d-[A-Z]?\d+-[A-D]", paper_id):
        sys.exit(f"bad paper id {paper_id!r}: want e.g. 2026-260744-A")
    cfg = open(os.path.join(HERE, "config.ts"), encoding="utf-8").read()
    m = re.search(r'"' + re.escape(paper_id) + r'":\s*\{[^}]*file:\s*"([^"]+)"', cfg)
    if not m:
        sys.exit(f"{paper_id} is not in config.ts PAPERS")
    return os.path.join(SOURCE_ROOT, m.group(1))


def main() -> None:
    args = sys.argv[1:]
    ids = [a for a in args if not a.startswith("--")]
    sheet_path = next((a.split("=", 1)[1] for a in args if a.startswith("--sheet=")), None)
    if len(ids) != 1 or not sheet_path:
        sys.exit(__doc__)
    paper_id = ids[0]
    pad = next((float(a.split("=")[1]) for a in args if a.startswith("--pad=")), 0.01)
    data = json.load(open(os.path.join(HERE, "data", f"{paper_id}.questions.json"), encoding="utf-8"))
    doc = pymupdf.open(pdf_for(paper_id))
    out_dir = os.path.join(HERE, "figures", paper_id)
    os.makedirs(out_dir, exist_ok=True)
    crops = []
    for q in data["questions"]:
        fig = q.get("figure")
        if not fig:
            continue
        pix = doc[fig["page"] - 1].get_pixmap(dpi=220)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        l, t, r, b = fig["region"]
        box = (max(0, l - pad) * img.width, max(0, t - pad) * img.height,
               min(1, r + pad) * img.width, min(1, b + pad) * img.height)
        crop = img.crop(tuple(int(v) for v in box))
        # A reader's pen or pencil mark inside the box (an answer written on the
        # scan) is painted white: `mask` lists boxes as page fractions.
        for ml, mt, mr, mb in fig.get("mask", []):
            ImageDraw.Draw(crop).rectangle(
                (ml * img.width - box[0], mt * img.height - box[1], mr * img.width - box[0], mb * img.height - box[1]),
                fill="white")
        if "ink" in fig:
            ink = int(fig["ink"])
            crop = crop.convert("L").point(lambda v: 255 if v > ink else v).convert("RGB")
        crop.save(os.path.join(out_dir, f"{q['ref']}.png"))
        crops.append((q["ref"], crop))
        print(f"{q['ref']}: {crop.width}x{crop.height}")
    if not crops:
        print("no figures")
        return
    w = max(c.width for _, c in crops)
    h = sum(c.height + 30 for _, c in crops)
    sheet = Image.new("RGB", (w, h), "white")
    y = 0
    for ref, c in crops:
        ImageDraw.Draw(sheet).text((4, y + 6), ref, fill=(220, 0, 0))
        sheet.paste(c, (0, y + 30))
        y += c.height + 30
    sheet.save(sheet_path)
    print(f"sheet: {sheet_path}")


if __name__ == "__main__":
    main()
