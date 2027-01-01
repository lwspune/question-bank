"""A student's pages, made ready to mark, and the grader's marks drawn on them.

  python -E -P scripts/grading/pages.py prepare grading-inbox/<id>
      scans/NN.* -> pages/NN.jpg (upright, PDFs split into pages, a photo of an
      open answer book split into its two pages, long side at most MAX_SIDE) +
      grid/NN.jpg (the same page under a labelled 0-100 grid to read mark
      positions off) + pages/pages.json. --turns=1,0,3 re-applies saved
      quarter-turns; --pages=N keeps the layout a saved grade of N pages was
      marked on (unsplit, for a sheet checked before 2026-12-28).
  python -E -P scripts/grading/pages.py resplit grading-inbox/<id>
      prepares again with two-page photos split, and moves every mark in
      grade.json and answer.json onto the page and spot it sat on.
  python -E -P scripts/grading/pages.py rotate grading-inbox/<id> <page> [left|right]
      turns one prepared page a quarter-turn, and moves its marks in grade.json.
  python -E -P scripts/grading/pages.py draw grading-inbox/<id>
      preview/marks.json (written by grading:preview) -> preview/NN.jpg.
  python -E -P scripts/grading/pages.py report grading-inbox/<id>
      preview/report.json + preview/NN.jpg -> preview/report.pdf (the summary,
      then the marked pages: what the student downloads).
  python -E -P scripts/grading/pages.py ink grading-inbox/<id>
      each prepared page's share of dark pixels, borders left out: grading:offline
      (OFFLINE.md) does not send a page under 0.1%, an empty scan.

Mark positions are percentages of the PREPARED page, so the grid, the drawing
and the report page all agree whatever the photo's size or rotation tag. Run
with -E -P, not -I: isolated mode hides PyMuPDF on this machine (GRADING.md).
Fonts come from C:/Windows/Fonts (Segoe UI, Segoe UI Symbol, and Nirmala UI for
Hindi), so grading runs on Windows. Ported from nda-tracker's scripts/grading/pages.py (2026-10-21).
"""
import html
import io
import json
import math
import re
import sys
from pathlib import Path

import fitz  # PyMuPDF
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

MAX_SIDE = 2000
PDF_DPI = 150
JPEG_QUALITY = 85
RED = (211, 47, 47)
GRID_MINOR = (0, 150, 255, 70)
GRID_MAJOR = (0, 110, 230, 150)
HAND_IN = re.compile(r'^\d{2}\.(jpg|jpeg|png|webp|pdf)$', re.IGNORECASE)


def fail(msg):
    print(f'Error: {msg}', file=sys.stderr)
    raise SystemExit(1)


def font(px):
    # PIL's built-in font has no Greek, minus sign or ≠, so "Δu ≠ 0" in a note
    # printed as empty boxes on the student's page. PIL cannot fall back from one
    # font to another per character, so use Segoe UI Symbol: the same Latin as
    # the report's Segoe UI, plus ⇒ and ∈, which Segoe UI itself lacks.
    size = max(10, int(px))
    for name in ('seguisym.ttf', 'segoeui.ttf'):
        if (FONT_DIR / name).exists():
            return ImageFont.truetype(str(FONT_DIR / name), size)
    return ImageFont.load_default(size=size)


def shrink(img):
    w, h = img.size
    scale = MAX_SIDE / max(w, h)
    if scale < 1:
        img = img.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
    return img


def source_images(path):
    """Yield (source label, PIL image) for one hand-in file."""
    if path.suffix.lower() == '.pdf':
        with fitz.open(path) as doc:
            for i, page in enumerate(doc, start=1):
                pix = page.get_pixmap(dpi=PDF_DPI)
                yield f'scans/{path.name}#{i}', Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    else:
        with Image.open(path) as img:
            yield f'scans/{path.name}', ImageOps.exif_transpose(img).convert('RGB')


