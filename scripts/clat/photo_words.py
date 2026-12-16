"""
A PHOTOGRAPHED CLAT booklet page into the word boxes extract.py reads.

    powershell -File scripts/clat/ocr.ps1 -Dir C:\\Vilas\\PYQVault\\PYQs\\CLAT\\ocr\\<year>\\photo -Dpi 72 -Lines
    python -P scripts/clat/photo_words.py straighten <year>    # photo\\ -> straight\\, rotated level
    powershell -File scripts/clat/ocr.ps1 -Dir C:\\Vilas\\PYQVault\\PYQs\\CLAT\\ocr\\<year>\\straight -Dpi 72 -Lines
    python -P scripts/clat/photo_words.py <year>
      reads  C:\\Vilas\\PYQVault\\PYQs\\CLAT\\ocr\\<year>\\straight\\pNNN.lines.json (else photo\\)
      writes C:\\Vilas\\PYQVault\\PYQs\\CLAT\\ocr\\<year>\\pNNN.words.json        (years.json `ocr`)

Why: CLAT 2027's only copy of the printed booklet before the Consortium posts its
own was a set of phone photos. Each page tilts a degree or three and perspective
pulls the left margin sideways down the page, while extract.py groups words into
rows by baseline and opens a question only at the question column (`qx`). So a
photographed page is made to look typeset first:

  1. the header ("UG", the barcode) and page number go: any line above the first
     line of text or below the last that has no word of three letters or more and
     opens with no option label or question number (a band of the photo's height
     is not used: tilt moves the header down), and
     the set's letter printed alone in the side margin;
  2. the tilt is measured from the lines themselves (median slope of every line
     of 4+ words) and undone;
  3. every word of an OCR line is put on that line's baseline: the engine already
     grouped the line, curve and all, so the grouping is trusted, not re-derived;
     The scale comes from the tightest common gap between lines, the booklet's
     line pitch (13.5 pt in the typeset 2026 booklet), and a question number OCR
     read as a line of its own is put on its stem's baseline;
  4. the left margin is fitted down the page from the lines that open with a
     question number or passage numeral (x = a + b*y), dropping indented ones (a
     numbered statement inside a stem), and lands at `qx`. A page curled near the
     spine still bends after this: extract.py's photo mode therefore finds
     questions and passages by SEQUENCE, never by column.

Nothing here reads or changes a word's TEXT: OCR misreads are fixed later as finds
in data/<year>.fixes.json, like every other year.
"""
import json
import math
import re
import statistics as st
import sys
from pathlib import Path

ROOT = Path(r"C:\Vilas\PYQVault\PYQs\CLAT")
QX = 56.7     # the typeset booklet's question column (2026 text layer)
PITCH = 13.5  # line pitch of a passage, in points (2026 text layer)
TOP = 60.0    # where the first line lands, in points
SET_MARK = re.compile(r"^[O0o]$")  # the set's letter, printed alone in the side margin
ANCHOR = re.compile(r"^(?:\d{1,3}|[IVXL]{1,6})\.$")
WORDY = re.compile(r"[A-Za-z]{3,}")
OPT = re.compile(r"^\([A-Da-d]\)")


def _cx(w):
    return (w[0] + w[2]) / 2


def _cy(w):
    return (w[1] + w[3]) / 2


def _fit(points):
    """Least-squares y = a + b*x over (x, y) points; b = 0 when fewer than 2 distinct x."""
    n = len(points)
    if n == 0:
        return 0.0, 0.0
    mx = sum(p[0] for p in points) / n
    my = sum(p[1] for p in points) / n
    sxx = sum((p[0] - mx) ** 2 for p in points)
    if n < 2 or sxx < 1e-9:
        return my, 0.0
    b = sum((p[0] - mx) * (p[1] - my) for p in points) / sxx
    return my - b * mx, b


def _unwrap(line):
    # ocr.ps1 before 2026-12-06 wrapped each line in one array too many
    while line and isinstance(line[0], list) and line[0] and isinstance(line[0][0], list):
        line = line[0]
    return [list(w) for w in line]


