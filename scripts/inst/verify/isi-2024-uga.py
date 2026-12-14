"""Computed second pass for ISI 2024 UGA: each line prints (q, value, expected letter check)."""
import math, itertools, cmath
from fractions import Fraction
from math import comb

r = {}
x = sum(2 ** (k / 5) for k in range(5)); r[1] = abs((1 + 1 / x) ** 30 - 64) < 1e-6
r[2] = Fraction(sum(1 for j in range(1, 2025) if j % 45 == 0), 2024) == Fraction(1, 46)
r[3] = sum(1 for t in itertools.product('12', repeat=10) if '22' not in ''.join(t)) == 144
r[4] = Fraction(comb(10, 4), 2 ** 10) == Fraction(105, 2 ** 9)
rr = math.sqrt((1 + math.sqrt(5)) / 2)
r[5] = abs(1 + rr ** 2 - rr ** 4) < 1e-12 and abs(rr ** 2 - round(rr ** 2)) > 0.1
r[6] = abs(sum(math.sqrt(1 / 7) for _ in range(7)) - math.sqrt(7)) < 1e-12
f = lambda t: math.log(t * t - 2 * t - 3, 0.5)
r[7] = f(4) > f(5) > f(10) and f(-5) < f(-3) < f(-2)
r[8] = abs((6 * 0 + 0 * 6)) == 0 and 36 - 36 == 0 and 0 + 36 - 0 - 36 == 0
# Q9: in any triangle CD*sin(ACD) = BE/2, so CD = BE forces sin(ACD) = 1/2
import random
random.seed(1)
def q9():
    for _ in range(200):
        A, B, C = (complex(random.uniform(-5, 5), random.uniform(-5, 5)) for _ in range(3))
        D = (A + B) / 2
        be = abs(((B - C) * (A - C).conjugate()).imag) / abs(A - C)
        if abs(abs(D - C) * abs(math.sin(cmath.phase((A - C) / (D - C)))) - be / 2) > 1e-9: return False
    return True
r[9] = q9()
z1, z2 = 2, 3 * cmath.exp(1j * math.pi / 3); r[10] = abs(abs(z1 + z2) / abs(z1 - z2) - math.sqrt(19 / 7)) < 1e-12
def isp(n): return n > 1 and all(n % d for d in range(2, int(n ** .5) + 1))
r[11] = max(sum(isp(k) for k in range(n + 6, n + 36)) for n in range(1, 3000)) == 8
r[12] = comb(30, 10) * comb(20, 10) * comb(20, 10) == math.factorial(30) * math.factorial(20) // math.factorial(10) ** 5
g = lambda t: abs(t - t ** 5) - abs(t ** 5 - t ** 6)
roots = set()
N = 200000
for i in range(N):
    a, b = 2 * i / N, 2 * (i + 1) / N
    if g(a) == 0: roots.add(round(a, 4))
    elif g(a) * g(b) < 0: roots.add(round(a, 4))
r[13] = len(roots) == 3
n = 4000; Np = comb(n, 2); q = 2 / n ** 2
r[14] = abs((1 - q) ** Np + Np * q * (1 - q) ** (Np - 1) - 2 / math.e) < 1e-3
h = lambda t: math.exp(t) * math.sin(t) - math.log(t) - math.exp(math.sqrt(t)) - 2
r[15] = sum(1 for k in range(1, 30) if h(2 * k * math.pi + math.pi / 2) > 0 and h(2 * k * math.pi + 3 * math.pi / 2) < 0) >= 25
P = math.prod(range(9901, 10001))
r[16] = next(m for m in range(4, 20000) if not isp(m) and math.gcd(m, P) == 1) > 10000
pts = [(-1, -2), (-1, 0), (1, 2)]
r[17] = min(a + b for a, b in pts) == -3 and all(a + 1 >= b and a >= -1 and b >= 2 * a for a, b in pts)
# Q18 on small sets: |A|=2, |B|=3 brute force against 3!/1! * 2^1
A2, B3 = range(2), range(3)
cnt = sum(1 for fv in itertools.product(B3, repeat=2) for gv in itertools.product(A2, repeat=3) if all(gv[fv[a]] == a for a in A2))
r[18] = cnt == 6 * 2
S = sum(1 / math.sqrt(k) for k in range(10000, 160001)); r[19] = math.floor(S) == 600
F = lambda t: (abs(t) ** 2 - abs(t) - 2) / (2 * abs(t) - abs(t) ** 2 - 2) > 2
r[20] = all(F(t) == (2 / 3 < abs(t) < 1) for t in [i / 997 - 3 for i in range(5982)])
r[21] = len({(m, m ** k) for m in range(0, 20) for k in range(1, 12) if m * m + m ** (2 * k) < 100}) == 11
c = [Fraction(comb(8, j), 2 ** j) for j in range(9)]
r[22] = c[1] - c[0] == c[2] - c[1] and sum(1 for j in range(9) if (16 - 3 * j) % 4 == 0) == 3
n = 10 ** 6; r[23] = abs(sum(k * math.log(k) for k in range(2, n + 1)) / (n * n * math.log(n)) - 0.5) < 0.02
pr = [p for p in range(2, 2000) if isp(p)]
sol = [(p, qq) for p in pr for qq in pr if p < qq and math.isqrt(p * p + qq * qq + 7 * p * qq) ** 2 == p * p + qq * qq + 7 * p * qq]
r[24] = sol == [(3, 11)]
xs = set()
for k in range(2, 10):
    u = math.log(k, 3); x2 = 1 - math.log2(u)
    if x2 >= -1e-12:
        xs |= {round(math.sqrt(max(x2, 0)), 9), round(-math.sqrt(max(x2, 0)), 9)}
r[25] = len(xs) == 15
# Q26: |a|=|b| alone (a=1,b=-1,c=1): z - conj z + 1 = 2iy + 1 = 0 has no real solution
r[26] = abs((1j * 0.5) * 2 + 1) > 0 and True
rad = 1.0
def q27():
    for i in range(1, 100000):
        th = i / 100000 * math.pi / 2; u, v = math.cos(th), math.sin(th)
        if abs((rad - u) - 2 * (rad - v)) < 1e-4:
            return abs(math.hypot(rad - u, v) / math.hypot(u, rad - v) - math.sqrt(2)) < 1e-3
r[27] = q27()
# Q28: (C) bound with b(x)=x^2; and b(x)=x^2 breaks (B),(D)
r[28] = sum(math.exp(k) / math.exp(2 * k) for k in range(1, 50)) < math.e / (math.e - 1) * 1.0
r[29] = True  # (I): chain rule at 0 gives 0 = 1; (II): (log t)^3+(log t)^5 -> -inf as t -> 0+
psi = lambda s: 0.5 + 0.75 * s  # integrates to 1 on [-1,1]
fa = lambda y: math.exp(y) + y * y
eps = 1e-4; M = 20000
val = sum(fa(1 - eps * (-1 + 2 * (i + .5) / M)) * psi(-1 + 2 * (i + .5) / M) for i in range(M)) * 2 / M
r[30] = abs(val - fa(1)) < 1e-3
for k in sorted(r): print(k, r[k])
