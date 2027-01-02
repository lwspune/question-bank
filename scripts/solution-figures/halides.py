"""MHT-CET Chemistry, Halogen Derivatives of Alkanes: the solution drawings, as `reaction` specs (chem.py).

    python scripts/solution-figures/halides.py            writes data/organic/halides.json

One drawing serves every question it lists (8-character id prefixes).
"""
import json
import math
import os

DX, DY = 28, 16
FIGS = {}


def fig(name, h, ids, *items):
    flat = []
    for i in items:
        flat.extend(i if isinstance(i, list) else [i])
    FIGS[name] = {"ids": ids.split(), "spec": {"kind": "reaction", "w": 360, "h": h, "items": flat}}


def T(x, y, s, c="ink", size=12, b=False, a="center"):
    return {"t": "text", "at": [x, y], "s": s, "c": c, "size": size, "b": b, "a": a}


def A(x1, y1, x2, y2): return {"t": "arrow", "p": [x1, y1, x2, y2]}
def CV(*p): return {"t": "curve", "p": list(p)}
def LN(*p, c="pale"): return {"t": "line", "p": list(p), "c": c, "w": 1}
def DOTS(*p): return {"t": "dots", "p": list(p)}
def LP(x, y): return {"t": "lp", "at": [x, y]}
def DOT(x, y, c="green"): return {"t": "dot", "at": [x, y], "c": c}


def mol(x, y, atoms, bonds, smiles, **k):
    return {"t": "mol", "at": [x, y], "atoms": [list(a) for a in atoms], "bonds": [list(b) for b in bonds], "smiles": smiles, **k}


def zz(x, y, n, high, smiles, subs=(), order=None, col=None, **k):
    """Zig-zag chain of n carbons from x; `high`: the first one is up. subs: (carbon, label, dx, dy, colour?)."""
    at = [(i * DX, 0 if (i % 2 == 0) == high else DY) for i in range(n)]
    bo = [[i, i + 1, (order or {}).get(i, 1)] + ([col[i]] if col and i in col else []) for i in range(n - 1)]
    for s in subs:
        at.append((at[s[0]][0] + s[2], at[s[0]][1] + s[3], s[1]))
        bo.append([s[0], len(at) - 1, 1] + ([s[4]] if len(s) > 4 else []))
    return mol(x, y, at, bo, smiles, **k)


def hexa(r=21, flat=False):
    return [(round(r * math.sin(math.radians(60 * i + (90 if flat else 0))), 1), round(-r * math.cos(math.radians(60 * i + (90 if flat else 0))), 1)) for i in range(6)]


def benz(x, y, subs, smiles, r=21, flat=False, length=19, chain=(), **k):
    """Benzene ring at its centre. subs: {ring carbon: label or (label, colour)}; carbon 0 is the top (right if flat), clockwise."""
    at = hexa(r, flat)
    bo = [[i, (i + 1) % 6, "ring" if i % 2 == 0 else 1] for i in range(6)]
    for i, s in subs.items():
        s = s if isinstance(s, tuple) else (s,)
        px, py = at[i][0], at[i][1]
        f = (r + length) / r
        at.append((px * f, py * f, s[0]))
        bo.append([i, len(at) - 1, 1] + list(s[1:]))
    for a, b in chain:
        at.append(a)
        bo.append(b)
    return mol(x, y, at, bo, smiles, ring=[0, 1, 2, 3, 4, 5], **k)


def cross(x, y, lab, smiles, side=1, n=3, up=False, col=None):
    """A carbon with n methyls and one group on the right (side=1) or left."""
    me = [(-26 * side, 0), (0, -26), (0, 26)][:n]
    return mol(x, y, [(0, 0), *me, (28 * side, 0, lab)], [*[[0, i + 1, 1] for i in range(n)], [0, n + 1, 1] + ([col] if col else [])], smiles)


