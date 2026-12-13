"""Redraw figures a candidate's pen, or the scan's printed serial number, made
unreadable as printed.

    python -P scripts/milschool/redraw.py

Writes scripts/milschool/redrawn/<paper>/qNNN.png. A figure's `redrawn` field
(crop.py) points at the file. Each drawing records why its shape is certain:
redraw only what the print itself settles, never a guess.
"""
import os
from PIL import Image, ImageDraw

LANE = os.path.dirname(os.path.abspath(__file__))


def save(paper: str, n: int, im: Image.Image) -> None:
    out = os.path.join(LANE, "redrawn", paper)
    os.makedirs(out, exist_ok=True)
    im.save(os.path.join(out, f"q{n:03d}.png"))


def rms_cet_6_2024_q128() -> Image.Image:
    # A triangle cut by three lines from its apex to the base. Settled by the
    # print: the candidate numbered the parts 1-4 (four parts = three lines),
    # and the options are 5, 7, 10, 12 (three lines give 10, four would give
    # 15, not an option). The photo's extra strokes are the candidate's pen.
    W, H = 640, 300
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    apex = (320, 30)
    base_l, base_r, base_y = (40, 600, 270)
    d.polygon([apex, (base_l, base_y), (base_r, base_y)], outline="black", width=3)
    for x in (170, 320, 470):
        d.line([apex, (x, base_y)], fill="black", width=3)
    return im


def rms_cet_9_2024_q133() -> Image.Image:
    # Trapezium ABCD with AD and BC vertical (BC the longer, B above N), and
    # AN the horizontal height from A to BC. The photo shows this outline; the
    # candidate traced AD in pen and wrote the stem's lengths (7, 5, 11) and a
    # stray line inside it. The stem states every length, so none is drawn.
    from PIL import ImageFont
    W, H = 420, 300
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    try:
        font = ImageFont.truetype(r"C:\Windows\Fonts\times.ttf", 26)
    except OSError:
        font = ImageFont.load_default()
    A, D = (70, 90), (70, 250)
    B, N, C = (330, 30), (330, 90), (330, 250)
    d.line([A, B, C, D, A], fill="black", width=3)
    # AN, dashed, with the right angle at N
    for x in range(A[0], N[0], 16):
        d.line([(x, 90), (min(x + 9, N[0]), 90)], fill="black", width=2)
    d.line([(312, 90), (312, 108), (330, 108)], fill="black", width=2)
    for label, (x, y) in {"A": (40, 72), "D": (40, 238), "B": (342, 12), "N": (342, 76), "C": (342, 238)}.items():
        d.text((x, y), label, fill="black", font=font)
    return im


def rms_cet_9_2024_q126() -> Image.Image:
    # Two parallel lines cut by a transversal rising to the right. Angles at
    # the upper crossing: 1 above-left, 2 above-right, 3 below-left, 4
    # below-right; at the lower crossing 5, 6, 7, 8 in the same places (as
    # printed). The candidate wrote over the printed "3" across the line.
    from PIL import ImageFont
    W, H = 460, 260
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    try:
        font = ImageFont.truetype(r"C:\Windows\Fonts\timesi.ttf", 20)
    except OSError:
        font = ImageFont.load_default()

    def arrow_line(p, q):
        d.line([p, q], fill="black", width=2)
        for end, other in ((p, q), (q, p)):
            dx, dy = other[0] - end[0], other[1] - end[1]
            n = (dx * dx + dy * dy) ** 0.5
            ux, uy = dx / n, dy / n
            px, py = -uy, ux
            d.polygon([end, (end[0] + 12 * ux + 5 * px, end[1] + 12 * uy + 5 * py),
                       (end[0] + 12 * ux - 5 * px, end[1] + 12 * uy - 5 * py)], fill="black")

    y1, y2 = 75, 175
    arrow_line((20, y1), (420, y1))
    arrow_line((20, y2), (420, y2))
    # transversal: slope chosen so it crosses y1 at x=280 and y2 at x=170
    x1, x2 = 280, 170
    k = (x1 - x2) / (y2 - y1)
    arrow_line((x2 - k * (240 - y2), 240), (x1 + k * (y1 - 15), 15))
    for (cx, cy), labels in (((x1, y1), "1234"), ((x2, y2), "5678")):
        offs = [(-28, -30), (30, -30), (-44, 4), (12, 4)]
        for ch, (ox, oy) in zip(labels, offs):
            d.text((cx + ox, cy + oy), ch, fill="black", font=font)
    return im


def _font(name: str, size: int):
    from PIL import ImageFont
    try:
        return ImageFont.truetype(rf"C:\Windows\Fonts\{name}", size)
    except OSError:
        return ImageFont.load_default()


