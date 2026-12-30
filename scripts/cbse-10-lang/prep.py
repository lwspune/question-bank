"""
Prepare one CBSE 10 language paper for transcription.

    python -P scripts/cbse-10-lang/prep.py 2025-2-1-1 [2025-2-1-2 ...] [--dpi=110]

Writes under out/<id>/ (gitignored; delete when the paper is committed):
    pNN.png   every page of the question paper
    qp.txt    its text layer, if any (it drops quoted words in some papers: the
              page image decides)
    ms.txt    the marking scheme's text, from Section A on
    mNN.png   Hindi only: every page of the scheme (in set 1's folder when one
              file serves the three sets)
    diff.txt  sets 2 and 3 only: scheme and paper lines this set does NOT share
              with set 1, so its new questions stand out
"""
import difflib
import glob
import os
import re
import sys

import fitz

ROOT = "C:/Vilas/PYQVault/PYQs/CBSE/X"
FOLDER = {"2": "English", "3": "Hindi_A", "4": "Hindi_B"}
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")


def find(pid, kind):
    year, pre, s, n = pid.split("-")
    folder = FOLDER[pre]
    if pid.startswith("2025-4-") and kind == "ms":
        folder = "Hindi_A"  # CBSE zipped both courses' 2025 schemes together
    hits = []
    for f in sorted(glob.glob(f"{ROOT}/{folder}/{year}/{kind}/**/*.pdf", recursive=True)):
        base = os.path.basename(f)
        if re.search(r"_101_|Front Page", base):
            continue
        base = re.sub(r"^\d{4}-\d_", "", base)  # 2026's printer job number
        base = re.sub(r"X_\d{3}_|^(184|085)[ _]", "", base)  # the subject code
        # One scheme file may serve the three sets: "4-1-1 to3", "4-1-1-2-3", "311,2,3".
        whole = re.search(rf"(?<!\d){pre}[\s_.\-]*{s}[\s_.\-]*1 ?(to ?3|-2-3|,2,3)", base)
        several = re.search(r"1 ?(to ?3|-2-3|,2,3)", base)
        if whole or not several and re.search(rf"(?<!\d){pre}[\s_.\-]*{s}[\s_.\-]*{n}(?!\d)", base):
            hits.append(f)
    if len(hits) != 1:
        raise SystemExit(f"{pid} {kind}: {len(hits)} files match: {hits}")
    return hits[0]


def lines(doc):
    out = []
    for i, page in enumerate(doc):
        out.append(f"<<page {i}>>")
        for ln in page.get_text().split("\n"):
            ln = re.sub(r"\s+", " ", re.sub("[\u202a-\u202e]", "", ln)).strip()
            if ln and not re.fullmatch(r"(P\.?T\.?O\.?.*|\d+ ?/ ?\d+ ?/ ?\d+(-\d+)?( \[ \])?|Page \d+ of \d+|#|\[ \]|\d{1,2})", ln):
                out.append(ln)
    return out


def scheme(pid):
    ls = lines(fitz.open(find(pid, "ms")))
    start = next((i for i, l in enumerate(ls) if re.search(r"SECTION\s*[-–]?\s*A\b", l, re.I)), 0)
    return ls[start:]


def norm(l):
    return re.sub(r"[^a-z0-9\u0900-\u097f]", "", l.lower())


def new_lines(a, b):
    """Lines of b that set 1 (a) does not hold anywhere: sets reorder, so not a positional diff."""
    have = {norm(l) for l in a}
    blob = "".join(norm(l) for l in a)
    return [l for l in b if l.startswith("<<") or (norm(l) and norm(l) not in have and norm(l) not in blob)]


def crop(pid, spec):
    """--crop=page:x0,y0,x1,y1:out.png (fractions of the page), used by attach-images.ts."""
    page, box, out = spec.split(":", 2)
    pg = fitz.open(find(pid, "qp"))[int(page)]
    x0, y0, x1, y1 = map(float, box.split(","))
    w, h = pg.rect.width, pg.rect.height
    clip = fitz.Rect(x0 * w, y0 * h, x1 * w, y1 * h)
    for scale in (4, 3, 2.5, 2):
        data = pg.get_pixmap(matrix=fitz.Matrix(scale, scale), clip=clip).tobytes("png")
        if len(data) < 950_000:
            break
    open(out, "wb").write(data)


def same_pages(a, b):
    """0-based pages of b whose print, header and footer aside, is pixel for pixel set 1's."""
    out = []
    for i in range(min(len(a), len(b))):
        px = []
        for d in (a, b):
            r = d[i].rect
            px.append(d[i].get_pixmap(dpi=50, colorspace=fitz.csGRAY, clip=fitz.Rect(0, r.height * 0.09, r.width, r.height * 0.9)))
        if (px[0].width, px[0].height) == (px[1].width, px[1].height):
            if sum(abs(x - y) > 60 for x, y in zip(px[0].samples, px[1].samples)) == 0:
                out.append(i)
    return out


def main():
    spec = next((a[7:] for a in sys.argv if a.startswith("--crop=")), None)
    if spec:
        return crop(sys.argv[1], spec)
    ids = [a for a in sys.argv[1:] if not a.startswith("--")]
    dpi = int(next((a.split("=")[1] for a in sys.argv if a.startswith("--dpi=")), "110"))
    for pid in ids:
        dest = os.path.join(OUT, pid)
        os.makedirs(dest, exist_ok=True)
        qp = fitz.open(find(pid, "qp"))
        for i, page in enumerate(qp):
            page.get_pixmap(dpi=dpi, colorspace=fitz.csGRAY).save(os.path.join(dest, f"p{i:02d}.png"))
        q, m = lines(qp), scheme(pid)
        open(os.path.join(dest, "qp.txt"), "w", encoding="utf8").write("\n".join(q))
        open(os.path.join(dest, "ms.txt"), "w", encoding="utf8").write("\n".join(m))
        # Hindi: much of the text layer is garbled or legacy font, so the scheme is
        # read from its images too; one file for three sets is rendered once.
        ms = find(pid, "ms")
        if pid[5] != "2" and (pid.endswith("-1") or ms != find(pid[:-1] + "1", "ms")):
            for i, page in enumerate(fitz.open(ms)):
                page.get_pixmap(dpi=85, colorspace=fitz.csGRAY).save(os.path.join(dest, f"m{i:02d}.png"))
        has_text = sum(map(len, q)) > 2000
        note = ""
        if not pid.endswith("-1"):
            lead = pid[:-1] + "1"
            parts = ["== scheme lines not in set 1 =="] + new_lines(scheme(lead), m)
            lead_pdf = fitz.open(find(lead, "qp"))
            parts = [f"== pages identical to set 1's same page: {same_pages(lead_pdf, qp)} ==", ""] + parts
            lq = lines(fitz.open(find(lead, "qp")))
            if has_text and sum(map(len, lq)) > 2000:
                parts += ["", "== paper lines not in set 1 =="] + new_lines(lq, q)
            open(os.path.join(dest, "diff.txt"), "w", encoding="utf8").write("\n".join(parts))
            note = f", {len(parts)} diff lines"
        print(f"{pid}: {len(qp)} pages, text {'yes' if has_text else 'NO (read the images)'}, scheme {len(m)} lines{note}")


main()
