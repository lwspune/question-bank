"""Crop every figure a Karnataka SSLC transcription names.

    py scripts/kseab-sslc/crop.py <paperId> --sheet=<png path outside the repo> [--pad=0.01]

Reads scripts/kseab-sslc/data/<paperId>.questions.json; for each question with a
`figure` {page, region: [left, top, right, bottom] as page fractions}, renders
that page of the source scan at 220 dpi and writes
scripts/kseab-sslc/figures/<paperId>/<ref>.png. Also writes every crop on one sheet
with its ref (--sheet, e.g. into the session scratchpad): LOOK at it every
time. No line of question or option text may show beside the figure, and no
label may be clipped. A reader's mark inside the box goes in the figure's
`mask` (boxes as page fractions), painted white. A photographed page whose
crop carries the printed serial watermark (light grey) gets `ink`: a grey
level; the crop turns grey and everything lighter than it turns white, so the
dark lines and labels stay and the watermark and tinted paper go.

KSEAB stamps each copy's serial number in large black digits across the page,
figures included (2026). `--stamp=<page>:<l>,<t>,<r>,<b>` names one copy of it
(page fractions); every copy is then found by its shape and its digits painted
white before the crop (see `unstamp`). A figure's `clear` lists boxes (page
fractions) for any other stray mark, such as the stamped letter: inside a box
every dark blob lying WHOLLY within it is painted white, and anything reaching
the box's edge stays, so a line through the box survives.

Uses `py` (PyMuPDF lives in the user site-packages), never `python -I`.
"""
import json
import os
import re
import sys

import numpy as np
import pymupdf
from PIL import Image, ImageDraw, ImageFont

SOURCE_ROOT = r"C:\Vilas\PYQVault\PYQs\Karnataka_SSLC\PYQPs"
FONTS = {"i": r"C:\Windows\Fonts\timesi.ttf", "r": r"C:\Windows\Fonts\times.ttf"}  # the paper's own face, for a label written back
HERE = os.path.dirname(os.path.abspath(__file__))


def pdf_for(paper_id: str) -> str:
    """The source file, read from config.ts PAPERS so the two never disagree."""
    if not re.fullmatch(r"20\d\d-\d+[A-Z]-[A-D]", paper_id):
        sys.exit(f"bad paper id {paper_id!r}: want e.g. 2026-83E-A")
    cfg = open(os.path.join(HERE, "config.ts"), encoding="utf-8").read()
    m = re.search(r'"' + re.escape(paper_id) + r'":\s*\{[^}]*file:\s*"([^"]+)"', cfg)
    if not m:
        sys.exit(f"{paper_id} is not in config.ts PAPERS")
    return os.path.join(SOURCE_ROOT, m.group(1))


# --- the serial-number stamp, found by its shape ------------------------------
# Every copy on a page is the same run of digits, so one copy cut from the page
# (`--stamp=<page>:<l>,<t>,<r>,<b>`, page fractions) finds the rest by
# normalised correlation. The copies are averaged into a clean template (a line
# crossing one copy is not in the others), and each copy's digit pixels are
# painted white: a line through a digit loses only the stroke's width.
STAMP_MATCH = 0.4  # correlation a real copy reaches (0.44-1.0 seen); text stays under 0.3


def page_ink(doc, n: int) -> np.ndarray:
    p = doc[n - 1].get_pixmap(dpi=220, colorspace=pymupdf.csGRAY)
    return 1 - np.frombuffer(p.samples, np.uint8).reshape(p.height, p.width) / 255.0


def correlate(img: np.ndarray, tpl: np.ndarray) -> np.ndarray:
    th, tw = tpl.shape
    hh, ww = img.shape
    tz = tpl - tpl.mean()
    shape = (hh + th, ww + tw)
    c = np.fft.irfft2(np.fft.rfft2(img, shape) * np.fft.rfft2(tz[::-1, ::-1], shape), shape)[th - 1:hh, tw - 1:ww]
    s1 = np.pad(img, ((1, 0), (1, 0))).cumsum(0).cumsum(1)
    s2 = np.pad(img ** 2, ((1, 0), (1, 0))).cumsum(0).cumsum(1)

    def win(a):
        return a[th:, tw:] - a[:-th, tw:] - a[th:, :-tw] + a[:-th, :-tw]

    s, q = win(s1), win(s2)
    var = np.maximum(q - s * s / (th * tw), 1e-6)
    return c / (np.sqrt((tz ** 2).sum()) * np.sqrt(var))