def _hatch(im, box, kind):
    # fill box (x0, y0, x1, y1) with diagonal ("m") or cross ("s") hatching
    x0, y0, x1, y1 = (int(v) for v in box)
    w, h = x1 - x0, y1 - y0
    if w <= 2 or h <= 2:
        return
    tile = Image.new("RGB", (w, h), "white")
    t = ImageDraw.Draw(tile)
    if kind == "m":
        for k in range(-h, w, 6):
            t.line([(k, h), (k + h, 0)], fill="black", width=1)
    else:
        for x in range(5, w, 5):
            t.line([(x, 0), (x, h)], fill="black", width=1)
        for y in range(5, h, 5):
            t.line([(0, y), (w, y)], fill="black", width=1)
    im.paste(tile, (x0, y0))


def _arc(d, c, r, a0, a1, width=2):
    # an angle mark from math angle a0 to a1 (degrees, anticlockwise, y up)
    box = (c[0] - r, c[1] - r, c[0] + r, c[1] + r)
    d.arc(box, -a1, -a0, fill="black", width=width)


def aissee_9_2025_q14() -> Image.Image:
    # Parallelogram ABCD with diagonals AC and BD meeting at O; the angle
    # DAC (between AD and AC) marked 45 degrees, angle AOB (below O) marked
    # 110 degrees. The scan's serial number is printed across A and its 45
    # degree mark; the stem states both angles, which settle the marks.
    import math
    W, H = 560, 300
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    A, B, C, D = (40, 250), (420, 245), (490, 52), (110, 55)
    d.line([A, B, C, D, A], fill="black", width=3)
    d.line([A, C], fill="black", width=2)
    d.line([B, D], fill="black", width=2)
    # O = intersection of AC and BD
    (x1, y1), (x2, y2), (x3, y3), (x4, y4) = A, C, B, D
    den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den
    O = (x1 + t * (x2 - x1), y1 + t * (y2 - y1))

    def ang(p, q):
        return math.degrees(math.atan2(-(q[1] - p[1]), q[0] - p[0]))

    _arc(d, A, 34, ang(A, C), ang(A, D))
    a_oa, a_ob = ang(O, A) % 360, ang(O, B) % 360   # angle AOB is the one below O
    _arc(d, O, 26, a_ob, a_oa) if a_ob < a_oa else _arc(d, O, 26, a_oa, a_ob)
    f = _font("times.ttf", 24)
    d.text((66, 196), "45°", fill="black", font=_font("times.ttf", 18))
    d.text((O[0] - 22, O[1] + 30), "110°", fill="black", font=_font("times.ttf", 20))
    for label, (x, y) in {"A": (18, 252), "B": (410, 252), "C": (496, 26), "D": (98, 22), "O": (O[0] - 8, O[1] - 32)}.items():
        d.text((x, y), label, fill="black", font=f)
    return im


def aissee_9_2025_q36() -> Image.Image:
    # Double bar graph, Manufacture (diagonal hatching) beside Sale (cross
    # hatching) for Jan, Feb, March, April, each bar labelled with its value
    # as printed: 700/400, 500/250, 600/350, 450/620. The scan's serial
    # number is printed down the middle of the chart.
    W, H = 600, 360
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f, fs = _font("times.ttf", 20), _font("times.ttf", 17)
    x0, y0, top = 95, 300, 40          # axis origin; y of value 0
    unit = (y0 - 70) / 700            # 700 at y=70
    d.line([(x0, y0), (x0, top)], fill="black", width=2)
    d.line([(x0, y0), (580, y0)], fill="black", width=2)
    for v in range(100, 701, 100):
        y = y0 - v * unit
        d.line([(x0 - 8, y), (x0, y)], fill="black", width=2)
        d.text((x0 - 50, y - 10), str(v), fill="black", font=fs)
    label = Image.new("RGB", (220, 26), "white")
    ImageDraw.Draw(label).text((0, 0), "Quantity of an item", fill="black", font=fs)
    im.paste(label.rotate(90, expand=True), (10, 80))

    def bar(x, v, kind):
        y = y0 - v * unit
        w = 30
        _hatch(im, (x + 2, y + 2, x + w - 1, y0 - 1), kind)
        d.rectangle([x, y, x + w, y0], outline="black", width=2)
        d.text((x - 2, y - 24), str(v), fill="black", font=fs)

    data = [("Jan", 700, 400), ("Feb", 500, 250), ("March", 600, 350), ("April", 450, 620)]
    for i, (m, a, b) in enumerate(data):
        x = 125 + i * 115
        bar(x, a, "m")
        bar(x + 34, b, "s")
        d.text((x + 34 - len(m) * 5, y0 + 6), m, fill="black", font=f)
    # x-axis title with dashed arrows either side
    d.text((290, 330), "Month", fill="black", font=f)
    for xa, xb in ((110, 280), (360, 560)):
        for x in range(xa, xb, 10):
            d.line([(x, 342), (min(x + 5, xb), 342)], fill="black", width=1)
    d.polygon([(105, 342), (117, 337), (117, 347)], fill="black")
    d.polygon([(565, 342), (553, 337), (553, 347)], fill="black")
    # legend
    for x, kind, name in ((260, "m", "Manufacture"), (420, "s", "Sale")):
        _hatch(im, (x + 2, 14, x + 19, 31), kind)
        d.rectangle([x, 12, x + 20, 32], outline="black", width=2)
        d.text((x + 26, 10), name, fill="black", font=f)
    return im


