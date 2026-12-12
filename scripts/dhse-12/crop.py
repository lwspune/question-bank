"""Crop every figure a Kerala Plus Two (DHSE) transcription names.

    py scripts/dhse-12/crop.py <paperId> --sheet=<png path outside the repo> [--pad=0.01]

Reads scripts/dhse-12/data/<paperId>.questions.json; for each question with a
`figure` {page, region: [left, top, right, bottom] as page fractions, file?:
index into the paper's files (2026 Biology is two scans), blank?: boxes (page
fractions) painted white first, for a stamp that sits inside the figure's box},
renders that page
at 220 dpi and writes scripts/dhse-12/figures/<paperId>/<ref>.png. Crop the
ENGLISH page's figure. Also writes every crop on one sheet with its ref
(--sheet, e.g. into the session scratchpad): LOOK at it every time. No line of
question text may show beside the figure, no label may be clipped, and no
part of hssreporter's stamped logo may come in.

Uses `py` (PyMuPDF lives in the user site-packages), never `python -I`.
"""
import json
import os
import re
import sys

import pymupdf
from PIL import Image, ImageDraw

SOURCE_ROOT = r"C:\Vilas\PYQVault\PYQs\Kerala_12\PYQPs"
MAX_BYTES = 900_000  # under the images bucket's 1 MB limit
HERE = os.path.dirname(os.path.abspath(__file__))


def pdfs_for(paper_id: str) -> list:
    """The source files, read from config.ts PAPERS so the two never disagree."""
    if not re.fullmatch(r"20\d\d-\d{3}", paper_id):
        sys.exit(f"bad paper id {paper_id!r}: want e.g. 2024-524")
    cfg = open(os.path.join(HERE, "config.ts"), encoding="utf-8").read()
    m = re.search(r'"' + re.escape(paper_id) + r'":\s*\{[^}]*files:\s*\[([^\]]+)\]', cfg)
    if not m:
        sys.exit(f"{paper_id} is not in config.ts PAPERS")
    return [os.path.join(SOURCE_ROOT, f) for f in re.findall(r'"([^"]+)"', m.group(1))]


def main() -> None:
    args = sys.argv[1:]
    ids = [a for a in args if not a.startswith("--")]
    sheet_path = next((a.split("=", 1)[1] for a in args if a.startswith("--sheet=")), None)
    if len(ids) != 1 or not sheet_path:
        sys.exit(__doc__)
    paper_id = ids[0]
    pad = next((float(a.split("=")[1]) for a in args if a.startswith("--pad=")), 0.01)
    data = json.load(open(os.path.join(HERE, "data", f"{paper_id}.questions.json"), encoding="utf-8"))
    docs = [pymupdf.open(p) for p in pdfs_for(paper_id)]
    out_dir = os.path.join(HERE, "figures", paper_id)
    os.makedirs(out_dir, exist_ok=True)
    crops = []
    for q in data["questions"]:
        fig = q.get("figure")
        if not fig:
            continue
        doc = docs[fig.get("file", 0)]
        pix = doc[fig["page"] - 1].get_pixmap(dpi=220)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        if fig.get("blank"):
            draw = ImageDraw.Draw(img)
            for bl, bt, br, bb in fig["blank"]:
                draw.rectangle([bl * img.width, bt * img.height, br * img.width, bb * img.height], fill="white")
        l, t, r, b = fig["region"]
        box = (max(0, l - pad) * img.width, max(0, t - pad) * img.height,
               min(1, r + pad) * img.width, min(1, b + pad) * img.height)
        crop = img.crop(tuple(int(v) for v in box))
        path = os.path.join(out_dir, f"{q['ref']}.png")
        crop.save(path)
        # The images bucket refuses a file over 1 MB: a halftone photo can
        # pass that as a full-colour PNG, so save it as a 256-colour palette.
        if os.path.getsize(path) > MAX_BYTES:
            crop.quantize(256).save(path, optimize=True)
            print(f"{q['ref']}: over {MAX_BYTES // 1000} KB, saved as 256 colours ({os.path.getsize(path) // 1000} KB)")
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
