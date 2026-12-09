"""
Cut every figure a transcription asks for, from extract.py's pictures.

    python -P -E scripts/ap-eapcet/figures.py <paper>

A question with `figure: true` names its `crop`: {"from": "s1", "box": [l, t, r, b]} (fractions
of the stem picture; no box = the whole picture) or {"from": "options"} (the four option
pictures, labelled (A)-(D), for options that are drawings); a stem crop with "options": true
stacks the option pictures under the stem's own figure. The stem picture prints the figure
in the English half; crop only that half so the Telugu does not ride along. The master paper's
pictures are about 96 dpi, so each crop is enlarged 2x (Lanczos). Crops go to
ROOT/figures/<paper>/Qnnn.png, with sheet.png of all of them: LOOK at it before the commit.
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = "C:/Vilas/PYQVault/AP_EAPCET"
REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def option_sheet(work, n, font):
    """The four option pictures, one under another, labelled (A)-(D)."""
    parts = [Image.open(f"{work}/Q{n:03d}_o{i}.png").convert("RGB") for i in range(1, 5)]
    w = max(p.width for p in parts) + 40
    im = Image.new("RGB", (w, sum(p.height + 8 for p in parts)), "white")
    y = 0
    for i, p in enumerate(parts):
        ImageDraw.Draw(im).text((4, y + 2), f"({'ABCD'[i]})", fill="black", font=font)
        im.paste(p, (40, y))
        y += p.height + 8
    return im


def main():
    paper = sys.argv[1]
    data = json.load(open(os.path.join(REPO, "scripts", "ap-eapcet", "data", f"{paper}.questions.json"), encoding="utf-8"))
    work = f"{ROOT}/work/{paper}"
    out = f"{ROOT}/figures/{paper}"
    os.makedirs(out, exist_ok=True)
    font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 18)
    made = []
    for q in data["questions"]:
        if not q.get("figure"):
            continue
        crop = q.get("crop")
        if not crop:
            sys.exit(f"Q{q['n']}: figure without a crop")
        n = q["n"]
        if crop["from"] == "options":
            im = option_sheet(work, n, font)
        else:
            src = Image.open(f"{work}/Q{n:03d}_{crop['from']}.png").convert("RGB")
            l, t, r, b = crop.get("box", [0, 0, 1, 1])
            if not (0 <= l < r <= 1 and 0 <= t < b <= 1):
                sys.exit(f"Q{n}: box {crop.get('box')} is not fractions of the picture")
            im = src.crop((round(l * src.width), round(t * src.height), round(r * src.width), round(b * src.height)))
            if crop.get("options"):
                opts = option_sheet(work, n, font)
                both = Image.new("RGB", (max(im.width, opts.width), im.height + 16 + opts.height), "white")
                both.paste(im, (0, 0))
                both.paste(opts, (0, im.height + 16))
                im = both
        im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
        path = f"{out}/Q{n:03d}.png"
        im.save(path)
        made.append((n, im))
    keep = {f"Q{n:03d}.png" for n, _ in made}
    for f in os.listdir(out):
        if f.startswith("Q") and f not in keep:
            os.remove(os.path.join(out, f))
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
        sheet.save(f"{out}/sheet.png")
    print(f"{paper}: {len(made)} figure(s) -> {out}")


if __name__ == "__main__":
    main()
