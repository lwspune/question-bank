"""Redraw the SPI question figures (63 pictures, Biology left out by the owner,
2026-12-20) as clean line art for the bank and the print books.

    python scripts/figures-fix/drawn/spi_figures.py [name ...]   -> drawn/spi/<name>.png

Each drawing keeps what the printed figure shows (labels, given values, marks)
and is drawn to scale where the question's numbers allow it; where the
printed figure was a sketch (or its numbers cannot form the shape), it keeps
the sketch's look. Manifest: scripts/figures-fix/manifest/spi-redrawn.json.
"""
import math
import os
import sys

from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "spi")
INK = (20, 20, 20)
GREY = (150, 150, 150)
SHADE = (200, 200, 200)
DARK = (120, 120, 120)
SS = 3  # supersampling: draw at 3x, then reduce (anti-aliased lines)
SERIF = "C:/Windows/Fonts/times.ttf"
SERIF_I = "C:/Windows/Fonts/timesi.ttf"
SANS = "C:/Windows/Fonts/arial.ttf"
SANS_B = "C:/Windows/Fonts/arialbd.ttf"


TEXT_SCALE = 1.25  # labels read at print size (a figure prints about 3.5 inches wide)


def _font(path, size):
    return ImageFont.truetype(path, int(size * SS * TEXT_SCALE))


class Fig:
    """A drawing in world units (y up), fitted into `width` pixels."""

    def __init__(self, xmin, ymin, xmax, ymax, width=900, pad=0.06):
        w, h = xmax - xmin, ymax - ymin
        self.k = width / (w * (1 + 2 * pad))
        self.x0, self.y1 = xmin - w * pad, ymax + w * pad
        self.W = width
        self.H = int(round((h + 2 * w * pad) * self.k))
        self.im = Image.new("RGB", (self.W * SS, self.H * SS), "white")
        self.d = ImageDraw.Draw(self.im)
        self.lw = 3.8  # line width in output pixels

    # world -> supersampled pixels
    def p(self, pt):
        return ((pt[0] - self.x0) * self.k * SS, (self.y1 - pt[1]) * self.k * SS)

    def px(self, v):
        """a length in output pixels, as world units"""
        return v / self.k

    def line(self, *pts, w=None, color=INK, dash=None):
        w = (w or self.lw) * SS
        pts = [self.p(q) for q in pts]
        if not dash:
            self.d.line(pts, fill=color, width=int(round(w)), joint="curve")
            for q in pts:
                r = w / 2
                self.d.ellipse([q[0] - r, q[1] - r, q[0] + r, q[1] + r], fill=color)
            return
        on, off = dash[0] * SS, dash[1] * SS
        for a, b in zip(pts, pts[1:]):
            L = math.dist(a, b)
            t = 0.0
            while t < L:
                t2 = min(t + on, L)
                self.d.line([_lerp(a, b, t / L), _lerp(a, b, t2 / L)], fill=color, width=int(round(w)))
                t = t2 + off

    def poly(self, pts, fill=None, outline=INK, w=None):
        q = [self.p(x) for x in pts]
        if fill:
            self.d.polygon(q, fill=fill)
        if outline:
            self.line(*pts, pts[0], w=w, color=outline)

    def circle(self, c, r, w=None, fill=None, color=INK):
        a, b = self.p((c[0] - r, c[1] + r)), self.p((c[0] + r, c[1] - r))
        self.d.ellipse([a, b], outline=color, width=int(round((w or self.lw) * SS)), fill=fill)

    def ellipse(self, c, rx, ry, w=None, fill=None, color=INK, dash_lower=False):
        if not dash_lower:
            a, b = self.p((c[0] - rx, c[1] + ry)), self.p((c[0] + rx, c[1] - ry))
            self.d.ellipse([a, b], outline=color, width=int(round((w or self.lw) * SS)), fill=fill)
            return
        up = [(c[0] + rx * math.cos(t), c[1] + ry * math.sin(t)) for t in _rng(0, math.pi, 80)]
        lo = [(c[0] + rx * math.cos(t), c[1] + ry * math.sin(t)) for t in _rng(math.pi, 2 * math.pi, 80)]
        self.line(*lo, w=w, color=color)
        self.line(*up, w=w, color=color, dash=(10, 7))

    def dot(self, c, r=5):
        q = self.p(c)
        r *= SS
        self.d.ellipse([q[0] - r, q[1] - r, q[0] + r, q[1] + r], fill=INK)

    def arrowhead(self, tip, frm, size=16, w=None):
        ang = math.atan2(tip[1] - frm[1], tip[0] - frm[0])
        s = self.px(size)
        for sgn in (-1, 1):
            self.line(tip, (tip[0] - s * math.cos(ang + sgn * 0.42), tip[1] - s * math.sin(ang + sgn * 0.42)), w=w)

    def arrow(self, a, b, both=False, w=None, size=16):
        self.line(a, b, w=w)
        self.arrowhead(b, a, size=size, w=w)
        if both:
            self.arrowhead(a, b, size=size, w=w)

    def ray(self, a, b, w=None):
        """a line from a through b, arrowhead at b"""
        self.arrow(a, b, w=w)

    def text(self, s, at, size=34, anchor="mm", italic=False, font=None, color=INK, angle=0):
        f = _font(font or (SERIF_I if italic else SERIF), size)
        q = self.p(at)
        if angle:
            bbox = self.d.textbbox((0, 0), s, font=f)
            tw, th = bbox[2] - bbox[0] + 8 * SS, bbox[3] - bbox[1] + 12 * SS
            t = Image.new("RGBA", (int(tw), int(th)), (255, 255, 255, 0))
            ImageDraw.Draw(t).text((tw / 2, th / 2), s, font=f, fill=color, anchor="mm")
            t = t.rotate(angle, expand=True, resample=Image.BICUBIC)
            self.im.paste(t, (int(q[0] - t.width / 2), int(q[1] - t.height / 2)), t)
            return
        self.d.text(q, s, font=f, fill=color, anchor=anchor)

    def label(self, s, at, toward, dist=26, size=34, italic=False, font=None):
        """a point label placed `dist` px away from `at`, in the direction of `toward` (degrees, 0 = east, 90 = north)"""
        r = self.px(dist)
        a = math.radians(toward)
        self.text(s, (at[0] + r * math.cos(a), at[1] + r * math.sin(a)), size=size, italic=italic, font=font)

    def angle_arc(self, v, a, b, r=34, n=1, w=None, label=None, lsize=30, ldist=None, italic=False):
        """arc at vertex v from direction of point a to point b (counter-clockwise, the smaller way)"""
        t1 = math.atan2(a[1] - v[1], a[0] - v[0])
        t2 = math.atan2(b[1] - v[1], b[0] - v[0])
        d = (t2 - t1) % (2 * math.pi)
        if d > math.pi:
            t1, t2, d = t2, t1, 2 * math.pi - d
        for i in range(n):
            rr = self.px(r + i * 7)
            pts = [(v[0] + rr * math.cos(t1 + d * j / 40), v[1] + rr * math.sin(t1 + d * j / 40)) for j in range(41)]
            self.line(*pts, w=(w or self.lw) * 0.8)
        if label:
            mid = t1 + d / 2
            rr = self.px(ldist or (r + 26))
            self.text(label, (v[0] + rr * math.cos(mid), v[1] + rr * math.sin(mid)), size=lsize, italic=italic)

    def right_angle(self, v, a, b, s=20):
        ua, ub = _unit(v, a), _unit(v, b)
        s = self.px(s)
        p1 = (v[0] + ua[0] * s, v[1] + ua[1] * s)
        p2 = (p1[0] + ub[0] * s, p1[1] + ub[1] * s)
        p3 = (v[0] + ub[0] * s, v[1] + ub[1] * s)
        self.line(p1, p2, p3, w=self.lw * 0.8)

    def tick(self, a, b, n=1, s=12):
        """equal-length ticks across segment ab at its middle"""
        m = _lerp(a, b, 0.5)
        u = _unit(a, b)
        nrm = (-u[1], u[0])
        s = self.px(s)
        gap = self.px(7)
        for i in range(n):
            o = (i - (n - 1) / 2) * gap
            c = (m[0] + u[0] * o, m[1] + u[1] * o)
            self.line((c[0] - nrm[0] * s, c[1] - nrm[1] * s), (c[0] + nrm[0] * s, c[1] + nrm[1] * s), w=self.lw * 0.8)

    def hatch(self, region_pts, spacing=14, angle=60):
        """diagonal hatching clipped to a polygon"""
        mask = Image.new("L", self.im.size, 0)
        ImageDraw.Draw(mask).polygon([self.p(q) for q in region_pts], fill=255)
        lay = Image.new("RGB", self.im.size, "white")
        ld = ImageDraw.Draw(lay)
        a = math.radians(angle)
        L = max(self.im.size) * 2
        step = spacing * SS
        for i in range(-int(L / step), int(L / step)):
            cx, cy = i * step / math.sin(a), 0
            ld.line([(cx - L * math.cos(a), cy + L * math.sin(a)), (cx + L * math.cos(a), cy - L * math.sin(a))], fill=INK, width=int(1.6 * SS))
        self.im.paste(lay, (0, 0), mask)

    def save(self, name):
        os.makedirs(OUT, exist_ok=True)
        im = self.im.resize((self.W, self.H), Image.LANCZOS)
        im.save(os.path.join(OUT, name + ".png"), optimize=True)


