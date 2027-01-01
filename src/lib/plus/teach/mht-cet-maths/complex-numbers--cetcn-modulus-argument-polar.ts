import { step, teaching } from "../core";
import { angle, arrow, draw } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Complex Numbers: Modulus, Argument, Polar Form and De Moivre. */
export const TEACH: TeachSet = {
  "cetcn-modulus-and-its-properties": teaching(
    r`Length of $x + iy$ is $\sqrt{x^2 + y^2}$. In products and fractions, work out each length separately.`,
    step(
      r`Picture $x + iy$ as an arrow from 0 to the point $(x, y)$. Its length is the modulus $|z| = \sqrt{x^2 + y^2}$. So $|3 + 4i| = 5$.`,
      r`What is $|5 + 12i|$?`,
      r`13`,
      [[r`17`, r`You added 5 and 12. Square them, add, then take the root.`], [r`$\sqrt{119}$`, r`Add the two squares. Do not subtract.`]],
      r`$25 + 144$, then the square root.`,
      draw("3 + 4i as an arrow", { O: [0, 0], A: [3, 4], B: [3, 0] }, [arrow("O", "A"), arrow("O", "B", "3"), { kind: "segment", from: "B", to: "A", label: "4", dash: true }], { O: "0", A: "3 + 4i", B: "" })
    ),
    step(
      r`Lengths multiply when numbers multiply: $|z_1 z_2| = |z_1| |z_2|$. So never open the brackets just to find a modulus.`,
      r`What is $|(3 + 4i)(1 + i)|$?`,
      r`$5\sqrt{2}$`,
      [[r`$5 + \sqrt{2}$`, r`The two lengths multiply, they do not add.`], [r`7`, r`That is only the $i$ part of the product.`]],
      r`Find $|3 + 4i|$ and $|1 + i|$.`
    ),
    step(
      r`The same works for powers and fractions: $|z^n| = |z|^n$, and the length of a fraction is top length divided by bottom length.`,
      r`What is $\left|\dfrac{(1 + i)^4}{3 + 4i}\right|$?`,
      r`$\frac{4}{5}$`,
      [[r`$\frac{4}{25}$`, r`The bottom length is 5. Do not square it.`], [r`20`, r`The bottom length divides. It does not multiply.`]],
      r`$|1 + i| = \sqrt{2}$, so the top length is $(\sqrt{2})^4$.`
    ),
    step(
      r`A square root works the same way. If $w^2 = z$, then $|w|^2 = |z|$. The conjugate $x - iy$ has the same length as $x + iy$.`,
      r`$w^2 = 6 + 8i$. What is $|w|$?`,
      r`$\sqrt{10}$`,
      [[r`10`, r`That is $|w^2|$. Take one more root.`], [r`5`, r`A square root does not halve the length.`]],
      r`First find $|6 + 8i|$. That equals $|w|^2$.`
    )
  ),

  "cetcn-argument-and-quadrant": teaching(
    r`Find the small angle, then see the quadrant: $\alpha$, $\pi - \alpha$, $-(\pi - \alpha)$, $-\alpha$.`,
    step(
      r`The argument is the angle the arrow makes with the positive x axis. For a point in the first quarter, $\tan\theta = \frac{y}{x}$ gives it straight away. Angles are written with $\pi = 180^\circ$.`,
      r`What is the argument of $\sqrt{3} + i$?`,
      r`$\dfrac{\pi}{6}$`,
      [[r`$\dfrac{\pi}{3}$`, r`$\tan\theta$ is $y$ over $x$, not $x$ over $y$.`], [r`$\dfrac{\pi}{4}$`, r`That needs $x$ and $y$ to be equal.`]],
      r`$\tan\theta = \dfrac{1}{\sqrt{3}}$.`,
      draw("The argument is this angle", { O: [0, 0], X: [3, 0], P: [2, 2] }, [arrow("O", "X"), arrow("O", "P"), angle("O", "X", "P", "θ")], { O: "0", X: "x", P: "x + iy" })
    ),
    step(
      r`In the second quarter ($x$ minus, $y$ plus), find the small angle $\alpha$ with $\tan\alpha = \left|\frac{y}{x}\right|$. The argument is $\pi - \alpha$.`,
      r`What is the argument of $-1 + i$?`,
      r`$\dfrac{3\pi}{4}$`,
      [[r`$-\dfrac{\pi}{4}$`, r`That points right and down. Your point is left and up.`], [r`$\dfrac{\pi}{4}$`, r`That is the small angle. Turn it from the left side.`]],
      r`$\alpha = \frac{\pi}{4}$. Now take it from $\pi$.`
    ),
    step(
      r`Below the x axis the angle is minus. Fourth quarter: $-\alpha$. Third quarter: $-(\pi - \alpha)$.`,
      r`What is the argument of $-1 - i$?`,
      r`$-\dfrac{3\pi}{4}$`,
      [[r`$\dfrac{\pi}{4}$`, r`$\frac{y}{x}$ is 1, but both are minus. Look at the quarter.`], [r`$-\dfrac{\pi}{4}$`, r`That is right and down. Your point is left and down.`]],
      r`It is in the third quarter and $\alpha = \frac{\pi}{4}$.`
    ),
    step(
      r`In a fraction, subtract the angles: $\arg\frac{z_1}{z_2} = \arg z_1 - \arg z_2$. In a product, add them.`,
      r`What is the argument of $\dfrac{\sqrt{3} + i}{1 + i\sqrt{3}}$?`,
      r`$-\dfrac{\pi}{6}$`,
      [[r`$\dfrac{\pi}{2}$`, r`You added the angles. A fraction needs them subtracted.`], [r`$\dfrac{\pi}{6}$`, r`Take the bottom angle from the top angle, in that order.`]],
      r`The top angle is $\frac{\pi}{6}$ and the bottom angle is $\frac{\pi}{3}$.`
    )
  ),

  "cetcn-polar-form-and-de-moivre": teaching(
    r`A power $n$ makes the length $r^n$ and the angle $n\theta$; a fraction takes away the bottom angle. Turn $\sin\theta + i\cos\theta$ into $i(\cos\theta - i\sin\theta)$ first.`,
    step(
      r`An arrow is also fixed by its length $r$ and angle $\theta$: $z = r(\cos\theta + i\sin\theta)$. This is the polar form, also written $re^{i\theta}$.`,
      r`What is the polar form of $1 + i$?`,
      r`$\sqrt{2}\left(\cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4}\right)$`,
      [[r`$2\left(\cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4}\right)$`, r`2 is the square of the length. Take the root.`], [r`$\cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4}$`, r`This arrow has length 1. Yours is longer.`]],
      r`Find the length of $1 + i$, then its angle.`
    ),
    step(
      r`Multiplying numbers multiplies lengths and adds angles. So for a whole number power $n$, the length becomes $r^n$ and the angle becomes $n\theta$.`,
      r`What is $\left[2\left(\cos\dfrac{\pi}{9} + i\sin\dfrac{\pi}{9}\right)\right]^3$?`,
      r`$8\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$`,
      [[r`$6\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$`, r`You did 2 times 3. The length needs $2 \times 2 \times 2$.`], [r`$2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$`, r`The length 2 takes the power too.`]],
      r`Do two things: cube the 2, and take the angle 3 times.`
    ),
    step(
      r`The conjugate $1 - i$ has the same length $r$ as $1 + i$, but its angle is $-\theta$, not $\theta$. So when you add the two $n$th powers, the $i\sin$ parts cancel: the sum is $2r^n\cos n\theta$.`,
      r`What is $(1 + i)^4 + (1 - i)^4$?`,
      r`$-8$`,
      [[r`$-4$`, r`That is only one of the two powers. Add both.`], [r`$8$`, r`Check $\cos\pi$. It is $-1$.`]],
      r`Here $r = \sqrt{2}$, $\theta = \dfrac{\pi}{4}$ and $n = 4$.`
    ),
    step(
      r`$\sin\theta + i\cos\theta$ is not in polar form: sin and cos are the wrong way round. Write it as $i(\cos\theta - i\sin\theta)$. The bracket has angle $-\theta$. Then power both parts.`,
      r`What is $(\sin\theta + i\cos\theta)^4$?`,
      r`$\cos 4\theta - i\sin 4\theta$`,
      [[r`$\sin 4\theta + i\cos 4\theta$`, r`The angle rule needs cos first. Rewrite the bracket.`], [r`$\cos 4\theta + i\sin 4\theta$`, r`The minus inside the bracket stays with the angle.`]],
      r`$i^4 = 1$, and the angle in the bracket is $-\theta$.`
    )
  ),

  "cetcn-modulus-plus-z-equation": teaching(
    r`In $|z| + z = a + ib$, the $i$ part of $z$ is $b$, and $|z| = \dfrac{a^2 + b^2}{2a}$.`,
    step(
      r`$|z|$ is a length, so it has no $i$. In $|z| + z = a + ib$, all the $i$ comes from $z$. So with $z = x + iy$ we get $y = b$.`,
      r`$|z| + z = 5 + 2i$. What is $y$?`,
      r`2`,
      [[r`5`, r`5 is the plain part. $y$ goes with $i$.`], [r`0`, r`$|z|$ has no $i$, but $z$ can have.`]],
      r`Compare the $i$ parts on both sides.`
    ),
    step(
      r`The parts without $i$ give $|z| + x = a$, so $\sqrt{x^2 + b^2} = a - x$. Square both sides. The $x^2$ cancels and $x$ comes out.`,
      r`$\sqrt{x^2 + 1} = 3 - x$. What is $x$?`,
      r`$\dfrac{4}{3}$`,
      [[r`$\dfrac{3}{2}$`, r`The 1 got lost. Keep it when you square.`], [r`$\dfrac{5}{3}$`, r`The 1 changes sign when it crosses to the other side.`]],
      r`$x^2 + 1 = 9 - 6x + x^2$.`
    ),
    step(
      r`The plain parts say $|z| + x = a$. So once you have $x$, you get $|z| = a - x$.`,
      r`$|z| + z = 6 + 2i$ gives $x = \dfrac{8}{3}$. What is $|z|$?`,
      r`$\dfrac{10}{3}$`,
      [[r`$\dfrac{8}{3}$`, r`That is $x$. The question asks for $|z|$.`], [r`$\dfrac{26}{3}$`, r`$|z| + x = 6$, so take $x$ away from 6.`]],
      r`$|z| = 6 - \frac{8}{3}$.`
    ),
    step(
      r`Doing this with letters gives a short cut: $|z| = \dfrac{a^2 + b^2}{2a}$.`,
      r`$|z| + z = 8 + 4i$. What is $|z|$?`,
      r`5`,
      [[r`10`, r`The bottom is $2a$, not $a$.`], [r`3`, r`That is $x$. Add the squares on top, do not subtract.`]],
      r`Here $a = 8$ and $b = 4$.`
    )
  ),

  "cetcn-find-z-from-a-given-modulus": teaching(
    r`Lengths divide, so find $a$ first. Then clear the bottom. Check if they want $z$ or $\bar z$.`,
    step(
      r`For $z = \dfrac{(1 + i)^2}{a - i}$, the top is $2i$. Lengths divide, so $|z| = \dfrac{2}{\sqrt{a^2 + 1}}$. No need to clear the bottom yet.`,
      r`What is $\left|\dfrac{2i}{3 + 4i}\right|$?`,
      r`$\dfrac{2}{5}$`,
      [[r`$\dfrac{2}{25}$`, r`25 is the square of the bottom length.`], [r`$\dfrac{2}{7}$`, r`The length of $3 + 4i$ is not $3 + 4$.`]],
      r`Length of the top over length of the bottom.`
    ),
    step(
      r`Put this equal to the given length and solve for $a$. Use the sign given for $a$.`,
      r`$\dfrac{2}{\sqrt{a^2 + 1}} = \dfrac{2}{\sqrt{10}}$ with $a > 0$. What is $a$?`,
      r`3`,
      [[r`9`, r`9 is $a^2$. Take the root.`], [r`$\sqrt{11}$`, r`$a^2 + 1 = 10$, so take 1 away.`]],
      r`Compare what is under the two roots.`
    ),
    step(
      r`Now put $a$ back and clear the bottom with its conjugate. For $a = 2$: $\dfrac{2i}{2 - i} = \dfrac{2i(2 + i)}{5} = -\dfrac{2}{5} + \dfrac{4}{5}i$.`,
      r`What is $z = \dfrac{2i}{3 - i}$?`,
      r`$-\dfrac{1}{5} + \dfrac{3}{5}i$`,
      [[r`$\dfrac{1}{5} + \dfrac{3}{5}i$`, r`$2i \times i$ is $-2$, so the plain part is minus.`], [r`$-\dfrac{1}{5} - \dfrac{3}{5}i$`, r`$2i \times 3$ is plus $6i$.`]],
      r`Multiply top and bottom by $3 + i$. The bottom is 10.`
    ),
    step(
      r`Read the last words. If the question asks for $\bar z$, change the sign of the $i$ part of your $z$.`,
      r`$z = \dfrac{2i}{1 + i}$. What is $\bar z$?`,
      r`$1 - i$`,
      [[r`$1 + i$`, r`That is $z$. One more step is asked.`], [r`$-1 - i$`, r`Only the sign of the $i$ part changes.`]],
      r`First find $z$ using $1 - i$, then take its conjugate.`
    )
  ),
};
