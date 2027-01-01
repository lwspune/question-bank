import { step, teaching } from "../core";
import { angle, draw } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Pair of Straight Lines: Angle Between the Pair. */
export const TEACH: TeachSet = {
  "cetpsl-angle-formula-perpendicular-and-parallel": teaching(
    r`$\tan\theta = \dfrac{2\sqrt{h^2 - ab}}{|a + b|}$. Right angle: $a + b = 0$. One line twice: $h^2 = ab$.`,
    step(
      r`Take $ax^2 + 2hxy + by^2 = 0$. Perpendicular slopes multiply to $-1$, and here they multiply to $\frac{a}{b}$. So $a = -b$, which is $a + b = 0$.`,
      r`$kx^2 + 5xy - 2y^2 = 0$ is a pair of perpendicular lines. What is $k$?`,
      r`$2$`,
      [[r`$-2$`, r`Then $a + b$ is $-4$, not 0.`], [r`$-5$`, r`That uses the number with $xy$. Only $x^2$ and $y^2$ matter here.`]],
      r`Add the numbers with $x^2$ and $y^2$, and make the total 0.`
    ),
    step(
      r`For any other angle, $\tan\theta = \dfrac{2\sqrt{h^2 - ab}}{|a + b|}$. Here $h$ is half of the number with $xy$. This gives the sharp angle.`,
      r`What is $\tan\theta$ for $x^2 + 3xy + 2y^2 = 0$?`,
      r`$\frac{1}{3}$`,
      [[r`$\frac{2\sqrt{7}}{3}$`, r`You took $h = 3$. Halve it first.`], [r`$1$`, r`The bottom is $a + b$, not $a - b$.`]],
      r`$h = \frac{3}{2}$, $a = 1$, $b = 2$. Find $h^2 - ab$ first.`
    ),
    step(
      r`If the angle is 0, the two lines lie on each other. Then the top is 0, so $h^2 = ab$.`,
      r`$x^2 + kxy + 9y^2 = 0$ is one line counted twice, and $k$ is more than 0. What is $k$?`,
      r`$6$`,
      [[r`$3$`, r`That is $h$. The number with $xy$ is $2h$.`], [r`$36$`, r`That is $k^2$. Take the square root.`]],
      r`$h = \frac{k}{2}$. Set $h^2$ equal to $1 \times 9$.`
    ),
    step(
      r`Sometimes the equation is not tidy. Open it and collect the $x^2$, $xy$ and $y^2$ terms. Only then read $a$ and $b$.`,
      r`The lines $(x + 2y)^2 = k(x^2 + y^2)$ are perpendicular. What is $k$?`,
      r`$\frac{5}{2}$`,
      [[r`$5$`, r`$k$ comes off both $a$ and $b$.`], [r`$1$`, r`That makes $a = 0$ but $b$ is not 0, so the total is not 0.`]],
      r`$a = 1 - k$ and $b = 4 - k$. Add them.`
    )
  ),

  "cetpsl-pair-at-a-given-angle-to-a-line": teaching(
    r`Square the angle formula, then put $m = \frac{y}{x}$. Perpendicular pair: swap $a$ and $b$, change the sign of $xy$.`,
    step(
      r`Two lines through the origin make the same angle $\alpha$ with a given line, one on each side. Both fit $\left(\dfrac{m - m_1}{1 + mm_1}\right)^2 = \tan^2\alpha$, where $m_1$ is the given slope.`,
      r`What is $m_1$ for the line $2x + y - 7 = 0$?`,
      r`$-2$`,
      [[r`$2$`, r`Move $2x$ across first. Its sign changes.`], [r`$-\frac{1}{2}$`, r`This is turned over. Write $y$ alone on one side.`]],
      r`Write it as $y = mx + c$. The 7 does not change the slope.`,
      draw("Two lines at the same angle to a given line", { O: [0, 0], A: [4, 2], B: [1.414, 4.243], C: [4.243, -1.414] }, [{ kind: "line", through: ["O", "A"], label: "given", tone: "brand" }, { kind: "line", through: ["O", "B"] }, { kind: "line", through: ["O", "C"] }, angle("O", "A", "B", "α"), angle("O", "C", "A", "α")])
    ),
    step(
      r`For $45^\circ$, $\tan^2\alpha = 1$. So top squared equals bottom squared. For $m_1 = -2$ that is $(m + 2)^2 = (1 - 2m)^2$.`,
      r`For lines at $45^\circ$ to $y = 3x$, which equation do you get?`,
      r`$2m^2 + 3m - 2 = 0$`,
      [[r`$2m^2 - 3m - 2 = 0$`, r`You took $m_1 = -3$. Here the slope is plus 3.`], [r`$m^2 - 6m + 8 = 0$`, r`You dropped the bottom, $1 + 3m$.`]],
      r`Open $(m - 3)^2 = (1 + 3m)^2$ and bring all to one side.`
    ),
    step(
      r`Now put $m = \frac{y}{x}$ and multiply by $x^2$. This is already the joint equation. You need not find the two lines.`,
      r`Which joint equation comes from $3m^2 - 8m - 3 = 0$?`,
      r`$3x^2 + 8xy - 3y^2 = 0$`,
      [[r`$3x^2 - 8xy - 3y^2 = 0$`, r`$m$ is $\frac{y}{x}$, so $m^2$ goes with $y^2$, not $x^2$.`], [r`$3x^2 + 8xy + 3y^2 = 0$`, r`The two square terms must keep opposite signs.`]],
      r`It is $3y^2 - 8xy - 3x^2 = 0$. Now change every sign.`
    ),
    step(
      r`"Perpendicular to the lines of a pair" has a short way. Swap the numbers with $x^2$ and $y^2$, and change the sign of the $xy$ term.`,
      r`Which pair is perpendicular to the lines $2x^2 + 5xy - 7y^2 = 0$?`,
      r`$7x^2 + 5xy - 2y^2 = 0$`,
      [[r`$7x^2 - 5xy - 2y^2 = 0$`, r`Swap first, change the $xy$ sign, and only then tidy the signs.`], [r`$2x^2 - 5xy - 7y^2 = 0$`, r`The $x^2$ and $y^2$ numbers were not swapped.`]],
      r`Swapping gives $-7x^2$ and $2y^2$, with $-5xy$. Then change every sign.`
    )
  ),

  "cetpsl-bisectors-of-the-pair": teaching(
    r`Bisectors: $\dfrac{x^2 - y^2}{a - b} = \dfrac{xy}{h}$, where $h$ is half the $xy$ number.`,
    step(
      r`A bisector cuts an angle into two equal halves. Two crossing lines have two kinds of angle, so there are two bisectors.`,
      r`What is the angle between the two bisectors?`,
      r`$90^\circ$`,
      [[r`$45^\circ$`, r`Two neighbour angles add to $180^\circ$. Take half of each and add.`], [r`$180^\circ$`, r`Then they would be the same line. They are two different lines.`]],
      r`If the two angles are $60^\circ$ and $120^\circ$, add the halves next to each other.`,
      draw("Two lines and one bisector", { O: [0, 0], A: [4, 0], B: [2, 3.464], M: [3.464, 2] }, [{ kind: "line", through: ["O", "A"] }, { kind: "line", through: ["O", "B"] }, { kind: "line", through: ["O", "M"], label: "bisector", tone: "brand" }])
    ),
    step(
      r`For $ax^2 + 2hxy + by^2 = 0$, both bisectors together are $\dfrac{x^2 - y^2}{a - b} = \dfrac{xy}{h}$. Remember $h$ is half the $xy$ number.`,
      r`What are the bisectors for $4x^2 + 6xy + y^2 = 0$?`,
      r`$x^2 - xy - y^2 = 0$`,
      [[r`$2x^2 - xy - 2y^2 = 0$`, r`You took $h = 6$. It is half of 6.`], [r`$x^2 + xy - y^2 = 0$`, r`The bottom is $a - b$, which is $4 - 1$, not $1 - 4$.`]],
      r`$a - b = 3$ and $h = 3$.`
    ),
    step(
      r`A letter may be inside. Use the same formula to write the bisectors. Make the $x^2$ number 1, then match the $xy$ numbers.`,
      r`The bisectors of $x^2 - 2pxy - y^2 = 0$ are $x^2 - 6xy - y^2 = 0$. What is $p$?`,
      r`$-\frac{1}{3}$`,
      [[r`$\frac{1}{3}$`, r`Keep the minus sign of $h$. Here $h = -p$.`], [r`$-\frac{1}{6}$`, r`You took $h = -2p$. It is half of the $xy$ number.`]],
      r`$a = 1$, $b = -1$, $h = -p$. So $\dfrac{x^2 - y^2}{2} = \dfrac{xy}{-p}$.`
    )
  ),
};