def aissee_9_2025_q37() -> Image.Image:
    # Pie chart with five sectors; going clockwise from the line to the left:
    # 54, 36, 72, 54 and 144 degrees, the 144 degree sector (lower left)
    # labelled Household Expenditure, each angle marked at the centre as
    # printed. The scan's serial number is printed across the right edge.
    import math
    W, H = 470, 340
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    c, r = (235, 172), 150
    d.ellipse([c[0] - r, c[1] - r, c[0] + r, c[1] + r], outline="black", width=3)
    a = 161.0
    bounds = [a]
    for step in (54, 36, 72, 54, 144):
        a -= step
        bounds.append(a)
    for b in bounds[:-1]:
        d.line([c, (c[0] + r * math.cos(math.radians(b)), c[1] - r * math.sin(math.radians(b)))], fill="black", width=2)
    fs = _font("times.ttf", 17)
    for (hi, lo), text, rad in zip(zip(bounds, bounds[1:]), ("54°", "36°", "72°", "54°", "144°"), (20, 30, 20, 30, 24)):
        _arc(d, c, rad, lo, hi)
        mid = math.radians((hi + lo) / 2)
        lr = 50 if text != "144°" else 56
        d.text((c[0] + lr * math.cos(mid) - 14, c[1] - lr * math.sin(mid) - 10), text, fill="black", font=fs)
    f = _font("times.ttf", 21)
    d.text((140, 232), "Household", fill="black", font=f)
    d.text((136, 256), "Expenditure", fill="black", font=f)
    return im


def _q64_box(d, x, y, s, circle_black, square_black, arrow_top_black):
    # One RMS CET 2026 Class 6 Q64 box: a half-black circle (black half "L"/"R")
    # and a half-black square at the top, a two-tone right arrow below it.
    d.rectangle([x, y, x + s, y + s], outline="black", width=3)
    cx, cy, r = x + s * 0.3, y + s * 0.28, s * 0.14
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline="black", width=2)
    d.pieslice([cx - r, cy - r, cx + r, cy + r], 90 if circle_black == "L" else 270,
               270 if circle_black == "L" else 90, fill="black")
    sx0, sy0, sx1, sy1 = x + s * 0.6, y + s * 0.16, x + s * 0.82, y + s * 0.40
    d.rectangle([sx0, sy0, sx1, sy1], outline="black", width=3)
    mid = (sx0 + sx1) / 2
    d.rectangle([sx0, sy0, mid, sy1] if square_black == "L" else [mid, sy0, sx1, sy1], fill="black")
    # arrow: shaft from 0.2s to 0.6s, head to 0.82s; split along its middle line
    ay = y + s * 0.70
    sh, hh = s * 0.07, s * 0.15
    x0, xh, x1 = x + s * 0.2, x + s * 0.58, x + s * 0.82
    top = [(x0, ay - sh), (xh, ay - sh), (xh, ay - hh), (x1, ay), (x0, ay)]
    bot = [(x0, ay), (x1, ay), (xh, ay + hh), (xh, ay + sh), (x0, ay + sh)]
    d.polygon(top, fill="black" if arrow_top_black else "white")
    d.polygon(bot, fill="white" if arrow_top_black else "black")
    d.polygon([(x0, ay - sh), (xh, ay - sh), (xh, ay - hh), (x1, ay), (xh, ay + hh),
               (xh, ay + sh), (x0, ay + sh)], outline="black", width=2)


def rms_cet_6_2026_q64() -> Image.Image:
    # Figure series: four boxes, then answer figures (1)-(4). Read from the
    # Hindi column's copy on p09, which carries no pen; the English copy has
    # the candidate's circle and stroke on (1) and the serial number across
    # box 3 and option (2). Each box (circle's black half, square's black
    # half, arrow's black half) as printed:
    #   1: L, R, top   2: L, R, bottom   3: R, R, bottom   4: R, L, bottom
    #   (1) R, L, top  (2) L, R, bottom  (3) R, R, bottom  (4) R, L, bottom
    s, gap = 150, 24
    W, H = 4 * s + 5 * gap, s + 2 * s + 4 * gap + 20
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    series = [("L", "R", True), ("L", "R", False), ("R", "R", False), ("R", "L", False)]
    for i, box in enumerate(series):
        _q64_box(d, gap + i * (s + gap), gap, s, *box)
    answers = [("R", "L", True), ("L", "R", False), ("R", "R", False), ("R", "L", False)]
    f = _font("times.ttf", 26)
    for i, box in enumerate(answers):
        col, row = i % 2, i // 2
        x = 90 + col * (s + 160)
        y = s + 2 * gap + 20 + row * (s + gap)
        d.text((x - 62, y + s * 0.35), f"({i + 1})", fill="black", font=f)
        _q64_box(d, x, y, s, *box)
    return im


