"""Page pictures of one chapter, for reading. python scripts/ncert/middle-render.py <pdf> <outDir>"""
import sys, os, fitz
pdf, out = sys.argv[1:3]
os.makedirs(out, exist_ok=True)
d = fitz.open(pdf)
for i, p in enumerate(d):
    p.get_pixmap(dpi=120, colorspace=fitz.csRGB).save(os.path.join(out, "p-%02d.jpg" % i), jpg_quality=70)
print(len(d), "pages")
