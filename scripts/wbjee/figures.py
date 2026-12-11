"""
Cut every figure a transcription asks for, from the booklet pages.

    python -P -E scripts/wbjee/figures.py <paper>

A question with `figure: true` names its `crop`: {"page": p, "box": [l, t, r, b]}, the booklet
page (1-based) and the box as fractions of that page (`pages.py zoom` draws the grid to read it
from). Crop only the figure: the English and Bengali stems print around it, and options printed
as drawings are cut with their (A)-(D) labels. Each crop is rendered at 220 dpi and goes to
ROOT/figures/<paper>/Qnn.png, with sheet.png of all of them: LOOK at it before the commit.
"""
import json
import os
import sys

import fitz
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pages import ROOT, pdf_of  # noqa: E402

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def main():
    paper = sys.argv[1]
    data = json.load(open(os.path.join(REPO, "scripts", "wbjee", "data", f"{paper}.questions.json"), encoding="utf-8"))
    doc = fitz.open(pdf_of(paper))
    out = ROOT / "figures" / paper
    out.mkdir(parents=True, exist_ok=True)
    font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 18)
    made = []
    for q in data["questions"]:
        if not q.get("figure"):
            continue
        n = q["n"]
        crop = q.get("crop")
        if not crop or "page" not in crop or "box" not in crop:
            sys.exit(f"Q{n}: figure without a crop {{page, box}}")
        l, t, r, b = crop["box"]
        if not (0 <= l < r <= 1 and 0 <= t < b <= 1):
            sys.exit(f"Q{n}: box {crop['box']} is not fractions of the page")
        page = doc[crop["page"] - 1]
        R = page.rect
        clip = fitz.Rect(R.x0 + l * R.width, R.y0 + t * R.height, R.x0 + r * R.width, R.y0 + b * R.height)
        pix = page.get_pixmap(dpi=220, clip=clip)
        im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        im.save(out / f"Q{n:02d}.png")
        made.append((n, im))
    keep = {f"Q{n:02d}.png" for n, _ in made}
    for f in os.listdir(out):
        if f.startswith("Q") and f not in keep:
            os.remove(out / f)
    if made:
        W = 700
        tiles = []
        for n, im in made:
            im = im.resize((W, round(im.height * W / im.width))) if im.width > W else im
            lab = Image.new("RGB", (W, 24), "#dde")
            ImageDraw.Draw(lab).text((4, 2), f"Q{n}", fill="black", font=font)
            tiles += [lab, im]
        sheet = Image.new("RGB", (W, sum(t.height for t in tiles)), "white")
        y = 0
        for t in tiles:
            sheet.paste(t, (0, y))
            y += t.height
        sheet.save(out / "sheet.png")
    print(f"{paper}: {len(made)} figure(s) -> {out}")


if __name__ == "__main__":
    main()
