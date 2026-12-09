"""Redraw the figures whose extracted picture keeps ExamGOAL's watermark (colour fills defeat
figures.py's pale-pixel filter). Run after figures.py: it overwrites the listed files.

Usage: python -P -E scripts/mhtcet-bio/redraw.py

Only figures redrawn faithfully live here: the same labels, the same shapes, nothing added. The
pie chart is the share of known species by group, read off the printed chart (no numbers are
printed on it, so none are drawn).
"""
import math
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

FIG = Path(__file__).parent / "data" / "figures"

# The species pie that 22 April Shift II Q1 and 25 April Shift I Q97 both print.
PIE = [("Eubacteria", 1.3, "#7b3294"), ("Protists", 3.6, "#f4a522"), ("Fungi", 6.0, "#e7298a"), ("Plants", 15.0, "#1b9e43"), ("Animals", 74.1, "#3b3b3b")]
# Where each label sits, as on the printed chart (Eubacteria to the left, the rest to the right).
LABEL_AT = {"Eubacteria": (-0.7, 1.3), "Protists": (0.35, 1.32), "Fungi": (0.95, 1.12), "Plants": (1.2, 0.6), "Animals": (1.15, -0.55)}
PIE_FILES = [("2026-apr-22-s2", 1), ("2026-apr-25-s1", 97)]


def pie(path):
    labels, sizes, colours = zip(*PIE)
    fig, ax = plt.subplots(figsize=(6.4, 4.4), dpi=150)
    wedges, _ = ax.pie(sizes, colors=colours, startangle=100, counterclock=False, wedgeprops={"edgecolor": "white", "linewidth": 1.5})
    for w, label in zip(wedges, labels):
        ang = math.radians((w.theta1 + w.theta2) / 2)
        x, y = math.cos(ang), math.sin(ang)
        tx, ty = LABEL_AT[label]
        ax.annotate(label, xy=(0.75 * x, 0.75 * y), xytext=(tx, ty), ha="left" if tx >= 0 else "right", va="center", fontsize=12, family="serif", arrowprops={"arrowstyle": "-", "color": "black", "lw": 0.8})
    ax.set_xlim(-1.9, 1.9)
    ax.set_ylim(-1.15, 1.45)
    ax.set_aspect("equal")
    fig.savefig(path, bbox_inches="tight", facecolor="white")
    plt.close(fig)


def main():
    for shift, n in PIE_FILES:
        path = FIG / shift / f"q{n:03d}.png"
        path.parent.mkdir(parents=True, exist_ok=True)
        pie(path)
        print(f"redrew {path.relative_to(FIG)}")


if __name__ == "__main__":
    main()