def _rng(a, b, n):
    return [a + (b - a) * i / n for i in range(n + 1)]


def _lerp(a, b, t):
    return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)


def _unit(a, b):
    L = math.dist(a, b)
    return ((b[0] - a[0]) / L, (b[1] - a[1]) / L)


def pol(c, r, deg):
    return (c[0] + r * math.cos(math.radians(deg)), c[1] + r * math.sin(math.radians(deg)))


def ext(a, b, t):
    """the point a + t (b - a)"""
    return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)


def meet(p1, p2, p3, p4):
    """intersection of lines p1p2 and p3p4"""
    x1, y1 = p1
    x2, y2 = p2
    x3, y3 = p3
    x4, y4 = p4
    den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    a = x1 * y2 - y1 * x2
    b = x3 * y4 - y3 * x4
    return ((a * (x3 - x4) - (x1 - x2) * b) / den, (a * (y3 - y4) - (y1 - y2) * b) / den)


def tangent_points(o, r, p):
    """the two points where tangents from p touch circle (o, r)"""
    d = math.dist(o, p)
    base = math.atan2(p[1] - o[1], p[0] - o[0])
    t = math.acos(r / d)
    return pol(o, r, math.degrees(base + t)), pol(o, r, math.degrees(base - t))


def deg(a, b):
    return math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))


# ── Circles ──────────────────────────────────────────────────────────────────

def circ_104a13c6():
    """OQ = 3, PQ = 5, OQ perpendicular to PQ: OP = sqrt 34."""
    O, r = (0, 0), 3
    P = (math.sqrt(34), 0)
    Q = pol(O, r, math.degrees(math.atan2(5, 3)))
    f = Fig(-3.2, -3.2, 6.3, 3.4, width=820)
    f.circle(O, r)
    f.line(O, Q)
    f.line(O, P)
    f.line(ext(P, Q, 1.25), P)
    f.dot(O)
    f.label("O", O, 250, 34)
    f.label("Q", Q, 95, 28)
    f.label("P", P, 0, 26)
    return f


def _tangent_triangle(labels):
    """CP, CQ tangents from C; AB tangent at R (the sketch's proportions)."""
    O, r = (0, 0), 1
    C = (2.7, 0)
    P, Q = tangent_points(O, r, C)
    R = (r, 0)
    A = meet(R, (r, 1), C, P)
    B = meet(R, (r, 1), C, Q)
    f = Fig(-1.15, -1.25, 3.0, 1.25, width=760)
    f.circle(O, r)
    f.line(ext(C, P, 1.25), C, ext(C, Q, 1.25))
    f.line(A, B)
    f.dot(O)
    f.label("O", O, 160, 30)
    f.label("P", P, 100, 26)
    f.label("Q", Q, 260, 26)
    f.label("A", A, 70, 24)
    f.label("B", B, 290, 24)
    f.label("R", R, 0, 22)
    f.label("C", C, 0, 24)
    return f


def circ_192d54bd():
    return _tangent_triangle(None)


def circ_46c8d00a():
    return _tangent_triangle(None)


def circ_6cbd62eb():
    return _tangent_triangle(None)


def circ_231b4b49():
    """Rectangle AB = 8, BC = 6 in a circle (diameter 10)."""
    f = Fig(-5.3, -5.3, 5.3, 5.3, width=620)
    A, B, C, D = (-4, -3), (4, -3), (4, 3), (-4, 3)
    f.circle((0, 0), 5)
    f.poly([A, B, C, D])
    for s, pt, t in (("A", A, 215), ("B", B, 325), ("C", C, 35), ("D", D, 145)):
        f.label(s, pt, t, 26)
    return f


def circ_3060a29e():
    """Radius PT = 6, AB tangent at T, angle TPB = 60: PB = 12."""
    P, r = (0, 0), 6
    T = (0, -6)
    B = (6 * math.sqrt(3), -6)
    A = (-6, -6)
    f = Fig(-7, -7.3, 11.5, 6.4, width=760)
    f.circle(P, r)
    f.line(A, B)
    f.line(P, T)
    f.line(P, B)
    f.label("P", P, 100, 24)
    f.label("A", A, 225, 26)
    f.label("T", T, 270, 26)
    f.label("B", B, 315, 26)
    return f


def circ_3aa8cbed():
    """PQ = PR = 7, angle RPQ = 60."""
    P = (0, 0)
    Q, R = pol(P, 7, 30), pol(P, 7, -30)
    O = (7 / math.cos(math.radians(30)), 0)
    r = 7 * math.tan(math.radians(30))
    f = Fig(-0.8, -4.4, O[0] + r + 0.2, 4.4, width=820)
    f.circle(O, r)
    f.line(Q, P, R)
    f.line(Q, R)
    f.angle_arc(P, R, Q, r=46, label="60°", lsize=32, ldist=82)
    f.text("7 cm", ext(P, Q, 0.5), size=34, angle=30)
    f.label("P", P, 180, 26)
    f.label("Q", Q, 95, 28)
    f.label("R", R, 265, 28)
    return f


def circ_42d068ad():
    """Radius 3, tangents PQ = PR = 4: OP = 5."""
    O, r = (0, 0), 3
    P = (5, 0)
    Q, R = tangent_points(O, r, P)
    f = Fig(-3.3, -3.6, 5.6, 3.6, width=760)
    f.circle(O, r)
    f.line(ext(P, Q, 1.45), P, ext(P, R, 1.45))
    f.line(Q, O, R)
    f.line(O, P)
    f.right_angle(Q, O, P, s=18)
    f.dot(O, 4)
    f.label("O", O, 160, 26)
    f.label("Q", Q, 80, 28)
    f.label("R", R, 280, 28)
    f.label("P", P, 0, 24)
    return f


def circ_622c88ab():
    """OA = 2.5, angle APO = 30: OP = 5."""
    O, r = (0, 0), 2.5
    P = pol(O, 5, 12)
    A = tangent_points(O, r, P)[0]
    f = Fig(-2.8, -2.8, 5.8, 3.1, width=800)
    f.circle(O, r)
    f.line(ext(P, A, 1.25), ext(A, P, 1.06))
    f.line(O, A)
    f.line(O, P)
    f.dot(O)
    f.label("O", O, 260, 32)
    f.label("A", A, 80, 28)
    f.label("P", P, 345, 30)
    return f


def circ_76fcffb2():
    """Tangents PA, PB with angle P = 80; Q on the circle."""
    O, r = (0, 0), 1
    P = (-1 / math.sin(math.radians(40)), 0)
    A, B = pol(O, r, 130), pol(O, r, -130)
    Q = (1, 0)
    f = Fig(P[0] - 0.15, -1.35, 1.25, 1.35, width=680)
    f.circle(O, r)
    f.line(ext(P, A, 1.45), P, ext(P, B, 1.45))
    f.line(A, O, B)
    f.line(A, Q, B)
    f.dot(O, 4)
    f.angle_arc(P, B, A, r=40, label="80°", lsize=28, ldist=70)
    f.label("A", A, 100, 26)
    f.label("B", B, 260, 26)
    f.label("O", O, 0, 22)
    f.label("Q", Q, 0, 22)
    f.label("P", P, 180, 22)
    return f


def circ_97ce903b():
    """Radius 9, OB = 15: tangents BC = BD = 12."""
    O, r = (0, 0), 9
    B = (15, 0)
    C, D = tangent_points(O, r, B)
    f = Fig(-9.5, -10.5, 16.5, 10.5, width=780)
    f.circle(O, r)
    f.line(ext(B, C, 1.4), B, ext(B, D, 1.4))
    f.line(O, C)
    f.line(O, B, color=GREY, w=2.2)
    f.dot(O, 4)
    f.label("O", O, 225, 26)
    f.label("C", C, 70, 26)
    f.label("D", D, 290, 26)
    f.label("B", B, 0, 22)
    f.text("9 cm", (ext(O, C, 0.5)[0] - 1.3, ext(O, C, 0.5)[1] + 0.4), size=30)
    f.text("15 cm", (5.6, 1.2), size=30)
    return f


def circ_9e479dd2():
    """Chord AB of the larger circle touches the smaller at P; AB = 2r."""
    O, r = (0, 0), 1
    R = math.sqrt(2)
    P = (0, -1)
    A, B = (-1, -1), (1, -1)
    f = Fig(-1.5, -1.5, 1.5, 1.5, width=640)
    f.circle(O, R)
    f.circle(O, r)
    f.line(A, B)
    f.line(O, P)
    f.dot(O, 4)
    f.label("O", O, 45, 28)
    f.label("P", P, 270, 26)
    f.label("A", A, 200, 28)
    f.label("B", B, 340, 28)
    return f


