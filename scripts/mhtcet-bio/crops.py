"""Render each question the extractor flagged (a figure, or maths the text layer lacks) to a PNG.

python -P -E scripts/mhtcet-bio/crops.py <shift id> <out dir> [n ...]

Read the crop and write the question's exact text in the shift's authored file (text/options
override). With no n, every flagged question of data/<id>.draft.json.
"""
import json
import re
import sys
from pathlib import Path

import fitz

sys.path.insert(0, str(Path(__file__).parent))
from extract import DATA, pdf_for  # noqa: E402


def main(shift, out, wanted):
    doc = fitz.open(pdf_for(shift))
    if not wanted:
        draft = json.loads((DATA / f"{shift}.draft.json").read_text(encoding="utf-8"))
        wanted = [q["n"] for q in draft if q["figure"] or q["math"]]
    heads = []  # (page index, y, n)
    for k, p in enumerate(doc):
        for blk in p.get_text("dict")["blocks"]:
            for ln in blk.get("lines", []):
                m = re.match(r"Q(\d+)\.", "".join(sp["text"] for sp in ln["spans"]))
                if m:
                    heads.append((k, ln["bbox"][1], int(m.group(1))))
    out = Path(out)
    out.mkdir(parents=True, exist_ok=True)
    for n in wanted:
        i = next(j for j, h in enumerate(heads) if h[2] == n)
        k, y0, _ = heads[i]
        p = doc[k]
        nxt = heads[i + 1] if i + 1 < len(heads) else None
        y1 = nxt[1] - 4 if nxt and nxt[0] == k else 0.9 * p.rect.height
        pix = p.get_pixmap(dpi=130, clip=fitz.Rect(25, y0 - 6, p.rect.width - 100, y1))
        pix.save(out / f"q{n:03d}.png")
        if nxt and nxt[0] != k:  # the question runs onto the next page
            q = doc[k + 1]
            pix = q.get_pixmap(dpi=130, clip=fitz.Rect(25, 60, q.rect.width - 100, nxt[1] - 4))
            pix.save(out / f"q{n:03d}b.png")
    print(f"{shift}: {len(wanted)} crop(s) -> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3:]])
