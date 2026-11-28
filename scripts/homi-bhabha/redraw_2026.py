"""Redrawn figures for hb-9-2026 (a phone scan of the printed booklet).

Owner, 2026-11-28: redraw EVERY figure of this paper (the scan is skewed, has
thumbs in frame and a student's marks). Each function copies only what the
300 dpi render of the print shows; its docstring says what that is.
"""
import math

from redraw_lib import Arc, Circle, Ellipse, FancyBboxPatch, Polygon, Rectangle, arrow, box, canvas, line, text

PAPER = "hb-9-2026"


def zigzag(ax, x0, y0, x1, y1, peaks=5, amp=0.14, lead=0.3, lw=1.5):
    """A resistor between two points at any angle: straight leads of `lead`
    (fraction of the length, split between both ends), zig-zag between."""
    d = math.hypot(x1 - x0, y1 - y0)
    ux, uy = (x1 - x0) / d, (y1 - y0) / d
    px, py = -uy, ux
    a, b = d * lead / 2, d * (1 - lead / 2)
    pts = [(x0, y0), (x0 + ux * a, y0 + uy * a)]
    n = peaks * 2
    for i in range(1, n):
        t = a + (b - a) * i / n
        s = amp if i % 2 else -amp
        pts.append((x0 + ux * t + px * s, y0 + uy * t + py * s))
    pts += [(x0 + ux * b, y0 + uy * b), (x1, y1)]
    line(ax, pts, lw=lw)


def dot(ax, x, y, r=0.06):
    ax.add_patch(Circle((x, y), r, color="black", zorder=4))


def q3():
    """Q3: block P (15 kg) and block Q (10 kg) on a long table, joined by a
    string labelled A; a force F, 100 N, pulls Q to the right."""
    fig, ax = canvas(6.4, 2.9, (-0.3, 10.3), (-1.7, 3.0))
    # table: top and two pairs of legs
    ax.add_patch(Rectangle((0, 0), 10, 0.22, facecolor="#d9d9d9", edgecolor="black", lw=1.3))
    for x in (0.5, 1.2, 8.4, 9.1):
        ax.add_patch(Rectangle((x, -1.5), 0.3, 1.5, facecolor="#d9d9d9", edgecolor="black", lw=1.3))
    ax.add_patch(Rectangle((1.6, 0.22), 1.9, 1.5, facecolor="white", edgecolor="black", lw=1.8))
    text(ax, 2.55, 1.15, "P", size=20, bold=True)
    text(ax, 2.55, 0.6, "15 kg", size=14, bold=True)
    ax.add_patch(Rectangle((5.0, 0.22), 1.7, 1.5, facecolor="white", edgecolor="black", lw=1.8))
    text(ax, 5.85, 1.15, "Q", size=20, bold=True)
    text(ax, 5.85, 0.6, "10 kg", size=14, bold=True)
    line(ax, [(3.5, 1.0), (5.0, 1.0)], lw=1.6)
    text(ax, 4.25, 1.35, "A", size=14, bold=True)
    arrow(ax, 6.7, 1.0, 8.8, 1.0, lw=2.0, head=20)
    text(ax, 7.75, 1.4, "F", size=14, bold=True)
    text(ax, 7.75, 0.55, "100 N", size=14, bold=True)
    return fig


def q6():
    """Q6: flowchart, wording as printed. Mirror -> 'Is the focal length of
    mirror infinite?' (Yes -> P) -> No -> 'Is the Image formed by the mirror is
    exclusively virtual?' (Yes -> Q) -> No -> 'Is the focal length of mirror in
    negative?' (Yes -> R)."""
    fig, ax = canvas(8.0, 5.6, (-0.4, 14.4), (-0.4, 9.7))
    cx = 5.6
    box(ax, cx - 0.9, 8.6, 1.8, 0.8, "Mirror", size=14)
    qs = [(6.6, "Is the focal length of mirror infinite?", 7.4, "P"),
          (3.7, "Is the Image formed by the mirror is exclusively virtual?", 10.0, "Q"),
          (0.8, "Is the focal length of mirror in negative?", 8.0, "R")]
    widths = [7.0, 10.8, 7.6]
    top = 8.6
    for (y, q, _x, lab), w in zip(qs, widths):
        if lab != "P":
            box(ax, cx - 0.55, y + 1.55, 1.1, 0.7, "No", size=13)
            arrow(ax, cx, top, cx, y + 2.25, lw=1.6, head=14)
            top = y + 1.55
        arrow(ax, cx, top, cx, y + 0.8, lw=1.6, head=14)
        box(ax, cx - w / 2, y, w, 0.8, q, size=13)
        xr = cx + w / 2
        box(ax, xr + 0.35, y + 0.85, 1.0, 0.7, "Yes", size=13)
        arrow(ax, xr, y + 0.4, xr + 1.9, y + 0.4, lw=1.6, head=14)
        box(ax, xr + 1.9, y + 0.05, 0.7, 0.7, lab, size=14)
        top = y
    return fig


