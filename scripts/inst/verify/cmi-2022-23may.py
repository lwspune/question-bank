"""CMI 23 May 2022: numeric checks of the answers in data/cmi/2022-23may.blocks.txt."""
import math, random
from fractions import Fraction as F

def check(name, ok):
    print(name, ok)

# A2 (7): w1 + w2 real but triangle 1, w1, w2 not isosceles.
w1 = complex(math.cos(math.pi / 3), math.sin(math.pi / 3)); w2 = -w1
s = sorted([abs(1 - w1), abs(1 - w2), abs(w1 - w2)])
check("A2(7) counterexample", abs((w1 + w2).imag) < 1e-12 and s[1] - s[0] > 0.5 and s[2] - s[1] > 0.2)
# A10: column 2 is twice column 1, so det is 0 for every k; null space is a line.
for k in range(-5, 40):
    A = [[1, 2, 3], [10, 20, 31], [11, 22, k]]
    det = (A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0])
           + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]))
    assert det == 0
check("A10 det 0 for all k", True)
# B1
check("B1", (math.comb(10, 3) * math.factorial(9), math.factorial(9) // 6**3, 3**9 - 3 * 2**9 + 3) == (43545600, 1680, 18150))
# B2: build f downward from the definition.
f = {}
def ff(n):
    return n - 2 if n > 3000 else f[n]
for n in range(3000, 0, -1):
    f[n] = ff(ff(n + 5))
check("B2 f(2022)=3001", f[2022] == 3001)
# B4: q(x) = q(1/(1-x)) for p = t(x^3-3x^2+1) + s(x-x^2).
def q(p, x):
    return p(x) / (x * (1 - x))
ok = True
for t, s_ in [(1, 0), (0, 1), (2, -3)]:
    p = lambda x, t=t, s_=s_: t * (x**3 - 3 * x**2 + 1) + s_ * (x - x**2)
    for x in [F(2), F(3), F(-5, 7), F(1, 3)]:
        ok &= q(p, x) == q(p, 1 / (1 - x))
check("B4 family", ok)
# B5: f(x) = phi^(1-phi) x^phi has f' = f^-1.
phi = (1 + 5**0.5) / 2; a = phi ** (1 - phi)
fx = lambda x: a * x**phi; fp = lambda x: a * phi * x ** (phi - 1); finv = lambda y: (y / a) ** (1 / phi)
check("B5 golden", all(abs(fp(x) - finv(x)) < 1e-9 for x in [0.3, 1, 2.5, 10]))
cmi = lambda x: ((phi - 1) * x) ** phi
cmip = lambda x: (phi - 1) * phi * ((phi - 1) * x) ** (phi - 1)
cmiinv = lambda y: y ** (1 / phi) / (phi - 1)
check("B5 CMI's printed constant fails", abs(cmip(2) - cmiinv(2)) > 0.1)
# B6: P/(i! j!) is a square for the chosen i, j.
def sq(n):
    r = math.isqrt(n); return r * r == n
ok = True
for n in range(2, 40):
    if n % 4 == 3:
        continue
    P = math.prod(math.factorial(k) for k in range(1, n + 1))
    k = n // 4
    i, j = {0: (1, 2 * k), 1: (2 * k, n), 2: (1, 2) if n == 2 else (2, 2 * k + 1)}[n % 4]
    ok &= 1 <= i < j <= n and P % (math.factorial(i) * math.factorial(j)) == 0 and sq(P // (math.factorial(i) * math.factorial(j)))
check("B6", ok)
