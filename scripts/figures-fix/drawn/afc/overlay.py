"""Lay each new drawing on the old picture and report lines that are in one and not the other.
usage: overlay.py <before dir> <out dir> <name prefix or name> ...
Writes <out>/<name>: grey = both, RED = only in the old picture, BLUE = only in ours.
A faint printed line (up to FAINT) counts as present, so a hit is a line that is really missing.
Prints per picture the unmatched pixel count and the boxes (old-picture pixels) of each patch."""
import glob, json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
HERE = os.path.dirname(os.path.abspath(__file__))
B, O = sys.argv[1:3]
os.makedirs(O, exist_ok=True)
Z, TOL, DARK, FAINT = 3, 2, 140, 215
for pre in sys.argv[3:]:
    for p in sorted(glob.glob(os.path.join(HERE, pre + "*.png"))):
        n = os.path.basename(p)
        a = Image.open(os.path.join(B, n)).convert("RGB").convert("L")
        w, h = a.size
        A = np.array(a.resize((w * Z, h * Z), Image.BICUBIC))
        ours = Image.open(p).convert("L")
        C = np.array(ours.resize((w * Z, round(ours.height * w * Z / ours.width)), Image.LANCZOS))
        k = max(len(A), len(C))
        A, C = (np.pad(m, ((0, k - len(m)), (0, 0)), constant_values=255) for m in (A, C))
        t = os.path.join(HERE, ".text", n[:-4] + ".json")
        for x0, y0, x1, y1 in json.load(open(t)) if os.path.exists(t) else []:
            s = np.s_[max(0, int(y0 * Z)):int(y1 * Z) + 1, max(0, int(x0 * Z)):int(x1 * Z) + 1]
            A[s] = C[s] = 255
        oa = (A < DARK) & (N.distance_transform_edt(C >= FAINT) > TOL * Z)
        oc = (C < DARK) & (N.distance_transform_edt(A >= FAINT) > TOL * Z)
        im = np.full(A.shape + (3,), 255, np.uint8)
        im[(A < DARK) | (C < DARK)] = 190
        im[oa] = (225, 0, 0); im[oc] = (0, 60, 235)
        Image.fromarray(im).save(os.path.join(O, n))
        out = []
        for m, tag in ((oa, "old"), (oc, "ours")):
            l, k = N.label(N.binary_dilation(m, iterations=4))
            for i, s in enumerate(N.find_objects(l)):
                c = int(m[s].sum())
                if c > 12:
                    out.append((c, f"{tag}@{s[1].start//Z},{s[0].start//Z}-{s[1].stop//Z},{s[0].stop//Z}"))
        out.sort(reverse=True)
        print(n[:-4], "OK" if not out else f"{sum(c for c, _ in out)} " + " ".join(x for _, x in out[:6]))