def q8():
    """Q8: a ball on a sine-shaped track drawn about a horizontal line. A ball
    sits on the first crest with an arrow down the slope; a ball at the trough
    is 'Point P' with an arrow up the slope; the second crest is 'Point Q'."""
    fig, ax = canvas(6.0, 2.9, (-0.6, 9.8), (-2.4, 2.6))
    xs = [i / 50 for i in range(0, 470)]
    # starts on the line, crest at 1.5, trough at 3.75, crest at 6.0, trough at 8.25, back on the line at 9.375
    k = 2 * math.pi / 4.5
    pts = [(x, 1.6 * math.sin(k * (x - 0.375))) for x in xs if 0.375 <= x <= 9.375]
    line(ax, pts, lw=1.8)
    line(ax, [(0, 0), (9.6, 0)], lw=1.4)
    for x, y in ((1.5, 1.6), (6.0, 1.6), (3.75, -1.6)):
        ax.add_patch(Circle((x, y + (0.22 if y > 0 else 0.22)), 0.22, color="black", zorder=4))
    arrow(ax, 2.0, 1.55, 2.4, 0.9, lw=1.4, head=12)
    arrow(ax, 4.15, -1.2, 4.5, -0.6, lw=1.4, head=12)
    text(ax, 6.35, 1.85, "Point Q", size=13, bold=True, ha="left")
    text(ax, 3.75, -2.1, "Point P", size=13, bold=True)
    return fig


def q13():
    """Q13: three resistors R in a triangle. Top side between the A and B
    corners; the lower two sides meet at the bottom corner, which leads down
    to terminal C. A and B lead out sideways to terminals."""
    fig, ax = canvas(4.2, 3.6, (-0.4, 6.6), (-0.6, 5.4))
    a, b, c = (1.0, 4.2), (5.0, 4.2), (3.0, 1.2)
    zigzag(ax, *a, *b, peaks=4, amp=0.16, lead=0.6)
    zigzag(ax, *a, *c, peaks=4, amp=0.16, lead=0.55)
    zigzag(ax, *b, *c, peaks=4, amp=0.16, lead=0.55)
    line(ax, [(0.2, 4.2), a], lw=1.5)
    line(ax, [b, (5.8, 4.2)], lw=1.5)
    line(ax, [c, (3.0, 0.2)], lw=1.5)
    for p in (a, b, c, (0.2, 4.2), (5.8, 4.2), (3.0, 0.2)):
        dot(ax, *p)
    text(ax, 3.0, 4.75, "R", size=15, bold=True)
    text(ax, 1.55, 2.55, "R", size=15, bold=True)
    text(ax, 4.45, 2.55, "R", size=15, bold=True)
    text(ax, -0.1, 4.2, "A", size=15, bold=True, ha="right")
    text(ax, 6.1, 4.2, "B", size=15, bold=True, ha="left")
    text(ax, 3.3, 0.2, "C", size=15, bold=True, ha="left")
    return fig


def _smooth(pts, n=12, closed=False):
    """Catmull-Rom through `pts`: the traced points of a hand-drawn curve."""
    p = list(pts)
    if closed:
        p = [p[-1]] + p + [p[0], p[1]]
    else:
        p = [p[0]] + p + [p[-1]]
    out = []
    for i in range(1, len(p) - 2):
        p0, p1, p2, p3 = p[i - 1], p[i], p[i + 1], p[i + 2]
        for k in range(n):
            t = k / n
            t2, t3 = t * t, t * t * t
            out.append(tuple(0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2
                                    + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3) for j in (0, 1)))
    out.append(p[-2] if not closed else p[1])
    return out


def _flip(pts):
    """Traced page coordinates (y down) -> plot coordinates (y up)."""
    return [(x, -y) for x, y in pts]


def _sans(ax, x, y, s, size, color="black", outline=None, z=6):
    import matplotlib.patheffects as pe
    t = ax.text(x, -y, s, ha="center", va="center", fontsize=size, fontweight="bold", family="Arial", color=color, zorder=z)
    if outline:
        t.set_path_effects([pe.withStroke(linewidth=2.6, foreground=outline)])


