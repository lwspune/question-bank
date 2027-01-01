import { step, teaching } from "../core";
import { draw } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Complex Numbers: Conjugates, Powers of i and Cube Roots of Unity. */
export const TEACH: TeachSet = {
  "cetcn-powers-of-i-and-standard-form": teaching(
    r`Powers of $i$ repeat every 4: $i, -1, -i, 1$. Keep the parts with $i$ and without $i$ apart.`,
    step(
      r`$i$ is the number whose square is $-1$, so $i = \sqrt{-1}$ and $\sqrt{-3} = i\sqrt{3}$. Multiply by $i$ again and again: $i$, then $i^2 = -1$, then the next ones follow from that.`,
      r`What is $i^3$?`,
      r`$-i$`,
      [[r`$i$`, r`$i^3 = i^2 \times i$, and $i^2$ has a minus.`], [r`$1$`, r`That is $i^4$. Here there are only three of them.`]],
      r`Write $i^3$ as $i^2 \times i$.`
    ),
    step(
      r`$i^4 = (i^2)^2 = 1$, so every group of four drops out. Only the remainder after dividing the power by 4 matters: $i^{22} = i^2 = -1$. Remainder 0 gives 1.`,
      r`What is $i^{35}$?`,
      r`$-i$`,
      [[r`$i$`, r`35 leaves remainder 3, not 1.`], [r`$-1$`, r`That needs remainder 2. Divide 35 by 4 again.`]],
      r`$35 = 32 + 3$.`
    ),
    step(
      r`Multiply complex numbers like brackets, then change $i^2$ to $-1$. At the end, put plain numbers together and $i$ numbers together.`,
      r`What is $(1 + i)(2 + 3i)$?`,
      r`$-1 + 5i$`,
      [[r`$5 + 5i$`, r`$3i^2$ is minus 3, not plus 3.`], [r`$2 + 3i$`, r`Each term must multiply both terms of the other bracket.`]],
      r`The four products are $2$, $3i$, $2i$ and $3i^2$.`
    ),
    step(
      r`One product saves a lot of time in big powers: $(1 + i)^2 = 1 + 2i + i^2 = 2i$. In the same way, $(1 - i)^2 = -2i$.`,
      r`What is $(1 - i)^6$?`,
      r`$8i$`,
      [[r`$-8i$`, r`$(-2)^3 = -8$ and $i^3 = -i$. The two minus signs make a plus.`], [r`$-8$`, r`$i^3$ is not 1. It is $-i$, so an $i$ stays.`]],
      r`Six is three twos: $(1 - i)^6 = (-2i)^3$.`
    )
  ),

  "cetcn-conjugate-and-rationalising": teaching(
    r`To divide, multiply top and bottom by the conjugate of the bottom: the bottom turns into a plain number.`,
    step(
      r`The conjugate of $x + iy$ is $x - iy$: only the sign of the $i$ part changes. Multiply the two and $i$ goes away: $x^2 + y^2$.`,
      r`What is $(3 + 4i)(3 - 4i)$?`,
      r`25`,
      [[r`$-7$`, r`$i^2$ is $-1$, so $-16i^2$ is plus 16.`], [r`$9 - 16i$`, r`$4i \times 4i$ has $i^2$, not $i$.`]],
      r`Use $x^2 + y^2$ with $x = 3$, $y = 4$.`
    ),
    step(
      r`A fraction with $i$ at the bottom is cleared this way. Multiply top and bottom by the conjugate of the bottom.`,
      r`What is $\dfrac{1}{1 + i}$?`,
      r`$\dfrac{1 - i}{2}$`,
      [[r`$1 - i$`, r`You multiplied only the top. The bottom is multiplied too, and it is not 1.`], [r`$\dfrac{1 + i}{2}$`, r`The top is multiplied by $1 - i$ too.`]],
      r`Multiply top and bottom by $1 - i$.`
    ),
    step(
      r`Two numbers are conjugates when their plain parts are equal and their $i$ parts have opposite signs.`,
      r`$a + 3i$ and $5 + bi$ are conjugates. What are $a$ and $b$?`,
      r`$a = 5,\ b = -3$`,
      [[r`$a = 5,\ b = 3$`, r`Then the two numbers are equal, not conjugates.`], [r`$a = -5,\ b = 3$`, r`Only the $i$ part changes sign. The plain parts match.`]],
      r`Write the conjugate of $a + 3i$ and compare it with $5 + bi$.`
    ),
    step(
      r`When the parts have unknowns, this gives two equations. Both must be true together. If no value fits both, there is no answer.`,
      r`$(x + y) + 2i$ and $4 + (x - y)i$ are conjugates. What are $x$ and $y$?`,
      r`$x = 1,\ y = 3$`,
      [[r`$x = 3,\ y = 1$`, r`Then $x - y = 2$. The $i$ part must be the opposite of 2.`], [r`$x = 2,\ y = 2$`, r`Then $x - y = 0$, and the second equation fails.`]],
      r`$x + y = 4$ and $x - y = -2$. Add them.`
    )
  ),

  "cetcn-purely-real-or-imaginary-condition": teaching(
    r`Purely imaginary: real part $= 0$. Purely real: $i$ part $= 0$. Clear the bottom first.`,
    step(
      r`A purely imaginary number has no plain part, like $5i$. A purely real number has no $i$ part, like 7.`,
      r`$(m - 2) + 5i$ is purely imaginary. What is $m$?`,
      r`2`,
      [[r`$-2$`, r`Then the plain part is $-4$, not 0.`], [r`0`, r`Then the plain part is $-2$. It is the whole bracket that must be 0.`]],
      r`Which part must be zero here?`
    ),
    step(
      r`If there is $i$ at the bottom, clear it first. $\dfrac{a + 2i}{1 + i}$ becomes $\dfrac{(a + 2) + (2 - a)i}{2}$. Now read the two parts.`,
      r`For which $a$ is it purely imaginary?`,
      r`$a = -2$`,
      [[r`$a = 2$`, r`That removes the $i$ part, so the number is real.`], [r`$a = 0$`, r`Then $a + 2$ is 2, so a plain part is left.`]],
      r`Put the part without $i$ equal to 0.`
    ),
    step(
      r`With $\sin\theta$ inside, do the same. Clear the bottom with its conjugate. The bottom turns plain, so only the two parts of the new top matter.`,
      r`For $\dfrac{3 + 2i\sin\theta}{1 - 2i\sin\theta}$, what is the part without $i$ in the new top?`,
      r`$3 - 4\sin^2\theta$`,
      [[r`$3 + 4\sin^2\theta$`, r`The last product has $i^2$ in it, and that is minus 1.`], [r`$8\sin\theta$`, r`That is the number beside $i$.`]],
      r`Multiply $(3 + 2i\sin\theta)(1 + 2i\sin\theta)$. Keep the terms with no $i$.`
    ),
    step(
      r`For purely imaginary, put that part, $3 - 4\sin^2\theta$, equal to 0. This gives $\sin^2\theta$ as a number. If $\alpha$ is an angle with that same $\sin^2$, then $\theta = n\pi \pm \alpha$, where $n$ is any integer.`,
      r`What does $\sin^2\theta = \dfrac{1}{4}$ give?`,
      r`$n\pi \pm \dfrac{\pi}{6}$`,
      [[r`$n\pi \pm \dfrac{\pi}{3}$`, r`$\sin\frac{\pi}{3}$ squared is $\frac{3}{4}$.`], [r`$2n\pi \pm \dfrac{\pi}{6}$`, r`This misses angles like $\frac{5\pi}{6}$, which also work.`]],
      r`Which angle has sine equal to $\frac{1}{2}$?`
    )
  ),

  "cetcn-solve-for-z-with-a-parameter": teaching(
    r`Collect $z$ on one side, clear $i$ from the bottom, then match real parts and $i$ parts.`,
    step(
      r`Write $z = x + iy$. Two complex numbers are equal only if the plain parts match and the $i$ parts match. So one equation gives two.`,
      r`$x + iy + 2i = 3 + 5i$. What are $x$ and $y$?`,
      r`$x = 3,\ y = 3$`,
      [[r`$x = 3,\ y = 5$`, r`The left side has an extra $2i$. Count it with $y$.`], [r`$x = 1,\ y = 5$`, r`$2i$ belongs to the $i$ part, not the plain part.`]],
      r`Match the $i$ parts: $y + 2 = 5$.`
    ),
    step(
      r`When $z$ is in a fraction, cross-multiply and bring every $z$ to one side. $\dfrac{z - 2}{z + 2} = i$ gives $z(1 - i) = 2 + 2i$.`,
      r`What does $\dfrac{z - 1}{z + 3} = i$ give?`,
      r`$z(1 - i) = 1 + 3i$`,
      [[r`$z(1 + i) = 1 + 3i$`, r`$iz$ changes sign when it moves to the left.`], [r`$z(1 - i) = -1 + 3i$`, r`The $-1$ becomes plus 1 when it moves to the right.`]],
      r`Start with $z - 1 = i(z + 3)$.`
    ),
    step(
      r`Then divide, and clear $i$ from the bottom with the conjugate.`,
      r`$z(1 - i) = 1 + i$. What is $z$?`,
      r`$i$`,
      [[r`$1$`, r`$1 + i$ and $1 - i$ are different, so they do not cancel.`], [r`$-i$`, r`$(1 + i)^2$ is plus $2i$.`]],
      r`Multiply top and bottom by $1 + i$.`
    ),
    step(
      r`If a number $n$ is unknown too, find $z$ in terms of $n$. Then use what is given, like the $i$ part of $z$, to get $n$.`,
      r`$z = -\dfrac{n}{4} + \dfrac{n}{4}i$ and the $i$ part of $z$ is 5. Find $n$ and the real part.`,
      r`$n = 20$, real part $-5$`,
      [[r`$n = 20$, real part $5$`, r`The real part has a minus in front.`], [r`$n = 5$, real part $-5$`, r`It is $\frac{n}{4}$ that is 5, not $n$.`]],
      r`Put $\frac{n}{4} = 5$.`
    )
  ),

  "cetcn-minimal-quadratic-and-polynomial-values": teaching(
    r`From $x = a + ib$ build $(x - a)^2 = -b^2$. It is zero as a quadratic, so only the remainder counts.`,
    step(
      r`For $x = a + ib$, move $a$ across and square: $(x - a)^2 = -b^2$. Now there is no $i$. This gives a quadratic that $x$ obeys.`,
      r`Which equation does $x = 1 + 2i$ obey?`,
      r`$x^2 - 2x + 5 = 0$`,
      [[r`$x^2 - 2x - 3 = 0$`, r`$(2i)^2$ is $-4$, so 4 comes to the left as plus.`], [r`$x^2 - 2x + 1 = 0$`, r`The right side of $(x - 1)^2$ is not 0.`]],
      r`Start with $(x - 1)^2 = (2i)^2$.`
    ),
    step(
      r`Divide the big polynomial by this quadratic. Then it is quadratic $\times$ something $+$ remainder. The quadratic is 0, so only the remainder is left.`,
      r`$x^2 - 2x + 5 = 0$ and $p(x) = (x^2 - 2x + 5)(x + 7) + 3x$. What is $p(x)$?`,
      r`$3x$`,
      [[r`$4x + 7$`, r`You added $x + 7$. It is multiplied by zero.`], [r`$0$`, r`Only the first part is zero. Something is added to it.`]],
      r`Replace $x^2 - 2x + 5$ with 0.`
    ),
    step(
      r`A quick way to lower a power: from $x^2 - 2x + 5 = 0$, write $x^2 = 2x - 5$ and put it in wherever $x^2$ appears.`,
      r`If $x^2 = 2x - 5$, what is $x^3$?`,
      r`$-x - 10$`,
      [[r`$9x - 10$`, r`$4x$ and $-5x$ make minus $x$.`], [r`$-x - 5$`, r`Twice $2x - 5$ is $4x - 10$.`]],
      r`$x^3 = x \times x^2 = 2x^2 - 5x$. Replace $x^2$ again.`
    ),
    step(
      r`Sometimes $x$ is hidden in a fraction. First write it as $a + ib$ using the conjugate, then do the same work.`,
      r`Write $x = \dfrac{25}{3 - 4i}$ in the form $a + ib$.`,
      r`$3 + 4i$`,
      [[r`$3 - 4i$`, r`Multiply top and bottom by $3 + 4i$, and keep it on top.`], [r`$75 + 100i$`, r`The bottom becomes 25. Divide by it.`]],
      r`Multiply top and bottom by $3 + 4i$.`
    )
  ),

  "cetcn-cube-roots-of-unity": teaching(
    r`$\omega^3 = 1$ and $1 + \omega + \omega^2 = 0$. Cut powers by 3, then replace sums.`,
    step(
      r`$x^3 = 1$ has three answers: 1, and two with $i$ in them, called $\omega$ and $\omega^2$. Since $\omega^3 = 1$, drop groups of three from a power: $\omega^8 = \omega^2$.`,
      r`What is $\omega^{100}$?`,
      r`$\omega$`,
      [[r`$\omega^2$`, r`100 leaves remainder 1 when divided by 3.`], [r`$1$`, r`100 is not a multiple of 3.`]],
      r`$100 = 99 + 1$.`,
      draw("The three cube roots of 1", { O: [0, 0], A: [1, 0], B: [-0.5, 0.866], C: [-0.5, -0.866] }, [{ kind: "circle", center: "O", r: 1 }], { O: "", A: "1", B: "ω", C: "ω²" })
    ),
    step(
      r`The three roots add to zero: $1 + \omega + \omega^2 = 0$. So any two of them together equal minus the third. Also $\omega \times \omega^2 = 1$, so $\dfrac{1}{\omega} = \omega^2$.`,
      r`What is $1 + \omega^2$?`,
      r`$-\omega$`,
      [[r`$\omega$`, r`Move $\omega$ to the other side and watch its sign.`], [r`$-\omega^2$`, r`That is the value of $1 + \omega$, not of $1 + \omega^2$.`]],
      r`Take $\omega$ away from both sides of $1 + \omega + \omega^2 = 0$.`
    ),
    step(
      r`In a long bracket, first replace the two terms that have the same sign. Then raise what is left to the power.`,
      r`What is $(1 - \omega + \omega^2)^3$?`,
      r`$-8$`,
      [[r`$0$`, r`The sum is zero only when all three are plus. Here $\omega$ has a minus.`], [r`$8$`, r`An odd power keeps the minus sign.`]],
      r`First put $-\omega$ in place of $1 + \omega^2$. Then cube what you get.`
    ),
    step(
      r`The roots of $x^2 + x + 1 = 0$ are $\omega, \omega^2$. The roots of $x^2 - x + 1 = 0$ are $-\omega, -\omega^2$, with a minus.`,
      r`What is $(-\omega)^{200}$?`,
      r`$\omega^2$`,
      [[r`$-\omega^2$`, r`An even power removes the minus.`], [r`$\omega$`, r`200 leaves remainder 2 when divided by 3.`]],
      r`$200$ is even and $200 = 198 + 2$.`
    )
  ),
};
