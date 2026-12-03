"""Redraw figures that exist in NO copy of the source on this machine.

    python scripts/figures-fix/drawn/draw.py

Each drawing encodes only what the printed question, its official key and its
worked solution fix; anything the source does not determine is left out. A
manifest that uses one of these says "REDRAWN" in its note.
"""
import math
import os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
INK = (25, 25, 25)
FONT = "C:/Windows/Fonts/times.ttf"
FONT_I = "C:/Windows/Fonts/timesi.ttf"


def font(size, italic=False):
    try:
        return ImageFont.truetype(FONT_I if italic else FONT, size)
    except OSError:
        return ImageFont.load_default()


def arrow(d, a, b, w=4, head=18):
    d.line([a, b], fill=INK, width=w)
    ang = math.atan2(b[1] - a[1], b[0] - a[0])
    for s in (-1, 1):
        d.line([b, (b[0] - head * math.cos(ang + s * 0.4), b[1] - head * math.sin(ang + s * 0.4))], fill=INK, width=w)


def neet_disc():
    """Pariksha 13177 Q6 (AIPMT 2005): disc radius R, mass 9M; a disc of radius
    R/3 removed. The key 4MR^2 forces the hole's centre to sit 2R/3 from O, so
    the hole touches the rim. Remaining disc shaded, hole white."""
    S = 900
    im = Image.new("RGB", (S, S), "white")
    d = ImageDraw.Draw(im)
    c, R = (S // 2, S // 2), 360
    r, off = R / 3, 2 * R / 3
    d.ellipse([c[0] - R, c[1] - R, c[0] + R, c[1] + R], fill=(205, 214, 230), outline=INK, width=5)
    hc = (c[0], c[1] - off)
    d.ellipse([hc[0] - r, hc[1] - r, hc[0] + r, hc[1] + r], fill="white", outline=INK, width=4)
    d.ellipse([c[0] - 7, c[1] - 7, c[0] + 7, c[1] + 7], fill=INK)
    d.text((c[0] - 48, c[1] - 22), "O", font=font(46, True), fill=INK)
    # radius R to the lower right
    e = (c[0] + R * math.cos(math.radians(35)), c[1] + R * math.sin(math.radians(35)))
    arrow(d, c, e)
    d.text(((c[0] + e[0]) / 2 + 6, (c[1] + e[1]) / 2 - 52), "R", font=font(48, True), fill=INK)
    # radius R/3 of the removed disc
    e2 = (hc[0] + r, hc[1])
    arrow(d, hc, e2, w=3, head=14)
    d.ellipse([hc[0] - 5, hc[1] - 5, hc[0] + 5, hc[1] + 5], fill=INK)
    d.text((hc[0] + 18, hc[1] - 58), "R/3", font=font(40, True), fill=INK)
    im.save(os.path.join(HERE, "neet-13177-q6-disc.png"), optimize=True)


def jee_charge_time():
    """JEE Main 28 Jan 2025 Q1: two capacitors in parallel across one battery;
    q-t graph. Key (d) and its solution use only that q2 > q1 at the same V,
    so the C2 curve is drawn above the C1 curve; no values are given."""
    W, H = 1000, 640
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    o = (110, 560)
    arrow(d, o, (o[0], 50))
    arrow(d, o, (W - 60, o[1]))
    d.text((o[0] - 70, 40), "q", font=font(50, True), fill=INK)
    d.text((W - 70, o[1] + 12), "t", font=font(50, True), fill=INK)
    d.text((o[0] - 40, o[1] + 6), "O", font=font(42, True), fill=INK)
    for qmax, label, col in ((420, "C\u2082", (30, 80, 170)), (250, "C\u2081", (190, 60, 40))):
        pts = []
        for i in range(0, 801):
            t = i / 800 * 8
            pts.append((o[0] + i, o[1] - qmax * (1 - math.exp(-t / 1.6))))
        d.line(pts, fill=col, width=6)
        d.text((o[0] + 800 - 70, pts[-1][1] - 64), label, font=font(48, True), fill=col)
    im.save(os.path.join(HERE, "jee-2025-jan28-q1-charge-time.png"), optimize=True)


BALBHARATI_SCI_9 = (
    "C:/Vilas/LWS_Pune/NDA_Subjects_Content/Subjects/State-Board/01. 9th/9th_Sci_SB.pdf"
)


def ssc_brain():
    """MH SSC Science II March 2017 Q3(1): "Write the names of the indicated
    parts 1 to 6". The board's figure (a sagittal section of the human brain)
    is in no copy of the paper on this machine. The artwork is Balbharati Std IX
    Science fig. 15.11 (book page 173; its printed labels are separate text, so
    the embedded picture carries none). The numbers point where the board's
    figure put them: 1 medulla oblongata, 2 pons, 3 corpus callosum,
    4 cerebrum, 5 pineal body, 6 cerebellum."""
    import io
    import fitz

    doc = fitz.open(BALBHARATI_SCI_9)
    pm = fitz.Pixmap(doc, 1326)  # on page index 182: the 521 x 406 section drawing
    if (pm.width, pm.height) != (521, 406):
        raise SystemExit(f"unexpected brain image {pm.width}x{pm.height}")
    if pm.n - pm.alpha > 3:
        pm = fitz.Pixmap(fitz.csRGB, pm)
    src = Image.open(io.BytesIO(pm.tobytes("png"))).convert("RGB")
    k = 2
    src = src.resize((src.width * k, src.height * k), Image.LANCZOS)
    left, right, top, bottom = 130, 130, 30, 90
    W, H = src.width + left + right, src.height + top + bottom
    im = Image.new("RGB", (W, H), "white")
    im.paste(src, (left, top))
    d = ImageDraw.Draw(im)
    num = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 40)
    cap = ImageFont.truetype("C:/Windows/Fonts/timesbd.ttf", 44)
    # (number, side, label y, target), in the source drawing's pixels
    parts = [
        ("1", "L", 322, (302, 322)),  # medulla oblongata
        ("2", "L", 275, (243, 275)),  # pons
        ("3", "L", 20, (245, 131)),  # corpus callosum
        ("4", "R", 20, (420, 75)),  # cerebrum
        ("5", "R", 160, (287, 174)),  # pineal body
        ("6", "R", 300, (400, 285)),  # cerebellum
    ]
    for lab, side, ly, (x, y) in parts:
        tx, ty = left + x * k, top + y * k
        sy = top + ly * k
        sx, lx = (75, 30) if side == "L" else (W - 75, W - 58)
        for w, col in ((9, "white"), (3, "black")):
            d.line([(sx, sy), (tx, ty)], fill=col, width=w)
        r = 7
        d.ellipse([tx - r - 2, ty - r - 2, tx + r + 2, ty + r + 2], fill="white")
        d.ellipse([tx - r, ty - r, tx + r, ty + r], fill="black")
        d.text((lx, sy), lab, font=num, fill="black", anchor="lm")
    d.text((W // 2, H - 45), "Human Brain", font=cap, fill="black", anchor="mm")
    im.save(os.path.join(HERE, "mh-ssc-10-sci2-2017-q3-1-brain.png"), optimize=True)


if __name__ == "__main__":
    neet_disc()
    jee_charge_time()
    ssc_brain()
    print("drawn")
