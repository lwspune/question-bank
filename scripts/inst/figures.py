"""
Cut every figure a paper's .figures.json asks for, from the institute's own PDF.

    py -P -E scripts/inst/figures.py isi/2022-uga

.figures.json maps a question number to {"page": p, "box": [l, t, r, b]}: the PDF page (1-based)
and the box as fractions of that page. Each crop is rendered at 220 dpi into
<SOURCE_ROOT>/figures/<paper>/Q<nnn>.png (config.ts figurePath reads the same place), with
sheet.png of all of them: LOOK at it before the commit. A crop holds the drawing only, never the
question's words or option letters. A question with two separate drawings (words between them)
adds "more": [{"page": p, "box": [...]}, ...]: each extra crop is stacked below the first, with a gap.
Picture options (header flag optfig) add "options": {"A": {"page": p, "box": [...]}, ...}, cut to
Q<nnn>-A.png ... (config.ts optionFigurePath); the stem's own "box" is then optional. An option crop
holds the drawing only, never its letter.
"""
import json
import os
import shutil
import sys

import fitz
from PIL import Image, ImageChops, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOTS = {
    "isi": "C:/Vilas/PYQVault/PYQs/ISI",
    "cmi": "C:/Vilas/PYQVault/PYQs/CMI",
    "cusat": "C:/Vilas/PYQVault/PYQs/CUSAT_CAT",
    "bitsat": "C:/Vilas/PYQVault/PYQs/BITSAT",
}


def source_pdf(exam, paper):
    if exam == "isi":
        year, kind = paper.split("-")
        return os.path.join(ROOTS[exam], f"BStat-BMath-{kind.upper()}-{year}.pdf")
    if exam == "cmi":
        return os.path.join(ROOTS[exam], f"ugmath{paper}.pdf")
    if exam == "bitsat":
        return os.path.join(ROOTS[exam], "examgoal", f"BITSAT_{paper}.pdf")
    files = json.load(open(os.path.join(HERE, "data", exam, "files.json"), encoding="utf-8"))
    return os.path.join(ROOTS[exam], files[paper])


# CUSAT prints a light grey "FOR REFERENCE ONLY" hatch over every page (darkest pixel 192 on a
# blank page); its drawings are black, so whitening every light grey pixel removes the hatch.
CLEAN = {"cusat": 185}


def ink_only(im, white=165, black=70):
    """
    BITSAT's source prints pale blue and pink lettering across each page AND inside each drawing,
    and draws in saturated blue or black. The darkest channel tells them apart: the lettering stays
    above `white` in all three, a drawn line never does. What is left is redrawn in black on white.
    """
    r, g, b = im.split()
    low = ImageChops.darker(ImageChops.darker(r, g), b)
    lut = [0 if v <= black else 255 if v >= white else round(255 * (v - black) / (white - black)) for v in range(256)]
    return low.point(lut).convert("RGB")


def clean(im, level):
    grey = im.convert("L")
    mask = grey.point(lambda v: 255 if v >= level else 0)
    im.paste((255, 255, 255), mask=mask)
    return im


# BITSAT boxes are fractions of the page images the solvers read: the page less its header and footer.
BITSAT_MARGINS = (20, 60, 10, 80)


def frame(page):
    R = page.rect
    if "BITSAT" not in page.parent.name:
        return R
    l, t, r, b = BITSAT_MARGINS
    return fitz.Rect(R.x0 + l, R.y0 + t, R.x1 - r, R.y1 - b)


def cut(doc, crop, where):
    l, t, r, b = crop["box"]
    if not (0 <= l < r <= 1 and 0 <= t < b <= 1):
        sys.exit(f"{where}: box {crop['box']} is not fractions of the page")
    page = doc[crop["page"] - 1]
    R = frame(page)
    clip = fitz.Rect(R.x0 + l * R.width, R.y0 + t * R.height, R.x0 + r * R.width, R.y0 + b * R.height)
    pix = page.get_pixmap(dpi=220, clip=clip)
    im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    extra = [cut(doc, m, f"{where} more[{i}]") for i, m in enumerate(crop.get("more", []))]
    if not extra:
        return im
    gap = 40
    parts = [im, *extra]
    W = max(x.width for x in parts)
    out = Image.new("RGB", (W, sum(x.height for x in parts) + gap * len(extra)), "white")
    y = 0
    for x in parts:
        out.paste(x, ((W - x.width) // 2, y))
        y += x.height + gap
    return out


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    pid = sys.argv[1]
    exam, paper = pid.split("/")
    boxes = json.load(open(os.path.join(HERE, "data", exam, f"{paper}.figures.json"), encoding="utf-8"))
    doc = fitz.open(source_pdf(exam, paper))
    out = os.path.join(ROOTS[exam], "figures", paper)
    os.makedirs(out, exist_ok=True)
    made = []
    for n, c in sorted(boxes.items(), key=lambda kv: int(kv[0])):
        if "box" in c:
            made.append((f"Q{int(n):03d}", cut(doc, c, f"Q{n}")))
        for label, oc in sorted(c.get("options", {}).items()):
            made.append((f"Q{int(n):03d}-{label}", cut(doc, oc, f"Q{n} option {label}")))
    keep = {f"{name}.png" for name, _ in made}
    for f in os.listdir(out):
        if f.startswith("Q") and f not in keep:
            os.remove(os.path.join(out, f))
    for i, (name, im) in enumerate(made):
        if exam in CLEAN:
            im = clean(im, CLEAN[exam])
        if exam == "bitsat":
            c = boxes[str(int(name[1:4]))]
            im = ink_only(im, c.get("white", 165))
            box = ImageChops.invert(im.convert("L")).getbbox()
            if box:
                im = im.crop((max(0, box[0] - 16), max(0, box[1] - 16), min(im.width, box[2] + 16), min(im.height, box[3] + 16)))
            if "mirror" in c and "-" not in name:  # a misprinted arrow, turned round in place
                l, t, r, b = (round(v * d) for v, d in zip(c["mirror"], (im.width, im.height) * 2))
                im.paste(im.crop((l, t, r, b)).transpose(Image.FLIP_LEFT_RIGHT), (l, t))
            made[i] = (name, im)
        im.save(os.path.join(out, f"{name}.png"))
    # a question another year also asked: the same bytes, so both rows hash alike and the bank keeps one
    for n, c in boxes.items():
        if "same" in c:
            shutil.copyfile(os.path.join(ROOTS[exam], "figures", *c["same"].split("/")) + ".png", os.path.join(out, f"Q{int(n):03d}.png"))
    if made:
        font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 18)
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
    print(f"{pid}: {len(made)} picture(s) -> {out}")


if __name__ == "__main__":
    main()