def circ_a8a58877():
    """Tangents PA, PB with angle P = 90; AB = 3 sqrt 2: radius 3."""
    O, r = (0, 0), 3
    A, B, P = (0, -3), (3, 0), (3, -3)
    f = Fig(-3.2, -3.9, 3.9, 3.2, width=640)
    f.circle(O, r)
    f.line(A, O, B)
    f.line(A, P, B)
    f.line(A, B)
    f.right_angle(P, A, B, s=22)
    f.dot(O)
    f.label("O", O, 150, 30)
    f.label("A", A, 260, 30)
    f.label("B", B, 20, 28)
    f.label("P", P, 300, 28)
    return f


def circ_e2f361ee():
    """AEDF cyclic; angle B = 35, angle A = 54: x = 89, y = 37."""
    O, r = (0, 0), 1
    A, F = pol(O, r, 20), pol(O, r, 160)
    u = (math.cos(math.radians(234)), math.sin(math.radians(234)))
    # second meeting of the ray from A with the circle
    t = -2 * (A[0] * u[0] + A[1] * u[1])
    E = (A[0] + t * u[0], A[1] + t * u[1])
    B = meet(E, (E[0] + math.cos(math.radians(145)), E[1] + math.sin(math.radians(145))), F, A)
    v = _unit(B, E)
    w = (B[0] - O[0], B[1] - O[1])
    bq = 2 * (w[0] * v[0] + w[1] * v[1])
    cq = w[0] ** 2 + w[1] ** 2 - r * r
    t1 = (-bq - math.sqrt(bq * bq - 4 * cq)) / 2
    D = (B[0] + t1 * v[0], B[1] + t1 * v[1])
    C = meet(F, D, A, E)
    f = Fig(B[0] - 0.1, C[1] - 0.15, 1.25, 1.1, width=640)
    f.circle(O, r)
    f.line(B, A)
    f.line(B, E)
    f.line(F, C)
    f.line(A, C)
    f.angle_arc(B, E, A, r=60, label="35°", lsize=28, ldist=100)
    f.angle_arc(A, E, F, r=46, label="54°", lsize=28, ldist=84)
    f.angle_arc(F, D, A, r=30, label="x", lsize=30, ldist=56, italic=True)
    f.angle_arc(C, E, D, r=46, label="y", lsize=30, ldist=72, italic=True)
    f.label("B", B, 180, 24)
    f.label("F", F, 100, 26)
    f.label("A", A, 30, 26)
    f.label("D", D, 200, 28)
    f.label("E", E, 340, 28)
    f.label("C", C, 270, 26)
    return f


def circ_f355cc23():
    """Concentric circles, OC = 3, CB = 4: OB = 5, BD = 2."""
    O = (0, 0)
    C, A, B = (0, -3), (-4, -3), (4, -3)
    D = ext(O, B, 3 / 5)
    f = Fig(-5.2, -5.2, 5.2, 5.2, width=680)
    f.circle(O, 5)
    f.circle(O, 3)
    f.line(A, B)
    f.line(O, C)
    f.line(O, B)
    f.dot(O, 4)
    f.dot(D, 4)
    f.label("O", O, 90, 26)
    f.label("D", D, 30, 26)
    f.label("A", A, 180, 26)
    f.label("B", B, 0, 26)
    f.label("C", C, 270, 26)
    f.text("3 cm", (-0.45, -1.5), size=32, angle=90)
    f.text("4 cm", (2, -3.45), size=32)
    return f


def circ_fc3f18b9():
    """Tangents PA, PB; angle AOB = 105."""
    O, r = (0, 0), 1
    A, B = pol(O, r, 52.5), pol(O, r, -52.5)
    P = (1 / math.cos(math.radians(52.5)), 0)
    f = Fig(-1.1, -1.3, 1.9, 1.3, width=720)
    f.circle(O, r)
    f.line(ext(P, A, 1.55), P, ext(P, B, 1.55))
    f.line(A, O, B)
    f.dot(O, 4)
    f.angle_arc(O, B, A, r=30, label="105°", lsize=32, ldist=72)
    f.label("O", O, 180, 26)
    f.label("A", A, 80, 26)
    f.label("B", B, 280, 26)
    f.label("P", P, 0, 24)
    return f


def circ_606ea579():
    """AD = AC, angle ACD = 65: angle CBD = 50."""
    O, r = (0, 0), 1
    A, D, C, B = pol(O, r, 90), pol(O, r, 220), pol(O, r, 320), pol(O, r, 20)
    f = Fig(-1.15, -1.15, 1.2, 1.15, width=600)
    f.circle(O, r)
    f.poly([A, D, C])
    f.line(D, B, C)
    f.tick(A, D, 2)
    f.tick(A, C, 2)
    f.angle_arc(C, A, D, r=36, label="65°", lsize=28, ldist=68)
    f.label("A", A, 90, 24)
    f.label("B", B, 15, 24)
    f.label("C", C, 320, 24)
    f.label("D", D, 220, 24)
    return f


def circ_7ad3067f():
    """Cyclic PQRS; PS and QR meet at B; angles 40, 35 at P and 30 at B."""
    O, r = (0, 0), 1
    Q, R, S, P = pol(O, r, 215), pol(O, r, 295), pol(O, r, 5), pol(O, r, 85)
    B = meet(P, S, Q, R)
    rot = -math.radians(deg(Q, R))  # turn the figure so QR B lies flat, as printed

    def t(pt):
        return (pt[0] * math.cos(rot) - pt[1] * math.sin(rot), pt[0] * math.sin(rot) + pt[1] * math.cos(rot))

    Q, R, S, P, B = t(Q), t(R), t(S), t(P), t(B)
    A = meet(P, R, Q, S)
    f = Fig(-1.1, Q[1] - 0.15, B[0] + 0.15, 1.15, width=900)
    f.circle(O, r)
    f.line(P, Q, R)
    f.line(R, B, P)
    f.line(P, R)
    f.line(Q, S)
    f.line(S, R)
    f.angle_arc(P, Q, R, r=44, label="40°", lsize=24, ldist=74)
    f.angle_arc(P, R, S, r=60, label="35°", lsize=24, ldist=92)
    f.angle_arc(B, P, Q, r=90, label="30°", lsize=24, ldist=124)
    f.label("P", P, 100, 26)
    f.label("Q", Q, 200, 26)
    f.label("R", R, 290, 26)
    f.label("S", S, 60, 26)
    f.label("A", A, 270, 28)
    f.label("B", B, 0, 24)
    return f



# ── Mathematics: coordinate, data, lines, mensuration, quadrilaterals, sets ──

def math_3a95fa67():
    """Triangle AOB with A(0, 2y), B(2x, 0)."""
    f = Fig(-1.6, -1.0, 3.6, 3.0, width=720)
    O, A, B = (0, 0), (0, 2.2), (2.0, 0)
    f.arrow((-1.2, 0), (3.3, 0), both=True)
    f.arrow((0, -0.8), (0, 2.8), both=True)
    f.line(A, B)
    f.text("X", (3.5, 0), size=32)
    f.text("X′", (-1.45, 0), size=32)
    f.text("Y", (0, 2.95), size=32)
    f.label("O", O, 225, 30)
    f.text("A (0, 2y)", (0.75, 2.25), size=30)
    f.text("B (2x, 0)", (2.45, 0.28), size=30)
    return f


def math_2efa13ea():
    """Pie chart of 1000 votes: Priyanka 20%, Rahul 45%, Sushanth the rest."""
    f = Fig(-1.1, -1.1, 1.1, 1.1, width=560)
    c = (0, 0)
    slices = (("Priyanka", "20%", 20, SHADE), ("Rahul", "45%", 45, None), ("Sushanth", "?", 35, SHADE))
    start = 90.0
    for name, val, pct, fill in slices:
        end = start - pct * 3.6
        pts = [c] + [pol(c, 1, start + (end - start) * i / 60) for i in range(61)]
        if fill:
            f.poly(pts, fill=fill, outline=None)
        mid = (start + end) / 2
        lp = pol(c, 0.55, mid)
        f.text(name, (lp[0], lp[1] + 0.1), size=28)
        f.text(val, (lp[0], lp[1] - 0.12), size=28)
        f.line(c, pol(c, 1, start))
        start = end
    f.circle(c, 1)
    return f