def rms_cet_6_2026_q148() -> Image.Image:
    # Four option figures for "Which of the following is a straight angle?":
    # (1) line AOB, arrows both ends, an arc over O from one side to the other;
    # (2) rays OA (left) and OC (up-right), arc between them (obtuse);
    # (3) rays OB (right) and OC (up-right), small arc (acute);
    # (4) rays OB (up) and OC (right, C a dot on it), arc between (about 90).
    # The English copy carries the candidate's circle on (1) and the serial
    # number across OC in (2); every line and label is clear in the print.
    import math
    W, H = 640, 860
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f, fl = _font("times.ttf", 26), _font("times.ttf", 24)

    def arrow(p, q):
        d.line([p, q], fill="black", width=3)
        a = math.atan2(q[1] - p[1], q[0] - p[0])
        for da in (2.6, -2.6):
            d.line([q, (q[0] + 16 * math.cos(a + da), q[1] + 16 * math.sin(a + da))], fill="black", width=3)

    def dot(p):
        d.ellipse([p[0] - 5, p[1] - 5, p[0] + 5, p[1] + 5], fill="black")

    # (1)
    y = 60
    d.text((10, y - 16), "(1)", fill="black", font=f)
    arrow((330, y), (90, y))
    arrow((330, y), (600, y))
    A, O, B = (150, y), (390, y), (540, y)
    for p in (A, O, B):
        dot(p)
    _arc(d, O, 30, 0, 180)
    arrow((O[0] - 29, O[1] - 8), (O[0] - 30, O[1] - 2))
    for t, p in (("A", A), ("O", O), ("B", B)):
        d.text((p[0] - 8, p[1] + 12), t, fill="black", font=fl)
    # (2)
    O = (240, 330)
    d.text((10, O[1] - 60), "(2)", fill="black", font=f)
    arrow(O, (90, O[1]))
    C = (O[0] + 90, O[1] - 160)
    arrow(O, C)
    dot(O)
    _arc(d, O, 34, math.degrees(math.atan2(160, 90)), 180)
    d.text((80, O[1] + 10), "A", fill="black", font=fl)
    d.text((O[0] - 6, O[1] + 10), "O", fill="black", font=fl)
    d.text((C[0] + 10, C[1] - 20), "C", fill="black", font=fl)
    # (3)
    O = (110, 590)
    d.text((10, O[1] - 60), "(3)", fill="black", font=f)
    B = (O[0] + 210, O[1])
    C = (O[0] + 95, O[1] - 160)
    arrow(O, B)
    arrow(O, C)
    dot(O)
    _arc(d, O, 22, 0, math.degrees(math.atan2(160, 95)))
    d.text((O[0] - 10, O[1] + 10), "O", fill="black", font=fl)
    d.text((B[0] - 10, B[1] + 14), "B", fill="black", font=fl)
    d.text((C[0] + 4, C[1] - 32), "C", fill="black", font=fl)
    # (4)
    O = (110, 800)
    d.text((10, O[1] - 30), "(4)", fill="black", font=f)
    B = (O[0] - 10, O[1] - 110)
    C = (O[0] + 80, O[1] + 4)
    arrow(O, B)
    arrow(O, (O[0] + 130, O[1] + 6))
    dot(O)
    dot(C)
    _arc(d, O, 22, 0, math.degrees(math.atan2(110, -10)))
    d.text((O[0] - 12, O[1] + 10), "O", fill="black", font=fl)
    d.text((C[0] - 8, C[1] + 12), "C", fill="black", font=fl)
    d.text((B[0] - 8, B[1] - 34), "B", fill="black", font=fl)
    return im


# --- RMS CET 2026 Class 9 (Set Q). The only copy is a candidate's phone
# photos: the booklet's serial number runs across most figures and the pen
# ticks some, so each is redrawn from what the photo shows.

def _arrowhead(d, p, q, size=14, width=2):
    # an open arrowhead at q, pointing away from p
    import math
    a = math.atan2(q[1] - p[1], q[0] - p[0])
    for da in (2.6, -2.6):
        d.line([q, (q[0] + size * math.cos(a + da), q[1] + size * math.sin(a + da))], fill="black", width=width)