def _icon(ax, kind, x, y):
    """The pictures printed under the top boxes, traced plainly (page coords, y down)."""
    Y = -y
    if kind == "atom":
        for ang in (0, 60, 120):
            ax.add_patch(Ellipse((x, Y), 118, 40, angle=ang, fill=False, lw=2.2))
        ax.add_patch(Circle((x, Y), 13, facecolor="white", edgecolor="black", lw=2.2))
        ax.add_patch(Circle((x, Y), 6, color="black"))
    elif kind == "bone":
        a, b = (x - 48, Y - 48), (x + 48, Y + 48)
        line(ax, [a, b], lw=9)
        line(ax, [a, b], lw=5, color="white", z=3)
        for cx, cy in ((a[0] - 6, a[1] + 12), (a[0] + 12, a[1] - 6), (b[0] - 12, b[1] + 6), (b[0] + 6, b[1] - 12)):
            ax.add_patch(Circle((cx, cy), 14, facecolor="white", edgecolor="black", lw=2.2, zorder=2.5))
    elif kind == "sun":
        pts = []
        for i in range(32):
            t = math.pi * 2 * i / 32
            r = 66 if i % 2 == 0 else 46
            pts.append((x + r * math.cos(t), Y + r * math.sin(t)))
        ax.add_patch(Polygon(pts, closed=True, facecolor="white", edgecolor="black", lw=2.2))
        ax.add_patch(Circle((x, Y), 40, facecolor="white", edgecolor="black", lw=2.6))
    elif kind == "heat":
        for dx in (-30, 0, 30):
            line(ax, [(x + dx + 9 * math.sin(k / 3.0), Y - 40 + k * 5) for k in range(0, 17)], lw=2.6)
        line(ax, [(x - 58, Y - 58), (x + 58, Y - 58)], lw=6)
    elif kind == "dish":
        # a dish bowl facing up-right on a short stand, a feed arm, two signal arcs
        bowl = [(x - 40, Y + 40), (x - 45, Y + 5), (x - 30, Y - 25), (x + 5, Y - 40), (x + 30, Y - 35)]
        ax.add_patch(Polygon(_smooth(bowl, 6) + [(x - 40, Y + 40)], closed=True, color="black"))
        line(ax, [(x - 12, Y + 2), (x + 15, Y + 28)], lw=2.6)
        ax.add_patch(Circle((x + 17, Y + 30), 6, color="black"))
        ax.add_patch(Polygon([(x - 22, Y - 30), (x - 38, Y - 70), (x + 8, Y - 70), (x - 2, Y - 34)], closed=True, color="black"))
        for r in (18, 32):
            t = [math.radians(a) for a in range(-10, 81, 8)]
            line(ax, [(x + 22 + r * math.cos(a), Y + 34 + r * math.sin(a)) for a in t], lw=2.4)
    elif kind == "tower":
        top, base = (x, Y + 40), Y - 70
        line(ax, [(x - 30, base), top, (x + 30, base)], lw=3)
        for yy, w in ((Y + 5, 13), (Y - 25, 20), (Y - 50, 26)):
            line(ax, [(x - w, yy), (x + w, yy)], lw=2.4)
        line(ax, [(x - 13, Y + 5), (x + 20, Y - 25), (x - 26, Y - 50)], lw=2)
        line(ax, [(x + 13, Y + 5), (x - 20, Y - 25), (x + 26, Y - 50)], lw=2)
        ax.add_patch(Circle(top, 7, color="black"))
        for r in (20, 34):
            for s in (-1, 1):
                t = [math.radians(a) for a in range(-50, 51, 10)]
                line(ax, [(x + s * r * math.cos(a), Y + 40 + r * math.sin(a)) for a in t], lw=2.4)


def q15():
    """Q15, traced from the print: 'ELECTROMAGNETIC SPECTRUM' over seven boxes
    (blank, X-RAYS, blank, VISIBLE LIGHT, INFRARED, X, blank), each above its
    picture (atom, bone, sun, a shaded square beside an eye, heat waves, a
    satellite dish, a radio tower). Below, a band pointed at both ends: dark
    at the X-ray end, fading to grey at the X-RAYS label; then a white cell; a
    narrow dark stripe joined above to the visible-light picture and below to
    a 'VISIBLE LIGHT' box; INFRARED fading from dark to white; two white cells."""
    import numpy as np
    fig, ax = canvas(8.6, 3.6, (40, 1860), (-790, -20))
    _sans(ax, 975, 80, "ELECTROMAGNETIC SPECTRUM", 15)
    boxes = [(120, 310, ""), (365, 560, "X-RAYS"), (595, 855, ""), (868, 1055, "VISIBLE\nLIGHT"),
             (1068, 1272, "INFRARED"), (1285, 1578, "X"), (1590, 1805, "")]
    for x0, x1, lab in boxes:
        ax.add_patch(Rectangle((x0, -290), x1 - x0, 135, fill=False, lw=2.4))
        if lab:
            _sans(ax, (x0 + x1) / 2, 222, lab, 22 if lab == "X" else 9.5)
    for kind, x in (("atom", 212), ("bone", 460), ("sun", 722), ("heat", 1160), ("dish", 1425), ("tower", 1695)):
        _icon(ax, kind, x, 372)
    # visible light: a box holding a shaded square and an eye, narrowing down to the stripe
    ax.add_patch(Rectangle((862, -385), 198, 85, fill=False, lw=2.2))
    grad = np.linspace(0.1, 0.85, 64).reshape(1, -1)
    ax.imshow(grad, cmap="gray", vmin=0, vmax=1, extent=(872, 962, -372, -312), aspect="auto", zorder=3)
    ax.add_patch(Rectangle((872, -372), 90, 60, fill=False, lw=2))
    ax.add_patch(Ellipse((1010, -342), 72, 40, facecolor="white", edgecolor="black", lw=2.6, zorder=3))
    ax.add_patch(Circle((1010, -342), 13, color="black", zorder=4))
    line(ax, [(862, -385), (905, -465)], lw=2.2)
    line(ax, [(1060, -385), (1015, -465)], lw=2.2)
    # the band
    band = [(70, -555), (105, -470), (1790, -470), (1835, -555), (1790, -645), (105, -645)]
    xs = np.linspace(70, 1835, 900)
    shade = np.ones_like(xs)
    for i, xv in enumerate(xs):
        if xv < 590:
            shade[i] = 0.05 + 0.6 * ((xv - 70) / 520) ** 2.2
        elif 900 <= xv <= 1012:
            shade[i] = 0.12 + 0.5 * math.sin(math.pi * (xv - 900) / 112) ** 2
        elif 1012 < xv < 1270:
            shade[i] = min(1.0, 0.1 + 0.9 * ((xv - 1012) / 250) ** 1.4)
    img = ax.imshow(shade.reshape(1, -1), cmap="gray", vmin=0, vmax=1, extent=(70, 1835, -645, -470), aspect="auto", zorder=2)
    clip = Polygon(band, closed=True, fill=False, lw=2.4, zorder=4)
    ax.add_patch(clip)
    img.set_clip_path(clip)
    for xv in (590, 900, 1012, 1288, 1570):
        line(ax, [(xv, -470), (xv, -645)], lw=2.2 if xv not in (900, 1012) else 1.2, z=4)
    _sans(ax, 465, 552, "X-RAYS", 12, color="white", outline="black")
    _sans(ax, 1150, 555, "INFRARED", 12, color="black", outline="white")
    # below the stripe: the 'VISIBLE LIGHT' call-out box
    line(ax, [(900, -645), (800, -712)], lw=2.2)
    line(ax, [(1012, -645), (1012, -712)], lw=2.2)
    ax.add_patch(Rectangle((800, -765), 212, 53, fill=False, lw=2.2))
    _sans(ax, 906, 738, "VISIBLE LIGHT", 7)
    return fig