def _rect_ce():
    """ABCD rectangle, AD = 8, DC = 12; E on AB, angle BCE marked 60 (the printed sketch)."""
    A, B, C, D = (0, 8), (12, 8), (12, 0), (0, 0)
    E = (7.6, 8)
    f = Fig(-1.3, -1.6, 13.2, 9.0, width=760)
    f.poly([A, B, C, D])
    f.line(E, C)
    f.right_angle(B, A, C, s=22)
    f.angle_arc(E, C, B, r=34)
    f.angle_arc(C, B, E, r=60, label="60°", lsize=28, ldist=92)
    f.label("A", A, 120, 24)
    f.label("E", E, 90, 24)
    f.label("B", B, 60, 24)
    f.label("C", C, 330, 24)
    f.text("8 cm", (-0.75, 4), size=30, angle=90)
    f.text("12 cm", (6, -0.85), size=30)
    return f


def math_9e7e7915():
    return _rect_ce()


def math_ce857bb6():
    return _rect_ce()


def math_13c4ce59():
    """XY and MN meet at O; OP perpendicular to XY; a = MOP, b = XOM (a : b = 2 : 3)."""
    O = (0, 0)
    f = Fig(-2.4, -2.0, 2.4, 2.1, width=620)
    f.arrow((-2.2, 0), (2.2, 0), both=True)
    f.arrow(O, (0, 1.9))
    M, N = pol(O, 2.0, 180 - 54), pol(O, 2.0, -54)
    f.arrow(N, M)
    f.arrowhead(N, M)
    f.right_angle(O, (1, 0), (0, 1), s=24)
    f.angle_arc(O, (0, 1), M, r=38, label="a", lsize=30, ldist=70, italic=True)
    f.angle_arc(O, M, (-1, 0), r=52, label="b", lsize=30, ldist=88, italic=True)
    f.angle_arc(O, (-1, 0), N, r=30)
    f.text("X", (-2.35, -0.3), size=30, italic=True)
    f.text("Y", (2.3, -0.3), size=30, italic=True)
    f.text("P", (0.3, 1.95), size=30, italic=True)
    f.label("M", M, 120, 26, italic=True)
    f.label("N", N, 300, 26, italic=True)
    f.text("O", (0.35, -0.3), size=30, italic=True)
    return f


def math_72c205ce():
    """m2 l2 parallel to m1 l1; angle ABm2 = 78, angle C = 90, angle CAl1 = 35 (to scale for x = 47)."""
    A = (0, 0)
    B = pol(A, 6, 78)
    u = (math.cos(math.radians(35)), math.sin(math.radians(35)))
    t = B[0] * u[0] + B[1] * u[1]
    C = (u[0] * t, u[1] * t)
    f = Fig(-3.2, -0.9, 6.2, B[1] + 0.9, width=820)
    f.line((-2.8, B[1]), (6.0, B[1]))
    f.line((-2.8, 0), (6.0, 0))
    f.poly([A, B, C])
    f.right_angle(C, A, B, s=20)
    f.angle_arc(B, (-1, B[1]), A, r=40, label="78°", lsize=26, ldist=72)
    f.angle_arc(B, A, C, r=70, label="x°", lsize=26, ldist=100, italic=True)
    f.angle_arc(A, (1, 0), C, r=60, label="35°", lsize=26, ldist=100)
    f.label("A", A, 270, 26)
    f.label("B", B, 90, 26)
    f.label("C", C, 0, 26)
    f.text("m₂", (-2.6, B[1] - 0.45), size=30)
    f.text("l₂", (5.8, B[1] - 0.45), size=30, italic=True)
    f.text("m₁", (-2.6, -0.45), size=30)
    f.text("l₁", (5.8, -0.45), size=30, italic=True)
    return f


def math_d9037725():
    """AB, QP, CD parallel; angle BKP = 40, angle DLP = 30: x = 70."""
    K, L = (3, 2), (3, 0)
    P = (3 + 1 / math.tan(math.radians(40)) * 1.0 * 0 + 1.0 / math.tan(math.radians(40)) if False else 3, 1)
    # P sits where KP makes 40 with KB and LP makes 30 with LD
    P = meet(K, pol(K, 1, -40), L, pol(L, 1, 30))
    f = Fig(-0.4, -0.6, 5.6, 2.6, width=760)
    for y, a, b in ((2, "A", "B"), (0, "C", "D")):
        f.arrow((5.4, y), (-0.2, y), w=3)
        f.arrowhead((5.4, y), (-0.2, y))
        f.dot((0.35, y), 6)
        f.dot((4.9, y), 6)
    f.line((-0.2, P[1]), (P[0], P[1]), dash=(10, 7), w=2.6)
    f.arrowhead((-0.2, P[1]), (1, P[1]))
    f.dot((0.35, P[1]), 6)
    f.line(K, P, L)
    f.angle_arc(K, P, (5, 2), r=44, label="40°", lsize=24, ldist=74)
    f.angle_arc(L, (5, 0), P, r=44, label="30°", lsize=24, ldist=74)
    f.angle_arc(P, K, L, r=34, label="x", lsize=26, ldist=58, italic=True)
    f.text("A", (0.35, 2.4), size=28)
    f.text("B", (4.9, 1.6), size=28)
    f.text("Q", (0.35, 1.4), size=28)
    f.text("C", (0.35, -0.4), size=28)
    f.text("D", (4.9, -0.4), size=28)
    f.label("K", K, 90, 24)
    f.label("L", L, 270, 24)
    f.label("P", P, 0, 22)
    return f


def math_a532c456():
    """Line AOB; rays OX, OY, OZ; OY perpendicular to AB, OX perpendicular to OZ."""
    O = (0, 0)
    f = Fig(-4.2, -2.2, 4.2, 0.7, width=880)
    f.arrow((3.9, 0), (-3.9, 0), both=True)
    X, Y, Z = pol(O, 2.3, 180 + 38), pol(O, 1.9, 270), pol(O, 2.1, 270 + 38)
    for e in (X, Y, Z):
        f.ray(O, e)
    f.right_angle(O, (-1, 0), (0, -1), s=20)
    for s_, x in (("A", -3.0), ("B", 3.0)):
        f.line((x, -0.1), (x, 0.1), w=2.6)
        f.text(s_, (x, 0.38), size=30)
    f.text("O", (0, 0.4), size=30)
    f.label("X", ext(O, X, 0.8), 135, 26)
    f.label("Y", ext(O, Y, 0.75), 180, 26)
    f.label("Z", ext(O, Z, 0.8), 30, 26)
    return f


def math_b79cdfb0():
    """AB parallel CD; LM meets them at P, O; ST at Q, R; EF passes through O and Q."""
    P, Q, O, R = (1.75, 3.0), (3.45, 3.0), (2.35, 1.0), (4.1, 1.0)
    f = Fig(-0.2, -0.7, 6.2, 4.7, width=820)
    f.arrow((5.9, 3), (0.1, 3), both=True)
    f.arrow((5.9, 1), (0.1, 1), both=True)
    for lo, hi, top, bot in ((O, P, "L", "M"), (R, Q, "S", "T"), (O, Q, "F", "E")):
        u = _unit(lo, hi)
        e1 = (lo[0] - u[0] * 1.45, lo[1] - u[1] * 1.45)
        e2 = (hi[0] + u[0] * 1.45, hi[1] + u[1] * 1.45)
        f.arrow(e1, e2, both=True)
        f.label(top, e2, 0, 24)
        f.label(bot, e1, 0 if bot != "E" else 180, 24)
    f.text("A", (0.7, 3.35), size=28)
    f.text("B", (5.4, 3.35), size=28)
    f.text("C", (0.7, 1.35), size=28)
    f.text("D", (5.4, 1.35), size=28)
    f.label("P", P, 30, 26)
    f.label("Q", Q, 95, 28)
    f.label("O", O, 140, 28)
    f.label("R", R, 30, 26)
    return f


def math_e2c50344():
    """Circle radius r, diameter CA, OB perpendicular; the two segments on chords CB, BA shaded."""
    O, r = (0, 0), 1
    A, B, C = (1, 0), (0, 1), (-1, 0)
    f = Fig(-1.2, -1.15, 1.25, 1.2, width=560)
    for lo, hi in ((0, 90), (90, 180)):
        seg = [pol(O, r, lo + (hi - lo) * i / 60) for i in range(61)]
        f.hatch(seg, spacing=14, angle=65)
    f.circle(O, r)
    f.line(C, A)
    f.line(B, (0, -1))
    f.line(C, B, A)
    f.arrow(O, pol(O, r, -45))
    f.text("r", (0.38, -0.15), size=30, italic=True)
    f.label("O", O, 225, 26)
    f.label("A", A, 0, 22)
    f.label("B", B, 90, 22)
    f.label("C", C, 180, 22)
    return f


def math_f02c2ba3():
    """A cone of the same base and height inside a hollow cylinder."""
    f = Fig(-1.2, -1.45, 1.2, 1.45, width=460)
    rx, ry = 1, 0.22
    f.ellipse((0, 1.2), rx, ry)
    f.ellipse((0, -1.2), rx, ry, dash_lower=True)
    f.line((-1, 1.2), (-1, -1.2))
    f.line((1, 1.2), (1, -1.2))
    f.line((-1, -1.2), (0, 1.2), (1, -1.2))
    return f