def _line_both(d, p, q, width=2):
    d.line([p, q], fill="black", width=width)
    _arrowhead(d, q, p, width=width)
    _arrowhead(d, p, q, width=width)


def _dot(d, p, r=5):
    d.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill="black")


def rms_cet_9_2026_q101() -> Image.Image:
    # Three rays from O: OA steep, OB in the middle, OC along the base, each
    # with a dot and its letter (A above-right of its dot, B and C below).
    W, H = 520, 360
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f = _font("timesi.ttf", 26)
    O = (60, 310)
    ends = {"A": (165, 20), "B": (440, 105), "C": (500, 300)}
    pts = {"A": (148, 70), "B": (340, 160), "C": (380, 303)}
    for k in "ABC":
        d.line([O, ends[k]], fill="black", width=3)
        _arrowhead(d, O, ends[k], size=18, width=3)
        _dot(d, pts[k])
    d.text((pts["A"][0] + 10, pts["A"][1] - 4), "A", fill="black", font=f)
    d.text((pts["B"][0] + 6, pts["B"][1] + 10), "B", fill="black", font=f)
    d.text((pts["C"][0] - 8, pts["C"][1] + 10), "C", fill="black", font=f)
    d.text((O[0] - 34, O[1] + 2), "O", fill="black", font=f)
    return im


def rms_cet_9_2026_q102() -> Image.Image:
    # A circle, centre O, with its upper-right quarter cut away by two radii
    # (one up, one to the right, each marked R, a right angle at O): the
    # figure is three-quarters of the disc.
    W, H = 360, 340
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f = _font("timesi.ttf", 24)
    O, R = (180, 175), 140
    d.arc([O[0] - R, O[1] - R, O[0] + R, O[1] + R], 0, 270, fill="black", width=3)
    d.line([O, (O[0], O[1] - R)], fill="black", width=3)
    d.line([O, (O[0] + R, O[1])], fill="black", width=3)
    d.line([(O[0] + 16, O[1]), (O[0] + 16, O[1] - 16), (O[0], O[1] - 16)], fill="black", width=2)
    d.text((O[0] + 8, O[1] - R / 2 - 12), "R", fill="black", font=f)
    d.text((O[0] + R / 2 - 6, O[1] + 4), "R", fill="black", font=f)
    d.text((O[0] - 12, O[1] + 6), "O", fill="black", font=f)
    return im


def rms_cet_9_2026_q104() -> Image.Image:
    # Rectangle ABCD (A top-left, B top-right, C bottom-right, D bottom-left),
    # DC = 10 cm marked below, BC = 8 cm marked at the right, E on BC; the
    # triangle ADE is shaded. The photo's shading is overlaid with pen.
    W, H = 580, 340
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f = _font("times.ttf", 24)
    A, B, C, D = (50, 40), (400, 40), (400, 270), (50, 270)
    E = (400, 155)
    tile = Image.new("RGB", (W, H), "white")
    _hatch(tile, (0, 0, W, H), "m")
    mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mask).polygon([A, D, E], fill=255)
    im.paste(tile, (0, 0), mask)
    d.polygon([A, B, C, D], outline="black", width=3)
    d.line([A, E, D], fill="black", width=3)
    for t, p, o in (("A", A, (-28, -28)), ("B", B, (6, -28)), ("C", C, (8, 0)), ("D", D, (-28, 0)), ("E", E, (8, -12))):
        d.text((p[0] + o[0], p[1] + o[1]), t, fill="black", font=f)
    # 8 cm, beside BC
    d.line([(500, 40), (500, 130)], fill="black", width=2)
    d.line([(500, 180), (500, 270)], fill="black", width=2)
    d.text((476, 142), "8 cm", fill="black", font=f)
    # 10 cm, under DC
    d.line([(50, 305), (190, 305)], fill="black", width=2)
    d.line([(265, 305), (400, 305)], fill="black", width=2)
    d.text((198, 292), "10 cm", fill="black", font=f)
    return im