def q21():
    """Q21: Voltage (V) against Current (I), both 0 to 7 on a square grid. Four
    lines from the origin, arrowed, labelled P, Q, R, S from lowest to
    steepest, drawn at the 15°, 30°, 45° and 60° the stem states (the print
    draws them only roughly at those angles)."""
    fig, ax = canvas(5.4, 5.2, (-1.6, 8.6), (-1.6, 8.2))
    for i in range(1, 8):
        line(ax, [(i, 0), (i, 7.6)], lw=0.7, color="#888888", z=1)
        line(ax, [(0, i), (7.6, i)], lw=0.7, color="#888888", z=1)
        text(ax, i, -0.35, str(i), size=12, bold=True)
        text(ax, -0.3, i, str(i), size=12, bold=True, ha="right")
    text(ax, -0.3, -0.35, "0", size=12, bold=True, ha="right")
    arrow(ax, 0, 0, 8.2, 0, lw=1.6, head=14)
    arrow(ax, 0, 0, 0, 7.9, lw=1.6, head=14)
    text(ax, 3.6, -1.0, "Current (I) →", size=13, bold=True)
    text(ax, -1.2, 3.6, "Voltage (V) →", size=13, bold=True, rot=90)
    for lab, deg, r in (("P", 15, 7.2), ("Q", 30, 7.2), ("R", 45, 7.4), ("S", 60, 7.6)):
        t = math.radians(deg)
        x, y = r * math.cos(t), r * math.sin(t)
        arrow(ax, 0, 0, x, y, lw=1.6, head=14)
        text(ax, x + 0.3 * math.cos(t) + 0.15, y + 0.3 * math.sin(t), lab, size=14, bold=True)
    return fig


def q39():
    """Q39: two overlapping circles; P (left) 'Industrial field', Q (right)
    'Agriculture', X in the overlap; caption 'P-Industrial field,
    Q-Agriculture'."""
    fig, ax = canvas(5.6, 3.4, (-0.6, 8.6), (-0.9, 4.6))
    ax.add_patch(Circle((2.5, 2.0), 1.95, fill=False, lw=1.8))
    ax.add_patch(Circle((5.5, 2.0), 1.95, fill=False, lw=1.8))
    text(ax, 2.5, 4.3, "P", size=15, bold=True, italic=True)
    text(ax, 5.5, 4.3, "Q", size=15, bold=True, italic=True)
    text(ax, 1.75, 2.0, "Industrial\nfield", size=12, bold=True)
    text(ax, 6.25, 2.0, "Agriculture", size=12, bold=True)
    text(ax, 4.0, 2.0, "X", size=16, bold=True, italic=True)
    text(ax, 4.0, -0.45, "P-Industrial field, Q-Agriculture", size=13, bold=True)
    return fig


