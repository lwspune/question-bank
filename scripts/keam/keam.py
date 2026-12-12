"""
KEAM lane tools (README.md has the method). One file because `python -P` does not put the
script's folder on sys.path, so sibling modules cannot be imported.

  python -P -E scripts/keam/keam.py render <paper> [dpi]     # work/<paper>/pNN.png + pNN.txt, answer lines blanked
  python -P -E scripts/keam/keam.py zoom <paper> <page> <top> <bottom> <out.png>
  python -P -E scripts/keam/keam.py key <paper>              # data/<paper>.key.json from the printed answer lines
  python -P -E scripts/keam/keam.py merge <paper> <batch.json>
  python -P -E scripts/keam/keam.py figures <paper>          # figures/<paper>/Qnnn.png + sheet.png from each crop
  python -P -E scripts/keam/keam.py compare <paper>          # our answers against CEE's key

CEE Kerala publishes each paper only as its FINAL ANSWER KEY: every question printed with
"Correct Answer : Option X" under it (or "-Question Cancelled"). The pages a solver reads are
rendered with those lines REDACTED (text and picture), so the blind solve never sees the key;
`key` reads them, in order, into the key file. Maths is mostly pictures in the PDF, so every
question is read from the page image; the text dump only helps with wording.
"""
import json
import re
import sys
from pathlib import Path

import fitz
from PIL import Image, ImageDraw

ROOT = Path("C:/Vilas/PYQVault/PYQs/KEAM")
DATA = Path(__file__).resolve().parent / "data"

# paper id -> source PDF (relative to ROOT). e = engineering (150 q), p = B.Pharm (75 q).
PAPERS = {
    "2024-e1": "2024/FINAL_05_06.pdf",
    "2024-e2": "2024/FINAL_06_06.pdf",
    "2024-e3": "2024/FINAL_07_06.pdf",
    "2024-e4": "2024/FINAL_08_06.pdf",
    "2024-e5": "2024/FINAL_09_06.pdf",
    "2024-p1": "2024/FINAL_10_06.pdf",
    "2025-e1": "2025/Final_Engg1_23042025.pdf",
    "2025-e2": "2025/Final_Engg2_25042025.pdf",
    "2025-e3": "2025/Final_Engg3_26042025.pdf",
    "2025-e4": "2025/Final_Engg4_27042025.pdf",
    "2025-e5": "2025/Final_Engg5_28042025.pdf",
    "2025-e6": "2025/Final_Engg6_29042025.pdf",
    "2025-p1": "2025/Final_Bpharm1_24042025.pdf",
    "2025-p2": "2025/Final_Bpharm2_24042025.pdf",
    "2025-p3": "2025/Final_Bpharm3_29042025.pdf",
    "2026-e1": "2026/17_04_eng_final.pdf",
    "2026-e2": "2026/18_04_eng_final.pdf",
    "2026-e3": "2026/19_04_eng_final.pdf",
    "2026-e4": "2026/20_04_eng_final.pdf",
    "2026-e5": "2026/21_04_eng_updated.pdf",
    "2026-e6": "2026/22_04_eng_final.pdf",
    "2026-p1": "2026/18_04_bpharm_final.pdf",
    "2026-p2": "2026/19_04_bpharm_final.pdf",
    "2026-p3": "2026/20_04_bpharm_final.pdf",
}
ANSWER = re.compile(r"Correct Answer\s*:\s*(?:Option\s*([A-E])|-?\s*Question\s+Cancelled)")


def total(paper: str) -> int:
    return 150 if paper.split("-")[1].startswith("e") else 75


def masked(paper: str) -> fitz.Document:
    """The paper with every answer line redacted (its text and anything drawn on that band)."""
    if paper not in PAPERS:
        sys.exit(f"unknown KEAM paper {paper!r}; known: {', '.join(PAPERS)}")
    doc = fitz.open(ROOT / PAPERS[paper])
    for page in doc:
        hits = page.search_for("Correct Answer")
        for r in hits:
            band = fitz.Rect(page.rect.x0, r.y0 - 1.5, page.rect.x1, r.y1 + 1.5)
            page.add_redact_annot(band, fill=(1, 1, 1))
        if hits:
            page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_PIXELS, graphics=fitz.PDF_REDACT_LINE_ART_REMOVE_IF_TOUCHED)
    return doc


def render(paper: str, dpi: int = 130):
    out = ROOT / "work" / paper
    out.mkdir(parents=True, exist_ok=True)
    doc = masked(paper)
    for i, page in enumerate(doc, start=1):
        page.get_pixmap(dpi=dpi).save(out / f"p{i:02d}.png")
        (out / f"p{i:02d}.txt").write_text(page.get_text(), encoding="utf-8")
    left = sum(len(p.search_for("Correct Answer")) for p in doc)
    print(f"{paper}: {len(doc)} pages -> {out}; answer lines left visible: {left}")


