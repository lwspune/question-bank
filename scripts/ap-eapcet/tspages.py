"""TS EAPCET front end: TGCHE's master papers reached us only as AglaSem page images
(C:/Vilas/PYQVault/PYQs/TS_EAPCET/<year>/<folder>/NN.jpg, page 01 = AglaSem's cover), so the
question pictures APSCHE's PDFs hand AP's extract.py are cut from the pages here.

  python -P -E scripts/ap-eapcet/tspages.py index <paper|all>
      finds every option row by its coloured number and icon (the green tick or a red
      cross: the layouts differ between papers, the colours do not), takes them four
      at a time as questions, ends each question at the first blank run after its
      fourth option, and writes work/<paper>/manifest.json ({n, correct}) for
      buildkey.ts and work/<paper>/blocks.json (each question's page segments).
      Refuses a paper unless it holds 160 questions with exactly one green each.
  python -P -E scripts/ap-eapcet/tspages.py sheet <paper> <a> <b> <out.png>
      questions a..b as one reading sheet, BLIND: ticks and crosses whitened, option
      numbers replaced by a stamped "(1)".."(4)", a "Qn" label above each question,
      watermark removed and blank runs squeezed out. Writes as many sheets as needed: out.png, out-2.png, ...
  python -P -E scripts/ap-eapcet/tspages.py strip <paper> <n> <out.png>
      question n as figures.py crops it (ticks and numbers removed, options lettered
      (A)-(D), watermark removed) with a 10% grid: read a figure's box off it.

Paper id: ts-<year>-<MMDD>-s<shift>, e.g. ts-2026-0509-s1.
"""
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("C:/Vilas/PYQVault/PYQs/TS_EAPCET")
TOP = 52  # below AglaSem's banner
FOOT = 42  # AglaSem's footer: the last 42 px of every page size
MARK_SEARCH = (30, 180)  # the option numbers and tick / cross icons sit in this column on every layout
GAP = 26  # a blank run this tall after option 4 ends the question
MONTHS = {"Apr": "04", "May": "05", "Jun": "06"}


def folders():
    out = {}
    for year in sorted(p for p in ROOT.iterdir() if p.is_dir() and p.name.isdigit()):
        for d in sorted(p for p in year.iterdir() if p.is_dir()):
            m = re.match(r"(Engineering|Agriculture_and_Pharmacy)_(\d\d)_(\w{3})_Shift_(\d)$", d.name)
            if m:
                out[f"ts-{year.name}-{MONTHS[m[3]]}{m[2]}-s{m[4]}"] = d
    return out


def work(paper):
    p = ROOT / "work" / paper
    p.mkdir(parents=True, exist_ok=True)
    return p


def pages(folder):
    return sorted((p for p in folder.glob("*.jpg") if p.stem != "01"), key=lambda p: int(p.stem))


def load(path):
    return np.asarray(Image.open(path).convert("RGB")).astype(np.int16)