def math_efdeba83():
    """p(x) touching the x-axis at O only."""
    f = Fig(-2.4, -1.4, 2.6, 2.3, width=600)
    f.arrow((-2.1, 0), (2.1, 0), both=True)
    f.arrow((0, -1.2), (0, 2.1), both=True)
    pts = [(x / 50, 2.6 * (x / 50) ** 2) for x in range(-45, 46)]
    f.line(*pts)
    f.arrow((1.55, 1.75), (0.95, 1.75), size=14)
    f.text("p(x)", (2.0, 1.75), size=32, italic=True)
    f.text("x", (2.35, 0), size=32, italic=True)
    f.text("x′", (-2.3, -0.25), size=32, italic=True)
    f.text("y", (0.25, 2.15), size=32, italic=True)
    f.text("y′", (0.25, -1.25), size=32, italic=True)
    f.text("O", (-0.25, -0.25), size=32)
    return f


def math_584746a0():
    """Parallelogram ABCD, angle D = 60, BC = 4 sqrt 3, DC = 10; AP perpendicular to DC."""
    D, C = (0, 0), (10, 0)
    A = pol(D, 4 * math.sqrt(3), 60)
    B = (A[0] + 10, A[1])
    P = (A[0], 0)
    f = Fig(-0.8, -1.6, B[0] + 0.8, A[1] + 0.8, width=820)
    f.poly([A, B, C, D])
    f.line(A, P)
    f.right_angle(P, A, C, s=20)
    f.angle_arc(D, C, A, r=40, label="60°", lsize=28, ldist=74)
    f.text("4√3", ext(B, C, 0.5)[0] + 0.9 and (ext(B, C, 0.5)[0] + 0.9, ext(B, C, 0.5)[1]), size=32)
    f.arrow((5, -1.0), (0, -1.0), both=False)
    f.arrow((5, -1.0), (10, -1.0))
    f.d.rectangle([f.p((4.0, -0.75))[0], f.p((4.0, -0.75))[1], f.p((6.0, -1.25))[0], f.p((6.0, -1.25))[1]], fill="white")
    f.text("10 cm", (5, -1.0), size=30)
    f.label("A", A, 90, 24)
    f.label("B", B, 60, 24)
    f.label("C", C, 300, 24)
    f.label("D", D, 220, 24)
    f.label("P", P, 270, 26)
    return f


def math_ee8f5047():
    """Trapezium ABCD, AB = 3, DC = 9, AD = 6, BC = 4; EF parallel to the bases (the printed sketch)."""
    a = 14 / 3
    h = math.sqrt(36 - a * a)
    D, C = (0, 0), (9, 0)
    A, B = (a, h), (a + 3, h)
    E, F = ext(A, D, 0.3), ext(B, C, 0.3)
    f = Fig(-1.0, -0.9, 10.2, h + 0.8, width=760)
    f.poly([A, B, C, D])
    f.line(E, F)
    f.label("A", A, 110, 22)
    f.label("B", B, 70, 22)
    f.label("C", C, 330, 22)
    f.label("D", D, 210, 22)
    f.label("E", E, 210, 24)
    f.label("F", F, 330, 24)
    f.text("3 cm", ((A[0] + B[0]) / 2, h + 0.4), size=28)
    f.text("9 cm", (4.5, -0.5), size=28)
    f.text("6 cm", (1.4, 2.6), size=28)
    f.text("4 cm", (9.4, 2.2), size=28)
    return f


def _venn_cpm():
    f = Fig(0, 0, 10, 12.4, width=520, pad=0.03)
    f.poly([(0.2, 1.6), (9.8, 1.6), (9.8, 12.2), (0.2, 12.2)])
    rr = 2.55
    Cc, Pc, Mc = (3.4, 7.9), (6.6, 7.9), (5.0, 5.4)
    for c in (Cc, Pc, Mc):
        f.circle(c, rr)
    for t, at in (("Chemistry", (2.9, 11.3)), ("Physics", (7.1, 11.3)), ("Mathematics", (5.0, 2.5))):
        w = 0.17 * len(t) + 0.4
        f.poly([(at[0] - w, at[1] - 0.45), (at[0] + w, at[1] - 0.45), (at[0] + w, at[1] + 0.45), (at[0] - w, at[1] + 0.45)], fill="white")
        f.text(t, at, size=24, font=SANS)
    f.poly([(1.4, 0.15), (8.6, 0.15), (8.6, 1.15), (1.4, 1.15)])
    f.text("Class Strength - 500", (5.0, 0.65), size=22, font=SANS)
    for v, at in (("47", (2.4, 8.4)), ("17", (5.0, 8.9)), ("42", (7.6, 8.4)), ("11", (5.0, 7.3)),
                  ("18", (3.75, 6.3)), ("15", (6.25, 6.3)), ("50", (5.0, 4.3))):
        f.text(v, at, size=30, font=SANS_B)
    return f


def math_ea5f5196():
    return _venn_cpm()


def math_f2d9e99f():
    return _venn_cpm()


def math_fda57970():
    return _venn_cpm()



# ── Triangles, trigonometry ──────────────────────────────────────────────────

def tri_163b01a3():
    """Equilateral PQR on square QRST; PS and PT drawn."""
    Q, R, S, T = (0, 1), (1, 1), (1, 0), (0, 0)
    P = (0.5, 1 + math.sqrt(3) / 2)
    f = Fig(-0.2, -0.15, 1.2, P[1] + 0.12, width=440)
    f.poly([Q, R, S, T])
    f.line(Q, P, R)
    f.line(T, P, S)
    f.label("P", P, 90, 22, italic=True)
    f.label("Q", Q, 180, 22, italic=True)
    f.label("R", R, 0, 22, italic=True)
    f.label("S", S, 345, 22, italic=True)
    f.label("T", T, 195, 22, italic=True)
    return f


def tri_209129aa():
    """Line l through P, Q parallel to TR; SP = x, PT = 4.5, SQ = 1.3, QR = 3.9."""
    T, R, S = (0, 0), (6, 0), (2.8, 4.6)
    P, Q = ext(S, T, 0.25), ext(S, R, 0.25)
    f = Fig(-0.8, -0.6, 7.2, 5.2, width=640)
    f.poly([S, T, R])
    f.arrow(ext(Q, P, 1.6), ext(P, Q, 1.7))
    f.text("l", (ext(P, Q, 1.7)[0] + 0.3, Q[1]), size=32, italic=True)
    f.label("S", S, 120, 24)
    f.label("T", T, 200, 24)
    f.label("R", R, 340, 24)
    f.label("P", P, 200, 34)
    f.label("Q", Q, 340, 34)
    for t, a, b, side in (("x", S, P, 1), ("4.5", P, T, 1), ("1.3", S, Q, -1), ("3.9", Q, R, -1)):
        m = ext(a, b, 0.5)
        u = _unit(a, b)
        n = (-u[1] * side, u[0] * side)
        ang = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
        if ang < -90:
            ang += 180
        if ang > 90:
            ang -= 180
        f.text(t, (m[0] - n[0] * 0.45, m[1] - n[1] * 0.45), size=34, angle=ang, italic=(t == "x"))
    return f


def tri_3eb67e27():
    """ABC with AB = 6, AC = 5, BC = 4 (to scale); PQR similar with PR = 3.75, PQ = 4.5, QR = x."""
    B, C = (0, 0), (4, 0)
    cosC = (16 + 25 - 36) / 40
    A = pol(C, 5, 180 - math.degrees(math.acos(cosC)))
    k = 0.75
    # PQR drawn turned half round: R top left, Q top right, P below R
    R0 = (6.0, 5.0)
    def m(pt):
        return (R0[0] + (C[0] - pt[0]) * k * -1 * -1 if False else R0[0] - (pt[0] - C[0]) * k * -1, R0[1] - (pt[1] - C[1]) * k)
    R = R0
    Q = (R0[0] + 3.0, R0[1])
    P = (R0[0] + (A[0] - C[0]) * k * -1 * -1 * 0 + (C[0] - A[0]) * -k * -1 if False else R0[0] - (A[0] - C[0]) * k * -1, R0[1] - A[1] * k)
    P = (R0[0] + (C[0] - A[0]) * k * -1, R0[1] - A[1] * k)
    f = Fig(-0.6, -0.8, 9.7, 5.8, width=860)
    f.poly([A, B, C])
    f.poly([P, Q, R])
    f.label("A", A, 80, 24)
    f.label("B", B, 220, 24)
    f.label("C", C, 320, 24)
    f.label("P", P, 270, 24)
    f.label("Q", Q, 20, 24)
    f.label("R", R, 140, 24)
    f.text("6 cm", (1.4, 2.8), size=28, angle=math.degrees(math.atan2(A[1], A[0])))
    f.text("5 cm", (A[0] + 0.75, A[1] / 2), size=28, angle=-80)
    f.text("4 cm", (2, -0.4), size=28)
    f.text("x", ((R[0] + Q[0]) / 2, R[1] + 0.35), size=30, italic=True)
    f.text("3.75 cm", (R[0] - 0.45, (R[1] + P[1]) / 2), size=26, angle=90)
    f.text("4.5 cm", (ext(P, Q, 0.55)[0] + 0.55, ext(P, Q, 0.55)[1] - 0.3), size=26, angle=math.degrees(math.atan2(Q[1] - P[1], Q[0] - P[0])))
    return f


