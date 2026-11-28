"""Redrawn figures for hb-9-2026 (a phone scan of the printed booklet).

Owner, 2026-11-28: redraw EVERY figure of this paper (the scan is skewed, has
thumbs in frame and a student's marks). Each function copies only what the
300 dpi render of the print shows; its docstring says what that is.
"""
import math

from redraw_lib import Circle, Ellipse, FancyBboxPatch, Polygon, Rectangle, arrow, box, canvas, line, text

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


def _icon(ax, kind, x, y):
    """The small pictures printed above each band, drawn plainly."""
    if kind == "atom":
        for ang in (0, 60, 120):
            ax.add_patch(Ellipse((x, y), 0.95, 0.32, angle=ang, fill=False, lw=1.3))
        ax.add_patch(Circle((x, y), 0.08, color="black"))
    elif kind == "bone":
        line(ax, [(x - 0.3, y - 0.3), (x + 0.3, y + 0.3)], lw=5)
        for cx, cy in ((x - 0.36, y - 0.26), (x - 0.26, y - 0.36), (x + 0.36, y + 0.26), (x + 0.26, y + 0.36)):
            ax.add_patch(Circle((cx, cy), 0.09, color="black"))
    elif kind == "sun":
        ax.add_patch(Circle((x, y), 0.22, fill=False, lw=1.6))
        for i in range(12):
            t = i * math.pi / 6
            line(ax, [(x + 0.3 * math.cos(t), y + 0.3 * math.sin(t)), (x + 0.45 * math.cos(t), y + 0.45 * math.sin(t))], lw=1.4)
    elif kind == "eye":
        ax.add_patch(Ellipse((x, y), 0.6, 0.3, fill=False, lw=1.5))
        ax.add_patch(Circle((x, y), 0.1, color="black"))
    elif kind == "heat":
        for dx in (-0.2, 0, 0.2):
            pts = [(x + dx + 0.06 * math.sin(t / 4), y - 0.25 + t / 40) for t in range(0, 21)]
            line(ax, pts, lw=1.6)
        line(ax, [(x - 0.35, y - 0.38), (x + 0.35, y - 0.38)], lw=3)
    elif kind == "dish":
        ax.add_patch(Polygon([(x - 0.3, y + 0.25), (x + 0.15, y - 0.25), (x + 0.3, y + 0.35)], closed=True, color="black"))
        line(ax, [(x, y), (x - 0.1, y - 0.4)], lw=2.5)
        line(ax, [(x - 0.3, y - 0.4), (x + 0.1, y - 0.4)], lw=2.5)
    elif kind == "tower":
        line(ax, [(x - 0.25, y - 0.42), (x, y + 0.3), (x + 0.25, y - 0.42)], lw=1.8)
        line(ax, [(x - 0.13, y - 0.05), (x + 0.13, y - 0.05)], lw=1.4)
        line(ax, [(x - 0.19, y - 0.25), (x + 0.19, y - 0.25)], lw=1.4)
        for r in (0.15, 0.27):
            for s in (-1, 1):
                ang = [math.radians(a) for a in range(-40, 41, 8)]
                line(ax, [(x + s * r * math.cos(a), y + 0.3 + r * math.sin(a)) for a in ang], lw=1.2)


def q15():
    """Q15: 'ELECTROMAGNETIC SPECTRUM'. Seven boxes in a row; printed labels,
    left to right: blank, X-RAYS, blank, VISIBLE LIGHT, INFRARED, X, blank.
    Under each its picture: atom, bone, sun, picture+eye, heat waves,
    satellite dish, radio tower. Below, a band pointing right, labelled
    X-RAYS, VISIBLE LIGHT and INFRARED under the same columns, the rest blank."""
    fig, ax = canvas(8.0, 3.4, (-0.4, 14.6), (-0.6, 5.6))
    text(ax, 7.0, 5.25, "ELECTROMAGNETIC SPECTRUM", size=14, bold=True)
    labels = ["", "X-RAYS", "", "VISIBLE\nLIGHT", "INFRARED", "X", ""]
    icons = ["atom", "bone", "sun", "eye", "heat", "dish", "tower"]
    w = 2.0
    for i, (lab, ic) in enumerate(zip(labels, icons)):
        x0 = i * w
        box(ax, x0 + 0.1, 3.85, w - 0.2, 1.0, lab, size=20 if lab == "X" else 9, bold=True)
        _icon(ax, ic, x0 + w / 2, 3.0)
    # the band
    band = [(0.0, 0.9), (0.4, 0.3), (14.0, 0.3), (14.4, 0.9), (14.0, 1.5), (0.4, 1.5)]
    ax.add_patch(Polygon(band, closed=True, fill=False, lw=1.5))
    for i in range(1, 7):
        line(ax, [(i * w, 0.3), (i * w, 1.5)], lw=1.2)
    text(ax, 1 * w + w / 2, 0.9, "X-RAYS", size=9, bold=True)
    text(ax, 3 * w + w / 2, 0.9, "VISIBLE\nLIGHT", size=9, bold=True)
    text(ax, 4 * w + w / 2, 0.9, "INFRARED", size=9, bold=True)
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