def rms_cet_9_2026_q109() -> Image.Image:
    # As printed (not to scale): a triangle whose left side is produced below
    # the base and whose upper side is produced beyond the top vertex. 89° is
    # marked at the top vertex between the produced upper side and the left
    # side (outside the triangle), 35° inside at the lower-left vertex, and
    # x° at the right vertex between the upper side and the base continued
    # to the right (outside the triangle).
    import math
    W, H = 560, 420
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f = _font("times.ttf", 22)
    L, T, R = (70, 320), (165, 95), (430, 285)
    E = (T[0] + 0.4 * (T[0] - R[0]), T[1] + 0.4 * (T[1] - R[1]))     # upper side produced beyond T
    Lb = (L[0] + 0.35 * (L[0] - T[0]), L[1] + 0.35 * (L[1] - T[1]))  # left side produced below L
    Rb = (540, R[1] + (540 - R[0]) * (R[1] - L[1]) / (R[0] - L[0]))   # base continued past R
    d.line([Lb, T], fill="black", width=3)
    d.line([E, R], fill="black", width=3)
    d.line([L, Rb], fill="black", width=3)

    def ang(p, q):
        return math.degrees(math.atan2(-(q[1] - p[1]), q[0] - p[0]))

    _arc(d, T, 34, ang(T, E), ang(T, L) % 360)  # outside, from the produced side round to TL
    _arc(d, L, 32, ang(L, Rb), ang(L, T))
    _arc(d, R, 40, ang(R, Rb), ang(R, T))
    d.text((88, 92), "89°", fill="black", font=f)
    d.text((114, 278), "35°", fill="black", font=f)
    d.text((462, 218), "x°", fill="black", font=_font("timesi.ttf", 22))
    return im