def tri_7412cef0():
    """ABC with AB = 3, BC = 4, angle B marked; DEF with DE = 3, DF = 4, angle D marked."""
    ang = 62
    B, C = (0, 0), (4, 0)
    A = pol(B, 3, ang)
    # DEF: the same triangle with D on top and EF level
    best = min(((abs(3 * math.sin(math.radians(t)) - 4 * math.sin(math.radians(t + ang)))), t) for t in [x / 10 for x in range(1800, 3600)])
    t = best[1]
    D = (8.0, 3.2)
    E, F = pol(D, 3, t), pol(D, 4, t + ang)
    if E[0] > F[0]:
        E, F = F, E
    f = Fig(-0.6, -0.7, max(E[0], F[0]) + 0.6, 3.6, width=720)
    f.poly([A, B, C])
    f.poly([D, E, F])
    f.angle_arc(B, C, A, r=26, n=2)
    f.angle_arc(D, E, F, r=26, n=2)
    for s_, pt, d in (("A", A, 90), ("B", B, 220), ("C", C, 320), ("D", D, 90), ("E", E, 220), ("F", F, 320)):
        f.label(s_, pt, d, 22, italic=True)
    f.text("3 cm", (ext(B, A, 0.5)[0] - 0.4, ext(B, A, 0.5)[1] + 0.1), size=24, font=SANS, angle=ang)
    f.text("4 cm", (2, -0.38), size=24, font=SANS)
    de, df = ext(D, E, 0.5), ext(D, F, 0.5)
    f.text("3 cm", (de[0] - 0.35, de[1] + 0.25), size=24, font=SANS, angle=deg(E, D))
    f.text("4 cm", (df[0] + 0.4, df[1] + 0.2), size=24, font=SANS, angle=deg(D, F))
    return f


def tri_918e5dc9():
    """TRK with P on RK, RP : PK = 3 : 2."""
    R, K = (0, 0), (5, 0)
    P, T = (3, 0), (4.1, 3.6)
    f = Fig(-0.5, -0.6, 5.6, 4.0, width=520)
    f.poly([T, R, K])
    f.line(T, P)
    f.label("T", T, 120, 24)
    f.label("R", R, 210, 24)
    f.label("P", P, 270, 26)
    f.label("K", K, 330, 24)
    return f


def tri_a396afbc():
    """B, A, Q and C, A, P in line; BC parallel PQ (arrows); ACB similar to APQ with ratio 2 (sketch)."""
    A = (0, 0)
    B = pol(A, 6, 165)
    # C below the line BA, in the printed sketch's proportions (CA = 5.6, CB = 4.5)
    d = 6
    a = (5.6 ** 2 - 4.5 ** 2 + d * d) / (2 * d)
    h = math.sqrt(5.6 ** 2 - a * a)
    u = _unit(A, B)
    n = (u[1], -u[0])
    C = (u[0] * a + n[0] * h, u[1] * a + n[1] * h)
    if C[1] > 0:
        C = (u[0] * a - n[0] * h, u[1] * a - n[1] * h)
    Q, P = (-B[0] / 2, -B[1] / 2), (-C[0] / 2, -C[1] / 2)
    f = Fig(B[0] - 0.6, C[1] - 0.6, max(P[0], Q[0]) + 0.6, max(B[1], P[1]) + 0.6, width=860)
    f.line(B, Q)
    f.line(C, P)
    f.line(B, C)
    f.line(P, Q)
    f.arrowhead(ext(C, B, 0.55), C, size=20)
    f.arrowhead(ext(Q, P, 0.55), Q, size=20)
    f.label("A", A, 90, 30)
    f.label("B", B, 120, 26)
    f.label("C", C, 250, 26)
    f.label("P", P, 70, 26)
    f.label("Q", Q, 300, 26)
    return f


def tri_a9973547():
    """AD bisects angle A (the printed sketch)."""
    A, B, C = (1.5, 3), (0, 0), (5.5, 0)
    D = (1.5, 0)
    f = Fig(-0.5, -0.6, 6.0, 3.4, width=560)
    f.poly([A, B, C])
    f.line(A, D)
    f.label("A", A, 70, 24)
    f.label("B", B, 210, 24)
    f.label("D", D, 270, 26)
    f.label("C", C, 330, 24)
    return f


def tri_c5ebfbcd():
    """Roads AD and BC cross at right angles at R; CD parallel to AB; CR = 1.2, CD = 1.4, RB = 7.5 (sketch scale)."""
    R = (0, 0)
    k = 2.6
    uC = (math.cos(math.radians(200)), math.sin(math.radians(200)))
    uD = (math.cos(math.radians(290)), math.sin(math.radians(290)))
    C = (uC[0] * 1.2, uC[1] * 1.2)
    D = (uD[0] * 0.72, uD[1] * 0.72)
    B = (-uC[0] * 1.2 * k, -uC[1] * 1.2 * k)
    A = (-uD[0] * 0.72 * k, -uD[1] * 0.72 * k)
    rot = -math.radians(deg(C, D))

    def t(pt):
        return (pt[0] * math.cos(rot) - pt[1] * math.sin(rot), pt[0] * math.sin(rot) + pt[1] * math.cos(rot))

    A, B, C, D = t(A), t(B), t(C), t(D)
    f = Fig(A[0] - 1.6, C[1] - 0.7, B[0] + 1.6, A[1] + 1.0, width=860)
    mid = ((A[0] + B[0]) / 2, A[1])
    f.line(A, (mid[0] - 0.75, A[1]))
    f.line((mid[0] + 0.75, A[1]), B)
    # the town: four blocks on the line
    for x0, w, h in ((-0.75, 0.25, 0.85), (-0.5, 0.2, 1.05), (0.05, 0.22, 0.75), (0.27, 0.25, 0.95)):
        f.poly([(mid[0] + x0, A[1]), (mid[0] + x0 + w, A[1]), (mid[0] + x0 + w, A[1] + h), (mid[0] + x0, A[1] + h)])
    f.line((mid[0] - 0.3, A[1] + 0.3), (mid[0] + 0.05, A[1] + 0.3))
    f.text("Town", (mid[0], A[1] - 0.4), size=30, font=SANS)
    f.line(A, D)
    f.line(B, C)
    f.line(C, D)
    f.right_angle((0, 0) if False else t(R), A, B, s=26)
    f.text("Park A", (A[0] - 0.85, A[1]), size=30, font=SANS)
    f.text("Park B", (B[0] + 0.85, B[1]), size=30, font=SANS)
    f.label("R", t(R), 0, 34, font=SANS)
    f.label("C", C, 200, 26, font=SANS)
    f.label("D", D, 340, 26, font=SANS)
    f.text("1.2 m", (ext(C, t(R), 0.4)[0] - 0.55, ext(C, t(R), 0.4)[1] + 0.25), size=28, font=SANS)
    f.text("7.5 m", (ext(t(R), B, 0.55)[0] + 0.3, ext(t(R), B, 0.55)[1] - 0.35), size=28, font=SANS)
    f.text("1.4 m", ((C[0] + D[0]) / 2, C[1] - 0.35), size=28, font=SANS)
    return f


def tri_e72f5381():
    """BC parallel DE; exterior angle 120 at A, angle ACB = 70: angle D = 50."""
    A = (0, 0)
    D, E = pol(A, 5, 230), pol(A, 5 * math.sin(math.radians(50)) / math.sin(math.radians(70)), 290)
    B, C = ext(A, D, 0.36), ext(A, E, 0.36)
    up = pol(A, 1.4, 50)
    f = Fig(D[0] - 0.6, D[1] - 0.5, E[0] + 1.6, up[1] + 0.3, width=560)
    f.line(up, D, E, A)
    f.line(B, C)
    f.angle_arc(A, C, up, r=26, label="120°", lsize=28, ldist=70)
    f.angle_arc(C, A, B, r=30, label="70°", lsize=26, ldist=62)
    f.label("A", A, 170, 30)
    f.label("B", B, 180, 26)
    f.label("C", C, 0, 26)
    f.label("D", D, 200, 24)
    f.label("E", E, 340, 24)
    return f


