"""Figures drawn anew where the 2026 serial-number stamp sat on the drawing itself.

A few 2026 figures had the stamp's digits across a vertex and its labels, so
removing it (crop.py `unstamp`) left the figure missing a part that cannot be
put back from the scan. Each is a plain construction, drawn here from the
printed figure: the same shape, the same labels, the same numbers, nothing
added. crop.py calls `draw(paper_id, ref)` for a figure marked `redraw`.

Pixels are at the scan's 220 dpi so a redrawn figure sits at the same size as
a cropped one. Uses `py` (Pillow lives in the user site-packages).
"""
import math

from PIL import Image, ImageDraw, ImageFont

ITALIC = r"C:\Windows\Fonts\timesi.ttf"
ROMAN = r"C:\Windows\Fonts\times.ttf"
LINE = 5  # the scan's line width at 220 dpi


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def label(img: Image.Image, xy: tuple[float, float], text: str, path: str = ITALIC, size: int = 46, angle: float = 0) -> None:
    """Text with its centre at `xy`, turned `angle` degrees anticlockwise."""
    f = font(path, size)
    l, t, r, b = f.getbbox(text, stroke_width=1)
    tile = Image.new("L", (r - l + 8, b - t + 8), 0)
    ImageDraw.Draw(tile).text((4 - l, 4 - t), text, fill=255, font=f, stroke_width=1, stroke_fill=255)
    tile = tile.rotate(angle, expand=True, resample=Image.BICUBIC)
    img.paste((0, 0, 0), (int(xy[0] - tile.width / 2), int(xy[1] - tile.height / 2)), tile)


def point(c: tuple[float, float], r: float, deg: float) -> tuple[float, float]:
    """The point at `deg` degrees (0 = right, 90 = down: screen axes) on a circle."""
    return (c[0] + r * math.cos(math.radians(deg)), c[1] + r * math.sin(math.radians(deg)))


def sector_120() -> Image.Image:
    """2026-81E-A Q30: a sector of radius 21 cm and angle 120 degrees, vertex at left."""
    img = Image.new("RGB", (560, 620), "white")
    d = ImageDraw.Draw(img)
    v, r = (110, 310), 340
    top, bottom = point(v, r, -60), point(v, r, 60)
    d.line((v, top), fill="black", width=LINE)
    d.line((v, bottom), fill="black", width=LINE)
    d.arc((v[0] - r, v[1] - r, v[0] + r, v[1] + r), -60, 60, fill="black", width=LINE)
    d.arc((v[0] - 70, v[1] - 70, v[0] + 70, v[1] + 70), -60, 60, fill="black", width=LINE - 1)
    label(img, (v[0] + 140, v[1] + 8), "120°", ROMAN, 46)
    mid = point(v, r * 0.42, 60)
    label(img, (mid[0] - 34, mid[1] + 22), "21 cm", ROMAN, 44, angle=-60)
    return img


def segment_60() -> Image.Image:
    """2026-81E-A Q30OR: a circle of radius 21 cm, centre O, chord AB with angle AOB = 60 degrees, minor segment shaded."""
    img = Image.new("RGB", (580, 520), "white")
    d = ImageDraw.Draw(img)
    o, r = (290, 240), 205
    a, b = point(o, r, 120), point(o, r, 60)
    # the minor segment between chord AB and the arc, shaded black as printed
    pts = [point(o, r, deg) for deg in [60 + i * 0.5 for i in range(121)]]
    d.polygon(pts, fill="black")
    d.ellipse((o[0] - r, o[1] - r, o[0] + r, o[1] + r), outline="black", width=LINE)
    d.line((o, a), fill="black", width=LINE)
    d.line((o, b), fill="black", width=LINE)
    d.line((a, b), fill="black", width=LINE)
    d.arc((o[0] - 45, o[1] - 45, o[0] + 45, o[1] + 45), 60, 120, fill="black", width=LINE - 1)
    label(img, (o[0], o[1] - 30), "O", ROMAN, 46)
    label(img, (a[0] - 22, a[1] + 28), "A", ITALIC, 46)
    label(img, (b[0] + 24, b[1] + 28), "B", ITALIC, 46)
    label(img, (o[0], o[1] + 95), "60°", ROMAN, 46)
    mid = point(o, r * 0.5, 120)
    label(img, (mid[0] - 34, mid[1] - 22), "21 cm", ROMAN, 44, angle=60)
    return img


REDRAWN = {
    "2026-81E-A/Q30": sector_120,
    "2026-81E-A/Q30OR": segment_60,
}


def draw(paper_id: str, ref: str) -> Image.Image:
    key = f"{paper_id}/{ref}"
    if key not in REDRAWN:
        raise SystemExit(f"{key} is marked redraw but redraw.py has no drawing for it")
    return REDRAWN[key]()
