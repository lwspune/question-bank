"""
Cut every figure a NEST transcription asks for, from the paper's pages.

    py -P -E scripts/nest/figures.py <paper>

A question with `figure: true` names its `crop`: {"page": p, "box": [l, t, r, b]}, the PDF page
(1-based) and the box as fractions of that page (`pages.py zoom` draws the grid to read it from;
on a master sheet `pages.py sheetbox` turns a box drawn on q/NN.png into one). A list of crops
is one figure printed in parts, stacked top to bottom. A crop's optional `blank` lists boxes on
the same page (fractions) painted white: stray text beside a drawing that no rectangle avoids.
A question with `optionFigures: true` names `optionCrops`, four crops in PRINTED order (A-D),
each without its printed letter: a shuffled paper stores the options in another order, and
commit.ts maps each stored option back to its printed picture. Crop only the drawing; the Hindi
print reuses the same pictures. Each crop is rendered at 220 dpi into
ROOT/figures/<paper>/Qnn.png and Qnn-<letter>.png, with sheet.png of all of them: LOOK at it
before the commit.
"""
import json
import os
import sys

import fitz
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pages import FILES, ROOT  # noqa: E402

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LETTERS = "ABCD"


def cut(doc, crop, where):
    if isinstance(crop, list):
        # A figure printed in parts (a diagram, then its labelled variants below some text): stacked.
        parts = [cut(doc, c, f"{where} part {i + 1}") for i, c in enumerate(crop)]
        out = Image.new("RGB", (max(p.width for p in parts), sum(p.height for p in parts) + 30 * (len(parts) - 1)), "white")
        y = 0
        for p in parts:
            out.paste(p, (0, y))
            y += p.height + 30
        return out
    if not crop or "page" not in crop or "box" not in crop:
        sys.exit(f"{where}: no crop {{page, box}}")
    l, t, r, b = crop["box"]
    if not (0 <= l < r <= 1 and 0 <= t < b <= 1):
        sys.exit(f"{where}: box {crop['box']} is not fractions of the page")
    page = doc[crop["page"] - 1]
    R = page.rect
    clip = fitz.Rect(R.x0 + l * R.width, R.y0 + t * R.height, R.x0 + r * R.width, R.y0 + b * R.height)
    pix = page.get_pixmap(dpi=220, clip=clip)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    # `blank`: boxes on the same page (fractions) painted white, for stray text the crop cannot avoid
    draw = ImageDraw.Draw(img)
    for bl, bt, br, bb in crop.get("blank", []):
        fx = lambda v: (v - l) / (r - l) * img.width
        fy = lambda v: (v - t) / (b - t) * img.height
        draw.rectangle([fx(bl), fy(bt), fx(br), fy(bb)], fill="white")
    return img


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    paper = sys.argv[1]
    data = json.load(open(os.path.join(REPO, "scripts", "nest", "data", f"{paper}.questions.json"), encoding="utf-8"))
    doc = fitz.open(os.path.join(ROOT, FILES[paper]))
    out = os.path.join(ROOT, "figures", paper)
    os.makedirs(out, exist_ok=True)
    font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 18)
    made = []
    for q in data["questions"]:
        n = q["n"]
        if q.get("figure"):
            made.append((f"Q{n:02d}", cut(doc, q.get("crop"), f"Q{n}")))
        if q.get("optionFigures"):
            crops = q.get("optionCrops") or []
            if len(crops) != 4:
                sys.exit(f"Q{n}: optionFigures needs 4 optionCrops, has {len(crops)}")
            for i, c in enumerate(crops):
                made.append((f"Q{n:02d}-{LETTERS[i]}", cut(doc, c, f"Q{n} option {LETTERS[i]}")))
    keep = {f"{name}.png" for name, _ in made}
    for f in os.listdir(out):
        if f.startswith("Q") and f not in keep:
            os.remove(os.path.join(out, f))
    for name, im in made:
        im.save(os.path.join(out, f"{name}.png"))
    if made:
        W = 700
        tiles = []
        for name, im in made:
            im = im.resize((W, round(im.height * W / im.width))) if im.width > W else im
            lab = Image.new("RGB", (W, 24), "#dde")
            ImageDraw.Draw(lab).text((4, 2), name, fill="black", font=font)
            tiles += [lab, im]
        sheet = Image.new("RGB", (W, sum(t.height for t in tiles)), "white")
        y = 0
        for t in tiles:
            sheet.paste(t, (0, y))
            y += t.height
        sheet.save(os.path.join(out, "sheet.png"))
    print(f"{paper}: {len(made)} picture(s) -> {out}")


if __name__ == "__main__":
    main()
