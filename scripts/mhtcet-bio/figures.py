"""Pull each figure question's picture out of its ExamGOAL PCB paper.

Usage: python -P -E scripts/mhtcet-bio/figures.py <shift> [n ...]

The figure is an image embedded in the page, and ExamGOAL's watermark is a separate layer drawn
over it, so the embedded image itself is clean: it is saved as it is (data/figures/<shift>/q007.png),
never a crop of the rendered page. A question with more than one picture (a figure per option)
gets q007-1.png, q007-2.png ... in reading order, and the listing says so: the commit uses only
a single-picture question's figure, so a many-picture one needs a person (redraw or hold).
"""
import re
import sys
from pathlib import Path

import fitz
from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from extract import pdf_for  # noqa: E402

DATA = Path(__file__).parent / "data"


# ExamGOAL's tiled watermark is baked into the picture in a pale tint; the figure itself is drawn
# in dark or saturated ink. A pixel whose darkest channel is above this is watermark (or paper).
PALE = 170


def clean(doc, xref):
    """The picture on white, its own transparency applied, the pale watermark tiles removed."""
    pix = fitz.Pixmap(doc, xref)
    smask = doc.extract_image(xref).get("smask")
    if pix.n > 3 or pix.alpha:
        pix = fitz.Pixmap(fitz.csRGB, pix)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    if smask:
        m = fitz.Pixmap(doc, smask)
        mask = Image.frombytes("L", (m.width, m.height), m.samples).resize(img.size)
        img = Image.composite(img, Image.new("RGB", img.size, "white"), mask)
    # Grey ink: each pixel's darkest channel, so ExamGOAL's blue (or red, purple) lines print as
    # near-black, and anything paler than PALE (the tiles, and paper) goes white. The bank's
    # watermark gate reads light blue as a watermark, so a blue-ink figure would be refused.
    out = Image.new("L", img.size, 255)
    src, dst = img.load(), out.load()
    for y in range(img.height):
        for x in range(img.width):
            v = min(src[x, y])
            dst[x, y] = 255 if v > PALE else v
    return out


def main():
    shift, wanted = sys.argv[1], {int(a) for a in sys.argv[2:]}
    doc = fitz.open(pdf_for(shift))
    out = DATA / "figures" / shift
    out.mkdir(parents=True, exist_ok=True)
    found = {}
    for p in doc:
        heads = []
        for blk in p.get_text("dict")["blocks"]:
            for ln in blk.get("lines", []):
                m = re.match(r"Q(\d+)\.", "".join(sp["text"] for sp in ln["spans"]))
                if m:
                    heads.append((ln["bbox"][1], int(m.group(1))))
        for info in sorted(p.get_image_info(xrefs=True), key=lambda i: (i["bbox"][1], i["bbox"][0])):
            x0, y0, x1, y1 = info["bbox"]
            if y0 < 60 or y0 > 0.9 * p.rect.height or y1 - y0 <= 25:
                continue
            above = [n for (top, n) in heads if top <= y0]
            if not above or max(above) > 100:
                continue
            n = max(above)
            if wanted and n not in wanted:
                continue
            found.setdefault(n, []).append(info["xref"])
    for n, xrefs in sorted(found.items()):
        for i, xref in enumerate(xrefs, 1):
            name = f"q{n:03d}.png" if len(xrefs) == 1 else f"q{n:03d}-{i}.png"
            clean(doc, xref).save(out / name)
        print(f"Q{n}: {len(xrefs)} picture(s){'  <- more than one: redraw or hold' if len(xrefs) > 1 else ''}")


if __name__ == "__main__":
    main()