def find_copies(img: np.ndarray, tpl: np.ndarray) -> list[tuple[int, int, float]]:
    th, tw = tpl.shape
    score = correlate(img, tpl)
    out = []
    while True:
        y, x = np.unravel_index(np.argmax(score), score.shape)
        if score[y, x] < STAMP_MATCH:
            return out
        out.append((int(y), int(x), float(score[y, x])))
        score[max(0, y - th // 2):y + th // 2, max(0, x - tw // 2):x + tw // 2] = -1


def stamp_mask(doc, spec: str) -> np.ndarray:
    """The digits' pixels (True), from every copy in the paper."""
    pg, box = spec.split(":")
    l, t, r, b = (float(v) for v in box.split(","))
    ink = page_ink(doc, int(pg))
    hh, ww = ink.shape
    tpl = ink[int(t * hh):int(b * hh), int(l * ww):int(r * ww)]
    th, tw = tpl.shape
    patches = []
    for n in range(1, len(doc) + 1):
        img = page_ink(doc, n)
        for y, x, sc in find_copies(img, tpl):
            if sc >= 0.55 and y + th <= img.shape[0] and x + tw <= img.shape[1]:
                patches.append(img[y:y + th, x:x + tw])
    if len(patches) < 5:
        sys.exit(f"--stamp: only {len(patches)} clear copies found; pick another copy")
    clean = np.percentile(np.stack(patches), 30, axis=0)
    mask = clean > 0.2
    grown = mask.copy()
    for _ in range(4):  # cover a pixel or two of misalignment
        g = grown.copy()
        g[1:, :] |= grown[:-1, :]; g[:-1, :] |= grown[1:, :]; g[:, 1:] |= grown[:, :-1]; g[:, :-1] |= grown[:, 1:]
        grown = g
    print(f"stamp: {len(patches)} copies averaged", file=sys.stderr)
    return clean, grown


HEAL = 31  # longest gap (pixels at 220 dpi) a line may have where a digit crossed it


def shift(a: np.ndarray, dy: int, dx: int) -> np.ndarray:
    out = np.zeros_like(a)
    hh, ww = a.shape
    out[max(0, dy):hh + min(0, dy), max(0, dx):ww + min(0, dx)] = a[max(0, -dy):hh - max(0, dy), max(0, -dx):ww - max(0, dx)]
    return out


BOLD = 7  # a stamp digit's stroke is at least this wide (pixels); a letter's is not


def grow(a: np.ndarray, n: int) -> np.ndarray:
    for _ in range(n):
        a = a | shift(a, 1, 0) | shift(a, -1, 0) | shift(a, 0, 1) | shift(a, 0, -1)
    return a


def erode(a: np.ndarray, n: int) -> np.ndarray:
    return ~grow(~a, n)


def heal(dark: np.ndarray, erased: np.ndarray) -> np.ndarray:
    """Pixels inside the erased area that a straight line runs through.

    A closing along each of 16 directions: a pixel is filled when dark pixels
    sit on BOTH sides of it along that direction within HEAL/2, which bridges
    a line cut by a digit and never grows a lone stroke."""
    fill = np.zeros_like(dark)
    half = HEAL // 2
    for i in range(16):
        th = np.pi * i / 16
        steps = sorted({(round(k * np.sin(th)), round(k * np.cos(th))) for k in range(1, half + 1)})
        fwd = np.zeros_like(dark)
        back = np.zeros_like(dark)
        for dy, dx in steps:
            fwd |= shift(dark, dy, dx)
            back |= shift(dark, -dy, -dx)
        fill |= fwd & back
    return fill & erased & ~dark


RING = 3  # pixels round an erased digit where its leftover edge can lie


def small_bits(dark: np.ndarray, ring: np.ndarray) -> np.ndarray:
    """Dark bits beside an erased copy too small to be part of the drawing.

    A digit's anti-aliased edge outside the template survives the erase as a
    crumb lying wholly in the thin `ring` round it; a line or a label running
    into the copy reaches out of the ring and stays whole."""
    hh, ww = dark.shape
    seen = np.zeros_like(dark)
    out = np.zeros_like(dark)
    ys, xs = np.nonzero(dark)
    for y0, x0 in zip(ys.tolist(), xs.tolist()):
        if seen[y0, x0]:
            continue
        stack, blob = [(y0, x0)], []
        seen[y0, x0] = True
        while stack:
            y, x = stack.pop()
            blob.append((y, x))
            for ny in (y - 1, y, y + 1):
                for nx in (x - 1, x, x + 1):
                    if 0 <= ny < hh and 0 <= nx < ww and dark[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        stack.append((ny, nx))
        by = [p[0] for p in blob]
        bx = [p[1] for p in blob]
        if all(ring[y, x] for y, x in blob):
            for y, x in blob:
                out[y, x] = True
    return out


def unstamp(img: Image.Image, ink: np.ndarray, clean: np.ndarray, mask: np.ndarray) -> int:
    hh, ww = ink.shape
    erased = np.zeros((hh, ww), bool)
    copies = find_copies(ink, clean)
    for y, x, _ in copies:
        m = mask[: hh - y, : ww - x]
        erased[y:y + m.shape[0], x:x + m.shape[1]] |= m
    arr = np.asarray(img).copy()
    orig = arr.copy()
    # A label's thin stroke under a copy's grown edge comes back: only the
    # digits are bold (an opening at BOLD pixels keeps them and drops letters).
    ink_dark = ink > 0.5
    core = grow(erode(ink_dark, BOLD // 2), BOLD // 2 + 2)
    restore = erased & ink_dark & ~core
    erased = erased & ~restore
    dark = ink_dark & ~erased
    near = erased.copy()
    for _ in range(HEAL // 2):  # only lines that reach the erased area matter
        near = near | shift(near, 1, 0) | shift(near, -1, 0) | shift(near, 0, 1) | shift(near, 0, -1)
    ring = erased.copy()
    for _ in range(RING):
        ring = ring | shift(ring, 1, 0) | shift(ring, -1, 0) | shift(ring, 0, 1) | shift(ring, 0, -1)
    crumbs = small_bits(dark & near, ring)
    filled = heal(dark & near & ~crumbs, erased)
    arr[erased | crumbs] = 255
    arr[filled] = 0
    arr[restore & ~crumbs] = orig[restore & ~crumbs]
    img.paste(Image.fromarray(arr))
    return len(copies)


def clear_blobs(crop: Image.Image, box: tuple[int, int, int, int], dark: int = 200) -> None:
    """Paint white every dark blob wholly inside `box` (crop pixels); blobs touching its edge stay."""
    l, t, r, b = (max(0, box[0]), max(0, box[1]), min(crop.width, box[2]), min(crop.height, box[3]))
    if r - l < 3 or b - t < 3:
        return
    grey = crop.convert("L").load()
    px = crop.load()
    w, h = r - l, b - t
    seen = bytearray(w * h)
    for y0 in range(h):
        for x0 in range(w):
            if seen[y0 * w + x0] or grey[l + x0, t + y0] > dark:
                continue
            stack, blob, edge = [(x0, y0)], [], False
            seen[y0 * w + x0] = 1
            while stack:
                x, y = stack.pop()
                blob.append((x, y))
                if x in (0, w - 1) or y in (0, h - 1):
                    edge = True
                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1), (x + 1, y + 1), (x - 1, y - 1), (x + 1, y - 1), (x - 1, y + 1)):
                    if 0 <= nx < w and 0 <= ny < h and not seen[ny * w + nx] and grey[l + nx, t + ny] <= dark:
                        seen[ny * w + nx] = 1
                        stack.append((nx, ny))
            if not edge:
                for x, y in blob:
                    px[l + x, t + y] = (255, 255, 255)
    # the grey fringe a blob leaves behind (anti-aliasing) goes with it
    for y in range(t, b):
        for x in range(l, r):
            if 200 < grey[x, y] < 245 and px[x, y] != (255, 255, 255):
                near = [px[x + dx, y + dy] for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)) if l <= x + dx < r and t <= y + dy < b]
                if near and all(n == (255, 255, 255) for n in near):
                    px[x, y] = (255, 255, 255)


def load_redraw():
    """redraw.py beside this file (`py -P` keeps this folder off the import path)."""
    import importlib.util
    spec = importlib.util.spec_from_file_location("redraw", os.path.join(HERE, "redraw.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main() -> None:
    args = sys.argv[1:]
    ids = [a for a in args if not a.startswith("--")]
    sheet_path = next((a.split("=", 1)[1] for a in args if a.startswith("--sheet=")), None)
    if len(ids) != 1 or not sheet_path:
        sys.exit(__doc__)
    paper_id = ids[0]
    pad = next((float(a.split("=")[1]) for a in args if a.startswith("--pad=")), 0.01)
    data = json.load(open(os.path.join(HERE, "data", f"{paper_id}.questions.json"), encoding="utf-8"))
    doc = pymupdf.open(pdf_for(paper_id))
    spec = next((a.split("=", 1)[1] for a in args if a.startswith("--stamp=")), None)
    stamp = stamp_mask(doc, spec) if spec else None
    out_dir = os.path.join(HERE, "figures", paper_id)
    os.makedirs(out_dir, exist_ok=True)
    crops = []
    for q in data["questions"]:
        fig = q.get("figure")
        if not fig:
            continue
        if fig.get("redraw"):  # the stamp took a part the scan cannot give back
            crop = load_redraw().draw(paper_id, q["ref"])
            crop.save(os.path.join(out_dir, f"{q['ref']}.png"))
            crops.append((q["ref"], crop))
            print(f"{q['ref']}: redrawn {crop.width}x{crop.height}")
            continue
        pix = doc[fig["page"] - 1].get_pixmap(dpi=220)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        if stamp is not None:
            unstamp(img, page_ink(doc, fig["page"]), *stamp)
        l, t, r, b = fig["region"]
        box = (max(0, l - pad) * img.width, max(0, t - pad) * img.height,
               min(1, r + pad) * img.width, min(1, b + pad) * img.height)
        crop = img.crop(tuple(int(v) for v in box))
        # A reader's pen or pencil mark inside the box (an answer written on the
        # scan) is painted white: `mask` lists boxes as page fractions.
        for ml, mt, mr, mb in fig.get("mask", []):
            ImageDraw.Draw(crop).rectangle(
                (ml * img.width - box[0], mt * img.height - box[1], mr * img.width - box[0], mb * img.height - box[1]),
                fill="white")
        # A serial-number stamp across the figure: its digits go, the drawing stays.
        for cl, ct, cr, cb in fig.get("clear", []):
            clear_blobs(crop, (int(cl * img.width - box[0]), int(ct * img.height - box[1]),
                               int(cr * img.width - box[0]), int(cb * img.height - box[1])))
        # A line of the figure the stamp's removal cut is drawn back.
        for x1, y1, x2, y2, w in fig.get("line", []):
            ImageDraw.Draw(crop).line((x1 * img.width - box[0], y1 * img.height - box[1],
                                       x2 * img.width - box[0], y2 * img.height - box[1]), fill="black", width=int(w))
        # A label the stamp's removal damaged is written back in the paper's face.
        for x, y, size, style, label in fig.get("text", []):
            face = ImageFont.truetype(FONTS[style], int(size))
            ImageDraw.Draw(crop).text((x * img.width - box[0], y * img.height - box[1]), label, fill="black", font=face, stroke_width=1, stroke_fill="black")
        if "ink" in fig:
            ink = int(fig["ink"])
            crop = crop.convert("L").point(lambda v: 255 if v > ink else v).convert("RGB")
        crop.save(os.path.join(out_dir, f"{q['ref']}.png"))
        crops.append((q["ref"], crop))
        print(f"{q['ref']}: {crop.width}x{crop.height}")
    if not crops:
        print("no figures")
        return
    w = max(c.width for _, c in crops)
    h = sum(c.height + 30 for _, c in crops)
    sheet = Image.new("RGB", (w, h), "white")
    y = 0
    for ref, c in crops:
        ImageDraw.Draw(sheet).text((4, y + 6), ref, fill=(220, 0, 0))
        sheet.paste(c, (0, y + 30))
        y += c.height + 30
    sheet.save(sheet_path)
    print(f"sheet: {sheet_path}")


if __name__ == "__main__":
    main()
