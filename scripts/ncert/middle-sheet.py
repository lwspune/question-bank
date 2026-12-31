"""One picture of a chapter's drawn figures, for reading. python -P scripts/ncert/middle-sheet.py <id> <out.png> [cols] [from]"""
import glob, os, sys
from PIL import Image, ImageDraw
id, out = sys.argv[1:3]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 4; start = int(sys.argv[4]) if len(sys.argv) > 4 else 0
fs = sorted(glob.glob(f"scripts/ncert/out/{id}-figs/*.png"))[start:start + 6 * cols]
w = 1560 // cols; ims = []
for f in fs:
    i = Image.open(f).convert("RGB"); i.thumbnail((w - 12, w)); ims.append(i)
rows = [range(k, min(k + cols, len(fs))) for k in range(0, len(fs), cols)]
hs = [max(ims[k].height for k in r) + 24 for r in rows]
c = Image.new("RGB", (1560, sum(hs) or 10), "white"); d = ImageDraw.Draw(c); y = 0
for r, h in zip(rows, hs):
    for n, k in enumerate(r):
        d.text((n * w + 6, y + 3), os.path.basename(fs[k]), fill="red"); c.paste(ims[k], (n * w + 6, y + 18)); d.rectangle((n * w, y, n * w + w - 1, y + h - 1), outline="#ccc")
    y += h
c.save(out); print(len(fs), "figures")
