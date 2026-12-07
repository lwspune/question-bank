# Convert a Group E question picture (GIF or PNG, as Word saved it) to PNG,
# the only formats the Word export embeds being PNG and JPEG. The picture is
# the source's own drawing: converted, never redrawn or resized.
#
#   python scripts/afcat/picture-to-png.py <jobs.json>
#
# jobs.json is a list of {src, out}.
import json
import sys

import fitz  # PyMuPDF

def on_white(pix: fitz.Pixmap) -> fitz.Pixmap:
    """Composite a picture with transparency onto white (a GIF's transparent
    pixels decode as black, which would show as a black box)."""
    if not pix.alpha:
        return pix
    n, colors, s = pix.n, pix.n - 1, pix.samples
    out = bytearray()
    for i in range(0, len(s), n):
        a = s[i + colors]
        for c in range(colors):
            out.append((s[i + c] * a + 255 * (255 - a)) // 255)
    cs = fitz.csRGB if colors == 3 else fitz.csGRAY
    return fitz.Pixmap(cs, pix.width, pix.height, bytes(out), False)


for job in json.load(open(sys.argv[1], encoding="utf8")):
    pix = on_white(fitz.Pixmap(job["src"]))
    pix.save(job["out"])
    print(f"{job['out']}  {pix.width}x{pix.height}")
