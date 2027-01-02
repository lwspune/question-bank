"""Organic chemistry drawings for draw.py: bond-line structures and curved-arrow mechanisms.

Spec: {"kind": "reaction", "w": 360, "h": 200, "items": [...]}. Units are phone pixels (360 wide is a
phone card), y runs DOWN, origin top left. Items:

  {"t": "mol", "at": [x, y], "atoms": [[x, y, label?], ...], "bonds": [[i, j, order?, colour?], ...],
   "smiles": "..."}    a molecule. A blank label is a carbon. `smiles` is REQUIRED and the drawn atoms and
                       bonds must be that molecule (RDKit, without stereo), or the figure is refused.
                       order: 1, 2, 3, "wedge", "dash", "ring" (double bond, inner line towards the ring centre).
                       A bond colour also makes it thick.
  {"t": "text", "at": [x, y], "s": "CH₃", "c"?, "size"?, "b"?, "a"?: "center"|"left"|"right"}
  {"t": "arrow", "p": [x1, y1, x2, y2]}                     reaction arrow
  {"t": "curve", "p": [x1, y1, cx, cy, x2, y2]}             electron-pair arrow, blue
  {"t": "line"|"dots", "p": [...], "c"?, "w"?}   {"t": "lp", "at": [x, y]}   {"t": "dot", "at": [x, y], "c"?}
"""
import math
import re

import matplotlib.pyplot as plt
from matplotlib.patches import Circle, FancyArrowPatch, PathPatch, Polygon
from matplotlib.path import Path

INK, BLUE, ORANGE, GREEN, GREY, PALE = "#111827", "#1D4ED8", "#B45309", "#15803D", "#4B5563", "#D1D5DB"
COL = {"ink": INK, "blue": BLUE, "orange": ORANGE, "green": GREEN, "grey": GREY, "pale": PALE}
SUB, SUP = dict(zip("₀₁₂₃₄₅₆₇₈₉", "0123456789")), {"⁺": "+", "⁻": "-", "²": "2", "³": "3"}
# What each label stands for; the FIRST atom is the one the bond meets.
FRAG = {"": "C", "C": "C", "H": "[H]", "Br": "Br", "Cl": "Cl", "I": "I", "F": "F", "X": "*", "O": "O", "N": "N", "S": "S", "OH": "O", "HO": "O",
        "CH₃": "C", "H₃C": "C", "C₂H₅": "CC", "CH₂": "C", "NO₂": "[N+](=O)[O-]", "O₂N": "[N+](=O)[O-]", "MgCl": "[Mg]Cl", "O⁻": "[O-]",
        "N⁺": "[N+]", "Cl⁺": "[Cl+]", "O⁺H₂": "[OH2+]", "R": "*", "E": "*", "ONa": "O[Na]", "CCl₃": "C(Cl)(Cl)Cl", "Ag": "[Ag]", "H₅C₂": "CC", "C⁻": "[C-]", "P": "P"}


def rich(s):
    """Unicode sub/superscripts -> mathtext, so every font draws them the same size."""
    s = re.sub("[" + "".join(SUB) + "]+", lambda m: "$_{\\mathregular{" + "".join(SUB[c] for c in m.group()) + "}}$", s)
    return re.sub("[" + "".join(SUP) + "]+", lambda m: "$^{\\mathregular{" + "".join(SUP[c] for c in m.group()) + "}}$", s)


def graph(m):
    """RDKit molecule from the drawn atoms and bonds (no stereo)."""
    from rdkit import Chem

    rw, first = Chem.RWMol(), []
    for a in m["atoms"]:
        label = a[2] if len(a) > 2 else ""
        if label not in FRAG:
            raise ValueError(f"unknown atom label {label!r}")
        f = Chem.MolFromSmiles(FRAG[label], sanitize=False)
        off = rw.GetNumAtoms()
        for at in f.GetAtoms():
            n = Chem.Atom(at.GetAtomicNum())
            n.SetFormalCharge(at.GetFormalCharge())
            rw.AddAtom(n)
        for b in f.GetBonds():
            rw.AddBond(off + b.GetBeginAtomIdx(), off + b.GetEndAtomIdx(), b.GetBondType())
        first.append(off)
    kinds = {2: Chem.BondType.DOUBLE, "ring": Chem.BondType.DOUBLE, 3: Chem.BondType.TRIPLE}
    for b in m["bonds"]:
        rw.AddBond(first[b[0]], first[b[1]], kinds.get(b[2] if len(b) > 2 else 1, Chem.BondType.SINGLE))
    for i in m.get("plus", []):
        rw.GetAtomWithIdx(first[i]).SetFormalCharge(1)
    for i in m.get("minus", []):
        rw.GetAtomWithIdx(first[i]).SetFormalCharge(-1)
    return rw.GetMol()


