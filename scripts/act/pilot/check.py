"""
ACT Maths pilot checks (2026-11-15). Run: python scripts/act/pilot/check.py

1. Structure: 20 questions, 4 distinct options, a key A-D, a solution, a topic
   from topics.json, 5 keys per letter, numeric options in ascending order.
2. Rendering: no bare `$` (our renderer reads a pair of `$` as maths; money is
   written `\\$`), balanced \\( \\).
3. The independent check: every answer is worked out again HERE, from the
   question's own numbers, with sympy, and must equal the value of the keyed
   option. The option values below are typed separately from questions.json,
   so a wrong key, a wrong option or a wrong sum each fails.

Exit code 1 on any failure.
"""
import json
import re
import sys
from pathlib import Path

import sympy as sp

HERE = Path(__file__).parent
DATA = json.loads((HERE / "questions.json").read_text(encoding="utf-8"))
TOPICS = json.loads((HERE / "topics.json").read_text(encoding="utf-8"))
TOPIC_IDS = {t["id"] for g in TOPICS["groups"] for t in g["topics"]}
LETTERS = "ABCD"
fails: list[str] = []


def fail(qid: str, msg: str) -> None:
    fails.append(f"{qid}: {msg}")


x, y, k, t = sp.symbols("x y k t")
I = sp.I
R = sp.Rational

# --- 3. independent answers: (computed value, values of options A-D) --------
def q1():
    return (2**3) ** 2 * R(1, 2**4), [2, 4, 8, 16]


def q2():
    return sp.expand((3 - 2 * I) * (1 + 4 * I)), [11 + 10 * I, 11 + 14 * I, -5 + 10 * I, 3 - 8 * I]


def q3():
    return sp.solve(sp.Eq(5 * x - 7, 2 * x + 11), x)[0], [R(4, 3), 4, 6, 18]


def q4():
    s = sp.solve([sp.Eq(2 * x + 3 * y, 12), sp.Eq(x - y, 1)], [x, y])
    return s[x] + s[y], [2, 3, 4, 5]


def q5():
    roots = [r for r in sp.solve(sp.Eq(k**2 - 4 * 9, 0), k) if r > 0]
    assert len(roots) == 1
    # and the quadratic really has one solution there
    assert len(sp.solve(x**2 - roots[0] * x + 9, x)) == 1
    return roots[0], [3, 6, 9, 18]


def q6():
    f = 3 * x**2 - 2 * x + 1
    return f.subs(x, -2), [-7, 9, 11, 17]


def q7():
    cands = sp.solve(sp.Eq(x * (x - 2), 8), x)
    ok = [c for c in cands if c > 2]  # both logs need positive arguments
    assert len(ok) == 1
    assert sp.simplify(sp.log(ok[0], 2) + sp.log(ok[0] - 2, 2) - 3) == 0
    return ok[0], [-2, 2, 4, 8]


def q8():
    # Each option as a function of t; the right one starts at 500 and doubles every 3 hours.
    opts = [500 * 2 ** (3 * t), 500 * 2 ** (t / 3), 500 * 3 ** (t / 2), 1500 * 2**t]
    good = [i for i, f in enumerate(opts) if f.subs(t, 0) == 500 and sp.simplify(f.subs(t, t + 3) / f) == 2]
    assert len(good) == 1, good
    return good[0], [0, 1, 2, 3]


def q9():
    return sp.sqrt(9**2 + 12**2), [3 * sp.sqrt(7), R(21, 2), 13, 15]


def q10():
    # center (h, k) and radius from expanding the equation
    expr = sp.expand((x - 2) ** 2 + (y + 3) ** 2 - 25)
    h = -sp.Poly(expr, x).coeffs()[1] / 2
    kk = -sp.Poly(expr, y).coeffs()[1] / 2
    r = sp.sqrt(h**2 + kk**2 - expr.subs({x: 0, y: 0}))
    return (h, kk, r), [(2, -3, 5), (-2, 3, 5), (2, -3, 25), (-2, 3, 25)]


def q11():
    bc, ab = 3, 5  # sin A = BC/AB
    ac = sp.sqrt(ab**2 - bc**2)
    return R(ac, bc), [R(3, 5), R(3, 4), R(4, 3), R(5, 3)]