def grid(cells):
    """2 x 2 cells: (items drawn for centre x and chain-top y, name, note, colour)."""
    out = [LN(180, 8, 180, 252), LN(10, 128, 350, 128)]
    for i, (make, name, note, c) in enumerate(cells):
        cx, y = (92, 268)[i % 2], (46, 172)[i // 2]
        out += make(cx, y) + [T(cx, y + 58, name, "green" if c == "green" else "ink", 12, c == "green"), T(cx, y + 73, note, c, 11)]
    return out


def ch(n, high, smiles, subs=(), dots=(), **k):
    def make(cx, y):
        x = cx - (n - 1) * DX / 2
        return [zz(x, y, n, high, smiles, subs, **k)] + [DOT(x + d * DX, y + (0 if (d % 2 == 0) == high else DY)) for d in dots]
    return make


O = "orange"
# ---------- chiral carbons
for X, nm, ids in (("I", "iodo", "6d3d45a5 a1ac5478"), ("Br", "bromo", "b38624c9")):
    fig("chiral-" + nm, 260, ids, grid([
        (ch(3, False, f"CC({X})C", [(1, X, 0, -28)], col={0: O, 1: O}), f"2-{nm}propane", "two CH₃ on C2", O),
        (ch(4, False, f"CC(C)({X})CC", [(1, X, 14, -25), (1, "", -14, -25, O)], col={0: O}), f"2-{nm}-2-methylbutane", "two CH₃ on C2", O),
        (ch(4, False, f"CC({X})C(C)C", [(1, X, 0, -28), (2, "", 0, 28)], [1]), f"2-{nm}-3-methylbutane", f"H, {X}, CH₃, CH(CH₃)₂: all different", "green"),
        (ch(5, True, f"CCC({X})CC", [(2, X, 0, -28)], col={0: O, 1: O, 2: O, 3: O}), f"3-{nm}pentane", "two C₂H₅ on C3", O)]))
fig("chiral-c4h9br", 260, "245b0d98", grid([
    (ch(4, False, "CCCCBr", [(3, "Br", 28, 16)]), "n-butyl bromide", "C–Br carbon has two H", "grey"),
    (ch(4, False, "CC(Br)CC", [(1, "Br", 0, -28)], [1]), "sec-butyl bromide", "H, Br, CH₃, C₂H₅: all different", "green"),
    (ch(3, False, "CC(C)CBr", [(1, "", 0, -28, O), (2, "Br", 28, -16)], col={0: O}), "isobutyl bromide", "two CH₃ on C2", O),
    (ch(3, False, "CC(C)(C)Br", [(1, "", -14, -25, O), (1, "Br", 14, -25)], col={0: O, 1: O}), "tert-butyl bromide", "three CH₃ on C2", O)]))
fig("optical-iodo", 260, "1de535fe", grid([
    (ch(6, True, "CCC(I)CCC", [(2, "I", 0, -28)], [2]), "3-iodohexane", "C3 is chiral", "grey"),
    (ch(5, False, "CC(I)CCC", [(1, "I", 0, -28)], [1]), "2-iodopentane", "C2 is chiral", "grey"),
    (ch(4, False, "CC(C)(I)CC", [(1, "I", 14, -25), (1, "", -14, -25, O)], col={0: O}), "2-iodo-2-methylbutane", "two CH₃ on C2: not chiral", O),
    (ch(4, False, "CC(I)C(C)C", [(1, "I", 0, -28), (2, "", 0, 28)], [1]), "2-iodo-3-methylbutane", "C2 is chiral", "grey")]))
fig("diiodobutanes", 260, "df7deef6", grid([
    (ch(4, False, "ICC(I)CC", [(0, "I", -26, -16), (1, "I", 0, -28)], [1]), "1,2-diiodobutane", "C2 is chiral", "grey"),
    (ch(4, True, "ICCC(I)C", [(0, "I", -26, 16), (2, "I", 0, -28)], [2]), "1,3-diiodobutane", "C3 is chiral", "grey"),
    (ch(4, False, "ICCCCI", [(0, "I", -26, -16), (3, "I", 26, 16)]), "1,4-diiodobutane", "no chiral carbon", O),
    (ch(4, False, "CC(I)C(I)C", [(1, "I", 0, -26), (2, "I", 0, 26)], [1, 2]), "2,3-diiodobutane", "C2 and C3 are chiral", "grey")]))
fig("three-centres", 138, "97fa9ffc", zz(110, 50, 6, False, "CC(Cl)C(C)C(C)CC", [(1, "Cl", 0, -28), (2, "", 0, 28), (3, "", 0, -28)]),
    DOT(138, 50), DOT(166, 66), DOT(194, 50), T(104, 76, "1", "grey", 11), T(127, 45, "2", "grey", 11), T(175, 77, "3", "grey", 11), T(204, 42, "4", "grey", 11), T(222, 77, "5", "grey", 11), T(257, 43, "6", "grey", 11),
    T(180, 110, "2-chloro-3,4-dimethylhexane"), T(180, 126, "C2, C3 and C4 each carry four different groups", "green", 11))


# ---------- elimination
def branch(sm, sname, top, bot):
    """Starting halide on the left, two products: (items, name, colour, note, line1, line2)."""
    out = [*sm, T(62, 140, sname, size=11), A(132, 84, 184, 56), A(132, 104, 184, 132)]
    for (items, name, c, note, l1, l2), y in ((top, 50), (bot, 150)):
        out += items + [T(262, y + 32, name, c, 12, c == "green"), T(262, y + 47, note, c, 11)]
        out += [T(142, 34 if y == 50 else 142, l1, "blue", 10.5), T(142, 48 if y == 50 else 156, l2, "blue", 10.5)]
    return out


fig("saytzeff-butane", 206, "7305c305 e68649c6", branch(
    [zz(20, 88, 4, False, "CC(Br)CC", [(1, "Br", 0, -28)]), T(13, 108, "1", "grey", 11), T(38, 84, "2", "grey", 11), T(76, 116, "3", "grey", 11), T(112, 86, "4", "grey", 11)], "2-bromobutane",
    ([zz(220, 42, 4, False, "CC=CC", order={1: 2})], "but-2-ene: MAJOR", "green", "2 alkyl groups on C=C", "H leaves", "from C3"),
    ([zz(220, 142, 4, False, "C=CCC", order={0: 2})], "but-1-ene: minor", "grey", "1 alkyl group on C=C", "H leaves", "from C1")))
fig("saytzeff-pentane", 206, "8ce449b4", branch(
    [zz(10, 88, 5, False, "CC(Br)CCC", [(1, "Br", 0, -28)]), T(8, 116, "1", "grey", 11), T(28, 84, "2", "grey", 11), T(66, 116, "3", "grey", 11)], "2-bromopentane",
    ([zz(206, 42, 5, False, "CC=CCC", order={1: 2})], "pent-2-ene: MAJOR", "green", "2 alkyl groups on C=C", "H leaves", "from C3"),
    ([zz(206, 142, 5, False, "C=CCCC", order={0: 2})], "pent-1-ene: minor", "grey", "1 alkyl group on C=C", "H leaves", "from C1")))
fig("elim-1-chlorobutane", 110, "8397fc3c", zz(14, 34, 4, False, "CCCCCl", [(3, "Cl", 28, 16)]), T(72, 64, "2", "orange", 11), T(104, 24, "1", "grey", 11), DOT(70, 50, O),
    A(150, 42, 214, 42), T(182, 30, "alc. KOH", "blue", 11), T(182, 55, "− HCl", "grey", 11), zz(236, 34, 4, False, "CCC=C", order={2: 2}),
    T(64, 86, "1-chlorobutane"), T(278, 86, "but-1-ene", "green", 12, True), T(64, 99, "H can leave only from C2", O, 10))


def alkene(cx, y, labs, smiles):
    pos = [(-29, -24), (-29, 24), (29, -24), (29, 24)]
    use = [(p, l) for p, l in zip(pos, labs) if l]
    at = [(-15, 0), (15, 0)] + [(p[0], p[1], l) for p, l in use]
    return [mol(cx, y, at, [[0, 1, 2]] + [[0 if p[0] < 0 else 1, i + 2] for i, (p, _) in enumerate(use)], smiles, hi={"R": O})]


fig("alkene-substitution", 260, "a1ad74ae", grid([
    (lambda x, y: alkene(x, y, ["R", "R", "H", "H"], "*C(*)=C"), "R₂C=CH₂", "2 R groups", "grey"),
    (lambda x, y: alkene(x, y, ["R", "H", "H", "R"], "*C=C*"), "RCH=CHR", "2 R groups", "grey"),
    (lambda x, y: alkene(x, y, ["R", "R", "R", "H"], "*C(*)=C*"), "R₂C=CHR", "3 R groups", "grey"),
    (lambda x, y: alkene(x, y, ["R", "R", "R", "R"], "*C(*)=C(*)*"), "R₂C=CR₂", "4 R groups: most stable", "green")]))


def e2(base, X, me, sm, prod, pname, left):
    at = [(0, 0), (-30, -14), (-52, 8, "H"), (20, -28, X), (28, 12)] + ([(2, 31)] if me else [])
    bo = [[0, 1], [1, 2], [0, 3], [0, 4]] + ([[0, 5]] if me else [])
    p = zz(266, 62, 3, False, prod, [(1, "", 0, -28)] if me else [], order={1: 2})
    return [T(8, 76, base, b=True, size=12, a="left"), LP(54, 76), CV(58, 73, 68, 56, 77, 72), mol(136, 70, at, bo, sm), CV(95, 64, 92, 36, 119, 58), CV(144, 53, 128, 30, 148, 36),
            A(190, 70, 246, 70), T(218, 58, left, "grey", 10.5), p, T(294, 98, pname, "green", 12, True)]


fig("e2-tbubr", 124, "edb7bf65", e2("CH₃O⁻", "Br", True, "CC(C)(C)Br", "CC(C)=C", "isobutylene", "− CH₃OH"), T(218, 84, "− Br⁻", "grey", 10.5), T(114, 116, "the strong base takes H, so Br leaves", "blue", 10.5))
fig("e2-isopropyl", 124, "b7a5f2b2", e2("C₂H₅O⁻", "Cl", False, "CC(C)Cl", "CC=C", "X = propene", "− C₂H₅OH"), T(218, 84, "− Cl⁻", "grey", 10.5), T(114, 116, "the strong base takes H, so Cl leaves", "blue", 10.5))
fig("tbubr-isobutylene", 104, "a476b7a2", cross(50, 42, "Br", "CC(C)(C)Br"), A(120, 42, 200, 42), T(160, 30, "R", "blue", 12, True), T(160, 55, "− HBr", "grey", 11), zz(232, 36, 3, False, "CC(C)=C", [(1, "", 0, -28)], order={1: 2}),
    T(56, 92, "tert-butyl bromide"), T(260, 92, "isobutylene", "green", 12, True))


def halide(cx, y, n, X, c=O):
    pos = [(-24, 14), (24, 14), (0, 28)][:n]
    sm = {0: f"C{X}", 1: f"CC{X}", 2: f"CC(C){X}", 3: f"CC(C)(C){X}"}[n] if X != "X" else {0: "C*", 1: "CC*", 2: "CC(C)*", 3: "CC(C)(C)*"}[n]
    return [mol(cx, y, [(0, 0) if n else (0, 0, "CH₃"), (0, -28, X)] + pos, [[0, 1]] + [[0, i + 2, 1, c] for i in range(n)], sm)]


fig("ease-of-elimination", 128, "7e2f2e63", halide(64, 46, 3, "X"), halide(180, 46, 2, "X"), halide(296, 46, 1, "X"), T(122, 50, ">", b=True, size=16), T(238, 50, ">", b=True, size=16),
    T(64, 94, "3°: 9 β-H", "green", 12, True), T(180, 94, "2°: 6 β-H"), T(296, 94, "1°: 3 β-H"), T(180, 114, "orange = CH₃ groups that can lose an H", O, 11))

# ---------- HBr additions and the tertiary alcohol
fig("propene-hbr", 262, "7e332c4b",
    zz(20, 40, 3, False, "CC(Br)C", [(1, "Br", 0, -28)]), A(100, 46, 190, 46), T(145, 34, "alc. KOH, Δ", "blue", 11), T(145, 59, "− HBr", "grey", 11), zz(220, 40, 3, False, "CC=C", order={1: 2}), T(248, 74, "A: propene"),
    LN(10, 88, 350, 88), T(10, 101, "H⁺ adds to the CH₂ end", "grey", 11, False, "left"),
    zz(20, 130, 3, False, "CC=C", order={1: 2}), mol(104, 124, [(0, 0, "H"), (34, 0, "Br")], [[0, 1]], "Br"), CV(64, 133, 78, 104, 98, 117), CV(120, 121, 128, 104, 138, 115),
    A(160, 136, 210, 136), zz(236, 130, 3, False, "C[CH+]C", plus=[1], sign=[0, -13]), T(264, 164, "2° carbocation (stabler than 1°)", O, 10.5),
    LN(10, 176, 350, 176), T(10, 189, "Br⁻ joins the middle carbon", "grey", 11, False, "left"),
    zz(20, 222, 3, False, "C[CH+]C", plus=[1], sign=[-13, -9]), T(102, 206, "Br⁻", b=True), LP(88, 206), CV(84, 204, 64, 200, 52, 217), A(140, 226, 200, 226), zz(226, 224, 3, False, "CC(Br)C", [(1, "Br", 0, -24)]), T(254, 253, "B: 2-bromopropane", "green", 11, True))


def cyc(x, y, smiles, dbl=None, plus=(), subs=(), sign=(13, 7)):
    at = hexa(22)
    bo = [[i, (i + 1) % 6, "ring" if i == dbl else 1] for i in range(6)]
    for i, lab, dx, dy in subs:
        at.append((at[i][0] + dx, at[i][1] + dy, lab))
        bo.append([i, len(at) - 1])
    return mol(x, y, at, bo, smiles, ring=[0, 1, 2, 3, 4, 5], plus=list(plus), sign=list(sign))


fig("methylcyclohexene-hbr", 214, "24e315b9 28160466", T(10, 12, "H⁺ adds to the CH end of C=C", "grey", 11, False, "left"),
    cyc(44, 62, "CC1=CCCCC1", 1, subs=[(1, "", 22, -13)]), mol(108, 66, [(0, 0, "H"), (34, 0, "Br")], [[0, 1]], "Br"), CV(67, 62, 84, 42, 102, 59), CV(124, 63, 132, 46, 142, 57),
    A(168, 62, 222, 62), cyc(266, 62, "C[C+]1CCCCC1", plus=[1], subs=[(1, "", 22, -13)]), T(8, 98, "1-methylcyclohexene", size=11, a="left"), T(266, 98, "3° carbocation", O, 11),
    LN(10, 110, 350, 110), T(10, 123, "Br⁻ joins the carbon that carries CH₃", "grey", 11, False, "left"),
    cyc(44, 164, "C[C+]1CCCCC1", plus=[1], subs=[(1, "", 22, -13)], sign=[-10, 4]), T(128, 168, "Br⁻", b=True), LP(113, 168), CV(109, 169, 86, 176, 67, 155), A(168, 164, 222, 164), cyc(266, 164, "CC1(Br)CCCCC1", subs=[(1, "", 9, -24), (1, "Br", 27, 3)]), T(266, 202, "1-bromo-1-methylcyclohexane", "green", 11, True))
fig("tertiary-alcohol-hbr", 218, "6e8feae1", T(10, 12, "(d) 3-methylpentan-3-ol takes up H⁺", "grey", 11, False, "left"),
    zz(14, 56, 5, True, "CCC(C)(O)CC", [(2, "OH", 0, -26), (2, "", 0, 27)]), A(144, 62, 206, 62), T(175, 50, "+ H⁺", "blue", 11), zz(224, 56, 5, True, "CCC(C)([OH2+])CC", [(2, "O⁺H₂", 0, -26), (2, "", 0, 27)]), CV(277, 45, 258, 46, 269, 32),
    LN(10, 100, 350, 100), T(10, 113, "Water leaves, then Br⁻ joins", "grey", 11, False, "left"),
    zz(14, 152, 5, True, "CC[C+](C)CC", [(2, "", 0, 27)], plus=[2], sign=[-11, -8]), T(108, 134, "Br⁻", b=True), LP(94, 134), CV(90, 132, 80, 130, 74, 146), A(144, 158, 206, 158), zz(224, 152, 5, True, "CCC(C)(Br)CC", [(2, "Br", 0, -26), (2, "", 0, 27)]),
    T(70, 192, "3° carbocation", O, 11, True), T(180, 207, "(b) and (c) would give only 2°, (a) only 1°", "grey", 10.5))


# ---------- SN1
def sn1(X, nu, prod, psm, pname):
    return [T(10, 12, f"Slow step: {X} leaves with the bond pair", "grey", 11, False, "left"), cross(46, 58, X, f"CC(C)(C){X}"), CV(60, 54, 70, 32, 76, 48), A(112, 58, 180, 58), T(146, 46, "slow", "grey", 11), T(146, 71, f"− {X}⁻", "grey", 11),
            mol(246, 60, [(0, 0), (0, -28), (-25, 15), (25, 15)], [[0, 1], [0, 2], [0, 3]], "C[C+](C)C", plus=[0], sign=[11, -7]), T(246, 92, "flat 3° carbocation: stable", O, 11),
            LN(10, 104, 350, 104), T(10, 117, f"Fast step: {nu.strip('⁻')}⁻ joins the carbocation", "grey", 11, False, "left"), mol(46, 158, [(0, 0), (0, -28), (-25, 15), (25, 15)], [[0, 1], [0, 2], [0, 3]], "C[C+](C)C", plus=[0], sign=[-11, -7]),
            LP(92, 142), T(98, 142, "⁻" + nu, b=True, a="left"), CV(88, 142, 70, 134, 54, 154), A(138, 158, 194, 158), cross(240, 158, prod, psm, col=None), T(246, 198, pname, "green", 11, True)]


fig("sn1-tbubr", 208, "06e7deeb 23372d79 766df090", sn1("Br", "OH", "OH", "CC(C)(C)O", "tert-butyl alcohol"))
fig("sn1-tbui", 208, "a5c4e710 9026daef", sn1("I", "OH", "OH", "CC(C)(C)O", "tert-butyl alcohol"))
fig("tbubr-agf", 104, "30fca6e3 927c6512 b5d11339", cross(50, 42, "Br", "CC(C)(C)Br"), A(120, 42, 200, 42), T(160, 30, "AgF, Δ", "blue", 11), T(160, 55, "− AgBr", "grey", 11), cross(256, 42, "F", "CC(C)(C)F", col="blue"),
    T(60, 92, "tert-butyl bromide"), T(258, 92, "2-fluoro-2-methylpropane", "green", 12, True))


def tet(x, y, s, lab, smiles, c=None):
    """Chiral carbon, the leaving or joining group on side s."""
    return mol(x, y, [(0, 0), (34 * s, 0, lab), (-11 * s, -31, "C₂H₅"), (-10 * s, 31, "CH₃"), (-31 * s, 13, "H")], [[0, 1, 1] + ([c] if c else []), [0, 2], [0, 3, "wedge"], [0, 4, "dash"]], smiles)


def cation(x, y):
    return mol(x, y, [(0, 0), (0, -31, "C₂H₅"), (-19, 28, "CH₃"), (17, 26, "H")], [[0, 1], [0, 2, "wedge"], [0, 3, "dash"]], "CC[CH+]C", plus=[0], sign=[12, -10])


fig("sn1-racemise", 366, "4f0351e5", T(10, 12, "Step 1 (slow): Cl leaves with the bond pair", "grey", 11, False, "left"), tet(72, 68, 1, "Cl", "CCC(C)Cl"), CV(88, 64, 98, 42, 106, 58),
    A(150, 68, 206, 68), T(178, 56, "− Cl⁻", "grey", 11), cation(262, 68), T(318, 62, "flat", O, 11), T(318, 76, "carbocation", O, 11), LN(10, 122, 350, 122),
    T(10, 135, "Step 2 (fast): OH⁻ attacks from either side", "grey", 11, False, "left"), cation(180, 196), T(100, 196, "HO⁻", b=True, a="right"), LP(106, 196), CV(110, 193, 142, 170, 173, 193), LP(254, 196), T(260, 196, "⁻OH", b=True, a="left"), CV(250, 199, 218, 224, 187, 200),
    A(92, 216, 80, 246), A(268, 216, 280, 246), tet(80, 298, -1, "HO", "CCC(C)O", "blue"), tet(280, 298, 1, "OH", "CCC(C)O", "blue"), DOTS(180, 250, 180, 340), T(180, 355, "mirror images, 50% + 50%: racemic mixture", "green", 11.5, True))


# ---------- SN2
def sn2():
    ch3 = lambda x, y, s, lab, sm: mol(x, y, [(0, 0), (34 * s, 0, lab), (-9 * s, -29, "H"), (-9 * s, 29, "H"), (-27 * s, 13, "H")], [[0, 1], [0, 2], [0, 3, "wedge"], [0, 4, "dash"]], sm)
    return [T(34, 60, "HO⁻", b=True, a="right"), LP(40, 60), CV(44, 57, 62, 36, 84, 56), ch3(92, 60, 1, "Br", "CBr"), CV(108, 56, 116, 36, 125, 51), A(146, 60, 168, 60),
            LN(182, 20, 176, 20, c="ink"), LN(176, 20, 176, 104, c="ink"), LN(176, 104, 182, 104, c="ink"), LN(336, 20, 342, 20, c="ink"), LN(342, 20, 342, 104, c="ink"), LN(342, 104, 336, 104, c="ink"), T(350, 22, "‡", size=13),
            T(200, 60, "HO", b=True), T(192, 43, "δ−", "blue", 10.5), DOTS(212, 60, 253, 60), DOTS(263, 60, 304, 60), T(315, 60, "Br", b=True), T(322, 43, "δ−", "blue", 10.5),
            # only the CH3 part is a molecule here: its two half-bonds are the dotted lines
            mol(258, 60, [(0, 0), (0, -29, "H"), (-14, 29, "H"), (14, 29, "H")], [[0, 1], [0, 2, "wedge"], [0, 3, "dash"]], "C"),
            T(74, 120, "attack from the back", "blue", 11), T(258, 120, "transition state: 5 groups on C", O, 11, True), LN(10, 134, 350, 134),
            A(66, 178, 120, 178), ch3(206, 178, -1, "HO", "CO"), T(262, 178, "+  Br⁻", b=True), T(180, 222, "the three H flip over: inversion", "green", 11.5, True)]


fig("sn2", 234, "b732d69c 0d512c7a 4ead8f21 68916152 c5fb401d", sn2())
for X, ids in (("Cl", "c0de8afa"), ("Br", "e37b8d70"), ("X", "db85902d")):
    fig("sn2-crowding-" + X.lower(), 142, ids, [i for k, n in enumerate((0, 1, 2, 3)) for i in halide(46 + 90 * k, 46, n, X)], [T(46 + 90 * k, 92, s, c, 11, k in (0, 3)) for k, (s, c) in enumerate((("no CH₃", "green"), ("1 CH₃", "ink"), ("2 CH₃", "ink"), ("3 CH₃: blocked", O)))],
        A(40, 114, 320, 114), T(180, 129, "SN2 gets slower: the back of C is more crowded", "grey", 11))
fig("sn1-or-sn2", 116, "35df6f81", halide(60, 46, 1, "Br"), halide(180, 46, 2, "Br"), halide(300, 46, 3, "Br"), T(60, 92, "1°"), T(180, 92, "2°", "green", 12, True), T(300, 92, "3°"), T(60, 107, "SN2", "grey", 11), T(180, 107, "SN2 or SN1", "green", 11, True), T(300, 107, "SN1", "grey", 11))
fig("sn2-leaving-group", 260, "ed9fa195", grid([
    (ch(4, False, "CCCCBr", [(3, "Br", 28, 16)]), "(a) 1-bromobutane", "1°, C–Br", "grey"),
    (ch(4, False, "CCCCCl", [(3, "Cl", 28, 16)]), "(b) 1-chlorobutane", "1°, C–Cl: harder to break", "grey"),
    (ch(4, False, "CC(Cl)CC", [(1, "Cl", 0, -28)], col={0: O, 1: O}), "(c) 2-chlorobutane", "2°: more crowded", O),
    (ch(4, False, "CCCCI", [(3, "I", 28, 16)]), "(d) 1-iodobutane", "1°, C–I: breaks most easily", "green")]))
fig("sn2-ethyl", 96, "b5f149b7", T(36, 40, "HO⁻", b=True, a="right"), LP(42, 40), CV(46, 37, 64, 20, 86, 35), mol(92, 40, [(0, 0), (30, 0, "Br"), (-14, 26)], [[0, 1], [0, 2]], "CCBr"), CV(106, 36, 112, 20, 121, 32), A(150, 40, 206, 40), mol(256, 40, [(0, 0), (-28, 0, "HO"), (14, 26)], [[0, 1, 1, "blue"], [0, 2]], "CCO"), T(304, 40, "+  Br⁻", b=True), T(180, 84, "OH⁻ brings the pair, Br⁻ leaves with one: substitution", "green", 10.5))

# ---------- haloarenes
N3 = {0: "Cl", 1: "NO₂", 3: "NO₂", 5: "O₂N"}
PIC = "O=[N+]([O-])c1cc([N+](=O)[O-])c({})c([N+](=O)[O-])c1"
bz = lambda subs, sm: (lambda x, y: [benz(x, y + 2, subs, sm, r=18, length=15)])
fig("snar-four", 272, "8dff047f", [LN(180, 8, 180, 262), LN(10, 134, 350, 134)], *[[benz(x, y, s, sm, r=19, length=16), T(x, y + 54, n, c, 11, c == "green"), T(x, y + 67, k, c, 10.5)] for x, y, s, sm, n, k, c in (
    (92, 50, {0: "Cl"}, "Clc1ccccc1", "chlorobenzene", "no NO₂", "grey"), (268, 50, {0: "Cl", 3: "NO₂"}, "Clc1ccc([N+](=O)[O-])cc1", "p-nitrochlorobenzene", "1 NO₂", "grey"),
    (92, 180, {0: "Cl", 1: "NO₂", 3: "NO₂"}, "Clc1ccc([N+](=O)[O-])cc1[N+](=O)[O-]", "2,4-dinitrochlorobenzene", "2 NO₂", "grey"), (268, 180, N3, PIC.format("Cl"), "2,4,6-trinitrochlorobenzene", "3 NO₂: fastest", "green"))])
fig("snar-three", 142, "29b0ecdd", *[[benz(x, 50, s, sm, r=18, length=15), T(x, 106, n, c, 12, True), T(x, 120, k, c, 11)] for x, s, sm, n, k, c in (
    (42, {0: "Cl"}, "Clc1ccccc1", "I", "no NO₂", "grey"), (152, {0: "Cl", 1: "NO₂", 3: "NO₂"}, "Clc1ccc([N+](=O)[O-])cc1[N+](=O)[O-]", "II", "2 NO₂", "ink"), (288, N3, PIC.format("Cl"), "III", "3 NO₂", "green"))], T(92, 50, "<", b=True, size=16), T(218, 50, "<", b=True, size=16), T(180, 135, "C–Cl breaks more easily with each o- or p-NO₂", "grey", 11))
fig("picryl-chloride", 130, "16f9519d ae654cdc", benz(74, 54, N3, PIC.format("Cl"), r=20, length=17), A(146, 54, 208, 54), T(177, 42, "warm H₂O", "blue", 11), T(177, 67, "− HCl", "grey", 11), benz(282, 54, {0: ("OH", "blue"), 1: "NO₂", 3: "NO₂", 5: "O₂N"}, PIC.format("O"), r=20, length=17), T(6, 120, "S: 2,4,6-trinitrochlorobenzene", "green", 10.5, True, "left"), T(282, 120, "2,4,6-trinitrophenol", size=11))


def meis(x, y, pos, sm):
    at = hexa(21)
    at += [(-15, -40, "HO"), (15, -40, "Cl"), (at[pos][0] * 1.85, at[pos][1] * 1.85, "NO₂")]
    return [mol(x, y, at, [[0, 1], [1, 2, "ring"], [2, 3], [3, 4], [4, 5, "ring"], [5, 0], [0, 6], [0, 7], [pos, 8]], sm, ring=[0, 1, 2, 3, 4, 5], minus=[3], sign=[-11, 5])] + [DOT(x + hexa(21)[i][0], y + hexa(21)[i][1], O) for i in (1, 3, 5)]


fig("meta-nitro", 176, "199132d1 eebf43a0", T(180, 12, "After OH⁻ joins, the − charge spreads to the orange carbons", "grey", 11), meis(90, 74, 3, "OC1(Cl)C=C[C-]([N+](=O)[O-])C=C1"), meis(262, 74, 2, "OC1(Cl)C=C([N+](=O)[O-])[CH-]C=C1"), LN(180, 26, 180, 168),
    T(90, 136, "p-nitro", "ink", 12, True), T(90, 151, "− reaches the C with NO₂:", "green", 10.5), T(90, 164, "NO₂ steadies it, fast", "green", 10.5), T(262, 136, "m-nitro", "ink", 12, True), T(262, 151, "− never reaches that C:", O, 10.5), T(262, 164, "no help, slow", O, 10.5))


def quin(x, y, minus, dbl, sm, sign):
    at = hexa(20) + [(0, -38, "Cl⁺")]
    return mol(x, y, at, [[i, (i + 1) % 6, "ring" if i in dbl else 1] for i in range(6)] + [[0, 6, 2, "blue"]], sm, ring=[0, 1, 2, 3, 4, 5], minus=[minus], sign=sign)


fig("chlorobenzene-resonance", 128, "93f4df06", benz(40, 62, {0: "Cl"}, "Clc1ccccc1", r=20, length=18), LP(53, 24), CV(57, 25, 64, 36, 44, 33), quin(132, 62, 1, [2, 4], "[Cl+]=C1C=CC=C[CH-]1", [10, -5]), quin(226, 62, 3, [1, 4], "[Cl+]=C1C=C[CH-]C=C1", [0, 10]), quin(318, 62, 5, [1, 3], "[Cl+]=C1C=CC=C[CH-]1", [-10, -5]),
    *[T(x, 62, "↔", size=15) for x in (86, 179, 272)], T(180, 104, "Cl gives its lone pair to the ring", "blue", 11), T(180, 119, "C–Cl is partly a double bond: strong, hard to break", "green", 11, True))
for nm, lab, ids, reag, c1, c2, n1, n2, cap in (("nitration", "NO₂", "8b27d386 c678350a", "conc. HNO₃", "Clc1ccccc1[N+](=O)[O-]", "Clc1ccc([N+](=O)[O-])cc1", "1-chloro-2-nitro-", "1-chloro-4-nitro-", ""), ("electrophile", "E", "a5576f3d", "E⁺", "Clc1ccccc1*", "Clc1ccc(*)cc1", "ortho", "para", "x")):
    fig("haloarene-" + nm, 132, ids, benz(40, 54, {0: "Cl"}, "Clc1ccccc1", r=20, length=17), A(80, 54, 152, 54), T(116, 42, reag, "blue", 11), *([T(116, 67, "conc. H₂SO₄", "blue", 11)] if not cap else []), benz(196, 54, {0: "Cl", 1: (lab, "blue")}, c1, r=20, length=17), T(252, 54, "+", size=15), benz(304, 54, {0: "Cl", 3: (lab, "blue")}, c2, r=20, length=17),
        *([T(196, 108, n1, size=11), T(196, 121, "benzene (ortho)", size=11), T(304, 108, n2, size=11), T(304, 121, "benzene (para)", size=11)] if not cap else [T(196, 108, n1), T(304, 108, n2), T(180, 124, "E = Cl, SO₃H, CH₃ or COCH₃: the ring attacks E⁺", "green", 11)]))

# ---------- coupling with sodium
def ph(x, y, lab, smiles, col=None): return benz(x, y, {0: (lab, col) if col else lab}, smiles, r=19, flat=True, length=17)


def biph(x, y):
    at = hexa(19, True) + [(a[0] + 66, a[1]) for a in hexa(19, True)]
    bo = [[i, (i + 1) % 6, "ring" if i % 2 == 0 else 1] for i in range(6)]
    return [mol(x, y, at[:6], bo, "c1ccccc1", ring=[0, 1, 2, 3, 4, 5]), mol(x + 66, y, at[:6], bo, "c1ccccc1", ring=[0, 1, 2, 3, 4, 5]), {"t": "line", "p": [x + 19, y, x + 47, y], "c": "blue", "w": 3.2}]


for X, ids in (("Cl", "5d6cf452 67b41ac2"), ("Br", "c904c771"), ("X", "7790ad08")):
    sm = "*c1ccccc1" if X == "X" else f"{X}c1ccccc1"
    fig("fittig-" + X.lower(), 92, ids, T(10, 36, "2", b=True, size=14), ph(40, 36, X, sm), T(114, 36, "+ 2 Na"), A(146, 36, 212, 36), T(179, 24, "dry ether", "grey", 11), T(179, 49, f"− 2 Na{X}", "grey", 11), biph(250, 36), T(52, 72, "aryl halide"), T(283, 72, "biphenyl", "green", 12, True), T(180, 85, "blue = the new C–C bond", "blue", 10.5))
for nm, X, R, r, ids, pn, sm, ps in (("wurtz-fittig", "X", "R", "R", "5fdd388b da0f7096", "alkylbenzene", "*c1ccccc1", "*c1ccccc1"), ("wurtz-fittig-toluene", "Br", "H₃C", "CH₃", "d914023f", "toluene", "Brc1ccccc1", "Cc1ccccc1")):
    fig(nm, 92, ids, ph(28, 36, X, sm), T(84, 36, "+", size=14), mol(112, 36, [(0, 0, R), (28, 0, X)], [[0, 1]], "**" if X == "X" else "CBr"), T(176, 36, "+ 2 Na"), A(206, 36, 264, 36), T(235, 24, "dry ether", "grey", 11), T(235, 49, f"− 2 Na{X}", "grey", 11), ph(292, 36, r, ps, "blue"), T(38, 72, "aryl halide"), T(128, 72, "alkyl halide"), T(304, 72, pn, "green", 12, True), T(180, 85, "blue = the new C–C bond", "blue", 10.5))
fig("wurtz-tbu", 118, "be4e5cb5", T(10, 44, "2", b=True, size=14), cross(50, 44, "Br", "CC(C)(C)Br"), T(122, 44, "+ 2 Na"), A(152, 44, 218, 44), T(185, 32, "dry ether", "grey", 11), T(185, 57, "− 2 NaBr", "grey", 11),
    mol(264, 44, [(0, 0), (34, 0), (-26, 0), (0, -26), (0, 26), (60, 0), (34, -26), (34, 26)], [[0, 1, 1, "blue"], [0, 2], [0, 3], [0, 4], [1, 5], [1, 6], [1, 7]], "CC(C)(C)C(C)(C)C"), T(56, 92, "tert-butyl bromide", "green", 11, True), T(281, 92, "2,2,3,3-tetramethylbutane", size=11), T(281, 107, "blue = the new C–C bond", "blue", 10.5))
fig("wurtz-mixed", 128, "4a10de86", *[[T(14, y, l, "ink", 12, False, "left"), A(150, y, 186, y), mol(228, y, [(0, 0, a), (34, 0, b)], [[0, 1, 1, "blue"]], sm), T(298, y, n, "ink", 12, False, "left")] for y, l, a, b, sm, n in ((18, "CH₃Br + CH₃Br", "H₃C", "CH₃", "CC", "ethane"), (46, "CH₃Br + C₂H₅Br", "H₃C", "C₂H₅", "CCC", "propane"), (74, "C₂H₅Br + C₂H₅Br", "H₅C₂", "C₂H₅", "CCCC", "butane"))], T(180, 100, "blue = the new C–C bond", "blue", 11), T(180, 116, "1 or 2 carbons on each side: 4 at most, never 5", "green", 11, True))

# ---------- kinds of halide
def kinds():
    out = [LN(120, 8, 120, 196), LN(240, 8, 240, 196), LN(8, 102, 352, 102)]
    cells = [
        ([zz(24, 34, 3, False, "C=CC*", [(2, "X", 24, -14)], order={0: 2})], [(80, 50)], "allylic", "sp³ C next to C=C", 60, 70),
        ([benz(160, 42, {}, "*Cc1ccccc1", r=17, flat=True, chain=[((40, 14), [0, 6]), ((62, 0, "X"), [6, 7])])], [(200, 56)], "benzylic", "sp³ C next to ring", 180, 70),
        ([zz(268, 34, 3, False, "CC=C*", [(2, "X", 24, -14)], order={1: 2})], [(324, 50)], "vinylic", "sp² C of C=C", 300, 70),
        ([benz(50, 134, {0: "X"}, "*c1ccccc1", r=17, flat=True, length=18)], [(67, 134)], "aryl", "sp² C of the ring", 60, 166),
        ([mol(146, 134, [(0, 0), (22, 0), (48, 0), (70, 0, "X")], [[0, 1], [1, 2, 3], [2, 3]], "CC#C*")], [(194, 134)], "haloalkyne", "sp C of C≡C", 180, 166),
    ]
    for it, dots, n, k, x, y in cells:
        out += it + [DOT(a, b, O) for a, b in dots] + [T(x, y + 8, n, "ink", 12, True), T(x, y + 22, k, "grey", 10)]
    return out + [T(300, 128, "Look at the", O, 11), T(300, 143, "orange carbon:", O, 11), T(300, 158, "the one that", O, 11), T(300, 173, "holds X", O, 11)]


fig("kinds-of-halide", 202, "26d6c585 900da075 276eff3b 78e1967c 3bc9f039 eb58281c 79e6119c e3ece87d d7d50278 be1586df 0c96de79 e52f843e", kinds())
fig("allylic-or-not", 106, "813687a5 a0376a19", zz(20, 36, 4, False, "CC=CC*", [(3, "X", 24, 14)], order={1: 2}), DOT(104, 36, "green"), LN(180, 8, 180, 98), zz(206, 36, 5, False, "CC=CCC*", [(4, "X", 24, -14)], order={1: 2}), DOT(318, 52, O), T(76, 78, "A, B, C: allylic"), T(76, 93, "C–X is next to C=C", "green", 11), T(268, 78, "D: not allylic", "ink", 12, True), T(268, 93, "one more CH₂ in between", O, 11))
fig("benzylic-or-not", 138, "579d61d2", benz(34, 46, {}, "CC(Br)c1ccccc1", r=17, flat=True, chain=[((38, 0), [0, 6]), ((38, -26, "Br"), [6, 7]), ((58, 14), [6, 8])]), DOT(72, 46), benz(144, 46, {}, "CC(C)(Br)c1ccccc1", r=17, flat=True, chain=[((38, 0), [0, 6]), ((38, -26, "Br"), [6, 7]), ((60, 0), [6, 8]), ((38, 26), [6, 9])]), DOT(182, 46),
    LN(228, 8, 228, 130), benz(290, 28, {}, "BrCC(CC)c1ccccc1", r=17, chain=[((0, 36), [3, 6]), ((-24, 50), [6, 7]), ((-40, 36, "Br"), [7, 8]), ((24, 50), [6, 9]), ((46, 36), [9, 10])]), DOT(266, 78, O), T(114, 104, "B and C: benzylic"), T(114, 119, "C–Br is joined to the ring", "green", 11), T(292, 104, "D: not benzylic", "ink", 12, True), T(292, 119, "C–Br is one C away", O, 11))
fig("haloalkyne", 88, "44ea5d6a", mol(66, 34, [(0, 0), (30, 0), (56, 0, "Cl")], [[0, 1, 3], [1, 2]], "C#CCl"), DOT(96, 34), LN(180, 8, 180, 80), mol(226, 34, [(0, 0), (30, 0), (56, 0), (76, -16, "Cl")], [[0, 1, 3], [1, 2], [2, 3]], "C#CCCl"), DOT(282, 34, O), T(92, 62, "chloroethyne", "green", 12, True), T(92, 77, "Cl on the sp carbon", "green", 11), T(268, 62, "3-chloropropyne"), T(268, 77, "Cl on an sp³ carbon", O, 11))
fig("allyl-bromide", 92, "6d72d98a", zz(138, 30, 3, False, "C=CCBr", [(2, "Br", 26, -15)], order={0: 2}), T(132, 58, "1", O, 12, True), T(166, 18, "2", O, 12, True), T(194, 60, "3", O, 12, True), T(180, 82, "3-bromopropene: count from the C=C end", "green", 11.5, True))
fig("bromo-methylpentene", 112, "804143d8", zz(104, 46, 5, False, "CC=CC(C)(C)Br", [(3, "", 0, -28), (3, "Br", 0, 30)], order={1: 2}), T(98, 74, "1", O, 12, True), T(132, 33, "2", O, 12, True), T(160, 76, "3", O, 12, True), T(200, 38, "4", O, 12, True), T(222, 74, "5", O, 12, True), T(180, 101, "4-bromo-4-methylpent-2-ene", "green", 12, True))

# ---------- substitution products
for X, base, ids, nm in (("Cl", "KOH", "434c1cef", "chloro"), ("Br", "NaOH", "b3894d11", "bromo")):
    b2 = "KOH"
    fig("butan-2-ol-from-" + nm, 206, ids, branch([zz(20, 88, 4, False, f"CC({X})CC", [(1, X, 0, -28)])], f"2-{nm}butane",
        ([zz(220, 42, 4, False, "CC(O)CC", [(1, "OH", 0, -25, "blue")])], "butan-2-ol", "green", f"OH takes the place of {X}", "aqueous", base), ([zz(220, 142, 4, False, "CC=CC", order={1: 2})], "but-2-ene", "grey", f"H and {X} both leave", "alcoholic", b2)))
for nm, ids, sm, psm, acid, pn, ext in (("ethyl-acetate", "2456f540 cbf12cc4", "CC(=O)[O-]", "CC(=O)OCC", "acetate ion", "ethyl acetate", 0), ("ethyl-propanoate", "48ad7296", "CCC(=O)[O-]", "CCC(=O)OCC", "propanoate ion", "ethyl propanoate", 1)):
    p = [(0, 16), (28, 0), (28, -28, "O"), (56, 16, "O⁻")] + ([(-22, 2)] if ext else [])
    q = [(0, 16), (28, 0), (28, -28, "O"), (56, 16, "O"), (84, 0), (112, 16)] + ([(-22, 2)] if ext else [])
    fig(nm, 190, ids, mol(36, 42, p, [[0, 1], [1, 2, 2], [1, 3]] + ([[0, 4]] if ext else []), sm), LP(108, 56), CV(112, 54, 132, 32, 158, 50), mol(166, 56, [(0, 0), (30, 0, "Br"), (-12, 26)], [[0, 1], [0, 2]], "CCBr"), CV(180, 52, 187, 34, 195, 48), T(68, 84, acid, size=11), T(252, 50, "Ag⁺ then takes", "grey", 11), T(252, 64, "Br⁻ as AgBr", "grey", 11),
        LN(10, 98, 350, 98), A(40, 144, 90, 144), mol(136, 138, q, [[0, 1], [1, 2, 2], [1, 3], [3, 4, 1, "blue"], [4, 5]] + ([[0, 6]] if ext else []), psm), T(192, 178, pn, "green", 12, True), T(300, 138, "blue = the", "blue", 11), T(300, 152, "new bond", "blue", 11))


# ---------- ions that can attack through two atoms
def ambident(rows, drop=0):
    out = []
    for k, (head, ion, lp, prod, name, note) in enumerate(rows):
        y = 50 + k * 92
        hy, y = y - 38, y + k * drop
        out += [T(10, hy, head, "grey", 11, False, "left"), *ion(y), LP(lp, y), CV(lp + 4, y - 3, (lp + 128) / 2, y - 26, 122, y - 7), mol(128, y, [(0, 0, "R"), (30, 0, "X")], [[0, 1]], "**"), CV(143, y - 4, 150, y - 22, 158, y - 9), A(176, y, 212, y), *prod(y), T(276, y + 24, name, "green", 12, True), T(66, y + 24, note, O, 11)]
    return out + [LN(10, 92, 350, 92)]


fig("nitrite", 190, "05ed76dc 3e91187e 57242d60 ae3f4695 e6045814 9298ba88", ambident([
    ("KNO₂ is ionic: free nitrite ion", lambda y: [mol(20, y, [(0, 0, "O"), (30, 0, "N"), (60, 0, "O⁻")], [[0, 1, 2], [1, 2]], "O=N[O-]")], 96, lambda y: [mol(230, y, [(0, 0, "R"), (30, 0, "O"), (60, 0, "N"), (90, 0, "O")], [[0, 1, 1, "blue"], [1, 2], [2, 3, 2]], "*ON=O")], "alkyl nitrite", "O attacks"),
    ("AgNO₂ is covalent: Ag holds the O", lambda y: [mol(20, y, [(4, 0, "Ag"), (30, 0, "O"), (60, 0, "N"), (60, -27, "O")], [[0, 1], [1, 2], [2, 3, 2]], "[Ag]ON=O")], 93, lambda y: [mol(240, y, [(0, 0, "R"), (34, 0, "NO₂")], [[0, 1, 1, "blue"]], "*[N+](=O)[O-]")], "nitroalkane", "N attacks")], 8))
fig("cyanide", 182, "c6c99b40 e871e661 57ed1d3d a9e91920 cc844fd5", ambident([
    ("KCN is ionic: free cyanide ion", lambda y: [mol(34, y, [(0, 0, "N"), (40, 0, "C⁻")], [[0, 1, 3]], "N#[C-]")], 91, lambda y: [mol(238, y, [(0, 0, "R"), (32, 0, "C"), (70, 0, "N")], [[0, 1, 1, "blue"], [1, 2, 3]], "*C#N")], "nitrile (alkyl cyanide)", "C attacks"),
    ("AgCN is covalent: Ag holds the C", lambda y: [mol(20, y, [(4, 0, "Ag"), (28, 0, "C"), (64, 0, "N")], [[0, 1], [1, 2, 3]], "[Ag]C#N")], 96, lambda y: [mol(238, y, [(0, 0, "R"), (32, 0, "N⁺"), (74, 0, "C⁻")], [[0, 1, 1, "blue"], [1, 2, 3]], "*[N+]#[C-]")], "isocyanide", "N attacks")]))

# ---------- two-step routes
fig("propene-to-chloropropane", 160, "c23cdd14", zz(24, 26, 3, False, "CC=C", order={1: 2}), A(104, 34, 204, 34), T(154, 22, "1. B₂H₆, THF", "blue", 11), T(154, 47, "2. H₂O₂, OH⁻", "blue", 11), zz(228, 26, 3, False, "CCCO", [(2, "OH", 26, -14, "blue")]), T(52, 62, "propene"), T(262, 62, "A: propan-1-ol"), LN(10, 78, 350, 78), zz(24, 104, 3, False, "CCCO", [(2, "OH", 26, -14)]), A(124, 112, 204, 112), T(164, 100, "PCl₅", "blue", 11), zz(228, 104, 3, False, "CCCCl", [(2, "Cl", 26, -14, "blue")]), T(262, 142, "B: 1-chloropropane", "green", 12, True), T(64, 142, "A"))
fig("grignard-butane", 178, "d4570f7b", zz(24, 42, 4, False, "CC(Cl)CC", [(1, "Cl", 0, -27)]), A(130, 50, 204, 50), T(167, 38, "Mg", "blue", 11), T(167, 63, "dry ether", "blue", 11), zz(230, 42, 4, False, "CC([Mg]Cl)CC", [(1, "MgCl", 0, -27, "blue")]), T(66, 74, "2-chlorobutane"), T(272, 74, "A: Grignard reagent"), LN(10, 88, 350, 88), zz(24, 130, 4, False, "CC([Mg]Cl)CC", [(1, "MgCl", 0, -26)]), A(130, 136, 204, 136), T(167, 124, "C₂H₅OH", "blue", 11), zz(230, 130, 4, False, "CCCC"), T(272, 164, "B: butane", "green", 12, True), T(8, 164, "H of the alcohol replaces MgCl", size=10.5, a="left"))

# ---------- named compounds
R1, R2 = hexa(21), hexa(21)
ddt = [(0, 0), (0, -28), (0, -54, "Cl"), (-25, -36, "Cl"), (25, -36, "Cl")]
lc, rc = (-43, 25), (43, 25)
ddt += [(lc[0] + a, lc[1] + b) for a, b in R1] + [(rc[0] + a, rc[1] + b) for a, b in R2] + [(lc[0] - 34, lc[1] + 20, "Cl"), (rc[0] + 34, rc[1] + 20, "Cl")]
fig("ddt", 154, "743087a3 4ce4f90f", mol(180, 68, ddt, [[0, 1], [1, 2], [1, 3], [1, 4], [0, 6], [0, 16]] + [[5 + i, 5 + (i + 1) % 6, 2 if i % 2 == 0 else 1] for i in range(6)] + [[11 + i, 11 + (i + 1) % 6, 2 if i % 2 == 0 else 1] for i in range(6)] + [[9, 17], [13, 18]], "Clc1ccc(cc1)C(c1ccc(Cl)cc1)C(Cl)(Cl)Cl"), T(262, 32, "CCl₃ group", O, 11), T(180, 132, "DDT", "green", 13, True), T(180, 147, "two para-chlorophenyl rings and CCl₃ on one CH", "grey", 11))
bhc = hexa(24) + [(a * 1.8, b * 1.8, "Cl") for a, b in hexa(24)]
fig("bhc", 138, "b658ccbc f7dece93", mol(180, 54, bhc, [[i, (i + 1) % 6] for i in range(6)] + [[i, i + 6] for i in range(6)], "ClC1C(Cl)C(Cl)C(Cl)C(Cl)C1Cl"), T(180, 114, "benzene hexachloride, C₆H₆Cl₆", "ink", 12, True), T(180, 130, "its γ (gamma) isomer is lindane, or gammexane", "green", 11))
carb = lambda x, y, subs, sm: mol(x, y, [(0, 0)] + subs, [[0, i + 1, 2 if s[2] == "O" else 1] for i, s in enumerate(subs)], sm)
CL3 = [(0, 28, "Cl"), (-28, 0, "Cl"), (28, 0, "Cl")]
COCL = [(0, -28, "O"), (-24, 16, "Cl"), (24, 16, "Cl")]
fig("phosgene", 116, "0445de5c 289f060b fdec14af", carb(70, 46, [(0, -28, "H")] + CL3, "ClC(Cl)Cl"), A(136, 46, 220, 46), T(178, 34, "air, light", "blue", 11), T(178, 59, "− HCl", "grey", 11), carb(282, 48, COCL, "O=C(Cl)Cl"), T(70, 102, "chloroform"), T(274, 102, "phosgene, COCl₂: poisonous", "green", 11, True))
mus = lambda x, y: mol(x, y, [(0, 16, "Cl"), (24, 0), (48, 16), (72, 0, "S"), (96, 16), (120, 0), (144, 16, "Cl")], [[i, i + 1] for i in range(6)], "ClCCSCCCl")
fig("mustard-gas", 84, "4cff867d f0fa6862 fed8bc51", mus(108, 20), T(180, 60, "mustard gas: ClCH₂CH₂–S–CH₂CH₂Cl", "green", 11.5, True), T(180, 75, "2 Cl, 1 S, 4 C and no N", "grey", 11))
TEAR = lambda x, y: carb(x, y, [(0, -28, "Cl"), (-28, 0, "Cl"), (0, 28, "Cl"), (30, 0, "NO₂")], "ClC(Cl)(Cl)[N+](=O)[O-]")
fig("tear-gas", 118, "b357a858 cad8f1e2", TEAR(176, 44), T(180, 94, "tear gas (chloropicrin), CCl₃NO₂", "green", 12, True), T(180, 109, "3 Cl and 1 N in each molecule", "grey", 11))
fig("count-chlorines", 260, "59d9c881", grid([(lambda x, y: [mus(x - 72, y)], "mustard gas", "2 Cl", "grey"), (lambda x, y: [carb(x, y, COCL, "O=C(Cl)Cl")], "phosgene", "2 Cl", "grey"), (lambda x, y: [TEAR(x, y + 4)], "tear gas", "3 Cl: the most", "green"), (lambda x, y: [mol(x, y, [(0, 0, "P"), (-24, 16, "H"), (24, 16, "H"), (0, 28, "H")], [[0, 1], [0, 2], [0, 3]], "P")], "phosphine", "no Cl", "grey")]))

if __name__ == "__main__":
    here = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "organic")
    os.makedirs(here, exist_ok=True)
    ids = [i for f in FIGS.values() for i in f["ids"]]
    assert len(ids) == len(set(ids)), "a question is listed twice"
    json.dump(FIGS, open(os.path.join(here, "halides.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(FIGS), "drawings for", len(ids), "questions")