def q47():
    """Q47: a beaker of 'NaCl solution (Sodium chloride solution in water)'
    with 'Red cabbage extract (Natural Indicator)' (dotted) in it; two carbon
    rods dip in, joined over the top through a 'Battery', + on the left,
    − on the right. Left rod 'Anode (+) Carbon rod', right rod 'Cathode (−)
    Carbon rod'. The print's two rod arrows stop at the beaker wall; here they
    reach the rods they name."""
    fig, ax = canvas(7.4, 4.4, (-0.2, 14.8), (-0.4, 8.4))
    # beaker
    line(ax, [(3.6, 5.3), (3.9, 5.0), (3.9, 0.6), (4.2, 0.3), (9.8, 0.3), (10.1, 0.6), (10.1, 5.0), (10.4, 5.3)], lw=1.7)
    line(ax, [(3.9, 4.0), (10.1, 4.0)], lw=1.2)
    import random
    rnd = random.Random(7)
    for _ in range(170):
        x, y = rnd.uniform(4.1, 9.9), rnd.uniform(0.5, 2.3)
        ax.add_patch(Circle((x, y), 0.035, color="black"))
    # rods
    for x in (5.0, 9.0):
        ax.add_patch(FancyBboxPatch((x - 0.22, 1.9), 0.44, 3.9, boxstyle="round,pad=0.02", facecolor="#333333", edgecolor="black", lw=1.2, zorder=3))
    # circuit
    line(ax, [(5.0, 5.8), (5.0, 7.2), (6.85, 7.2)], lw=1.5)
    line(ax, [(7.15, 7.2), (9.0, 7.2), (9.0, 5.8)], lw=1.5)
    line(ax, [(6.85, 6.85), (6.85, 7.55)], lw=1.6)
    line(ax, [(7.15, 7.0), (7.15, 7.4)], lw=3.0)
    text(ax, 6.45, 7.75, "+", size=16, bold=True)
    text(ax, 7.6, 7.75, "−", size=16, bold=True)
    text(ax, 7.0, 6.55, "Battery", size=13, bold=True)
    # labels
    text(ax, 1.7, 3.9, "Anode\n( + )\nCarbon rod", size=13, bold=True)
    arrow(ax, 2.9, 3.9, 4.75, 3.9, lw=1.3, head=12)
    text(ax, 12.3, 4.5, "Cathode\n( − )\nCarbon rod", size=13, bold=True)
    arrow(ax, 11.1, 4.5, 9.25, 4.5, lw=1.3, head=12)
    text(ax, 12.6, 2.6, "NaCl solution\n(Sodium chloride\nsolution in water)", size=12, bold=True)
    arrow(ax, 11.0, 2.9, 9.7, 2.9, lw=1.3, head=12)
    text(ax, 12.9, 0.8, "Red cabbage extract\n(Natural Indicator)", size=12, bold=True)
    arrow(ax, 10.85, 1.0, 9.3, 1.0, lw=1.3, head=12)
    return fig


def _beaker(ax, x, y, cell=None):
    """A beaker with dashed liquid; cell: ('round', r), ('big', r) or ('crenated', r)."""
    w, h = 2.0, 1.6
    line(ax, [(x - 0.15, y + h + 0.15), (x, y + h), (x, y + 0.1), (x + 0.1, y), (x + w - 0.1, y), (x + w, y + 0.1), (x + w, y + h), (x + w + 0.15, y + h + 0.15)], lw=1.6)
    line(ax, [(x, y + h - 0.2), (x + w, y + h - 0.2)], lw=1.1)
    for row in range(5):
        yy = y + 0.25 + row * 0.27
        for col in range(7):
            xx = x + 0.17 + col * 0.27 + (0.13 if row % 2 else 0)
            if abs(xx - (x + w / 2)) < 0.45 and abs(yy - (y + 0.75)) < 0.45:
                continue
            line(ax, [(xx - 0.06, yy), (xx + 0.06, yy)], lw=1.0)
    cx, cy = x + w / 2, y + 0.75
    kind, r = cell
    if kind == "crenated":
        pts = []
        for i in range(40):
            t = 2 * math.pi * i / 40
            rr = r * (1 + 0.22 * (1 if i % 4 < 2 else -1))
            pts.append((cx + rr * math.cos(t), cy + rr * math.sin(t)))
        ax.add_patch(Polygon(pts, closed=True, color="black", zorder=3))
    else:
        ax.add_patch(Ellipse((cx, cy), 2 * r * 0.9, 2 * r, facecolor="#555555" if kind == "round" else "black", edgecolor="black", zorder=3))


def q64():
    """Q64: three rows P, Q, R. Each: a beaker of liquid with an RBC (arrow
    'RBC'), then an arrow to a second beaker. After: P's cell is bigger, Q's
    has shrunk with a spiky outline, R's is about the same size."""
    fig, ax = canvas(5.4, 6.2, (-1.2, 7.6), (-0.3, 9.9))
    rows = [("P", 6.6, ("big", 0.55)), ("Q", 3.4, ("crenated", 0.3)), ("R", 0.2, ("round", 0.36))]
    for lab, y, after in rows:
        _beaker(ax, 0.5, y, ("round", 0.36))
        text(ax, 1.5, y + 2.6, "RBC", size=12, bold=True)
        arrow(ax, 1.5, y + 2.4, 1.5, y + 1.15, lw=1.1, head=10)
        text(ax, -0.7, y + 1.0, lab, size=15, bold=True)
        arrow(ax, -0.4, y + 1.0, 0.55, y + 1.0, lw=1.2, head=11)
        arrow(ax, 3.0, y + 0.85, 4.1, y + 0.85, lw=1.5, head=13)
        _beaker(ax, 4.6, y, after)
    return fig


