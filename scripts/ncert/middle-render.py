"""Page pictures of one chapter, for reading. python scripts/ncert/middle-render.py <pdf> <outDir>

p-00.jpg is the chapter's first page. Some books print their own SOLUTIONS after the
chapter: those pages go to <outDir>-key/ and a drafting agent never opens them, because
the key is what its answers are compared with.
"""
import sys, os, re, fitz
pdf, out = sys.argv[1:3]
d = fitz.open(pdf)
key = next((i for i, p in enumerate(d) if i > 2 and re.search(r"CHAPTER\s+\d+\s+SOLUTIONS|^\s*SOLUTIONS\s*$", p.get_text(), re.M)), len(d))
for i, p in enumerate(d):
    to = out if i < key else out + "-key"
    os.makedirs(to, exist_ok=True)
    p.get_pixmap(dpi=110, colorspace=fitz.csRGB).save(os.path.join(to, "p-%02d.jpg" % i), jpg_quality=65)
print(key, "chapter pages", "+ %d key pages (do not open)" % (len(d) - key) if key < len(d) else "")
