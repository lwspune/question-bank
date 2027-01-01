"""Clean redraws of two scanned MHT-CET figures (same content as the print). See ../2026/draw.py."""
import math
import os
import sys

from matplotlib.patches import Circle

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "2026"))
from draw import graph, molecule  # noqa: E402

# 2025, 22 April Shift I, Q82: the scan printed the methyl group as CH with a raised 3.
molecule("O=Cc1ccc(C)c(C(=O)O)c1", f"{HERE}/2025-apr-22-s1-q82.png", up=5)


# 2023, 9 May Shift 1, Q38: P, O, C and Q on one straight axis, PO = OQ.
def q38(ax, np):
    r, x = 1.0, 1.55
    ax.add_patch(Circle((0, 0), r, fill=False, lw=1.8))
    p, q = -r - x, -r + x
    ax.plot([p - 0.4, 2.2], [0, 0], color="black", lw=1.6)
    t = math.radians(146)
    m = (r * math.cos(t), r * math.sin(t))
    for a, b in (((p, 0), m), (m, (q, 0))):
        ax.plot([a[0], b[0]], [a[1], b[1]], color="black", lw=1.6)
        k = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
        d = (b[0] - a[0], b[1] - a[1])
        ax.annotate("", xy=(k[0] + 0.06 * d[0], k[1] + 0.06 * d[1]), xytext=k,
                    arrowprops=dict(arrowstyle="-|>", color="black", lw=1.6, mutation_scale=16))
    ax.plot([0, 1.6 * m[0]], [0, 1.6 * m[1]], color="black", lw=1.4, ls="--")
    for px, name, dx in ((p, "P", 0), (-r, "O", -0.14), (0, "C", 0), (q, "Q", 0.04)):
        ax.plot([px], [0], "ko", ms=3.5)
        ax.text(px + dx, -0.1, f"${name}$", ha="center", va="top", fontsize=17)
    ax.set_aspect("equal")
    ax.axis("off")


graph(f"{HERE}/2023-may-9-s1-q38.png", q38, size=(6.4, 3.0))