def q67():
    """Q67: two overlapping circles. Left 'chicken reared for meat' (arrow to
    X), right 'chicken reared for egg' (arrow to Z), overlap Y with an arrow
    from 'chicken reared for both eggs and meat' below."""
    fig, ax = canvas(6.0, 3.8, (-0.6, 10.6), (-1.2, 5.2))
    ax.add_patch(Circle((4.2, 2.5), 2.1, fill=False, lw=1.8))
    ax.add_patch(Circle((5.8, 2.5), 2.1, fill=False, lw=1.8))
    text(ax, 3.2, 3.1, "X", size=17, bold=True)
    text(ax, 6.8, 3.1, "Z", size=17, bold=True)
    text(ax, 5.0, 2.3, "Y", size=17, bold=True)
    text(ax, 0.6, 3.1, "chicken\nreared for\nmeat", size=13, bold=True)
    arrow(ax, 1.6, 3.4, 2.85, 3.15, lw=1.3, head=12)
    text(ax, 9.4, 3.1, "chicken\nreared for\negg", size=13, bold=True)
    arrow(ax, 8.4, 3.4, 7.15, 3.15, lw=1.3, head=12)
    arrow(ax, 5.0, 0.0, 5.0, 1.95, lw=1.3, head=12)
    text(ax, 5.0, -0.5, "chicken reared for both eggs and meat", size=13, bold=True)
    return fig


def q69():
    """Q69: 'Types of Respiration' branches to 'Aerobic' and 'Anaerobic'.
    Aerobic points to box P and to a shared box 'Carbon dioxide / Energy';
    Anaerobic points to that shared box and to box Q."""
    fig, ax = canvas(6.4, 3.6, (-0.2, 11.2), (-0.2, 6.2))
    box(ax, 2.9, 5.0, 5.2, 0.9, "Types of Respiration", size=15, bold=True)
    line(ax, [(5.5, 5.0), (5.5, 4.5), (2.5, 4.5)], lw=1.4)
    line(ax, [(5.5, 4.5), (8.5, 4.5)], lw=1.4)
    arrow(ax, 2.5, 4.5, 2.5, 3.75, lw=1.4, head=12)
    arrow(ax, 8.5, 4.5, 8.5, 3.75, lw=1.4, head=12)
    box(ax, 0.9, 2.95, 3.2, 0.8, "Aerobic", size=14, bold=True)
    box(ax, 6.9, 2.95, 3.2, 0.8, "Anaerobic", size=14, bold=True)
    box(ax, 0.0, 0.4, 1.8, 1.0, "P", size=16, bold=True)
    box(ax, 3.7, 0.3, 3.6, 1.2, "Carbon dioxide\nEnergy", size=13, bold=True)
    box(ax, 9.2, 0.4, 1.8, 1.0, "Q", size=16, bold=True)
    arrow(ax, 2.0, 2.95, 1.1, 1.42, lw=1.4, head=12)
    arrow(ax, 3.0, 2.95, 4.3, 1.52, lw=1.4, head=12)
    arrow(ax, 8.0, 2.95, 6.7, 1.52, lw=1.4, head=12)
    arrow(ax, 9.0, 2.95, 9.9, 1.42, lw=1.4, head=12)
    return fig


def q80():
    """Q80: 'microbs' (spelling as printed) with a vertical line down; branches
    labelled, as printed: 'usefull Bacteria' -> R (right, top), 'symbiotic
    bacteria' -> P (left), 'Free living N2 Fixative bacteria' -> S (right,
    lower), 'Harmfull Bacteria' -> Q (left, bottom)."""
    fig, ax = canvas(6.6, 4.4, (-0.2, 12.4), (-0.4, 7.9))
    box(ax, 4.6, 6.6, 3.0, 1.0, "microbs", size=17, bold=True)
    line(ax, [(6.1, 6.6), (6.1, 0.8)], lw=1.5)
    branches = [(5.4, "right", "usefull", "Bacteria", "R"), (4.6, "left", "symbiotic", "bacteria", "P"),
                (2.4, "right", "Free living N$_2$", "Fixative bacteria", "S"), (0.8, "left", "Harmfull", "Bacteria", "Q")]
    for y, side, top, bot, lab in branches:
        if side == "right":
            arrow(ax, 6.1, y, 10.3, y, lw=1.5, head=13)
            text(ax, 8.2, y + 0.42, top, size=13, bold=True)
            text(ax, 8.2, y - 0.42, bot, size=13, bold=True)
            box(ax, 10.3, y - 0.55, 1.6, 1.1, lab, size=17, bold=True)
        else:
            arrow(ax, 6.1, y, 1.9, y, lw=1.5, head=13)
            text(ax, 4.0, y + 0.42, top, size=13, bold=True)
            text(ax, 4.0, y - 0.42, bot, size=13, bold=True)
            box(ax, 0.3, y - 0.55, 1.6, 1.1, lab, size=17, bold=True)
    return fig


