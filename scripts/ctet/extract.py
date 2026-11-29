"""Extract one CTET booklet: its English text lines and an image of every page.

    python -P scripts/ctet/extract.py <pdf> <out_dir> <two_column: 0|1> [dpi]

Writes <out_dir>/lines.json  [{p, x, t}] English only, in reading order
       <out_dir>/pNN.png     every page, for the agents (Hindi, figures, checking)

English vs Hindi is decided by FONT, not by guessing from characters: CBSE sets
Hindi in Chanakya / SHREE-DEV (legacy encodings that extract as junk) or in
Kokila with real Devanagari. A span in a Hindi font, or carrying Devanagari or
the private-use glyph those fonts emit, is Hindi and is left to the images.
2023 prints the two languages side by side, so only the left half is read.
Justified text arrives one word per span; spans on one baseline are joined.
"""
import json
import os
import re
import sys

import fitz

HINDI_FONT = re.compile(r"chanakya|shree-dev", re.I)
HINDI_CHARS = re.compile(r"[ऀ-ॿ]")


def is_hindi(s):
    return HINDI_FONT.search(s["font"]) or HINDI_CHARS.search(s["text"])


def join_spans(spans):
    """Join one baseline's spans. Some booklets split words into syllable spans
    ("as sess ment"), so a space goes in only where the PDF leaves a gap."""
    out = ""
    prev = None
    for s in spans:
        text = s["text"]
        if prev is not None:
            gap = s["bbox"][0] - prev["bbox"][2]
            if gap > 0.15 * s["size"] and not out.endswith(" ") and not text.startswith(" "):
                out += " "
        out += text
        prev = s
    return re.sub(r"\s+", " ", out).strip()


def rows_of(spans):
    rows = {}
    for s in spans:
        rows.setdefault(round(s["bbox"][3] / 2.5), []).append(s)
    return [sorted(rows[k], key=lambda s: s["bbox"][0]) for k in sorted(rows)]


def span_text(s):
    """A span's text from its characters. Some 2026 booklets carry a space at
    every hyphenation point ("as sess ment") that takes no room on the page: the
    next letter starts where the space does. Those spaces are dropped; a real
    space moves the next letter along."""
    chars = s["chars"]
    out = []
    for i, c in enumerate(chars):
        if c["c"] == " " and i + 1 < len(chars) and chars[i + 1]["bbox"][0] <= c["bbox"][0] + 0.5:
            continue
        out.append(c["c"])
    return "".join(out)


def english_lines(doc, two_column):
    out = []
    for pi, page in enumerate(doc):
        half = page.rect.width * 0.5
        spans = []
        for block in page.get_text("rawdict")["blocks"]:
            for line in block.get("lines", []):
                for s in line["spans"]:
                    s = dict(s, text=span_text(s))
                    if s["text"].strip():
                        spans.append(s)
        if two_column:
            # 2023 prints the languages side by side, English left. Where the
            # right column is English too (the language parts), read it after
            # the left one; where it is Hindi, leave it to the images.
            left = [s for s in spans if s["bbox"][0] < half]
            right = [s for s in spans if s["bbox"][0] >= half]
            hindi_right = sum(len(s["text"]) for s in right if is_hindi(s))
            english_right = sum(len(s["text"]) for s in right if not is_hindi(s))
            columns = [left] if hindi_right > english_right else [left, right]
        else:
            columns = [spans]
        for col in columns:
            for row in rows_of([s for s in col if not is_hindi(s)]):
                text = join_spans(row)
                if text:
                    out.append({"p": pi + 1, "x": round(row[0]["bbox"][0]), "t": text})
    return out


def main():
    pdf, out_dir, two = sys.argv[1], sys.argv[2], sys.argv[3] == "1"
    dpi = int(sys.argv[4]) if len(sys.argv) > 4 else 150
    os.makedirs(out_dir, exist_ok=True)
    doc = fitz.open(pdf)
    lines = english_lines(doc, two)
    with open(os.path.join(out_dir, "lines.json"), "w", encoding="utf-8") as f:
        json.dump(lines, f, ensure_ascii=False)
    for i, page in enumerate(doc):
        page.get_pixmap(dpi=dpi).save(os.path.join(out_dir, f"p{i + 1:02d}.png"))
    print(f"{len(doc)} pages, {len(lines)} English lines -> {out_dir}")


if __name__ == "__main__":
    main()
