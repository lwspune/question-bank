"""Crop every figure question's picture from the booklet, at print quality.

    python -P scripts/ctet/crop.py <merged.json> <booklet.pdf> <out_dir> [dpi]

For each question with a `figure` {page, region:[l,t,r,b] fractions}, renders
that page at `dpi` (default 220) and saves the region as
<out_dir>/<section>-<number>.png. Also writes <out_dir>/_sheet.png, every crop
with its id, to LOOK at before committing: a crop that clips a label is worse
than a sliver of stem text.
"""
import io
import json
import os
import sys

import fitz
from PIL import Image, ImageDraw


def main():
    merged, pdf, out_dir = sys.argv[1], sys.argv[2], sys.argv[3]
    dpi = int(sys.argv[4]) if len(sys.argv) > 4 else 220
    os.makedirs(out_dir, exist_ok=True)
    questions = json.load(open(merged, encoding="utf-8"))["questions"]
    doc = fitz.open(pdf)
    pages = {}
    crops = []
    for q in questions:
        fig = q.get("figure")
        if not fig:
            continue
        p = fig["page"]
        if p not in pages:
            pix = doc[p - 1].get_pixmap(dpi=dpi)
            pages[p] = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
        img = pages[p]
        l, t, r, b = fig["region"]
        box = (int(l * img.width), int(t * img.height), int(r * img.width), int(b * img.height))
        crop = img.crop(box)
        name = f"{q['section']}-{q['number']}"
        crop.save(os.path.join(out_dir, f"{name}.png"))
        crops.append((name, crop))
    if crops:
        width = max(c.width for _, c in crops) + 20
        height = sum(c.height + 40 for _, c in crops)
        sheet = Image.new("RGB", (width, height), "white")
        draw = ImageDraw.Draw(sheet)
        y = 0
        for name, c in crops:
            draw.text((10, y + 8), name, fill="red")
            sheet.paste(c, (10, y + 30))
            y += c.height + 40
        sheet.save(os.path.join(out_dir, "_sheet.png"))
    print(f"{len(crops)} figures -> {out_dir}")


if __name__ == "__main__":
    main()