def grid_copy(img):
    w, h = img.size
    layer = Image.new('RGBA', img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    f = font(min(w, h) * 0.022)
    for pct in range(5, 100, 5):
        major = pct % 10 == 0
        colour = GRID_MAJOR if major else GRID_MINOR
        width = 2 if major else 1
        x, y = w * pct / 100, h * pct / 100
        d.line([(x, 0), (x, h)], fill=colour, width=width)
        d.line([(0, y), (w, y)], fill=colour, width=width)
        if major:
            label = str(pct)
            for anchor, pos in (('mt', (x, 2)), ('mb', (x, h - 2)), ('lm', (2, y)), ('rm', (w - 2, y))):
                d.text(pos, label, fill=(0, 70, 200, 255), font=f, anchor=anchor,
                       stroke_width=3, stroke_fill=(255, 255, 255, 230))
    return Image.alpha_composite(img.convert('RGBA'), layer).convert('RGB')


# ── Two-page spreads ───────────────────────────────────────────────────────
# A phone photo of an open answer book holds two pages (9 of 14 photos on the
# first nda-tracker written test, 2026-12-28): marks drawn on it crowd into half
# the width and the grader reads each page at half the detail. prepare() splits
# such a photo into its two pages. The cut is the top-to-bottom path through
# the gap between the two pages' writing that crosses the least ink (the fold
# itself is not reliable on a curved page: shadows, bends, glare), so a cut can
# never slice an answer. Each page is then straightened by its ruled lines and
# the desk trimmed off. Only split pages are straightened or trimmed: a single
# page stays exactly as before, so saved marks on it never move.

SPREAD_ASPECT = 1.15    # a photo wider than this could be two pages
DETECT_SIDE = 700       # detection works on a copy this size
RULES_MIN = 0.3         # horizontal-rule score each half needs (spreads measured 0.35-0.59)
RULES_OVER_VERTICAL = -0.15  # rules must run across, not up and down (spreads >= -0.04, sideways pages <= -0.30)
SEAM_INK_MAX = 40       # the cut may brush this much ink at detection size (measured 0-10)
SEAM_GAP_MAX = 0.05     # ink share within 2% either side of the cut: the gap between two pages (spreads 0.013-0.034; a sideways page that passes the rules 0.074+)
SEAM_SAMPLES = 121
SEAM_STEP_COST = 0.08  # a sideways step costs this, so the cut runs straight unless writing forces a bend
PAPER = (250, 250, 250)


def _small_gray(img):
    im = img.convert('L')
    im.thumbnail((DETECT_SIDE, DETECT_SIDE))
    return im


def rule_score(im, x0, x1):
    """How strongly printed horizontal rules repeat down columns x0:x1, 0 to 1:
    the autocorrelation peak of the median row profile (the median, so
    handwriting hardly counts), at the best of a few small tilts (a page photographed
    a few degrees askew blurs its rules otherwise)."""
    return max(_rule_score(im.rotate(a, resample=Image.BILINEAR, fillcolor=255), x0, x1) for a in (-4, -2, 0, 2, 4))


def _rule_score(im, x0, x1):
    g = np.asarray(im, dtype=np.float32)
    bg = np.asarray(im.filter(ImageFilter.BoxBlur(8)), dtype=np.float32)
    d = np.clip(bg - g, 0, 40)[:, x0:x1]
    if d.shape[0] < 80 or d.shape[1] < 5:
        return 0.0
    p = np.median(d, axis=1)
    p = p - p.mean()
    ac = np.correlate(p, p, 'full')[len(p) - 1:]
    if ac[0] <= 1e-6:
        return 0.0
    return float((ac[6:60] / ac[0]).max())


def find_seam(im):
    """(path, ink, gap): for each row of the small image, the column of the cut
    between the two pages; how much ink the cut crosses; and the ink share in a
    band 2% either side of it (two pages leave an empty gap, one page does not)."""
    g = np.asarray(im, dtype=np.float32)
    h, w = g.shape
    bg = np.asarray(im.filter(ImageFilter.BoxBlur(12)), dtype=np.float32)
    raw = ((bg - g) > 28).astype(np.float32)
    ink = Image.fromarray((raw * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))
    ink = np.asarray(ink, dtype=np.float32) / 255  # thickened, so the cut keeps clear of strokes
    lo, hi = int(w * .36), int(w * .64)
    xs = np.arange(lo, hi)
    cost = ink[:, lo:hi] + ((xs - w / 2) / (w * .14)) ** 2 * 0.02  # a gentle pull to the middle
    acc = cost.copy()
    back = np.zeros(acc.shape, dtype=np.int8)
    for y in range(1, h):
        prev = acc[y - 1]
        cand = np.stack([np.r_[np.inf, prev[:-1]] + SEAM_STEP_COST, prev, np.r_[prev[1:], np.inf] + SEAM_STEP_COST])
        k = cand.argmin(axis=0)
        acc[y] += cand[k, np.arange(len(prev))]
        back[y] = k - 1
    x = int(acc[-1].argmin())
    path = np.zeros(h, dtype=np.int64)
    for y in range(h - 1, -1, -1):
        path[y] = x
        if y:
            x += int(back[y, x])
    path += lo
    r = max(1, int(w * .02))
    gap = float(np.mean([raw[y, max(0, path[y] - r):path[y] + r].mean() for y in range(h)]))
    return path, float(ink[np.arange(h), path].sum()), gap


def detect_spread(img):
    """The seam as [[row fraction, column fraction], ...] when img is a photo of
    two pages side by side, else None."""
    if img.width <= img.height * SPREAD_ASPECT:
        return None
    im = _small_gray(img)
    w = im.width
    across = min(rule_score(im, int(w * .08), int(w * .38)), rule_score(im, int(w * .62), int(w * .92)))
    turned = im.rotate(90, expand=True)
    down = rule_score(turned, int(turned.width * .1), int(turned.width * .9))
    if across < RULES_MIN or across - down < RULES_OVER_VERTICAL:
        return None
    path, crossed, gap = find_seam(im)
    if crossed > SEAM_INK_MAX or gap > SEAM_GAP_MAX:
        return None
    h = len(path)
    rows = [round(i * (h - 1) / (SEAM_SAMPLES - 1)) for i in range(SEAM_SAMPLES)]
    return [[round(y / (h - 1), 4), round((int(path[y]) + 0.5) / w, 4)] for y in rows]


def seam_at(seam, v):
    """The seam's column fraction at row fraction v."""
    for (v0, u0), (v1, u1) in zip(seam, seam[1:]):
        if v <= v1:
            return u0 if v1 == v0 else u0 + (u1 - u0) * (max(v, v0) - v0) / (v1 - v0)
    return seam[-1][1]


def page_tilt(img):
    """Degrees (PIL rotate sense) that make a page's ruled lines level, or 0 when
    no angle clearly beats leaving it as it is."""
    im = _small_gray(img)
    w, h = im.size
    def sharp(ang):
        r = np.asarray(im.rotate(ang, resample=Image.BILINEAR, fillcolor=255), dtype=np.float32)
        p = r[int(h * .1):int(h * .9), int(w * .15):int(w * .85)].mean(axis=1)
        p = p - np.convolve(p, np.ones(21) / 21, 'same')
        return float((p ** 2).mean())
    level = sharp(0)
    best = max(((sharp(a), a) for a in np.arange(-6, 6.01, 0.25)), key=lambda t: t[0])
    if abs(best[1]) < 0.5 or best[0] < level * 1.15:
        return 0.0
    return float(best[1])


def paper_box(img):
    """[left, top, right, bottom] fractions of img with the desk round the paper
    trimmed off (at most 15% a side)."""
    im = _small_gray(img)
    g = np.asarray(im, dtype=np.float32)
    h, w = g.shape
    paper = float(np.median(g[int(h * .2):int(h * .8), int(w * .2):int(w * .8)]))
    cols, rows = g.mean(axis=0), g.mean(axis=1)
    def edge(means, n, step):
        i = 0 if step > 0 else n - 1
        for _ in range(int(n * .15)):
            if means[i] >= paper * 0.72:
                break
            i += step
        return i
    l, r = edge(cols, w, 1), edge(cols, w, -1) + 1
    t, b = edge(rows, h, 1), edge(rows, h, -1) + 1
    return [round(l / w, 4), round(t / h, 4), round(r / w, 4), round(b / h, 4)]


def split_page(img, seam, part):
    """One page of a spread, with the geometry that maps a point of the photo onto it."""
    W, H = img.size
    us = [u for _, u in seam]
    u0, u1 = (0.0, min(1.0, max(us) + 0.004)) if part == 'left' else (max(0.0, min(us) - 0.004), 1.0)
    x0, x1 = round(u0 * W), round(u1 * W)
    half = img.crop((x0, 0, x1, H)).convert('RGB')
    line = [(u * W - x0, v * H) for v, u in seam]
    other = line + ([(half.width, H), (half.width, 0)] if part == 'left' else [(0, H), (0, 0)])
    mask = Image.new('L', half.size, 0)
    ImageDraw.Draw(mask).polygon(other, fill=255)
    half.paste(PAPER, (0, 0, half.width, half.height), mask)  # the other page's side of the cut
    angle = page_tilt(half)
    if angle:
        half = half.rotate(angle, resample=Image.BICUBIC, expand=True, fillcolor=PAPER)
    box = paper_box(half)
    rw, rh = half.size
    half = half.crop((round(box[0] * rw), round(box[1] * rh), round(box[2] * rw), round(box[3] * rh)))
    geom = {'part': part, 'source': [W, H], 'box': [round(u0, 4), round(u1, 4)], 'angle': angle,
            'rotated': [rw, rh], 'crop': box, 'seam': seam}
    return half, geom


def to_split_page(geom, u, v):
    """A point of the photo (fractions of its width and height) as percent of the split page."""
    W, H = geom['source']
    u0, u1 = geom['box']
    bw, bh = (u1 - u0) * W, H
    dx, dy = u * W - u0 * W - bw / 2, v * H - bh / 2
    a = math.radians(geom['angle'])
    c, s = math.cos(a), math.sin(a)
    rw, rh = geom['rotated']
    xr, yr = rw / 2 + dx * c + dy * s, rh / 2 - dx * s + dy * c
    l, t, r, b = geom['crop']
    return 100 * (xr - l * rw) / ((r - l) * rw), 100 * (yr - t * rh) / ((b - t) * rh)


def parse_turns(arg, count):
    """--turns=1,0,3: each page's quarter-turns clockwise, as a commit saved them."""
    try:
        turns = [int(t) for t in arg.split(',')]
    except ValueError:
        fail(f'--turns must be whole numbers, not {arg!r}')
    if len(turns) != count:
        fail(f'--turns has {len(turns)} value(s) but the scans make {count} page(s)')
    if any(t not in (0, 1, 2, 3) for t in turns):
        fail('each turn must be 0, 1, 2 or 3')
    return turns


def _hand_ins(inbox):
    files = sorted(p for p in (inbox / 'scans').glob('*') if HAND_IN.match(p.name))
    if not files:
        fail(f'no hand-in files in {inbox / "scans"}')
    return files


def plan_layout(inbox, pages_arg=None):
    """[(source, seam or None)] in order, one entry per scan image. With
    pages_arg (a saved grade's page count) the layout that gives that many pages:
    split, or as photographed when the grade was marked before spreads were split."""
    found = [(source, detect_spread(img)) for f in _hand_ins(inbox) for source, img in source_images(f)]
    if pages_arg is None:
        return found
    want = int(pages_arg)
    if sum(2 if s else 1 for _, s in found) == want:
        return found
    if len(found) == want:
        return [(source, None) for source, _ in found]
    fail(f'--pages={want} matches neither the split pages ({sum(2 if s else 1 for _, s in found)}) nor the photos ({len(found)})')


def prepare(inbox, turns_arg=None, pages_arg=None, turns_list=None):
    """turns_arg re-applies the quarter-turns a grader made before (a regrade
    pulls the scans again; the saved marks are on the turned pages)."""
    inbox = Path(inbox)
    layout = plan_layout(inbox, pages_arg)
    count = sum(2 if seam else 1 for _, seam in layout)
    turns = parse_turns(turns_arg, count) if turns_arg else (turns_list or [0] * count)
    seams = dict(layout)
    (inbox / 'pages').mkdir(exist_ok=True)
    (inbox / 'grid').mkdir(exist_ok=True)
    for old in (inbox / 'pages').glob('[0-9][0-9].jpg'):
        old.unlink()
    for old in (inbox / 'grid').glob('[0-9][0-9].jpg'):
        old.unlink()
    info = []
    for f in _hand_ins(inbox):
        for source, img in source_images(f):
            seam = seams.get(source)
            parts = [split_page(img, seam, part) for part in ('left', 'right')] if seam else [(img, None)]
            for page_img, geom in parts:
                page_img = shrink(page_img)
                k = turns[len(info)]
                if k:
                    page_img = page_img.rotate(-90 * k, expand=True)
                n = len(info) + 1
                name = f'{n:02d}.jpg'
                page_img.save(inbox / 'pages' / name, quality=JPEG_QUALITY)
                grid_copy(page_img).save(inbox / 'grid' / name, quality=JPEG_QUALITY)
                entry = {'page': n, 'source': source, 'width': page_img.width, 'height': page_img.height, 'turns': k}
                if geom:
                    entry['part'] = geom['part']
                    entry['split'] = geom
                info.append(entry)
    (inbox / 'pages' / 'pages.json').write_text(json.dumps(info, indent=2) + '\n', encoding='utf-8')
    return [{k: v for k, v in e.items() if k != 'split'} for e in info]


def resplit(inbox):
    """Prepare the pages again, splitting two-page photos, and move every mark
    in grade.json and answer.json from the photo it was placed on to the page
    and spot it now sits on. For sheets graded before spreads were split."""
    inbox = Path(inbox)
    meta_path = inbox / 'pages' / 'pages.json'
    old = json.loads(meta_path.read_text(encoding='utf-8'))
    layout = plan_layout(inbox)
    new_sources = [s for s, seam in layout for _ in ((0, 1) if seam else (0,))]
    if [e['source'] for e in old] == new_sources:
        return {'before': len(old), 'after': len(old), 'moved': 0}
    if any(e.get('part') for e in old):
        fail('these pages were already split by another layout; regrade instead')
    old_turns = {e['source']: e.get('turns', 0) for e in old}
    turns_list = [0 if seam else old_turns.get(s, 0) for s, seam in layout for _ in ((0, 1) if seam else (0,))]
    new = prepare(inbox, turns_list=turns_list)
    full = json.loads(meta_path.read_text(encoding='utf-8'))
    pages_of = {}
    for e in full:
        pages_of.setdefault(e['source'], []).append(e)

    def untwist(x, y, k):
        for _ in range(k):  # undo a clockwise quarter-turn: turn left, (x, y) -> (y, 100 - x)
            x, y = y, 100 - x
        return x, y

    def clamp(v):
        return round(min(100.0, max(0.0, v)), 2)

    def move(m):
        e = old[m['page'] - 1]
        targets = pages_of[e['source']]
        if len(targets) == 1:
            m['page'] = targets[0]['page']
            return False
        k = e.get('turns', 0)
        u, v = (c / 100 for c in untwist(m['x'], m['y'], k))
        t = targets[0] if u < seam_at(targets[0]['split']['seam'], v) else targets[1]
        g = t['split']
        m['page'] = t['page']
        m['x'], m['y'] = (clamp(c) for c in to_split_page(g, u, v))
        if m.get('to'):
            tu, tv = (c / 100 for c in untwist(m['to']['x'], m['to']['y'], k))
            m['to'] = dict(zip(('x', 'y'), (clamp(c) for c in to_split_page(g, tu, tv))))
        if m.get('w') is not None and m.get('h') is not None:
            w, h = (m['h'], m['w']) if k % 2 else (m['w'], m['h'])
            W, H = g['source']
            l, _, r, _ = g['crop']
            _, tp, _, bt = g['crop']
            m['w'] = round(w * W / ((r - l) * g['rotated'][0]), 2)
            m['h'] = round(h * H / ((bt - tp) * g['rotated'][1]), 2)
        return True

    moved = 0
    for name in ('grade.json', 'answer.json'):
        path = inbox / name
        if not path.exists():
            continue
        data = json.loads(path.read_text(encoding='utf-8'))
        for m in data.get('marks') or []:
            if isinstance(m.get('page'), int) and 1 <= m['page'] <= len(old) and move(m) and name == 'grade.json':
                moved += 1
        path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    return {'before': len(old), 'after': len(new), 'moved': moved}


def rotate(inbox, page, direction='left'):
    """Turn one prepared page a quarter-turn and move its marks with it.

    prepare() turns a photo upright only when it carries a rotation tag; a
    phone photo without one stays sideways. Run this before marking that page
    (or after: the marks in grade.json are moved too). Then preview again."""
    inbox = Path(inbox)
    if not inbox.is_dir():
        inbox = Path('grading-inbox') / inbox.name
    if direction not in ('left', 'right'):
        fail(f'direction must be left or right, not {direction!r}')
    n = int(page)
    name = f'{n:02d}.jpg'
    if not (inbox / 'pages' / name).exists():
        fail(f'no page {n} in {inbox / "pages"}')

    with Image.open(inbox / 'pages' / name) as src:
        img = src.convert('RGB').rotate(90 if direction == 'left' else -90, expand=True)
    img.save(inbox / 'pages' / name, quality=JPEG_QUALITY)
    (inbox / 'grid').mkdir(exist_ok=True)
    grid_copy(img).save(inbox / 'grid' / name, quality=JPEG_QUALITY)

    meta_path = inbox / 'pages' / 'pages.json'
    meta = json.loads(meta_path.read_text(encoding='utf-8'))
    for entry in meta:
        if entry['page'] == n:
            entry['width'], entry['height'] = img.size
            # Quarter-turns clockwise, saved at commit so a regrade can turn it again.
            entry['turns'] = (entry.get('turns', 0) + (3 if direction == 'left' else 1)) % 4
    meta_path.write_text(json.dumps(meta, indent=2) + '\n', encoding='utf-8')

    # Turning left, the right edge becomes the top: (x, y) -> (y, 100 - x).
    def turn(x, y):
        return (y, 100 - x) if direction == 'left' else (100 - y, x)

    grade_path = inbox / 'grade.json'
    moved = 0
    if grade_path.exists():
        grade = json.loads(grade_path.read_text(encoding='utf-8'))
        for m in grade.get('marks', []):
            if m.get('page') != n:
                continue
            m['x'], m['y'] = (round(v, 2) for v in turn(m['x'], m['y']))
            if 'w' in m and 'h' in m:
                m['w'], m['h'] = m['h'], m['w']
            if m.get('to'):
                m['to'] = dict(zip(('x', 'y'), (round(v, 2) for v in turn(m['to']['x'], m['to']['y']))))
            moved += 1
        grade_path.write_text(json.dumps(grade, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    return {'page': n, 'width': img.width, 'height': img.height, 'marksMoved': moved}


# ── Drawing ────────────────────────────────────────────────────────────────

def note_image(text, px, max_w):
    """A note's text, set by MuPDF and wrapped to max_w pixels: red on clear.

    Notes are set by MuPDF, as the report is, not by Pillow: Pillow here has no
    text shaper (raqm), so a Hindi note came out with its joined letters split
    (क्ष as क्‌ष). MuPDF shapes it, in Nirmala UI (see esc), and falls back to its
    own Noto Sans Math for any symbol Segoe UI lacks. At 72 dpi a point is a pixel.
    """
    css = font_faces() + (f'body {{ font-family: Body, Sym, sans-serif; font-size: {px}pt; '
                          f'line-height: 1.25; color: rgb{RED}; margin: 0; }} p {{ margin: 0; }}'
                          '.hi { font-family: Hindi; }')
    story = fitz.Story(html=f'<p>{esc(text)}</p>', user_css=css, archive=font_archive())
    filled = fitz.Rect(story.place(fitz.Rect(0, 0, max_w, 100000))[1])
    rect = fitz.Rect(0, 0, max_w, filled.y1 + px)
    buf = io.BytesIO()
    writer = fitz.DocumentWriter(buf)
    story.draw(writer.begin_page(rect))
    writer.end_page()
    writer.close()
    pix = fitz.open('pdf', buf.getvalue())[0].get_pixmap(dpi=72, alpha=True)
    img = Image.frombytes('RGBA', (pix.width, pix.height), pix.samples)
    return img.crop(img.getbbox() or (0, 0, 1, 1))


def draw_mark(img, d, m, w, h):
    unit = w * 0.03                       # size of a tick/cross, by page width
    pen = max(3, round(w * 0.004))
    x, y = w * m['x'] / 100, h * m['y'] / 100
    kind = m['kind']
    if kind == 'tick':
        d.line([(x - unit * 0.5, y), (x - unit * 0.1, y + unit * 0.45), (x + unit * 0.6, y - unit * 0.55)],
               fill=RED, width=pen, joint='curve')
    elif kind == 'cross':
        r = unit * 0.45
        d.line([(x - r, y - r), (x + r, y + r)], fill=RED, width=pen)
        d.line([(x - r, y + r), (x + r, y - r)], fill=RED, width=pen)
    elif kind == 'circle':
        rx, ry = w * m['w'] / 200, h * m['h'] / 200
        d.ellipse([x - rx, y - ry, x + rx, y + ry], outline=RED, width=pen)
    elif kind == 'score':
        f = font(w * 0.032)
        text = m['text']
        l, t, r, b = d.textbbox((x, y), text, font=f, anchor='mm')
        pad = w * 0.012
        d.ellipse([l - pad * 1.6, t - pad, r + pad * 1.6, b + pad], outline=RED, width=pen)
        d.text((x, y), text, fill=RED, font=f, anchor='mm')
    elif kind == 'note':
        margin = w * 0.02
        max_w = max(w * 0.3, w - x - margin)
        text = note_image(m['text'], max(10, int(w * 0.024)), min(max_w, w - 2 * margin))
        block_w, block_h = text.size
        left = min(x, w - margin - block_w)      # pull left rather than run off the page
        top = min(max(y - block_h / 2, margin), h - margin - block_h)
        if m.get('toX') is not None:
            tx, ty = w * m['toX'] / 100, h * m['toY'] / 100
            sx = left if tx < left else left + block_w if tx > left + block_w else tx
            sy = top + block_h / 2
            d.line([(sx, sy), (tx, ty)], fill=RED, width=max(2, pen - 1))
            dot = pen * 1.2
            d.ellipse([tx - dot, ty - dot, tx + dot, ty + dot], fill=RED)
        # A white halo under the red, so a note stays readable over writing.
        at = (round(left), round(top))
        halo = text.getchannel('A').filter(ImageFilter.MaxFilter(2 * max(2, pen - 1) + 1))
        img.paste((255, 255, 255), at, halo)
        img.paste(text, at, text)
    else:
        fail(f'unknown mark kind {kind!r}')


def draw(inbox):
    inbox = Path(inbox)
    payload = json.loads((inbox / 'preview' / 'marks.json').read_text(encoding='utf-8'))
    count = payload['pageCount']
    missing = [n for n in range(1, count + 1) if not (inbox / 'pages' / f'{n:02d}.jpg').exists()]
    if missing:
        fail(f'pages {missing} were not prepared; run grading:pull again')
    out = []
    for n in range(1, count + 1):
        with Image.open(inbox / 'pages' / f'{n:02d}.jpg') as src:
            img = src.convert('RGB')
        d = ImageDraw.Draw(img)
        for m in payload['marks']:
            if m['page'] == n:
                draw_mark(img, d, m, img.width, img.height)
        name = inbox / 'preview' / f'{n:02d}.jpg'
        img.save(name, quality=JPEG_QUALITY)
        out.append(str(name))
    return out


# ── The report PDF ─────────────────────────────────────────────────────────
# Summary page(s) laid out from preview/report.json (every number in it comes
# from buildPaperReport in src/lib/assignments/paperReport.js, the same builder
# the app uses), then the marked pages exactly as previewed.

FONT_DIR = Path('C:/Windows/Fonts')
MAX_SUMMARY_PAGES = 15      # a summary past this is MuPDF looping, not a long report
PDF_PAGE_SIDE = 1400        # marked pages are shrunk for the PDF ...
PDF_JPEG_QUALITY = 72       # ... to keep it small enough to email
# PYQ Vault's brand tokens (globals.css): navy text, royal-blue accent.
INK, INK_2, ACCENT, RULE, CARD = '#0F1D4A', '#4B5675', '#1D4ED8', '#E3E8F2', '#EEF3FF'


# A run of Devanagari (words, the spaces between them, ।), for the Hindi face.
HINDI_RUN = re.compile('[\u0900-\u097F\uA8E0-\uA8FF]+(?:[\\s\u200c\u200d]+[\u0900-\u097F\uA8E0-\uA8FF]+)*')


def esc(v):
    # MuPDF does not move down a font-family list for a missing glyph: it falls
    # back to its own Noto Serif. So every Devanagari run names its face itself.
    text = html.escape('' if v is None else str(v))
    return HINDI_RUN.sub(lambda m: f'<span class="hi">{m.group(0)}</span>', text)


def fmt(n):
    n = float(n)
    return str(int(n)) if n.is_integer() else f'{n:g}'


def font_faces():
    # Nirmala UI carries Devanagari: a sheet written in Hindi is marked in Hindi
    # (GRADING.md), and Segoe UI has none of it.
    if not (FONT_DIR / 'segoeui.ttf').exists():
        return ''
    return ('@font-face {font-family: Body; src: url(segoeui.ttf);}'
            '@font-face {font-family: Body; src: url(segoeuib.ttf); font-weight: bold;}'
            '@font-face {font-family: Hindi; src: url(Nirmala.ttc);}'
            '@font-face {font-family: Sym; src: url(seguisym.ttf);}')


def font_archive():
    return fitz.Archive(str(FONT_DIR)) if FONT_DIR.exists() else None


def report_css():
    return font_faces() + f"""
      body {{ font-family: Body, Sym, sans-serif; font-size: 10pt; color: {INK}; }}
      .hi {{ font-family: Hindi; }}
      h1 {{ font-size: 17pt; margin: 0; }}
      h2 {{ font-size: 12pt; margin: 16pt 0 5pt 0; padding-bottom: 2pt; border-bottom: 1pt solid {RULE}; }}
      h3 {{ font-size: 10.5pt; margin: 10pt 0 3pt 0; }}
      p {{ margin: 2pt 0; }}
      .muted {{ color: {INK_2}; }}
      .big {{ font-size: 26pt; font-weight: bold; }}
      .pct {{ font-size: 14pt; font-weight: bold; color: {INK_2}; }}
      table {{ border-collapse: collapse; }}
      td, th {{ padding: 3pt 4pt; vertical-align: top; text-align: left; }}
      th {{ color: {INK_2}; font-weight: normal; font-size: 9pt; border-bottom: 1pt solid {RULE}; }}
      .rows td {{ border-bottom: 0.5pt solid {RULE}; }}
      .num {{ text-align: right; white-space: nowrap; }}
      .card {{ margin: 0 0 7pt 0; padding: 5pt 7pt; border-left: 2.5pt solid {ACCENT}; background-color: {CARD}; }}
    """


# MuPDF's HTML engine honours column widths in points, not percent (a percent
# width collapses the column), so every width below is points of the 515pt
# text width of an A4 page with 40pt margins, LESS each cell's 8pt of padding
# (a width is the content box; padding is added on top), LESS about 12pt of
# slack: MuPDF spends a little more than that sum, and a table budgeted to the
# exact width ran past the margin and cut off the end of the longest line.
BAR_PT = 160


def bar_cell(marks, widest):
    width = max(4, round(BAR_PT * marks / widest)) if widest else 0
    return (f'<table style="width:{width}pt"><tr>'
            f'<td style="background-color:{ACCENT}; padding:0; height:7pt;"></td></tr></table>')


STRONG, OK, WEAK = '#15803D', '#B45309', '#B91C1C'


def strength_bar(pct):
    colour = STRONG if pct >= 75 else OK if pct >= 50 else WEAK
    width = max(3, round(BAR_PT * pct / 100))
    rest = BAR_PT - width
    cells = f'<td style="width:{width}pt; background-color:{colour}; padding:0; height:7pt;"></td>'
    if rest > 0:
        cells += f'<td style="width:{rest}pt; background-color:{RULE}; padding:0; height:7pt;"></td>'
    return f'<table style="width:{BAR_PT}pt"><tr>{cells}</tr></table>'


def report_html(d):
    r = d['report']
    c = r['counts']
    out = [
        f'<h1>{esc(d["title"])}</h1>',
        f'<p class="muted">PYQ Vault &#183; checked {esc(d["gradedOn"])}</p>',
        '<table style="margin-top:10pt"><tr>',
        f'<td style="width:200pt"><span class="big">{fmt(r["total"])} / {fmt(r["max"])}</span>'
        f' <span class="pct">{r["pct"]}%</span></td>',
        f'<td class="muted" style="width:283pt">Of the questions you answered: full marks {c["full"]} &#183; '
        f'part marks {c["partial"]} &#183; no marks {c["zero"]}</td>',
        '</tr></table>',
    ]
    p = r['potential']
    if p['avoidable'] > 0:
        out.append(f'<p style="margin-top:6pt">Fix the slips in {esc(", ".join(p["questions"]))} and this is '
                   f'<b>{fmt(p["marks"])} / {fmt(r["max"])} ({p["pct"]}%)</b>: {fmt(p["avoidable"])} '
                   f'mark{"" if p["avoidable"] == 1 else "s"} you already knew how to get.</p>')

    if d.get('chapters'):
        # Chapter-wise strength (2026-12-28): the bar is the share of the
        # chapter's counted marks won, so a full bar is 100%; weakest first.
        out.append('<h2>Chapter-wise strength</h2><table class="rows">')
        out.append(f'<tr><th style="width:170pt">Chapter</th><th style="width:{BAR_PT}pt"></th>'
                   '<th class="num" style="width:55pt">Marks</th><th class="num" style="width:40pt"></th></tr>')
        for ch in d['chapters']:
            n = ch['questions']
            out.append(f'<tr><td>{esc(ch["chapter"])} <span class="muted">({n} question{"" if n == 1 else "s"})</span></td><td>{strength_bar(ch["pct"])}</td>'
                       f'<td class="num">{fmt(ch["awarded"])} / {fmt(ch["max"])}</td>'
                       f'<td class="num"><b>{ch["pct"]}%</b></td></tr>')
        out.append('</table>')
        left = d.get('chaptersLeftOut') or 0
        blank = f' {fmt(left)} mark{"" if left == 1 else "s"} on questions left blank {"is" if left == 1 else "are"} not in these bars.' if left else ''
        out.append(f'<p class="muted">Green 75% and over, amber 50 to 74%, red under 50%.{blank}</p>')

    if r['lost']:
        widest = max(l['marks'] for l in r['lost'])
        out.append('<h2>Where your marks went</h2><table class="rows">')
        out.append(f'<tr><th style="width:130pt">Why</th><th style="width:{BAR_PT}pt"></th>'
                   '<th class="num" style="width:45pt">Marks</th><th style="width:136pt">Questions</th></tr>')
        for l in r['lost']:
            out.append(f'<tr><td>{esc(l["label"])}</td><td>{bar_cell(l["marks"], widest)}</td>'
                       f'<td class="num">&#8722;{fmt(l["marks"])}</td><td class="muted">{esc(", ".join(l["questions"]))}</td></tr>')
        out.append('</table>')

    if r['focus']:
        out.append('<h2>What to focus on</h2>')
        for f in r['focus']:
            out.append(f'<div class="card"><b>{esc(f["heading"])}</b> '
                       f'<span class="muted">({esc(f["label"])}, &#8722;{fmt(f["lost"])})</span>'
                       + (f'<br/>{esc(f["missing"])}' if f.get('missing') else '') + '</div>')
    if r['smallerFixes']:
        out.append('<h3>Smaller fixes</h3><table class="rows">')
        for f in r['smallerFixes']:
            out.append(f'<tr><td style="width:130pt"><b>{esc(f["heading"])}</b></td>'
                       f'<td style="width:298pt">{esc(f["advice"])} <span class="muted">{esc(", ".join(f["questions"]))}</span></td>'
                       f'<td class="num" style="width:45pt">&#8722;{fmt(f["marks"])}</td></tr>')
        out.append('</table>')

    # One table per row, not one long table: MuPDF carries a long table over a
    # page break wrongly at some row positions (the next page repeats the rows
    # after a blank page, for ever). A one-row table never needs carrying over.
    q_w, marks_w, note_w = 40, 55, 384
    out.append('<h2>Question by question</h2>')
    out.append(f'<table class="rows"><tr><th style="width:{q_w}pt">Q</th><th class="num" style="width:{marks_w}pt">Marks</th>'
               f'<th style="width:{note_w}pt">What was missing</th></tr></table>')
    for g in d['grades']:
        got = f'{fmt(g["awarded"])} / {fmt(g["maxMarks"])}' if g['outcome'] == 'scored' else f'&#8212; / {fmt(g["maxMarks"])}'
        if g['outcome'] == 'not_attempted':
            note = 'Not attempted'
        elif g['outcome'] == 'not_counted':
            note = f'Not counted. {g.get("missing") or ""}'.strip()
        else:
            note = g.get('missing') or ''
        out.append(f'<table class="rows"><tr><td style="width:{q_w}pt">{esc(g["label"])}</td>'
                   f'<td class="num" style="width:{marks_w}pt">{got}</td><td style="width:{note_w}pt">{esc(note)}</td></tr></table>')

    out.append(f'<h2>What went well</h2><p>{esc(d["wentWell"])}</p>')
    out.append(f'<h2>What to work on next</h2><p>{esc(d["nextSteps"])}</p>')
    out.append(f'<p class="muted" style="margin-top:12pt">Your {d["pageCount"]} marked '
               f'page{"" if d["pageCount"] == 1 else "s"} follow.</p>')
    return '\n'.join(out)


def report(inbox):
    inbox = Path(inbox)
    prev = inbox / 'preview'
    d = json.loads((prev / 'report.json').read_text(encoding='utf-8'))
    count = d['pageCount']
    missing = [n for n in range(1, count + 1) if not (prev / f'{n:02d}.jpg').exists()]
    if missing:
        fail(f'marked pages {missing} are missing; run grading:preview again')

    path = prev / 'report.pdf'
    story = fitz.Story(html=report_html(d), user_css=report_css(), archive=font_archive())
    a4 = fitz.paper_rect('a4')
    where = a4 + (40, 40, -40, -40)
    summary = io.BytesIO()
    writer = fitz.DocumentWriter(summary)
    more, placed = 1, 0
    while more:
        if placed == MAX_SUMMARY_PAGES:
            fail(f'the report summary ran past {MAX_SUMMARY_PAGES} pages: MuPDF is likely repeating a table '
                 'across a page break. Shorten the longest "missing" texts and preview again.')
        placed += 1
        dev = writer.begin_page(a4)
        more, _ = story.place(where)
        story.draw(dev)
        writer.end_page()
    writer.close()

    doc = fitz.open('pdf', summary.getvalue())
    for n in range(1, count + 1):
        with Image.open(prev / f'{n:02d}.jpg') as src:
            img = src.convert('RGB')
        img.thumbnail((PDF_PAGE_SIDE, PDF_PAGE_SIDE), Image.LANCZOS)
        buf = io.BytesIO()
        img.save(buf, format='JPEG', quality=PDF_JPEG_QUALITY)
        # A4 width, the page's own aspect: no white bands, nothing cropped.
        page = doc.new_page(width=a4.width, height=a4.width * img.height / img.width)
        page.insert_image(page.rect, stream=buf.getvalue())
    # Embed only the characters used: the whole of Segoe UI is ~1.9 MB, ten
    # times the marked pages themselves.
    doc.subset_fonts()
    doc.save(str(path), garbage=3, deflate=True)
    doc.close()
    return str(path)


INK_DARK = 140      # grey level below which a pixel counts as ink
INK_BORDER = 0.04   # scanner edges and shadows left out, per side


def ink(inbox):
    """[{page, ink}] for pages/NN.jpg: the share of dark pixels. Ruled paper alone
    measures far above grading:offline's 0.1% blank line: on the first test the
    faintest answer page measured 2.2%, and a one-line answer on ruled paper 3.5%."""
    inbox = Path(inbox)
    out = []
    for path in sorted((inbox / 'pages').glob('[0-9][0-9].jpg')):
        with Image.open(path) as src:
            img = src.convert('L')
        w, h = img.size
        m = int(min(w, h) * INK_BORDER)
        hist = img.crop((m, m, w - m, h - m)).histogram()
        total = sum(hist) or 1
        out.append({'page': int(path.stem), 'ink': round(sum(hist[:INK_DARK]) / total, 5)})
    return out


if __name__ == '__main__':
    commands = {'prepare': prepare, 'draw': draw, 'report': report, 'ink': ink, 'resplit': resplit}
    args = sys.argv[1:]
    if len(args) in (3, 4) and args[0] == 'rotate':
        print(json.dumps(rotate(*args[1:])))
    elif len(args) >= 2 and args[0] == 'prepare' and all(a.startswith(('--turns=', '--pages=')) for a in args[2:]):
        opts = dict(a[2:].split('=', 1) for a in args[2:])
        print(json.dumps(prepare(args[1], opts.get('turns'), opts.get('pages'))))
    elif len(args) != 2 or args[0] not in commands:
        fail('usage: pages.py prepare|draw|report|ink|resplit <inbox folder>  (prepare also takes --turns=1,0,3 and --pages=N)\n'
             '       pages.py rotate <inbox folder or submission id> <page> [left|right]')
    else:
        print(json.dumps(commands[args[0]](args[1])))
