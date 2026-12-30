"""
Prepare one CBSE 10 language paper for transcription.

    python -P scripts/cbse-10-lang/prep.py 2025-2-1-1 [2025-2-1-2 ...] [--dpi=110]

Writes under out/<id>/ (gitignored; delete when the paper is committed):
    pNN.png   every page of the question paper
    qp.txt    its text layer, if any (it drops quoted words in some papers: the
              page image decides)
    ms.txt    the marking scheme's text, from Section A on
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
    code = re.compile(rf"(?<!\d){pre}[\s_.\-]*{s}[\s_.\-]*{n}(?!\d)")
    hits = []
    for f in sorted(glob.glob(f"{ROOT}/{FOLDER[pre]}/{year}/{kind}/**/*.pdf", recursive=True)):
        base = os.path.basename(f)
        base = re.sub(r"^\d{4}-\d_", "", base)  # 2026's printer job number
        base = re.sub(r"X_\d{3}_|^184[ _]", "", base)  # the subject code
        if re.search(r"_101_|Front Page", os.path.basename(f)):
            continue
        if code.search(base):
            hits.append(f)
    if len(hits) != 1:
        raise SystemExit(f"{pid} {kind}: {len(hits)} files match: {hits}")
    return hits[0]


def lines(doc):
    out = []
    for i, page in enumerate(doc):
        out.append(f"<<page {i}>>")
        for ln in page.get_text().split("\n"):
            ln = re.sub(r"\s+", " ", ln).strip()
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


def main():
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
        has_text = sum(map(len, q)) > 2000
        note = ""
        if not pid.endswith("-1"):
            lead = pid[:-1] + "1"
            parts = ["== scheme lines not in set 1 =="] + new_lines(scheme(lead), m)
            lq = lines(fitz.open(find(lead, "qp")))
            if has_text and sum(map(len, lq)) > 2000:
                parts += ["", "== paper lines not in set 1 =="] + new_lines(lq, q)
            open(os.path.join(dest, "diff.txt"), "w", encoding="utf8").write("\n".join(parts))
            note = f", {len(parts)} diff lines"
        print(f"{pid}: {len(qp)} pages, text {'yes' if has_text else 'NO (read the images)'}, scheme {len(m)} lines{note}")


main()