def colour_masks(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    green = (g > 100) & (g - r > 40) & (g - b > 40)
    red = (r > 150) & (r - g > 60) & (r - b > 60)
    return green, red


def marker_rows(a):
    """Option rows on a page: (y0, y1, x0, x1, 'g'|'r') from the coloured numbers and icons."""
    bottom = a.shape[0] - FOOT
    sub = a[TOP:bottom, MARK_SEARCH[0] : MARK_SEARCH[1]]
    green, red = colour_masks(sub)
    both = green | red
    rows = []
    ys = np.nonzero(both.any(axis=1))[0]
    if not len(ys):
        return rows
    start = prev = ys[0]
    for y in list(ys[1:]) + [None]:
        if y is not None and y - prev <= 12:
            prev = y
            continue
        gs, rs = green[start : prev + 1].sum(), red[start : prev + 1].sum()
        if gs + rs >= 25:  # a stray coloured pixel is not an option row
            xs = np.nonzero(both[start : prev + 1].any(axis=0))[0]
            rows.append((int(start + TOP), int(prev + TOP), int(xs.min() + MARK_SEARCH[0]), int(xs.max() + MARK_SEARCH[0]), "g" if gs > rs else "r"))
        if y is not None:
            start = prev = y
    return rows


def ink_rows(a):
    """Rows holding real ink (watermark and colour markers ignored)."""
    grey = a.mean(axis=2)
    green, red = colour_masks(a)
    ink = (grey < 200) & ~green & ~red
    return ink[:, 20 : a.shape[1] - 20].any(axis=1)


_INK = {}


def page_ink(folder, pg):
    """(ink rows, bottom) of a page, cached; None past the last page."""
    key = (str(folder), pg)
    if key not in _INK:
        path = folder / f"{pg:02d}.jpg"
        if not path.exists():
            _INK[key] = None
        else:
            a = load(path)
            _INK[key] = (ink_rows(a), a.shape[0] - FOOT)
    return _INK[key]


def end_after(folder, pg, y, runs=0):
    """Where a question ends: the middle of the first blank run of GAP rows after (pg, y), once
    `runs` more ink runs have passed (a dropped question's four unmarked options)."""
    seen, in_ink = 0, False
    while True:
        got = page_ink(folder, pg)
        if got is None:
            return [pg - 1, None]
        ink, bottom = got
        blank = 0
        for yy in range(max(y, TOP), bottom):
            if ink[yy]:
                if not in_ink:
                    in_ink = True
                blank = 0
                continue
            blank += 1
            if in_ink and blank == GAP:
                in_ink = False
                seen += 1
            if blank == GAP and seen >= runs and not in_ink:
                if seen > runs or runs == 0:
                    return [pg, yy - GAP // 2]
        if runs == 0:
            # the page ran out inside ink or a short gap: the question ends at the page foot
            return [pg, bottom]
        if in_ink:
            in_ink = False
            seen += 1
        pg, y = pg + 1, TOP


def blue_notes(a):
    """TGCHE's blue "Full Marks is being awarded to all candidates" notes: (y0, y1)."""
    bottom = a.shape[0] - FOOT
    sub = a[TOP:bottom]
    blue = (sub[..., 2] > 150) & (sub[..., 0] < 90) & (sub[..., 1] < 90)
    ys = np.nonzero(blue.sum(axis=1) > 3)[0]
    notes = []
    if not len(ys):
        return notes
    start = prev = ys[0]
    for y in list(ys[1:]) + [None]:
        if y is not None and y - prev <= 30:
            prev = y
            continue
        if blue[start : prev + 1].sum() > 2000:
            notes.append((int(start + TOP), int(prev + TOP)))
        if y is not None:
            start = prev = y
    return notes


def index(paper, folder):
    events, sizes = [], {}
    for p in pages(folder):
        a = load(p)
        pg = int(p.stem)
        sizes[pg] = a.shape[:2]
        events += [(pg, r[0], "o", r) for r in marker_rows(a)]
        events += [(pg, y0, "n", (y0, y1)) for y0, y1 in blue_notes(a)]
    events.sort(key=lambda e: (e[0], e[1]))
    issues, qs, cur = [], [], []
    for pg, y, kind, val in events:
        if kind == "n":
            if cur:
                issues.append(f"a blue note inside Q{len(qs) + 1}'s options (page {pg})")
            qs.append({"dropped": True, "note": [pg, val[1]], "rows": []})
        else:
            cur.append((pg, *val))
            if len(cur) == 4:
                qs.append({"dropped": False, "rows": cur})
                cur = []
    if cur:
        issues.append(f"{len(cur)} option rows left over at the end")
    manifest = []
    for n, q in enumerate(qs, 1):
        if q["dropped"]:
            manifest.append({"n": n, "correct": [], "dropped": True})
            continue
        cols = [r[5] for r in q["rows"]]
        if cols.count("g") != 1:
            issues.append(f"Q{n}: {cols.count('g')} green")
        manifest.append({"n": n, "correct": [i + 1 for i, c in enumerate(cols) if c == "g"]})
    if len(qs) != 160:
        issues.append(f"{len(qs)} questions found, the paper has 160")
    # boundaries: question n runs from the end of n-1 to its own end (the first blank run after
    # its option 4; a dropped question's four options carry no marker, so count four ink runs)
    first = events[0] if events else (2, TOP)
    prev_end = [first[0], max(TOP, first[1] - 700)]
    if first[1] - 700 < TOP and first[0] - 1 in sizes:
        # Q1's stem can sit at the foot of the page before its first option (the cover's
        # notes push it down): reach back the rest of the 700 px into that page
        back = 700 - (first[1] - TOP)
        prev_end = [first[0] - 1, max(TOP, sizes[first[0] - 1][0] - FOOT - back)]
    blocks = []
    for n, q in enumerate(qs, 1):
        if q["dropped"]:
            end = end_after(folder, q["note"][0], q["note"][1] + 1, runs=4)
        else:
            last = q["rows"][-1]
            end = end_after(folder, last[0], last[2] + 1)
        segs = []
        pg, y = prev_end
        while True:
            bottom = sizes.get(pg, (0, 0))[0] - FOOT
            stop = end[1] if pg == end[0] and end[1] is not None else bottom
            if stop > y:
                segs.append([pg, y, stop])
            if pg >= end[0]:
                break
            pg, y = pg + 1, TOP
        blocks.append({"n": n, "segs": segs, "dropped": q["dropped"], "opts": [[r[0], r[1], r[2], r[3], r[4]] for r in q["rows"]]})
        prev_end = end if end[1] is not None else [end[0] + 1, TOP]
    w = work(paper)
    (w / "manifest.json").write_text(json.dumps(manifest, indent=1))
    (w / "blocks.json").write_text(json.dumps(blocks))
    counts = {}
    for m in manifest:
        if len(m["correct"]) == 1:
            counts[m["correct"][0]] = counts.get(m["correct"][0], 0) + 1
    dropped = [m["n"] for m in manifest if m.get("dropped")]
    tail = f"  ISSUES: {'; '.join(issues[:8])}{' ...' if len(issues) > 8 else ''}" if issues else "  ok"
    print(f"{paper}: {len(qs)} questions, key spread {dict(sorted(counts.items()))}, dropped {dropped or '-'}{tail}")
    return not issues


def clean(a, blind, opts_on_page, labels="1234"):
    """Whiten the watermark and the tick / cross icons; blind: the coloured option numbers too,
    stamping a plain "(k)" in their place (k = labels[option's place]: digits on a reading sheet,
    letters in a figure)."""
    a = a.copy()
    grey = a.mean(axis=2)
    a[grey > 232] = 255
    stamps = []
    for k, y0, y1, x0, x1 in opts_on_page:
        lo, hi = max(0, y0 - 4), y1 + 5
        if blind:
            # the sheet also prints the key's digit ("4.") in small green type just left of the
            # option number; whiten that margin too, or a figure crop with labels shows the answer
            a[lo:hi, max(0, x0 - 28) : x1 + 4] = 255
            stamps.append((labels[k - 1], x0, lo, hi))
        else:
            # keep the number, drop only the icon: the right part of the coloured run
            g, r = colour_masks(a[lo:hi, x0 : x1 + 1])
            cols = np.nonzero((g | r).any(axis=0))[0]
            gaps = [c for c, d in zip(cols, cols[1:]) if d - c > 4]
            icon_x = x0 + (gaps[-1] + 1 if gaps else 0)
            a[lo:hi, icon_x : x1 + 4] = 255
    if not stamps:
        return a.astype(np.uint8)
    img = Image.fromarray(a.astype(np.uint8))
    d = ImageDraw.Draw(img)
    for k, x0, lo, hi in stamps:
        d.text((max(0, x0 - 6), (lo + hi) // 2 - 10), f"({k})", fill=(0, 0, 0), font=font(18))
    return np.asarray(img)


def question_image(paper, folder, block, blind, labels="1234"):
    parts = []
    for pg, y0, y1 in block["segs"]:
        a = load(folder / f"{pg:02d}.jpg")
        opts = [(k + 1, o[1], o[2], o[3], o[4]) for k, o in enumerate(block["opts"]) if o[0] == pg]
        a = clean(a, blind, opts, labels)
        parts.append(a[y0:y1, 20 : a.shape[1] - 20])
    if not parts:
        return np.full((10, 1030, 3), 255, np.uint8)
    w = max(p.shape[1] for p in parts)
    parts = [np.pad(p, ((0, 0), (0, w - p.shape[1]), (0, 0)), constant_values=255) for p in parts]
    return np.concatenate(parts, axis=0).astype(np.uint8)


def squeeze(img, keep=10):
    ink = (img.mean(axis=2) < 200).any(axis=1)
    rows, run = [], 0
    for i, has in enumerate(ink):
        run = 0 if has else run + 1
        if has or run <= keep:
            rows.append(i)
    while rows and not ink[rows[0]]:
        rows.pop(0)
    while rows and not ink[rows[-1]]:
        rows.pop()
    return img[rows] if rows else img[:1]


def font(size):
    for f in ("C:/Windows/Fonts/arialbd.ttf", "C:/Windows/Fonts/arial.ttf"):
        try:
            return ImageFont.truetype(f, size)
        except OSError:
            pass
    return ImageFont.load_default()


def sheet(paper, a, b, out):
    folder = folders()[paper]
    blocks = {q["n"]: q for q in json.loads((work(paper) / "blocks.json").read_text())}
    tiles = []
    for n in range(a, b + 1):
        img = squeeze(question_image(paper, folder, blocks[n], blind=True))
        label = Image.new("RGB", (img.shape[1], 30), "white")
        ImageDraw.Draw(label).text((4, 2), f"Q{n}", fill=(200, 0, 0), font=font(22))
        tiles.append(np.concatenate([np.asarray(label), img, np.full((14, img.shape[1], 3), 255, np.uint8)], axis=0))
    limit, page, cur, idx = 1560, [], 0, 1
    outs = []

    def flush():
        nonlocal page, cur, idx
        if not page:
            return
        img = Image.fromarray(np.concatenate(page, axis=0))
        target = Path(out) if idx == 1 else Path(out).with_name(f"{Path(out).stem}-{idx}{Path(out).suffix}")
        img.save(target)
        outs.append(target.name)
        page, cur, idx = [], 0, idx + 1

    for t in tiles:
        if cur and cur + t.shape[0] > limit:
            flush()
        page.append(t)
        cur += t.shape[0]
    flush()
    print(" ".join(outs))


def strip(paper, n, out):
    """Question n as figures.py crops it (blind, options lettered), with a 10% grid to read a box from."""
    folder = folders()[paper]
    blocks = {q["n"]: q for q in json.loads((work(paper) / "blocks.json").read_text())}
    img = Image.fromarray(question_image(paper, folder, blocks[n], blind=True, labels="ABCD"))
    d = ImageDraw.Draw(img)
    f = font(14)
    for i in range(1, 10):
        x, y = img.width * i // 10, img.height * i // 10
        d.line([(x, 0), (x, img.height)], fill=(120, 170, 255), width=1)
        d.line([(0, y), (img.width, y)], fill=(120, 170, 255), width=1)
        d.text((x + 2, 2), f".{i}", fill=(0, 90, 255), font=f)
        d.text((2, y + 2), f".{i}", fill=(0, 90, 255), font=f)
    img.save(out)
    print(out)


def main():
    cmd = sys.argv[1]
    if cmd == "index":
        papers = folders()
        targets = papers if sys.argv[2] == "all" else {sys.argv[2]: papers[sys.argv[2]]}
        bad = [p for p, f in targets.items() if not index(p, f)]
        sys.exit(1 if bad else 0)
    if cmd == "sheet":
        sheet(sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5])
    elif cmd == "strip":
        strip(sys.argv[2], int(sys.argv[3]), sys.argv[4])
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
