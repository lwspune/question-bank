"""
Split one APSCHE master paper into each question's pictures and the option it ticks.

    python -P -E scripts/ap-eapcet/extract.py <paper-id>      e.g. 2026-0512-s1
    python -P -E scripts/ap-eapcet/extract.py all

APSCHE's master paper (a TCS print) carries no question text: each question is one stem
picture (English, then Telugu) and four option pictures, each option led by a 16 px mark,
a green tick on the preliminary key's answer and a red cross on the rest. This walks the
pages in reading order, cuts every picture to ROOT/work/<paper>/ (Qnnn_s1.png, Qnnn_o1-4.png)
and writes manifest.json: n, APSCHE question id, the section heading it sits under, the
picture files, and `correct` (the ticked option numbers). It prints any question that is not
one stem, four options and exactly one tick.
"""
import json, os, re, sys
from collections import Counter
import fitz

ROOT = "C:/Vilas/PYQVault/PYQs/AP_EAPCET"
SUBJECTS = ("Mathematics", "Physics", "Chemistry", "Botany", "Zoology")


def papers():
    out = {}
    for day in (12, 13, 14, 15, 18, 19, 20):
        for shift in (1, 2):
            out[f"2026-05{day}-s{shift}"] = f"{ROOT}/2026/QPK_{day}TH_MAY2026_SHIFT_{shift}.pdf"
    return out


def extract(pid, src):
    d = fitz.open(src)
    events = []
    for pi, p in enumerate(d):
        for b in p.get_text("dict")["blocks"]:
            if b["type"] != 0:
                continue
            spans = [s["text"].strip() for l in b["lines"] for s in l["spans"] if s["text"].strip()]
            t = " ".join(spans)
            m = re.search(r"Question Number : (\d+) Question Id : (\d+)", t)
            if m:
                events.append((pi, b["bbox"][1], b["bbox"][0], "q", (int(m.group(1)), m.group(2))))
            elif t.startswith("Options"):
                events.append((pi, b["bbox"][1], b["bbox"][0], "opts", None))
            elif spans and spans[0] in SUBJECTS:
                events.append((pi, b["bbox"][1], b["bbox"][0], "sec", spans[0]))
        for x in p.get_image_info(xrefs=True):
            events.append((pi, x["bbox"][1], x["bbox"][0], "img", (x["xref"], x["width"], x["height"])))
    events.sort(key=lambda e: (e[0], round(e[1]), e[2]))

    marks = {}

    def mark(xref):
        if xref not in marks:
            pix = fitz.Pixmap(d, xref)
            if pix.n - pix.alpha < 3:
                pix = fitz.Pixmap(fitz.csRGB, pix)
            g = r = 0
            s = pix.samples
            for i in range(0, len(s), pix.n):
                if s[i + 1] > s[i] + 40:
                    g += 1
                if s[i] > s[i + 1] + 40:
                    r += 1
            marks[xref] = "tick" if g > r else "cross"
        return marks[xref]

    qs, cur, sec, mode = [], None, None, None
    for pg, y, x, k, pl in events:
        if k == "sec":
            sec = pl
        elif k == "q":
            cur = {"n": pl[0], "qid": pl[1], "section": sec, "stem": [], "options": [], "marks": []}
            qs.append(cur)
            mode = "stem"
        elif k == "opts" and cur:
            mode = "opts"
        elif k == "img" and cur:
            xref, w, h = pl
            if w <= 20 and h <= 20:
                cur["marks"].append(mark(xref))
            else:
                cur["stem" if mode == "stem" else "options"].append(xref)

    out = f"{ROOT}/work/{pid}"
    os.makedirs(out, exist_ok=True)
    manifest = []
    for q in qs:
        files = {}
        for part, tag in (("stem", "s"), ("options", "o")):
            files[part] = []
            for i, xref in enumerate(q[part]):
                pix = fitz.Pixmap(d, xref)
                if pix.alpha or pix.n > 3:
                    pix = fitz.Pixmap(fitz.csRGB, pix)
                f = f"Q{q['n']:03d}_{tag}{i + 1}.png"
                pix.save(os.path.join(out, f))
                files[part].append(f)
        correct = [i + 1 for i, m in enumerate(q["marks"]) if m == "tick"]
        manifest.append({"n": q["n"], "qid": q["qid"], "section": q["section"], **files, "correct": correct})
    with open(os.path.join(out, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, indent=1)
    odd = [m["n"] for m in manifest if len(m["stem"]) != 1 or len(m["options"]) != 4 or len(m["correct"]) != 1]
    secs = Counter(m["section"] for m in manifest)
    print(f"{pid}: {len(manifest)} questions, sections {dict(secs)}, irregular {odd}")


if __name__ == "__main__":
    want = sys.argv[1]
    for pid, src in papers().items():
        if want in ("all", pid):
            extract(pid, src)