def q86():
    """Q86: X in the centre with four arrows out: up to 'Decrease in platelet
    count', left to 'Pain in eye socket', right to 'Vomiting.', down to
    'Acute Fever'."""
    fig, ax = canvas(6.2, 3.8, (-0.2, 11.6), (-0.2, 7.0))
    box(ax, 4.9, 2.9, 1.6, 1.2, "X", size=20, bold=True)
    box(ax, 2.6, 5.6, 6.2, 1.1, "Decrease in platelet count", size=14, bold=True)
    box(ax, 0.2, 2.85, 3.2, 1.3, "Pain in eye\nsocket", size=14, bold=True)
    box(ax, 8.1, 2.95, 3.1, 1.1, "Vomiting.", size=14, bold=True)
    box(ax, 3.9, 0.2, 3.6, 1.1, "Acute Fever", size=14, bold=True)
    arrow(ax, 5.7, 4.1, 5.7, 5.6, lw=1.6, head=14)
    arrow(ax, 4.9, 3.5, 3.4, 3.5, lw=1.6, head=14)
    arrow(ax, 6.5, 3.5, 8.1, 3.5, lw=1.6, head=14)
    arrow(ax, 5.7, 2.9, 5.7, 1.3, lw=1.6, head=14)
    return fig


def _curve(ax, pts, lw=2.2, z=5, closed=False, fill=None):
    """A smooth curve through traced page points (y down); `fill` makes it a filled shape."""
    sp = _flip(_smooth(pts, 12, closed))
    if fill:
        ax.add_patch(Polygon(sp, closed=True, facecolor=fill, edgecolor="black" if lw else "none", lw=lw or 0, zorder=z))
    else:
        line(ax, sp, lw=lw, z=z)


def _htube(ax, x0, x1, yc, h, z, cap):
    """A horizontal vessel between x0 and x1 at page height yc; an open oval at the `cap` end."""
    ax.add_patch(Rectangle((x0, -yc - h / 2), x1 - x0, h, facecolor="white", edgecolor="none", zorder=z))
    line(ax, [(x0, -yc - h / 2), (x1, -yc - h / 2)], lw=2.2, z=z + 0.1)
    line(ax, [(x0, -yc + h / 2), (x1, -yc + h / 2)], lw=2.2, z=z + 0.1)
    cx = x0 if cap == "left" else x1
    ax.add_patch(Ellipse((cx, -yc), h * 0.42, h, facecolor="white", edgecolor="black", lw=2.2, zorder=z + 0.2))


def _btube(ax, p0, p1, w, z):
    """A short slanted branch from p0 (base, inside the arch) to p1 (open oval), page coords."""
    (x0, y0), (x1, y1) = (p0[0], -p0[1]), (p1[0], -p1[1])
    d = math.hypot(x1 - x0, y1 - y0)
    px, py = -(y1 - y0) / d * w / 2, (x1 - x0) / d * w / 2
    ax.add_patch(Polygon([(x0 + px, y0 + py), (x1 + px, y1 + py), (x1 - px, y1 - py), (x0 - px, y0 - py)],
                         closed=True, facecolor="white", edgecolor="none", zorder=z))
    line(ax, [(x0 + px, y0 + py), (x1 + px, y1 + py)], lw=2.2, z=z + 0.1)
    line(ax, [(x0 - px, y0 - py), (x1 - px, y1 - py)], lw=2.2, z=z + 0.1)
    ang = math.degrees(math.atan2(y1 - y0, x1 - x0)) + 90
    ax.add_patch(Ellipse((x1, y1), w, w * 0.42, angle=ang, facecolor="white", edgecolor="black", lw=2.2, zorder=z + 0.2))