def tri_f1d7a936():
    """ABC similar to PQR; PM median of PQR."""
    A, B, C = (2.4, 4.6), (0, 0), (4.6, 0)
    k = 0.6
    Q = (6.0, 0)
    R = (Q[0] + 4.6 * k, 0)
    P = (Q[0] + 2.4 * k, 4.6 * k)
    M = ((Q[0] + R[0]) / 2, 0)
    f = Fig(-0.5, -0.7, R[0] + 0.5, 5.2, width=760)
    f.poly([A, B, C])
    f.poly([P, Q, R])
    f.line(P, M)
    for s_, pt, d in (("A", A, 90), ("B", B, 220), ("C", C, 320), ("P", P, 90), ("Q", Q, 230), ("R", R, 310), ("M", M, 270)):
        f.label(s_, pt, d, 24)
    return f


def tri_8e437608():
    """AD = 4, BD = 3, CB = 12; angles at B and D right: tan theta = 5/12."""
    B, C, A = (0, 0), (-12, 0), (0, 5)
    D = pol(B, 3, 90 - math.degrees(math.acos(3 / 5)))
    f = Fig(-12.8, -1.4, 3.6, 5.6, width=820)
    f.poly([A, C, B])
    f.line(A, D, B)
    f.right_angle(B, C, A, s=20)
    f.right_angle(D, A, B, s=20)
    f.angle_arc(C, B, A, r=70, label="θ", lsize=30, ldist=100)
    f.label("A", A, 90, 24)
    f.label("B", B, 290, 28)
    f.label("C", C, 180, 26)
    f.label("D", D, 0, 26)
    f.text("12 cm", (-6, -0.75), size=30)
    f.text("4 cm", (ext(A, D, 0.5)[0] + 0.55, ext(A, D, 0.5)[1] + 0.3), size=28, angle=deg(D, A) - 180 if deg(D, A) > 90 else deg(D, A))
    f.text("3 cm", (ext(B, D, 0.5)[0] + 0.45, ext(B, D, 0.5)[1] - 0.45), size=28, angle=deg(B, D))
    return f



# ── Option pictures ──────────────────────────────────────────────────────────

FACE = (175, 175, 175)  # a shaded face of the folding net and its solids


def _cube_pyramid(front, top, lowtri, uptri):
    """The folded solid seen with its apex to the left; True = that face shaded (read off the printed options)."""
    dv = (-0.24, 0.26)
    fl, fr, br_, bl = (0, 0), (1, 0), (1, 1), (0, 1)
    tbl, tbr = (dv[0], 1 + dv[1]), (1 + dv[0], 1 + dv[1])
    apex = (-0.5, 0.5)
    f = Fig(-0.6, -0.08, 1.08, 1.34, width=420)
    f.lw = 3.2
    f.poly([fl, fr, br_, bl], fill=FACE if front else None)
    f.poly([bl, br_, tbr, tbl], fill=FACE if top else None)
    f.poly([fl, bl, apex], fill=FACE if lowtri else None)
    f.poly([bl, tbl, apex], fill=FACE if uptri else None)
    return f


def opt_0b955c19_A():
    return _cube_pyramid(True, False, True, False)


def opt_0b955c19_B():
    return _cube_pyramid(True, True, True, False)


def opt_0b955c19_C():
    return _cube_pyramid(False, True, False, True)


