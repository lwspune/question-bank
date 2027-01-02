"""Before/after sheet for a picture batch, each pair marked green (matches the
print) or amber (differs, with the difference written beside it).

    python scripts/pictures/sheet.py <pairs.json> <out.png>

pairs.json: [{"title", "before": file, "after": file, "differs": "" or a sentence}]
"""
import json
import sys
import textwrap

from PIL import Image, ImageDraw, ImageFont

W, H, NOTE, TOP = 520, 400, 66, 92
GREEN, AMBER = "#15803d", "#b45309"


def font(size, bold=False):
    return ImageFont.truetype(f"C:/Windows/Fonts/arial{'bd' if bold else ''}.ttf", size)


def main():
    pairs = json.load(open(sys.argv[1], encoding="utf8"))
    rows = -(-len(pairs) // 2)
    im = Image.new("RGB", (W * 4 + 60, rows * (H + NOTE + 44) + TOP), "white")
    d = ImageDraw.Draw(im)
    amber = sum(1 for p in pairs if p.get("differs"))
    d.text((10, 8), f"{len(pairs)} pictures: {len(pairs) - amber} match the print (green), {amber} differ (amber, reason below each)", fill="#111", font=font(24, True))
    for c in (0, 1):
        x = c * (2 * W + 30)
        d.text((x + 170, 52), "BEFORE (live now)", fill="#b91c1c", font=font(24, True))
        d.text((x + W + 200, 52), "AFTER", fill=GREEN, font=font(24, True))
    for i, p in enumerate(pairs):
        x, y = (i % 2) * (2 * W + 30), TOP + i // 2 * (H + NOTE + 44)
        col = AMBER if p.get("differs") else GREEN
        d.text((x + 6, y + 4), p["title"], fill="#111", font=font(20))
        for c, f in enumerate((p["before"], p["after"])):
            t = Image.open(f).convert("RGB")
            z = min((W - 20) / t.width, (H - 20) / t.height)
            im.paste(t.resize((max(1, int(t.width * z)), max(1, int(t.height * z))), Image.LANCZOS), (x + c * W + 10, y + 40))
            d.rectangle((x + c * W + 3, y + 32, x + (c + 1) * W - 5, y + 30 + H), outline=col if c else "#999", width=5 if c else 1)
        note = f"DIFFERS: {p['differs']}" if p.get("differs") else "MATCHES the print"
        for j, s in enumerate(textwrap.wrap(note, 104)[:2]):
            d.text((x + 6, y + H + 36 + j * 24), s, fill=col, font=font(19, True))
    im.save(sys.argv[2], optimize=True)
    print(f"{sys.argv[2]}: {len(pairs)} pairs, {amber} differ")


main()