def zoom(paper: str, page_no: int, top: float, bottom: float, dest: str):
    page = masked(paper)[page_no - 1]
    r = page.rect
    clip = fitz.Rect(r.x0, r.y0 + top * r.height, r.x1, r.y0 + bottom * r.height)
    pix = page.get_pixmap(dpi=200, clip=clip)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    d = ImageDraw.Draw(img)
    W, H = img.size
    page_h = H / (bottom - top)
    for k in range(0, 21):
        x = int(W * k / 20)
        d.line([(x, 0), (x, H)], fill=(255, 0, 0) if k % 2 == 0 else (255, 170, 170), width=1)
        d.text((x + 2, 2), f"{k / 20:.2f}", fill=(255, 0, 0))
    f = (int(top * 20) + 1) / 20
    while f < bottom:
        y = int((f - top) * page_h)
        d.line([(0, y), (W, y)], fill=(0, 0, 255), width=1)
        d.text((2, y + 2), f"{f:.2f}", fill=(0, 0, 255))
        f = round(f + 0.05, 2)
    img.save(dest)
    print(f"{dest}: page {page_no}, {top}-{bottom}")


def key(paper: str):
    doc = fitz.open(ROOT / PAPERS[paper])
    text = "\n".join(p.get_text() for p in doc)
    cells = [m.group(1) or "X" for m in ANSWER.finditer(text)]
    if len(cells) != total(paper):
        sys.exit(f"{paper}: {len(cells)} answer lines, the paper has {total(paper)}")
    DATA.mkdir(exist_ok=True)
    (DATA / f"{paper}.key.json").write_text(json.dumps({str(i + 1): c for i, c in enumerate(cells)}, indent=1) + "\n", encoding="utf-8")
    print(f"{paper}: {len(cells)} answers, cancelled {[i + 1 for i, c in enumerate(cells) if c == 'X']}")


def merge(paper: str, batch: str):
    path = DATA / f"{paper}.questions.json"
    have = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {"paper": paper, "questions": []}
    new = json.loads(Path(batch).read_text(encoding="utf-8"))
    by_n = {q["n"]: q for q in have["questions"]}
    for q in new:
        by_n[q["n"]] = q
    have["questions"] = [by_n[n] for n in sorted(by_n)]
    DATA.mkdir(exist_ok=True)
    path.write_text(json.dumps(have, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    missing = [n for n in range(1, total(paper) + 1) if n not in by_n]
    print(f"{paper}: {len(by_n)} questions; added/replaced {[q['n'] for q in new]}; missing {len(missing)}" + (f" (first {missing[:5]})" if missing else ""))


def figures(paper: str):
    qs = json.loads((DATA / f"{paper}.questions.json").read_text(encoding="utf-8"))["questions"]
    doc = masked(paper)
    out = ROOT / "figures" / paper
    out.mkdir(parents=True, exist_ok=True)
    tiles = []
    for q in qs:
        if not q.get("figure"):
            continue
        c = q.get("crop")
        if not c:
            sys.exit(f"Q{q['n']}: figure without a crop")
        page = doc[c["page"] - 1]
        l, t, r, b = c["box"]
        R = page.rect
        clip = fitz.Rect(R.x0 + l * R.width, R.y0 + t * R.height, R.x0 + r * R.width, R.y0 + b * R.height)
        pix = page.get_pixmap(dpi=200, clip=clip)
        dest = out / f"Q{q['n']:03d}.png"
        pix.save(dest)
        img = Image.open(dest).convert("RGB")
        tile = Image.new("RGB", (img.width, img.height + 22), "white")
        tile.paste(img, (0, 22))
        ImageDraw.Draw(tile).text((4, 4), f"Q{q['n']}", fill=(255, 0, 0))
        tiles.append(tile)
    if tiles:
        W = max(t.width for t in tiles)
        sheet = Image.new("RGB", (W, sum(t.height for t in tiles)), "white")
        y = 0
        for t in tiles:
            sheet.paste(t, (0, y))
            y += t.height
        sheet.save(out / "sheet.png")
    print(f"{paper}: {len(tiles)} figure(s) -> {out}")


def compare(paper: str):
    qs = json.loads((DATA / f"{paper}.questions.json").read_text(encoding="utf-8"))["questions"]
    k = json.loads((DATA / f"{paper}.key.json").read_text(encoding="utf-8"))
    same, diff, cancelled = 0, [], []
    for q in qs:
        cell = k[str(q["n"])]
        ours = q.get("answer")
        if cell == "X":
            cancelled.append(q["n"])
        elif ours == cell:
            same += 1
        else:
            diff.append(f"Q{q['n']}: ours {ours}, CEE {cell}")
    print(f"{paper}: {same}/{len(qs) - len(cancelled)} agree; cancelled {cancelled}")
    for d in diff:
        print("  " + d)


def main():
    cmd, args = sys.argv[1], sys.argv[2:]
    if cmd == "render":
        render(args[0], int(args[1]) if len(args) > 1 else 130)
    elif cmd == "zoom":
        zoom(args[0], int(args[1]), float(args[2]), float(args[3]), args[4])
    elif cmd == "key":
        key(args[0])
    elif cmd == "merge":
        merge(args[0], args[1])
    elif cmd == "figures":
        figures(args[0])
    elif cmd == "compare":
        compare(args[0])
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