def _graph(letter, curve, xr=(-2, 2), yr=(-1.6, 2.2)):
    f = Fig(xr[0] - 0.9, yr[0], xr[1] + 0.2, yr[1], width=460)
    f.arrow((xr[0], 0), (xr[1], 0))
    f.arrow((0, yr[0] + 0.1), (0, yr[1] - 0.1))
    pts = [(x, curve(x)) for x in [xr[0] + (xr[1] - xr[0]) * i / 200 for i in range(201)]]
    pts = [q for q in pts if yr[0] + 0.15 < q[1] < yr[1] - 0.15]
    n = len(pts)
    f.line(*pts[n // 10: n - n // 10])
    f.line(*pts[: n // 10 + 1], dash=(8, 6))
    f.line(*pts[n - n // 10 - 1:], dash=(8, 6))
    f.text(f"({letter})", (xr[0] - 0.5, 0), size=36, italic=True)
    return f


def opt_9fc50057_A():
    return _graph("a", lambda x: 1.3 + 2.2 * (x + 0.8) ** 2)


def opt_9fc50057_B():
    return _graph("b", lambda x: -2.6 * (x - 0.8) ** 2)


def opt_9fc50057_C():
    return _graph("c", lambda x: 1.7 - 1.6 * (x - 0.4) ** 2)


def opt_9fc50057_D():
    return _graph("d", lambda x: 0.45 * (x + 1.25) * (x + 0.1) * (x - 1.4))


# ── Physics ──────────────────────────────────────────────────────────────────

def phy_039753dc():
    """V against I for a metal wire: a straight line through the origin."""
    X = 2.6  # I is drawn 2.6 times wider than V

    def q(i, v):
        return (i * X, v)

    f = Fig(-0.75, -0.45, 0.85 * X, 2.1, width=560)
    f.line(q(0, 2.05), q(0, 0), q(0.84, 0))
    for i in (0.2, 0.4, 0.6):
        f.line(q(i, 0), q(i, 0.06), w=2.6)
        f.text(f"{i}", q(i, -0.13), size=22, font=SANS)
    for v in (0.5, 1.0, 1.5):
        f.line(q(0, v), q(0.025, v), w=2.6)
        f.text(f"{v}", (-0.2, v), size=22, font=SANS)
    f.line(q(0, 0), q(0.7, 2.0))
    f.arrow(q(0.1, -0.33), q(0.27, -0.33), size=12)
    f.text("I (ampere)", q(0.47, -0.33), size=24, font=SANS)
    f.arrow((-0.55, 0.45), (-0.55, 0.85), size=12)
    f.text("V (volt)", (-0.55, 1.3), size=24, font=SANS, angle=90)
    return f


def _resistor(f, a, b, n=6, amp=0.12):
    """a zigzag resistor between a and b (horizontal)"""
    pts = [a]
    L = b[0] - a[0]
    for i in range(1, 2 * n):
        pts.append((a[0] + L * i / (2 * n), a[1] + (amp if i % 2 else -amp)))
    pts.append(b)
    f.line(*pts, w=2.8)


def phy_7a24a25c():
    """5 ohm in parallel with 2 ohm + 3 ohm in series; an ammeter and a 4 V cell."""
    f = Fig(0, -0.7, 7.2, 3.9, width=640)
    L, Rr = 0.4, 6.8
    f.line((1.8, 2.0), (L, 2.0), (L, 0.0), (1.25, 0.0))
    f.line((5.4, 2.0), (Rr, 2.0), (Rr, 0.0), (4.75, 0.0))
    f.line((1.8, 2.0), (2.4, 3.1), (3.0, 3.1))
    _resistor(f, (3.0, 3.1), (4.0, 3.1))
    f.line((4.0, 3.1), (4.8, 3.1), (5.4, 2.0))
    f.line((1.8, 2.0), (2.4, 1.75), (2.7, 1.75))
    _resistor(f, (2.7, 1.75), (3.4, 1.75), n=5)
    f.line((3.4, 1.75), (3.8, 1.75))
    _resistor(f, (3.8, 1.75), (4.5, 1.75), n=5)
    f.line((4.5, 1.75), (4.8, 1.75), (5.4, 2.0))
    f.text("5 Ω", (3.5, 2.65), size=30)
    f.text("2 Ω", (3.05, 1.32), size=30)
    f.text("3 Ω", (4.15, 1.32), size=30)
    f.circle((1.55, 0.0), 0.3)
    f.text("A", (1.55, 0.0), size=30, italic=True)
    f.line((1.85, 0.0), (3.75, 0.0))
    f.line((3.75, -0.35), (3.75, 0.35), w=3.2)
    f.line((3.95, -0.2), (3.95, 0.2), w=5)
    f.line((4.15, -0.35), (4.15, 0.35), w=3.2)
    f.line((4.35, -0.2), (4.35, 0.2), w=5)
    f.line((4.35, 0.0), (4.75, 0.0))
    f.text("4 V", (4.05, 0.6), size=30, font=SANS)
    f.text("−", (1.0, 0.25), size=30, font=SANS)
    f.text("+", (2.1, 0.25), size=30, font=SANS)
    f.text("+", (3.5, 0.25), size=30, font=SANS)
    f.text("−", (4.6, 0.25), size=30, font=SANS)
    return f


def _balance_pair(f, x0, top_label, bot_label, immersed):
    """A beam balance holding A above a balance holding the water vessel B."""
    c = x0 + 2.0
    f.arrow((c, 6.6), (c, 5.9), size=12)
    f.line((x0, 5.6), (c, 5.9), (x0 + 4.0, 5.6))
    f.line((x0, 5.6), (x0 + 4.0, 5.6))
    # right pan with weights
    f.line((x0 + 4.0, 5.6), (x0 + 4.0, 5.0))
    f.poly([(x0 + 4.0, 5.0), (x0 + 3.65, 4.55), (x0 + 4.35, 4.55)])
    f.poly([(x0 + 3.88, 4.58), (x0 + 3.96, 4.58), (x0 + 3.96, 4.72), (x0 + 3.88, 4.72)], fill=INK)
    f.poly([(x0 + 4.04, 4.58), (x0 + 4.12, 4.58), (x0 + 4.12, 4.72), (x0 + 4.04, 4.72)], fill=INK)
    f.text(top_label, (x0 + 3.1, 5.05), size=24, font=SANS)
    # the lower balance
    f.line((x0, 2.3), (x0 + 4.0, 2.3))
    f.line((x0, 2.3), (x0, 3.2))
    f.line((x0 + 4.0, 2.3), (x0 + 4.0, 3.2))
    f.arrow((c, 2.3), (c, 1.6), size=12)
    f.poly([(c, 1.6), (c - 0.45, 1.05), (c + 0.45, 1.05)])
    # vessel B with water
    f.line((x0 - 0.5, 3.95), (x0 - 0.5, 3.2), (x0 + 0.55, 3.2), (x0 + 0.55, 3.95))
    for k in range(5):
        y = 3.3 + k * 0.11
        f.line((x0 - 0.45, y), (x0 + 0.5, y), w=1.6, dash=(5, 3))
    f.text("B", (x0 + 0.25, 3.55), size=24, font=SANS, italic=True)
    # body A: hanging above, or inside the water
    if immersed:
        f.line((x0, 5.6), (x0, 3.8))
        f.poly([(x0 - 0.38, 3.35), (x0 - 0.02, 3.35), (x0 - 0.02, 3.8), (x0 - 0.38, 3.8)], fill="white")
        f.text("A", (x0 - 0.2, 3.57), size=22, font=SANS, italic=True)
    else:
        f.line((x0, 5.6), (x0, 4.75))
        f.poly([(x0 - 0.18, 4.3), (x0 + 0.18, 4.3), (x0 + 0.18, 4.75), (x0 - 0.18, 4.75)], fill="white")
        f.text("A", (x0, 4.52), size=22, font=SANS, italic=True)
    # right vessel with weight
    f.line((x0 + 3.5, 3.95), (x0 + 3.5, 3.2), (x0 + 4.5, 3.2), (x0 + 4.5, 3.95))
    f.poly([(x0 + 3.85, 3.2), (x0 + 4.15, 3.2), (x0 + 4.15, 3.42), (x0 + 3.85, 3.42)], fill=INK)
    f.text(bot_label, (x0 + 2.75 if not bot_label.startswith("X") else x0 + 4.05, 3.65 if not bot_label.startswith("X") else 4.2), size=24, font=SANS)


def phy_2462c8a7():
    """Two balances: A in air (0.2 kg) over vessel B (0.5 kg); then A immersed in B (0.15 kg, X kg)."""
    f = Fig(-0.9, 0.2, 10.6, 6.7, width=880)
    _balance_pair(f, 0.0, "0.2 kg", "0.5 kg", False)
    _balance_pair(f, 5.8, "0.15 kg", "X kg", True)
    f.text("Figure 1", (2.0, 0.55), size=26, font=SANS)
    f.text("Figure 2", (7.8, 0.55), size=26, font=SANS)
    return f


def phy_ece24309():
    """Velocity-time graphs of cars P and Q (the printed graph's shape and marks)."""
    def w(x, y):
        return (x, -y)
    f = Fig(20, -760, 520, -500, width=800)
    O = w(72, 695)
    f.arrow(O, w(505, 695))
    f.arrow(O, w(72, 515))
    P = [w(72, 695), w(118, 645), w(280, 645)]
    bump = [(280, 645), (295, 643), (308, 638), (318, 630), (326, 618), (336, 606), (348, 599), (358, 596), (365, 597)]
    f.line(*P)
    f.line(*[w(*q) for q in bump])
    f.line(w(365, 597), w(448, 695))
    f.line(w(72, 695), w(280, 575), w(448, 575))
    for x, y in ((118, 645), (160, 645), (280, 575), (322, 622), (365, 597), (448, 575)):
        f.line(w(x, y), w(x, 695), dash=(7, 5), w=2.4)
    f.line(w(72, 645), w(118, 645), dash=(7, 5), w=2.4)
    for x, t in ((72, "0"), (118, "10"), (160, "20"), (280, "t"), (322, "40"), (365, "45"), (448, "70")):
        f.text(t, w(x, 716), size=24, font=SANS if t != "t" else SERIF_I)
    f.text("50", w(55, 645), size=24, font=SANS)
    f.text("P", w(88, 660), size=26, font=SANS, italic=True)
    f.text("Q", w(210, 600), size=26, font=SANS, italic=True)
    f.text("Time (s)", w(262, 740), size=24, font=SANS)
    f.text("Velocity (m/s)", w(28, 600), size=24, font=SANS, angle=90)
    return f


def phy_3004b31f():
    """Four graphs: distance, speed, acceleration and velocity against time."""
    f = Fig(0, -1.0, 16.4, 3.4, width=900)
    for i, (ylab, kind, tag) in enumerate((("Distance", "line", "P"), ("Speed", "line", "Q"), ("Acceleration", "flat", "R"), ("Velocity", "flat", "S"))):
        x0 = i * 4.1 + 0.8
        f.arrow((x0, 0), (x0 + 3.0, 0), size=12)
        f.arrow((x0, 0), (x0, 3.1), size=12)
        if kind == "line":
            f.line((x0, 0), (x0 + 2.6, 2.6))
        else:
            f.line((x0, 1.6), (x0 + 2.6, 1.6))
        f.text(ylab, (x0 - 0.35, 1.5), size=20, font=SANS, angle=90)
        f.text("Time", (x0 + 1.5, -0.3), size=20, font=SANS)
        f.text(f"({tag})", (x0 + 1.5, -0.8), size=22, font=SANS)
    return f


# ── Reasoning ────────────────────────────────────────────────────────────────

def rsn_0b955c19():
    """The net: five squares, four equilateral triangles; two squares and two triangles shaded."""
    h = math.sqrt(3) / 2
    f = Fig(-1.0, -1.1, 4.0, 2.1, width=700)
    f.lw = 3.2
    sq = {(0, 0): False, (1, 0): False, (2, 0): True, (2, 1): True, (2, -1): False}
    for (x, y), sh in sq.items():
        f.poly([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)], fill=FACE if sh else None)
    f.poly([(0, 0), (0, 1), (-h, 0.5)], fill=FACE)
    f.poly([(3, 0), (3, 1), (3 + h, 0.5)], fill=FACE)
    f.poly([(3, 1), (3, 2), (3 + h, 1.5)])
    f.poly([(3, -1), (3, 0), (3 + h, -0.5)])
    return f


def rsn_47ed0323():
    """Triangle ABC; AO, BQ and CP meet at O."""
    A, B, C, O = (890, -600), (705, -990), (1150, -990), (890, -870)
    P, Q = meet(C, O, A, B), meet(B, O, A, C)
    f = Fig(680, -1010, 1180, -580, width=520)
    f.poly([A, B, C])
    f.line(A, O)
    f.line(B, Q)
    f.line(C, P)
    f.label("A", A, 90, 22, font=SANS_B)
    f.label("B", B, 210, 22, font=SANS_B)
    f.label("C", C, 330, 22, font=SANS_B)
    f.label("P", P, 160, 22, font=SANS_B)
    f.label("Q", Q, 20, 22, font=SANS_B)
    f.label("O", O, 270, 26, font=SANS_B)
    return f


def _venn_efg():
    """Circle (artists), triangle (good at sports), rectangle (good at studies); regions A-G."""
    def w(x, y):
        return (x, -y)
    f = Fig(15, -420, 628, -45, width=640, pad=0.01)
    f.lw = 3.2
    f.poly([w(18, 48), w(625, 48), w(625, 417), w(18, 417)], w=5)
    f.circle(w(262, 148), 90)
    f.poly([w(262, 157), w(420, 378), w(135, 378)])
    f.poly([w(263, 185), w(550, 185), w(550, 405), w(263, 405)])
    for t, x, y in (("E", 262, 122), ("D", 245, 214), ("A", 279, 212), ("B", 314, 199), ("F", 213, 310), ("C", 310, 310), ("G", 432, 277)):
        f.text(t, w(x, y), size=26, font=SANS_B)
    return f


def rsn_1ca2b505():
    return _venn_efg()


def rsn_6ab7e5aa():
    return _venn_efg()


def rsn_f4e42ef7():
    return _venn_efg()


GROUPS = ("circ_", "math_", "tri_", "opt_", "phy_", "rsn_")


def figures():
    return {n: fn for n, fn in globals().items() if n.startswith(GROUPS) and callable(fn)}


if __name__ == "__main__":
    want = sys.argv[1:]
    for name, fn in figures().items():
        if want and not any(w in name for w in want):
            continue
        fn().save(name)
        print("drew", name)