def normalise_page(lines, img_h, qx=QX, pitch=PITCH, top=TOP):
    lines = [_unwrap(l) for l in lines]
    lines = [l for l in lines if l and not (len(l) == 1 and SET_MARK.match(l[0][4]))]
    if not lines:
        return []

    # 2. tilt, from the lines themselves
    slopes = [_fit([(_cx(w), _cy(w)) for w in l])[1] for l in lines if len(l) >= 4]
    theta = math.atan(st.median(slopes)) if slopes else 0.0
    c, s = math.cos(theta), math.sin(theta)

    def rot(x, y):  # undo the tilt
        return x * c + y * s, -x * s + y * c

    # 3. one baseline per line
    flat = []
    for l in lines:
        ws = []
        for w in l:
            x, y = rot(_cx(w), _cy(w))
            ws.append([x, y, (w[2] - w[0]) / 2, (w[3] - w[1]) / 2, w[4]])
        ws.sort(key=lambda w: w[0])
        yl = st.median(w[1] for w in ws)
        hh = st.median(w[3] for w in ws)
        flat.append({"y": yl, "hh": hh, "words": ws})

    # 1. header and footer: wordless lines above the first line of text or below the last
    # A numeric option line ("(D) 20") has no word either, and ends many a Quant page.
    def text_line(f):
        first_tok = f["words"][0][4]
        return any(WORDY.search(w[4]) for w in f["words"]) or OPT.match(first_tok) or ANCHOR.match(first_tok)

    texty = [f["y"] for f in flat if text_line(f)]
    if not texty:
        return []
    first, last = min(texty), max(texty)
    flat = [f for f in flat if first <= f["y"] <= last]

    # 3b. the scale: the tightest common gap between lines is the booklet's line pitch
    def lone(f):
        return len(f["words"]) == 1 and (ANCHOR.match(f["words"][0][4]) or OPT.match(f["words"][0][4]))

    ys = sorted(f["y"] for f in flat if not lone(f))
    gaps = sorted(b - a for a, b in zip(ys, ys[1:]) if b - a > 1e-6)
    pitch_px = gaps[int(0.25 * (len(gaps) - 1))] if gaps else pitch
    k = pitch_px / pitch  # photo pixels per point

    # 3c. a number or label OCR read as a line of its own goes onto its stem's baseline
    for f in flat:
        if lone(f):
            right = f["words"][0][0] + f["words"][0][2]
            near = [g for g in flat if g is not f and not lone(g) and abs(g["y"] - f["y"]) < 0.6 * pitch_px
                    and g["words"][0][0] - g["words"][0][2] > right]
            if near:
                f["y"] = min(near, key=lambda g: abs(g["y"] - f["y"]))["y"]

    # 4. the left margin down the page, from lines opening with a number or numeral
    cands = [(f["y"], f["words"][0][0] - f["words"][0][2])
             for f in flat if ANCHOR.match(f["words"][0][4])]
    if cands:
        keep = cands
        for _ in range(3):
            a, b = _fit([(y, x) for y, x in keep])
            nxt = [p for p in cands if abs(p[1] - (a + b * p[0])) <= 10 * k]
            if len(nxt) == len(keep) or not nxt:
                break
            keep = nxt
        a, b = _fit([(y, x) for y, x in keep])
    else:
        a, b = min(w[0] - w[2] for f in flat for w in f["words"]), 0.0

    # 5. into points
    y0 = min(f["y"] - f["hh"] for f in flat)
    out = []
    for f in sorted(flat, key=lambda f: f["y"]):
        yc = (f["y"] - y0) / k + top
        hh = f["hh"] / k
        for x, y, hw, _, t in f["words"]:
            margin = a + b * f["y"]
            xc = (x - margin) / k + qx
            out.append([round(xc - hw / k, 2), round(yc - hh, 2), round(xc + hw / k, 2), round(yc + hh, 2), t])
    return out


def page_slope(lines):
    """Median slope (dy/dx) of every OCR line of 4+ words."""
    lines = [_unwrap(l) for l in lines]
    slopes = [_fit([(_cx(w), _cy(w)) for w in l])[1] for l in lines if len(l) >= 4]
    return st.median(slopes) if slopes else 0.0


def straighten(year: str):
    """photo/pNNN.png rotated level by its measured tilt -> straight/pNNN.png. OCR
    reads a level page far better: on a tilted one it read a column of option
    labels as a line of its own and dropped some "(A)"s (2027 p022)."""
    from PIL import Image

    src = ROOT / "ocr" / year / "photo"
    dst = ROOT / "ocr" / year / "straight"
    dst.mkdir(parents=True, exist_ok=True)
    files = sorted(src.glob("p*.lines.json"))
    if not files:
        raise SystemExit(f"no lines.json under {src}: run ocr.ps1 -Lines -Dpi 72 on it first")
    for f in files:
        d = json.loads(f.read_text(encoding="utf-8-sig"))
        deg = math.degrees(math.atan(page_slope(d["lines"])))
        png = f.with_name(f.name.replace(".lines.json", ".png"))
        Image.open(png).convert("L").rotate(deg, resample=Image.BICUBIC, expand=True, fillcolor=255).save(dst / png.name)
    print(f"{year}: {len(files)} pages straightened -> {dst}; now run ocr.ps1 -Lines -Dpi 72 on it")


def run(year: str):
    src = ROOT / "ocr" / year / "straight"
    if not src.exists():
        src = ROOT / "ocr" / year / "photo"
    files = sorted(src.glob("p*.lines.json"))
    if not files:
        raise SystemExit(f"no {src}\\p*.lines.json: run ocr.ps1 -Lines -Dpi 72 there first")
    for f in files:
        d = json.loads(f.read_text(encoding="utf-8-sig"))
        img_h = max(w[3] for l in d["lines"] for w in _unwrap(l)) if d["lines"] else 0
        # the photo's own height is the reliable band reference
        png = f.with_name(f.name.replace(".lines.json", ".png"))
        if png.exists():
            from PIL import Image
            img_h = Image.open(png).size[1]
        words = normalise_page(d["lines"], img_h)
        dest = ROOT / "ocr" / year / f.name.replace(".lines.json", ".words.json")
        dest.write_text(json.dumps(words, ensure_ascii=False), encoding="utf-8")
    print(f"{year}: {len(files)} photographed pages -> {ROOT / 'ocr' / year}")


if __name__ == "__main__":
    if sys.argv[1] == "straighten":
        straighten(sys.argv[2])
    else:
        run(sys.argv[1])
