"""An institute's app icon: its logo, the PYQ Vault V, the words PYQ VAULT. Needs Pillow.

  python icon.py <logo file or "-"> <out folder>

Writes icon.png (home and opening screen), notify.png (a white V: Android draws the notification
icon from its transparency alone, so a full-colour one shows as a blank square) and preview.png
(what a round-icon phone shows). "-" = the plain PYQ Vault icon.
"""
import sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFont

ICONS = Path(__file__).resolve().parents[2] / "public" / "icons"
S, NAVY = 1024, (4, 12, 74)


def trimmed(path):
    """The logo on white, without its empty border."""
    im = Image.open(path).convert("RGBA")
    flat = Image.new("RGBA", im.size, "white")
    flat.alpha_composite(im)
    flat = flat.convert("RGB")
    diff = ImageChops.difference(flat, Image.new("RGB", flat.size, "white")).convert("L")
    return flat.crop(diff.point(lambda p: 255 if p > 12 else 0).getbbox())


def fit(im, w, h):
    k = min(w / im.width, h / im.height)
    return im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)


def main(logo, out):
    out = Path(out)
    out.mkdir(parents=True, exist_ok=True)
    plain = Image.open(ICONS / "icon-maskable-512.png").convert("RGB")
    mark = plain.crop((95, 122, 418, 398))
    if logo == "-":
        icon = plain.resize((S, S), Image.LANCZOS)
    else:
        icon = Image.new("RGB", (S, S), "white")
        # Android's round crop keeps a circle 810 px wide: everything stays inside it.
        top = fit(trimmed(logo), 516, 190)
        icon.paste(top, ((S - top.width) // 2, 230 + (160 - top.height) // 2))
        v = fit(mark, 359, 330)
        icon.paste(v, ((S - v.width) // 2, 409))
        font = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 72)
        d, text, gap = ImageDraw.Draw(icon), "PYQ VAULT", 5
        x = (S - sum(d.textlength(c, font=font) for c in text) - gap * (len(text) - 1)) / 2
        for c in text:
            d.text((x, 777), c, font=font, fill=NAVY, anchor="lm")
            x += d.textlength(c, font=font) + gap
    icon.resize((512, 512), Image.LANCZOS).save(out / "icon.png")

    alpha = mark.convert("L").point(lambda p: 255 if p < 200 else 0 if p > 245 else int((245 - p) / 45 * 255))
    alpha = fit(alpha, 480, 480)
    full = Image.new("L", (512, 512), 0)
    full.paste(alpha, (16, (512 - alpha.height) // 2))
    note = Image.new("RGBA", (512, 512), (255, 255, 255, 0))
    note.putalpha(full)
    note.save(out / "notify.png")

    # Bubblewrap draws the icon 91dp wide and the phone shows the centre 72dp.
    e = round(S * (1 - 72 / 91) / 2)
    seen = icon.crop((e, e, S - e, S - e))
    sheet = Image.new("RGB", (560, 440), (203, 213, 225))
    for size, x, y in ((400, 20, 20), (96, 440, 20)):
        m = Image.new("L", (size * 4, size * 4), 0)
        ImageDraw.Draw(m).ellipse((0, 0, size * 4, size * 4), fill=255)
        sheet.paste(seen.resize((size, size), Image.LANCZOS), (x, y), m.resize((size, size), Image.LANCZOS))
    sheet.save(out / "preview.png")


main(*sys.argv[1:3])