def _tube(ax, pts, w_pt, z, end=True):
    """A vessel along a polyline: a thick black stroke with a white core, so it
    reads as a tube with two outlines; an open oval caps the last point."""
    xs, ys = zip(*pts)
    ax.plot(xs, ys, color="black", lw=w_pt, solid_capstyle="butt", solid_joinstyle="round", zorder=z)
    ax.plot(xs, ys, color="white", lw=w_pt - 3.4, solid_capstyle="butt", solid_joinstyle="round", zorder=z + 0.1)
    if end:
        (x0, y0), (x1, y1) = pts[-2], pts[-1]
        ang = math.degrees(math.atan2(y1 - y0, x1 - x0))
        k = w_pt / 34.0  # points -> data units on this canvas
        ax.add_patch(Ellipse((x1, y1), k * 0.35, k, angle=ang, facecolor="white", edgecolor="black", lw=1.6, zorder=z + 0.2))


def q88():
    """Q88: front view of a heart, labelled as printed: P on the tall vertical
    vessel on the left of the picture (from above the heart to below it); M on
    the arch with three branches at the top; R on the vessel that rises from
    the middle of the heart and runs across, in front of the arch, to the
    right; T on a short vessel lower on the right. Three short vessels leave
    the left side and one more the right side, unlabelled, as printed. The
    inner chambers are left out: no label points at them."""
    fig, ax = canvas(5.6, 5.0, (-3.4, 8.6), (-0.8, 9.9))
    # behind everything: the three left stubs and the right stubs
    for y in (6.5, 5.7, 4.9):
        _tube(ax, [(1.0, y), (-0.5, y)], 15, z=1)
    _tube(ax, [(4.8, 3.5), (6.5, 3.5)], 15, z=1)
    # P: the tall vessel on the left
    _tube(ax, [(0.95, -0.4), (0.95, 8.2)], 24, z=2)
    ax.add_patch(Ellipse((0.95, -0.4), 0.7, 0.22, facecolor="white", edgecolor="black", lw=1.6, zorder=2.3))
    # M: the arch (legs hidden by the heart), three branches off its top
    for r_pt, col in ((20, "black"), (16.6, "white")):
        t = [math.radians(a) for a in range(0, 181, 3)]
        ax.plot([4.85] + [3.4 + 1.45 * math.cos(a) for a in t] + [1.95], [3.8] + [5.0 + 1.85 * math.sin(a) for a in t] + [3.8],
                color=col, lw=r_pt, solid_capstyle="butt", zorder=2.5 if col == "black" else 2.6)
    for a in (125, 90, 55):
        r = math.radians(a)
        x0, y0 = 3.4 + 1.45 * math.cos(r), 5.0 + 1.85 * math.sin(r)
        _tube(ax, [(x0 + 0.2 * math.cos(r), y0 + 0.2 * math.sin(r)), (x0 + 0.75 * math.cos(r), y0 + 0.95 * math.sin(r))], 13, z=2.4)
    # the heart
    t = [i * 2 * math.pi / 120 for i in range(120)]
    body = []
    for a in t:
        x, y = 1.85 * math.cos(a), 2.4 * math.sin(a)
        y -= 0.55 * (x / 1.85) ** 2 if y < 0 else 0  # a blunter base, apex low right
        c, s = math.cos(math.radians(28)), math.sin(math.radians(28))
        body.append((3.3 + x * c + y * s, 3.0 - x * s + y * c))
    ax.add_patch(Polygon(body, closed=True, facecolor="white", edgecolor="black", lw=1.9, zorder=3))
    # R: from the middle of the heart, up and across in front of the arch
    _tube(ax, [(2.9, 3.6), (2.95, 5.0), (3.3, 5.85), (4.2, 6.15), (6.6, 6.15)], 22, z=4)
    ax.add_patch(Ellipse((2.9, 3.6), 0.62, 0.3, facecolor="white", edgecolor="black", lw=1.6, zorder=4.3))
    # T: short vessel lower on the right, in front
    _tube(ax, [(5.0, 4.4), (6.6, 4.4)], 15, z=4)
    # labels
    def lab(name, bx, by, pts):
        line(ax, pts, lw=1.3, z=6)
        ax.add_patch(Rectangle((bx - 0.45, by - 0.45), 0.9, 0.9, facecolor="white", edgecolor="black", lw=1.5, zorder=6))
        ax.text(bx, by, name, ha="center", va="center", fontsize=16, fontweight="bold", zorder=8)
    lab("P", -2.5, 7.4, [(-2.05, 7.4), (0.6, 7.4)])
    lab("M", 2.5, 9.4, [(2.6, 8.95), (2.98, 6.95)])
    lab("R", 7.7, 6.15, [(7.25, 6.15), (6.75, 6.15)])
    lab("T", 7.7, 4.4, [(7.25, 4.4), (6.72, 4.4)])
    return fig


FIGURES = {
    (PAPER, 3): q3, (PAPER, 6): q6, (PAPER, 8): q8, (PAPER, 13): q13, (PAPER, 15): q15, (PAPER, 21): q21,
    (PAPER, 39): q39, (PAPER, 47): q47, (PAPER, 64): q64, (PAPER, 67): q67, (PAPER, 69): q69,
    (PAPER, 80): q80, (PAPER, 86): q86, (PAPER, 88): q88,
}