def canon(mol):
    from rdkit import Chem

    Chem.SanitizeMol(mol)
    return Chem.MolToSmiles(Chem.RemoveHs(mol), isomericSmiles=False)


def check_mol(m):
    from rdkit import Chem

    want = Chem.MolFromSmiles(m.get("smiles") or "", sanitize=True)
    if not m.get("smiles") or want is None:
        raise ValueError("every molecule needs a valid smiles")
    got, exp = canon(graph(m)), canon(want)
    if got != exp:
        raise ValueError(f"the drawing is {got}, the smiles says {exp}")


def draw_mol(ax, m):
    check_mol(m)
    ox, oy = m["at"]
    P = [(ox + a[0], oy + a[1]) for a in m["atoms"]]
    lab = [a[2] if len(a) > 2 else "" for a in m["atoms"]]
    for b in m["bonds"]:
        i, j = b[0], b[1]
        o = b[2] if len(b) > 2 else 1
        c = COL[b[3]] if len(b) > 3 else INK
        w = 3.2 if len(b) > 3 else 1.8
        (x1, y1), (x2, y2) = P[i], P[j]
        d = math.hypot(x2 - x1, y2 - y1)
        ux, uy = (x2 - x1) / d, (y2 - y1) / d
        # stop short of a written label, more so sideways where the letters are
        gap = lambda s: 0 if not s else (10 if len(s) > 1 else 8) if abs(ux) > 0.8 else 9
        x1, y1, x2, y2 = x1 + ux * gap(lab[i]), y1 + uy * gap(lab[i]), x2 - ux * gap(lab[j]), y2 - uy * (gap(lab[j]) + (2 if uy > 0.8 else 0))
        nx, ny = -uy, ux
        ln = lambda s, e, k=0.0: ax.plot([x1 + nx * k + ux * s, x2 + nx * k - ux * e], [y1 + ny * k + uy * s, y2 + ny * k - uy * e], color=c, lw=w * 0.72, solid_capstyle="round", zorder=2)
        if o == "wedge":
            ax.add_patch(Polygon([(x1, y1), (x2 + nx * 3.6, y2 + ny * 3.6), (x2 - nx * 3.6, y2 - ny * 3.6)], color=c, lw=0, zorder=2))
        elif o == "dash":
            for k in range(1, 7):
                t, h = k / 6, 0.5 + 3.4 * k / 6
                x, y = x1 + (x2 - x1) * t, y1 + (y2 - y1) * t
                ax.plot([x + nx * h, x - nx * h], [y + ny * h, y - ny * h], color=c, lw=0.95, zorder=2)
        elif o == 2:
            ln(0, 0, 2.2), ln(0, 0, -2.2)
        elif o == 3:
            ln(0, 0), ln(0, 0, 4), ln(0, 0, -4)
        elif o == "ring":
            ring = m["ring"]
            cx, cy = sum(P[k][0] for k in ring) / len(ring), sum(P[k][1] for k in ring) / len(ring)
            k = 4.5 if (cx - x1) * nx + (cy - y1) * ny > 0 else -4.5
            ln(0, 0), ln(4, 4, k)
        else:
            ln(0, 0)
    for (x, y), s in zip(P, lab):
        if s:
            # a group is anchored on the atom that is bonded: OH at its O, HO at its O
            n = len(s.replace("⁺", "").replace("⁻", ""))
            a = "center" if n <= 1 or s in ("Br", "Cl") else ("right" if s in ("HO", "H₃C", "O₂N", "H₅C₂", "Ag") else "left")
            dx = {"center": 0, "left": -5, "right": 5}[a]
            put(ax, x + dx, y, s, INK if s not in m.get("hi", {}) else COL[m["hi"][s]], 13 if n < 3 else 12, a, n < 3 and s != "H")
    for i in m.get("plus", []):
        if lab[i] in ("", "C"):
            put(ax, P[i][0] + m.get("sign", [9, -9])[0], P[i][1] + m.get("sign", [9, -9])[1], "+", ORANGE, 15, "center", True)
    for i in m.get("minus", []):
        if lab[i] in ("", "C"):
            put(ax, P[i][0] + m.get("sign", [9, -9])[0], P[i][1] + m.get("sign", [9, -9])[1], "–", ORANGE, 15, "center", True)


