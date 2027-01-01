import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Pair of Straight Lines: General Second-Degree Equation. */
export const TEACH: TeachSet = {
  "cetpsl-condition-for-a-pair": teaching(
    r`A pair of lines needs $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$, with $f, g, h$ as halves. Then check each answer.`,
    step(
      r`$(x - 1)(y - 2) = 0$ is two lines. Open it: $xy - 2x - y + 2 = 0$. The general shape is $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$.`,
      r`In $x^2 + 4xy + y^2 + 6x - 8y + 2 = 0$, what is $g$?`,
      r`$3$`,
      [[r`$6$`, r`6 is $2g$. Halve it.`], [r`$-4$`, r`That is $f$, which goes with $y$.`]],
      r`$g$ goes with the $x$ term. That term is written as $2gx$.`
    ),
    step(
      r`Most such equations are not two lines. They are only when $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$. An unknown number comes out of this.`,
      r`$x^2 - y^2 + 2x + k = 0$ is a pair of lines. What is $k$?`,
      r`$1$`,
      [[r`$-1$`, r`Here $-bg^2$ is plus 1, since $b = -1$.`], [r`$0$`, r`You lost the $-bg^2$ part. It is not 0 here.`]],
      r`$a = 1$, $b = -1$, $g = 1$, $f = 0$, $h = 0$, $c = k$.`
    ),
    step(
      r`Check each answer you get. $kxy + 10x + 8y + 16 = 0$ gives $k = 0$ or $5$. But $k = 0$ leaves $10x + 8y + 16 = 0$, only one line.`,
      r`For $kxy + 2x + 3y + 6 = 0$ the rule gives $k = 0$ or $1$. Which gives a pair of lines?`,
      r`Only $k = 1$`,
      [[r`Both $0$ and $1$`, r`Put $k = 0$ and count the lines.`], [r`Only $k = 0$`, r`With $k = 0$ there is no $xy$ term, and no square terms either.`]],
      r`Write the equation with $k = 0$. Is it two lines?`
    ),
    step(
      r`To find where the two lines cross, differentiate for $x$, keeping $y$ fixed: $x^2$ gives $2x$, $xy$ gives $y$, $x$ gives 1, a term with no $x$ gives 0. Do the same for $y$. Put both results equal to 0 and solve.`,
      r`Where do the lines $x^2 - y^2 - 2x + 4y - 3 = 0$ cross?`,
      r`$(1, 2)$`,
      [[r`$(-1, -2)$`, r`$2x - 2 = 0$ gives a plus value. Watch the sign.`], [r`$(2, 4)$`, r`Divide by the 2 that comes from differentiating.`]],
      r`With $x$: $2x - 2 = 0$. With $y$: $-2y + 4 = 0$.`
    )
  ),

  "cetpsl-parallel-lines-and-their-distance": teaching(
    r`$h^2 = ab$: treat the repeated part as one letter, split, then use the gap between parallel lines.`,
    step(
      r`When $h^2 = ab$ the square terms form one perfect square. In $(x + y)^2 - 5(x + y) + 6 = 0$, call $x + y$ as $u$. Then $u = 2$ or $3$: two parallel lines.`,
      r`Which two lines are $(x - y)^2 + 2(x - y) - 8 = 0$?`,
      r`$x - y = 2$ and $x - y = -4$`,
      [[r`$x - y = -2$ and $x - y = 4$`, r`Both signs are turned. Test one in $u^2 + 2u - 8$.`], [r`$x - y = 0$ and $x - y = -2$`, r`That drops the $-8$. Factorise with it.`]],
      r`Solve $u^2 + 2u - 8 = 0$.`
    ),
    step(
      r`The gap between $ax + by = c_1$ and $ax + by = c_2$ is $\dfrac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$. For $x + y = 2$ and $3$ it is $\frac{1}{\sqrt{2}}$.`,
      r`How far apart are $x - y = 2$ and $x - y = -4$?`,
      r`$3\sqrt{2}$`,
      [[r`$6$`, r`Divide by $\sqrt{a^2 + b^2}$ as well.`], [r`$\sqrt{2}$`, r`$2 - (-4)$ is 6, not 2.`]],
      r`The difference is 6 and the bottom is $\sqrt{2}$.`,
      draw("The gap between two parallel lines", { A: [2, 0], B: [0, 2], C: [3, 0], D: [0, 3], P: [1, 1], Q: [1.5, 1.5] }, [{ kind: "line", through: ["A", "B"], label: "x + y = 2" }, { kind: "line", through: ["C", "D"], label: "x + y = 3" }, side("P", "Q", "gap")])
    ),
    step(
      r`It may come opened up. $x^2 - 4xy + 4y^2 + kx - 2ky = 0$ is $(x - 2y)^2 + k(x - 2y) = 0$. So $x - 2y = 0$ or $-k$, and the gap is $\dfrac{|k|}{\sqrt{5}}$.`,
      r`The lines $x^2 + 6xy + 9y^2 + kx + 3ky = 0$ are 3 apart, with $k > 0$. What is $k$?`,
      r`$3\sqrt{10}$`,
      [[r`$3$`, r`$k$ is the difference of the constants. The gap still divides it by a root.`], [r`$3\sqrt{5}$`, r`The root uses the numbers in $x + 3y$.`]],
      r`It is $(x + 3y)^2 + k(x + 3y) = 0$. Find the two lines first.`
    ),
    step(
      r`The line halfway between the two has the same left side. Its constant is the average of the two constants.`,
      r`Which line is halfway between the lines $(3x - 4y)^2 - 6(3x - 4y) + 5 = 0$?`,
      r`$3x - 4y = 3$`,
      [[r`$3x - 4y = 6$`, r`6 is the two constants added. Halve it.`], [r`$3x - 4y = -3$`, r`The two values of $u$ are both plus here.`]],
      r`Find the two values of $u = 3x - 4y$, then take the middle one.`
    )
  ),

  "cetpsl-product-of-distances-from-a-point": teaching(
    r`Pair through the origin: put the point in the left side, drop the sign, divide by $\sqrt{(a - b)^2 + 4h^2}$.`,
    step(
      r`First split the pair into two lines. The distance from $(x_1, y_1)$ to $ax + by = 0$ is $\dfrac{|ax_1 + by_1|}{\sqrt{a^2 + b^2}}$.`,
      r`How far is $(2, 1)$ from the line $x - y = 0$?`,
      r`$\frac{1}{\sqrt{2}}$`,
      [[r`$1$`, r`You left out the root at the bottom.`], [r`$\frac{3}{\sqrt{2}}$`, r`The line has $x - y$, so take the numbers away.`]],
      r`Put 2 and 1 into $x - y$, then divide by $\sqrt{1 + 1}$.`
    ),
    step(
      r`$x^2 - y^2 = 0$ is the two lines $x - y = 0$ and $x + y = 0$. Find each distance and multiply them.`,
      r`What is the product of the distances from $(3, 1)$ to these two lines?`,
      r`$4$`,
      [[r`$8$`, r`Both distances are divided by $\sqrt{2}$.`], [r`$3\sqrt{2}$`, r`You added the two distances. Multiply them.`]],
      r`One is $\frac{2}{\sqrt{2}}$. Find the other, then multiply.`
    ),
    step(
      r`For $ax^2 + 2hxy + by^2 = 0$ there is a shortcut, with no splitting. The product is $\dfrac{|ax_1^2 + 2hx_1y_1 + by_1^2|}{\sqrt{(a - b)^2 + 4h^2}}$.`,
      r`What is the product of distances from $(1, 1)$ to $3x^2 + 8xy - 3y^2 = 0$?`,
      r`$\frac{4}{5}$`,
      [[r`$\frac{4}{3}$`, r`The bottom also has $4h^2$.`], [r`$8$`, r`That is only the top. Divide by the root.`]],
      r`Top: $3 + 8 - 3$. Bottom: $(a - b)^2 = 36$ and $4h^2 = 64$.`
    )
  ),
};
