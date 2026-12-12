"""
Reading sheets for transcription: questions a..b of one paper's extracted pictures stacked on
one PNG, options numbered 1-4 as printed, WITHOUT the tick (the solve stays blind).

    python -P -E scripts/ap-eapcet/sheets.py <paper> <a> <b> <out.png>

Write the sheets to the session scratchpad, never the repo.
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = "C:/Vilas/PYQVault/PYQs/AP_EAPCET"
W = 820


def fit(im, maxw):
    return im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS) if im.width > maxw else im


def main():
    paper, a, b, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
    folder = f"{ROOT}/work/{paper}"
    man = {m["n"]: m for m in json.load(open(os.path.join(folder, "manifest.json"), encoding="utf-8"))}
    font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 20)
    tiles = []
    for n in range(a, b + 1):
        m = man[n]
        lab = Image.new("RGB", (W, 28), "#dde")
        ImageDraw.Draw(lab).text((6, 3), f"Q{n}", fill="black", font=font)
        tiles.append(lab)
        for f in m["stem"]:
            tiles.append(fit(Image.open(os.path.join(folder, f)).convert("RGB"), W))
        for i, f in enumerate(m["options"]):
            im = fit(Image.open(os.path.join(folder, f)).convert("RGB"), W - 40)
            row = Image.new("RGB", (W, max(im.height, 26)), "white")
            ImageDraw.Draw(row).text((4, 2), f"{i + 1})", fill="#c00", font=font)
            row.paste(im, (40, 0))
            tiles.append(row)
        tiles.append(Image.new("RGB", (W, 6), "#888"))
    sheet = Image.new("RGB", (W, sum(t.height for t in tiles)), "white")
    y = 0
    for t in tiles:
        sheet.paste(t, (0, y))
        y += t.height
    sheet.save(out)
    print(out, sheet.size)


if __name__ == "__main__":
    main()