def q88():
    """Q88: the printed sectional heart, traced from the 600 dpi render of the
    print, with its labels as printed: P on the tall vessel on the left (from
    above the heart to below it), M on the arch with three branches, R on the
    vessel rising from the middle of the heart and running right in front of
    the arch, T on the upper of two vessels lower on the right. Inside, as
    printed: the chambers' walls, the septum, two valve flaps, the round valve
    at R's root with its cusps, and an oval opening in each upper chamber."""
    fig, ax = canvas(6.4, 5.0, (200, 1660), (-1135, 15))
    # behind everything: three vessels to the left, the tall vessel P, the arch's branches
    for yc in (355, 450, 545):
        _htube(ax, 478, 600, yc, 68, z=1, cap="left")
    ax.add_patch(Rectangle((585, -1095), 112, 895, facecolor="white", edgecolor="none", zorder=2))
    line(ax, [(585, -200), (585, -1095)], lw=2.2, z=2.1)
    line(ax, [(697, -200), (697, -1095)], lw=2.2, z=2.1)
    ax.add_patch(Ellipse((641, -200), 112, 38, facecolor="white", edgecolor="black", lw=2.2, zorder=2.2))
    ax.add_patch(Arc((641, -1095), 112, 38, theta1=180, theta2=360, lw=2.2, zorder=2.2))
    for base, tip in (((818, 300), (803, 218)), ((950, 300), (950, 212)), ((1020, 310), (1045, 245))):
        _btube(ax, base, tip, 50, z=2.5)
    # the arch (M), its legs hidden by the heart
    arch = [(705, 430), (710, 360), (742, 308), (800, 278), (878, 292), (950, 276), (990, 296), (1040, 290), (1062, 330), (1085, 405)]
    ax.add_patch(Polygon(_flip(_smooth(arch, 12) + [(1085, 520), (720, 520)]), closed=True, facecolor="white", edgecolor="none", zorder=3))
    _curve(ax, arch, z=3.1)
    # the two vessels lower on the right (T the upper), behind the heart
    _htube(ax, 1100, 1288, 568, 64, z=3, cap="right")
    _htube(ax, 1150, 1305, 663, 62, z=3, cap="right")
    # the cut top of the vessel behind R
    ax.add_patch(Ellipse((925, -398), 110, 34, facecolor="white", edgecolor="black", lw=2.2, zorder=3.5))
    # the heart: white body, outline only where it shows
    body = [(612, 505), (590, 558), (552, 632), (527, 732), (542, 832), (602, 918), (722, 998), (872, 1060), (1010, 1085),
            (1130, 1062), (1215, 992), (1256, 890), (1262, 790), (1245, 690), (1205, 610), (1150, 545), (1095, 505)]
    ax.add_patch(Polygon(_flip(_smooth(body, 12) + [(900, 470), (720, 500)]), closed=True, facecolor="white", edgecolor="none", zorder=4))
    _curve(ax, body, z=4.1)
    # opening of P into the upper-left chamber
    ax.add_patch(Ellipse((664, -508), 104, 44, facecolor="white", edgecolor="black", lw=2.2, zorder=4.3))
    line(ax, [(716, -508), (722, -548)], lw=2.2, z=4.2)
    # chamber walls and septum
    _curve(ax, [(722, 548), (662, 586), (602, 660), (577, 760), (602, 852), (682, 926), (802, 985), (932, 1020), (1045, 1026)], z=4.4)
    _curve(ax, [(915, 700), (926, 790), (965, 880), (1020, 965), (1047, 1024)], z=4.4)
    _curve(ax, [(935, 560), (931, 650), (946, 760), (986, 870), (1046, 955), (1100, 990), (1145, 985), (1180, 940), (1205, 850),
                (1205, 740), (1180, 642), (1136, 572), (1080, 532), (1010, 516), (962, 530)], z=4.4, closed=True)
    # an oval opening in each upper chamber
    ax.add_patch(Ellipse((665, -660), 108, 74, angle=15, facecolor="white", edgecolor="black", lw=2.6, zorder=4.5))
    ax.add_patch(Ellipse((1058, -590), 84, 64, angle=35, facecolor="white", edgecolor="black", lw=2.6, zorder=4.5))
    # the two valve flaps
    _curve(ax, [(650, 872), (690, 806), (745, 780), (772, 815)], z=4.5)
    line(ax, _flip([(772, 815), (790, 745), (830, 705)]), lw=2.2, z=4.5)
    _curve(ax, [(668, 884), (702, 826), (748, 800)], z=4.5)
    _curve(ax, [(980, 696), (1030, 682), (1066, 706), (1080, 752)], z=4.5)
    line(ax, _flip([(1080, 752), (1100, 690), (1150, 652)]), lw=2.2, z=4.5)
    # the arch's front edge running down to the valve
    _curve(ax, [(705, 430), (718, 485), (755, 558), (800, 618)], z=4.6)
    # R: rising from the middle of the heart, across in front of the arch, to the right
    upper = [(800, 690), (808, 600), (825, 500), (847, 442), (882, 412), (962, 402), (1080, 400), (1250, 410)]
    lower = [(1250, 482), (1080, 480), (990, 490), (940, 515), (910, 560), (905, 645)]
    ax.add_patch(Polygon(_flip(_smooth(upper, 10) + _smooth(lower, 10)), closed=True, facecolor="white", edgecolor="none", zorder=5))
    _curve(ax, upper, z=5.1)
    _curve(ax, lower, z=5.1)
    ax.add_patch(Ellipse((1250, -446), 40, 72, facecolor="white", edgecolor="black", lw=2.2, zorder=5.2))
    # the round valve at R's root, with its cusps
    ax.add_patch(Circle((852, -688), 52, facecolor="white", edgecolor="black", lw=2.2, zorder=5.3))
    for cx, r in ((817, 22), (888, 22), (945, 18), (977, 18)):
        ax.add_patch(Arc((cx, -706), 2 * r, 2 * r, theta1=0, theta2=180, lw=2.0, zorder=5.4))
    # labels
    for name, (bx, by), pts in (("P", (303, 237), [(365, 236), (618, 232)]), ("M", (888, 62), [(886, 120), (886, 322)]),
                                ("R", (1545, 442), [(1482, 445), (1272, 445)]), ("T", (1550, 595), [(1487, 572), (1296, 568)])):
        line(ax, _flip(pts), lw=2.0, z=6)
        ax.add_patch(Rectangle((bx - 62, -by - 60), 124, 120, facecolor="white", edgecolor="black", lw=2.4, zorder=6.5))
        ax.text(bx, -by, name, ha="center", va="center", fontsize=20, fontweight="bold", zorder=7)
    return fig


FIGURES = {
    (PAPER, 3): q3, (PAPER, 6): q6, (PAPER, 8): q8, (PAPER, 13): q13, (PAPER, 15): q15, (PAPER, 21): q21,
    (PAPER, 39): q39, (PAPER, 47): q47, (PAPER, 64): q64, (PAPER, 67): q67, (PAPER, 69): q69,
    (PAPER, 80): q80, (PAPER, 86): q86, (PAPER, 88): q88,
}