def q12():
    return R(6, 15) * R(5, 14), [R(1, 7), R(4, 25), R(2, 7), R(2, 5)]


def q13():
    known = [3, 7, 7, 9, 14]
    xv = 8 * 6 - sum(known)
    s = sorted(known + [xv])
    return R(s[2] + s[3], 2), [7, R(15, 2), 8, 9]


def q14():
    price = R(80) * R(75, 100)
    return price * R(108, 100), [R(6480, 100), R(6640, 100), 80, R(8640, 100)]


def q15():
    v = R(150 + 90) / (R(5, 2) + 2)
    return sp.Float(round(float(v), 1)), [52.5, 53.3, 55.0, 60.0]


def q16():
    return R(4320, 12) / 60, [R(36, 10), 5, 6, 36]


def q17():
    return sp.pi * 3**2 * 10, [9 * sp.pi, 30 * sp.pi, 60 * sp.pi, 90 * sp.pi]


def q18():
    return R(94, 10) * R(15, 2), [47, 63, R(705, 10), 141]


def q19():
    part = R(40, 3 + 5)
    return 5 * part - 3 * part, [10, 15, 25, 40]


def q20():
    extra = (R(4180, 100) - 25) / R(10, 100)
    return extra + 200, [168, 218, 268, 368]


CHECKS = {f"Q{i}": globals()[f"q{i}"] for i in range(1, 21)}


def same(a, b) -> bool:
    if isinstance(a, tuple):
        return isinstance(b, tuple) and len(a) == len(b) and all(same(p, q) for p, q in zip(a, b))
    if isinstance(a, sp.Float) or isinstance(b, float):
        return abs(float(a) - float(b)) < 1e-9
    return sp.simplify(sp.sympify(a) - sp.sympify(b)) == 0


qs = DATA["questions"]
if len(qs) != 20:
    fail("set", f"{len(qs)} questions, want 20")

letters = {c: 0 for c in LETTERS}
for q in qs:
    qid = q["id"]
    # 1. structure
    if len(q["options"]) != 4 or len(set(q["options"])) != 4:
        fail(qid, "needs 4 distinct options")
    if q["answer"] not in LETTERS:
        fail(qid, f"key {q['answer']!r} is not A-D")
    else:
        letters[q["answer"]] += 1
    if q["topic"] not in TOPIC_IDS:
        fail(qid, f"topic {q['topic']} not in topics.json")
    if q["difficulty"] not in ("EASY", "MODERATE", "HARD"):
        fail(qid, "difficulty")
    if len(q.get("solution", "")) < 40:
        fail(qid, "solution missing or too short")
    # 2. rendering
    for field in [q["text"], q["solution"], *q["options"]]:
        if re.search(r"(?<!\\)\$", field):
            fail(qid, f"bare $ (write \\$): {field[:50]!r}")
        if field.count("\\(") != field.count("\\)"):
            fail(qid, f"unbalanced \\( \\): {field[:50]!r}")
    # 3. independent answer
    computed, values = CHECKS[qid]()
    if len(values) != 4:
        fail(qid, "checker lists the wrong number of option values")
        continue
    keyed = LETTERS.index(q["answer"]) if q["answer"] in LETTERS else -1
    right = [i for i, v in enumerate(values) if same(computed, v)]
    if right != [keyed]:
        fail(qid, f"computed {computed}: matches options {[LETTERS[i] for i in right]}, key is {q['answer']}")
    nums = [v for v in values if not isinstance(v, tuple)]
    if qid != "Q8" and len(nums) == 4 and all(sp.sympify(v).is_real for v in nums):
        if [float(v) for v in nums] != sorted(float(v) for v in nums):
            fail(qid, "numeric options are not in ascending order")

if any(n != 5 for n in letters.values()):
    fail("set", f"keys per letter {letters}, want 5 each")

topics = {}
for q in qs:
    topics[q["topic"]] = topics.get(q["topic"], 0) + 1
diff = {}
for q in qs:
    diff[q["difficulty"]] = diff.get(q["difficulty"], 0) + 1
print("questions", len(qs), "| keys", letters, "| topics", topics)
print("difficulty", diff, "| modeling", sum(1 for q in qs if q["modeling"]))
if fails:
    print("\nFAIL")
    for f in fails:
        print("  ", f)
    sys.exit(1)
print("PASS: every key matches an answer recomputed here")