def put(ax, x, y, s, c=INK, size=13, a="center", bold=False):
    ax.text(x, y, rich(s), color=c, fontsize=size * 0.72, ha=a, va="center", fontweight="bold" if bold else "normal", family=["Arial", "DejaVu Sans"], zorder=4)


def draw_reaction(s, out):
    w, h = s["w"], s["h"]
    fig = plt.figure(figsize=(w / 100, h / 100), dpi=300)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, w), ax.set_ylim(h, 0), ax.axis("off")
    for it in s["items"]:
        t, c = it["t"], COL[it.get("c", "ink")]
        if t == "mol":
            draw_mol(ax, it)
        elif t == "text":
            x, y = it["at"]
            if not (0 <= x <= w and 0 <= y <= h):
                raise ValueError(f"text {it['s']!r} is off the page")
            put(ax, x, y, it["s"], c, it.get("size", 13), it.get("a", "center"), it.get("b", False))
        elif t == "arrow":
            x1, y1, x2, y2 = it["p"]
            ax.add_patch(FancyArrowPatch((x1, y1), (x2, y2), arrowstyle="-|>", mutation_scale=9, lw=1.1, color=c, shrinkA=0, shrinkB=0))
        elif t == "curve":
            x1, y1, cx, cy, x2, y2 = it["p"]
            d = math.hypot(x2 - cx, y2 - cy)
            ux, uy = (x2 - cx) / d, (y2 - cy) / d
            ax.add_patch(PathPatch(Path([(x1, y1), (cx, cy), (x2 - ux * 5, y2 - uy * 5)], [1, 3, 3]), fc="none", ec=BLUE, lw=1.35, zorder=5))
            ax.add_patch(Polygon([(x2, y2), (x2 - ux * 9 - uy * 4, y2 - uy * 9 + ux * 4), (x2 - ux * 9 + uy * 4, y2 - uy * 9 - ux * 4)], color=BLUE, lw=0, zorder=5))
        elif t in ("line", "dots"):
            x1, y1, x2, y2 = it["p"]
            ax.plot([x1, x2], [y1, y2], color=c, lw=it.get("w", 1.8) * 0.72, ls="-" if t == "line" else (0, (2.5, 2.5)), zorder=1)
        elif t == "lp":
            for k in (-3, 3):
                ax.add_patch(Circle((it["at"][0], it["at"][1] + k), 1.5, color=BLUE, lw=0, zorder=5))
        elif t == "dot":
            ax.add_patch(Circle(it["at"], it.get("r", 4.5), color=COL[it.get("c", "green")], lw=0, zorder=3))
        else:
            raise ValueError(f"unknown item {t!r}")
    # every word must lie on the page: a cut label is the commonest fault
    fig.canvas.draw()
    for tx in ax.texts:
        bb = tx.get_window_extent().transformed(ax.transData.inverted())
        if min(bb.x0, bb.x1) < 0 or max(bb.x0, bb.x1) > w or min(bb.y0, bb.y1) < 0 or max(bb.y0, bb.y1) > h:
            plt.close(fig)
            raise ValueError(f"text {tx.get_text()!r} runs off the page")
    boxes = [(tx.get_text(), tx.get_window_extent()) for tx in ax.texts]
    hit = [(a, b) for i, (a, p) in enumerate(boxes) for b, q in boxes[i + 1:] if min(p.x1, q.x1) - max(p.x0, q.x0) > 3 and min(p.y1, q.y1) - max(p.y0, q.y0) > 9]
    fig.savefig(out, dpi=300, facecolor="white")
    plt.close(fig)
    return {"overlaps": hit} if hit else None


def selftest(tmp):
    import os

    out = os.path.join(tmp, "r.png")
    ok = {"t": "mol", "at": [90, 60], "atoms": [[-28, 16], [0, 0], [28, 16], [0, -30, "Br"]], "bonds": [[0, 1], [1, 2], [1, 3]], "smiles": "CC(Br)C"}
    page = {"kind": "reaction", "w": 200, "h": 120, "items": [ok]}
    draw_reaction(page, out)
    assert os.path.getsize(out) > 1000
    for bad, word in (({**ok, "smiles": "CCCBr"}, "drawing is"), ({**ok, "smiles": ""}, "smiles"), ({"t": "text", "at": [195, 20], "s": "a long label"}, "off the page")):
        try:
            draw_reaction({**page, "items": [bad]}, out)
        except ValueError as e:
            assert word in str(e), e
        else:
            raise AssertionError(f"must be refused: {bad}")
    assert rich("CH₃") == "CH$_{\\mathregular{3}}$"