def rms_cet_9_2026_q111() -> Image.Image:
    # Segments AB and CD crossing at O (A bottom-left, B top-right, C upper
    # left, D lower right), with AC and BD drawn; equal marks on OA and OB
    # (one tick) and on OC and OD (two ticks): they bisect each other.
    W, H = 360, 420
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f = _font("times.ttf", 24)
    A, B, C, D = (40, 390), (300, 30), (110, 90), (230, 330)
    O = ((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)
    D = (2 * O[0] - C[0], 2 * O[1] - C[1])
    d.line([A, B], fill="black", width=3)
    d.line([C, D], fill="black", width=3)
    d.line([A, C], fill="black", width=3)
    d.line([B, D], fill="black", width=3)

    def ticks(p, q, n):
        import math
        mx, my = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2
        a = math.atan2(q[1] - p[1], q[0] - p[0])
        ux, uy = math.cos(a), math.sin(a)
        px, py = -uy, ux
        for k in range(n):
            s = (k - (n - 1) / 2) * 7
            cx, cy = mx + s * ux, my + s * uy
            d.line([(cx - 9 * px, cy - 9 * py), (cx + 9 * px, cy + 9 * py)], fill="black", width=2)

    ticks(O, A, 1)
    ticks(O, B, 1)
    ticks(O, C, 2)
    ticks(O, D, 2)
    for t, p, o in (("A", A, (-14, 2)), ("B", B, (6, -26)), ("C", C, (-14, -30)), ("D", D, (6, 4)), ("O", O, (14, -12))):
        d.text((p[0] + o[0], p[1] + o[1]), t, fill="black", font=f)
    return im


def _transversal(labels: str, tname: str) -> Image.Image:
    # Lines p (upper) and q (lower), arrows both ends, cut by a transversal
    # rising to the right; `labels` = the 8 angle numbers in the order
    # upper (above-left, above-right, below-left, below-right), then lower.
    W, H = 480, 280
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f, fi = _font("times.ttf", 20), _font("timesi.ttf", 22)
    y1, y2 = 90, 185
    _line_both(d, (20, y1), (440, y1))
    _line_both(d, (20, y2), (440, y2))
    x1, x2 = 270, 190
    k = (x1 - x2) / (y2 - y1)
    top, bot = (x1 + k * (y1 - 18), 18), (x2 - k * (262 - y2), 262)
    _line_both(d, bot, top)
    offs = [(-28, -28), (14, -28), (-30, 4), (12, 4)]
    for (cx, cy), labs in (((x1, y1), labels[:4]), ((x2, y2), labels[4:])):
        for ch, (ox, oy) in zip(labs, offs):
            d.text((cx + ox, cy + oy), ch, fill="black", font=f)
    d.text((448, y1 - 12), "p", fill="black", font=fi)
    d.text((448, y2 - 12), "q", fill="black", font=fi)
    d.text((top[0] + 10, top[1] - 6), tname, fill="black", font=fi)
    return im


def rms_cet_9_2026_q130() -> Image.Image:
    # As printed: 1 2 above and 3 4 below the crossing with p; 5 6 above and
    # 7 8 below the crossing with q; the transversal is r.
    return _transversal("12345678", "r")


def rms_cet_9_2026_q148() -> Image.Image:
    # As printed: 2 above-left, 1 above-right, 3 below-left, 4 below-right at
    # p; 6, 5, 7, 8 in the same places at q; the transversal is m. (The 2 sits
    # under the serial number; 1, 3, 4 and 5-8 are legible.)
    return _transversal("21346578", "m")


def rms_cet_9_2026_q133() -> Image.Image:
    # Two equal cubes side by side, drawn as one cuboid: two square front
    # faces, the top split in two, the right face shaded.
    W, H = 460, 270
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    s, dx, dy = 170, 60, -50
    x0, y0 = 30, 250
    F = [(x0, y0 - s), (x0 + 2 * s, y0 - s), (x0 + 2 * s, y0), (x0, y0)]
    side = [(x0 + 2 * s, y0 - s), (x0 + 2 * s + dx, y0 - s + dy), (x0 + 2 * s + dx, y0 + dy), (x0 + 2 * s, y0)]
    d.polygon(side, fill=(190, 190, 190))
    d.polygon(side, outline="black", width=3)
    d.polygon([(x0, y0 - s), (x0 + dx, y0 - s + dy), (x0 + 2 * s + dx, y0 - s + dy), (x0 + 2 * s, y0 - s)], outline="black", width=3)
    d.polygon(F, outline="black", width=3)
    d.line([(x0 + s, y0 - s), (x0 + s, y0)], fill="black", width=3)
    d.line([(x0 + s, y0 - s), (x0 + s + dx, y0 - s + dy)], fill="black", width=3)
    return im


def rms_cet_9_2026_q147() -> Image.Image:
    # Pie chart, clockwise from the top: Hindi 45%, Telugu 10%, English 4%,
    # Oriya 20%, Kannada 9%, Gujarati 12%. Kannada's figure is under the
    # serial number in the photo; 9% is what the other five leave of 100%.
    import math
    W, H = 520, 440
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f = _font("times.ttf", 20)
    C, R = (260, 220), 180
    parts = [("Hindi", 45), ("Telugu", 10), ("English", 4), ("Oriya", 20), ("Kannada", 9), ("Gujarati", 12)]
    d.ellipse([C[0] - R, C[1] - R, C[0] + R, C[1] + R], outline="black", width=3)
    a = -90.0  # PIL angles: clockwise from 3 o'clock; start at 12 o'clock
    for name, pct in parts:
        rad = math.radians(a)
        d.line([C, (C[0] + R * math.cos(rad), C[1] + R * math.sin(rad))], fill="black", width=2)
        mid = math.radians(a + pct * 1.8)
        text = f"{name}\n{pct}%"
        if pct >= 10:
            r = R * 0.58
            tx, ty = C[0] + r * math.cos(mid), C[1] + r * math.sin(mid)
            d.multiline_text((tx, ty), text, fill="black", font=f, anchor="mm", align="center")
        else:
            px, py = C[0] + R * 0.85 * math.cos(mid), C[1] + R * 0.85 * math.sin(mid)
            qx, qy = C[0] + (R + 30) * math.cos(mid), C[1] + (R + 30) * math.sin(mid)
            d.line([(px, py), (qx, qy)], fill="black", width=1)
            d.multiline_text((qx + (-6 if qx < C[0] else 6), qy), text, fill="black", font=f,
                             anchor="rm" if qx < C[0] else "lm", align="center")
        a += pct * 3.6
    return im


def rms_cet_9_2026_q186() -> Image.Image:
    # Three equal beakers of water, each with one of three equal cylinders
    # floating in it: 1 sunk deepest (its top just above the rim), 2 less,
    # 3 least (riding highest). Numbers above each object.
    W, H = 600, 300
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f = _font("times.ttf", 24)
    bw, bh, ow, oh = 140, 150, 80, 120
    rim, base = 120, 270
    water = 132
    for i, top in enumerate((95, 72, 42)):
        cx = 100 + i * 200
        # beaker: two sides, an elliptical rim and base
        d.ellipse([cx - bw / 2, rim - 12, cx + bw / 2, rim + 12], outline="black", width=2)
        d.line([(cx - bw / 2, rim), (cx - bw / 2, base)], fill="black", width=2)
        d.line([(cx + bw / 2, rim), (cx + bw / 2, base)], fill="black", width=2)
        d.arc([cx - bw / 2, base - 12, cx + bw / 2, base + 12], 0, 180, fill="black", width=2)
        d.line([(cx - bw / 2 + 2, water), (cx + bw / 2 - 2, water)], fill=(110, 110, 110), width=2)
        # object
        d.rectangle([cx - ow / 2, top, cx + ow / 2, top + oh], fill="white", outline="black", width=2)
        d.ellipse([cx - ow / 2, top - 8, cx + ow / 2, top + 8], fill="white", outline="black", width=2)
        d.text((cx - 6, top - 40), str(i + 1), fill="black", font=f)
    return im


def rms_cet_9_2026_q190() -> Image.Image:
    # A pendulum from a fixed support: the bob drawn solid at A (left,
    # "Extreme Position"), dotted at C (between A and O), at O (straight
    # down, "Middle position") and at B (right, "Extreme Position").
    import math
    W, H = 620, 380
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f, fs = _font("times.ttf", 22), _font("times.ttf", 18)
    P, Lp = (330, 40), 240
    d.rectangle([180, 28, 480, 38], fill=(120, 120, 120))

    def bob(deg):
        r = math.radians(deg)
        return (P[0] + Lp * math.sin(r), P[1] + Lp * math.cos(r))

    def dotted(p, q):
        n = 24
        for k in range(n):
            t = k / n
            x, y = p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t
            d.ellipse([x - 1.5, y - 1.5, x + 1.5, y + 1.5], fill="black")

    def dotted_circle(c, r=18):
        for k in range(20):
            a = 2 * math.pi * k / 20
            x, y = c[0] + r * math.cos(a), c[1] + r * math.sin(a)
            d.ellipse([x - 1.5, y - 1.5, x + 1.5, y + 1.5], fill="black")

    A, Cc, O, B = bob(-40), bob(-15), bob(0), bob(40)
    d.line([P, A], fill="black", width=3)
    d.ellipse([A[0] - 18, A[1] - 18, A[0] + 18, A[1] + 18], fill=(110, 110, 110), outline="black")
    for q in (Cc, O, B):
        dotted(P, q)
        dotted_circle(q)
    d.text((A[0] - 8, A[1] - 48), "A", fill="black", font=f)
    d.text((Cc[0] - 6, Cc[1] + 22), "C", fill="black", font=f)
    d.text((O[0] - 8, O[1] + 22), "O", fill="black", font=f)
    d.text((B[0] - 6, B[1] - 48), "B", fill="black", font=f)
    d.text((A[0] - 70, A[1] + 26), "Extreme Position", fill="black", font=fs)
    d.text((O[0] - 55, O[1] + 50), "Middle position", fill="black", font=fs)
    d.text((B[0] - 50, B[1] + 26), "Extreme Position", fill="black", font=fs)
    return im


def rms_cet_9_2026_q200() -> Image.Image:
    # Two cells side by side and a torch bulb, joined as the stem says: one
    # wire along the top links the two positive terminals and the bulb, one
    # along the bottom links the two negative terminals and the bulb.
    W, H = 520, 240
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    f = _font("times.ttf", 22)
    yt, yb = 50, 200
    for cx in (70, 190):
        d.rounded_rectangle([cx - 18, 75, cx + 18, 185], radius=6, outline="black", width=3, fill=(150, 150, 150))
        d.rectangle([cx - 6, 66, cx + 6, 75], fill="black")
        d.line([(cx, 66), (cx, yt)], fill="black", width=2)
        d.line([(cx, 185), (cx, yb)], fill="black", width=2)
        d.text((cx + 24, 70), "+", fill="black", font=f)
        d.text((cx + 24, 160), "−", fill="black", font=f)
    bx = 400
    d.line([(70, yt), (bx, yt)], fill="black", width=2)
    d.line([(70, yb), (bx, yb)], fill="black", width=2)
    # bulb: glass globe, filament, base
    d.ellipse([bx - 30, 70, bx + 30, 130], outline="black", width=2)
    d.line([(bx - 10, 125), (bx - 6, 100), (bx, 110), (bx + 6, 100), (bx + 10, 125)], fill="black", width=2)
    d.rectangle([bx - 16, 130, bx + 16, 165], outline="black", width=2)
    d.line([(bx, yt), (bx, 70)], fill="black", width=2)
    d.line([(bx, 165), (bx, yb)], fill="black", width=2)
    return im


if __name__ == "__main__":
    for n, fn in ((101, rms_cet_9_2026_q101), (102, rms_cet_9_2026_q102), (104, rms_cet_9_2026_q104),
                  (109, rms_cet_9_2026_q109), (111, rms_cet_9_2026_q111), (130, rms_cet_9_2026_q130),
                  (133, rms_cet_9_2026_q133), (147, rms_cet_9_2026_q147), (148, rms_cet_9_2026_q148),
                  (186, rms_cet_9_2026_q186), (190, rms_cet_9_2026_q190), (200, rms_cet_9_2026_q200)):
        save("rms-cet-9-2026", n, fn())
    save("rms-cet-6-2026", 64, rms_cet_6_2026_q64())
    save("rms-cet-6-2026", 148, rms_cet_6_2026_q148())
    save("rms-cet-6-2024", 128, rms_cet_6_2024_q128())
    save("rms-cet-9-2024", 126, rms_cet_9_2024_q126())
    save("rms-cet-9-2024", 133, rms_cet_9_2024_q133())
    save("aissee-9-2025", 14, aissee_9_2025_q14())
    save("aissee-9-2025", 36, aissee_9_2025_q36())
    save("aissee-9-2025", 37, aissee_9_2025_q37())
    print("redrawn: rms-cet-9-2026 q101 q102 q104 q109 q111 q130 q133 q147 q148 q186 q190 q200, rms-cet-6-2026 q64 q148, rms-cet-6-2024 q128, rms-cet-9-2024 q126 q133, aissee-9-2025 q14 q36 q37")
