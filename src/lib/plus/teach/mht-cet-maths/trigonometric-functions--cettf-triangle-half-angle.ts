import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

const edge = (from: string, to: string, label?: string) => side(from, to, label, false);

/** MHT-CET Maths, Trigonometric Functions: Half-Angle Formulas, Napier's Analogy and Area. */
export const TEACH: TeachSet = {
  "cettf-half-angle-formulas": teaching(
    r`Use $s = \frac{a+b+c}{2}$. In $\tan\frac{A}{2}\tan\frac{C}{2}$ only $\frac{s-b}{s}$ is left: the missing side's letter.`,
    step(
      r`Let $s$ be half the perimeter. Then $\sin\frac{A}{2} = \sqrt{\dfrac{(s-b)(s-c)}{bc}}$ uses the two sides next to angle $A$.`,
      r`$a = 13$, $b = 14$, $c = 15$. What is $\sin\frac{A}{2}$?`,
      r`$\frac{1}{\sqrt{5}}$`,
      [[r`$\frac{1}{5}$`, r`That is the value inside the root.`], [r`$\frac{2}{\sqrt{5}}$`, r`That is $\cos\frac{A}{2}$, which uses $s(s-a)$.`]],
      r`First $s = 21$. Then put $s - b$ and $s - c$ over $bc$.`
    ),
    step(
      r`$\tan\frac{A}{2} = \sqrt{\dfrac{(s-b)(s-c)}{s(s-a)}}$. Multiply it by $\tan\frac{C}{2}$ and $(s-a)$ and $(s-c)$ cancel, so only $\frac{s-b}{s}$ is left.`,
      r`So what is $\tan\frac{A}{2}\tan\frac{B}{2}$?`,
      r`$\dfrac{s-c}{s}$`,
      [[r`$\dfrac{s-a}{s}$`, r`The letter left is the angle that is missing from the product.`], [r`$\dfrac{s}{s-c}$`, r`It is upside down. This product is less than 1.`]],
      r`Which letter is not in the product?`
    ),
    step(
      r`Now a rule on the sides gives a number. If $a + c = 2b$, then $s = \frac{3b}{2}$ and $\tan\frac{A}{2}\tan\frac{C}{2} = \frac{1}{3}$.`,
      r`If $a + b = 3c$, what is $\tan\frac{A}{2}\tan\frac{B}{2}$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{1}{3}$`, r`That comes from $a + c = 2b$. Find $s$ again here.`], [r`2`, r`The fraction is turned over.`]],
      r`$2s = a + b + c = 4c$. Then use $\frac{s-c}{s}$.`
    ),
    step(
      r`A half-angle square opens up as $\cos^2\frac{B}{2} = \frac{1 + \cos B}{2}$. Then the cosine parts join by a side rule: $c = a\cos B + b\cos A$.`,
      r`What is $a\cos^2\frac{B}{2} + b\cos^2\frac{A}{2}$?`,
      r`$s$`,
      [[r`$2s$`, r`Each half-angle square carries a half.`], [r`$c$`, r`You kept only the cosines. The 1 on top of each square adds $a$ and $b$ too.`]],
      r`Open each square as $\frac{1 + \cos}{2}$ and then group.`
    )
  ),

  "cettf-napier-analogy": teaching(
    r`$\tan\frac{B-C}{2} = \frac{b-c}{b+c}\cot\frac{A}{2}$. Then use $B + C = 180^\circ - A$.`,
    step(
      r`You know two sides and the angle $A$ between them. The other angles add to $180^\circ - A$, so all you need is their gap.`,
      r`$A = 60^\circ$. What is $\frac{B+C}{2}$?`,
      r`$60^\circ$`,
      [[r`$120^\circ$`, r`That is $B + C$. Halve it.`], [r`$30^\circ$`, r`That is $\frac{A}{2}$.`]],
      r`First take $A$ away from $180^\circ$.`
    ),
    step(
      r`Napier's rule gives the tan of half the gap: $\tan\frac{B-C}{2} = \dfrac{b-c}{b+c}\cot\frac{A}{2}$. The bigger side goes first on top.`,
      r`$b = 3$, $c = 1$, $A = 60^\circ$. What is $\tan\frac{B-C}{2}$?`,
      r`$\frac{\sqrt{3}}{2}$`,
      [[r`$\frac{1}{2\sqrt{3}}$`, r`You used $\tan 30^\circ$. The rule takes $\cot\frac{A}{2}$.`], [r`$2\sqrt{3}$`, r`The sides fraction is the difference over the sum.`]],
      r`$\cot 30^\circ = \sqrt{3}$.`
    ),
    step(
      r`The letters move together: for the angle $C$ between $a$ and $b$, $\tan\frac{A-B}{2} = \dfrac{a-b}{a+b}\cot\frac{C}{2}$.`,
      r`$a = \sqrt{3}+1$, $b = \sqrt{3}-1$, $C = 60^\circ$. What is $\tan\frac{A-B}{2}$?`,
      r`1`,
      [[r`$\frac{1}{3}$`, r`$\cot 30^\circ$ is $\sqrt{3}$, not $\frac{1}{\sqrt{3}}$.`], [r`$\sqrt{3}$`, r`Multiply by the sides fraction as well.`]],
      r`$a - b = 2$ and $a + b = 2\sqrt{3}$.`
    ),
    step(
      r`Now split the angle sum with the gap. Half the sum and half the gap add to one angle, and take away to the other.`,
      r`$C = 60^\circ$ and $\frac{A-B}{2} = 45^\circ$. What are $A$ and $B$?`,
      r`$105^\circ$ and $15^\circ$`,
      [[r`$90^\circ$ and $30^\circ$`, r`These are $60^\circ$ apart. They must be $90^\circ$ apart.`], [r`$105^\circ$ and $45^\circ$`, r`$A + B$ must be $120^\circ$.`]],
      r`First find $\frac{A+B}{2}$. Then add $45^\circ$ and take $45^\circ$ away.`
    )
  ),

  "cettf-half-angle-roots": teaching(
    r`Right angle: half-angles add to $45^\circ$. For $px^2+qx+r=0$ that means $p + q = r$.`,
    step(
      r`If $C = 90^\circ$, the other two angles add to $90^\circ$. So their halves add to $45^\circ$.`,
      r`With $C = 90^\circ$, what is $\tan(\frac{A}{2} + \frac{B}{2})$?`,
      r`1`,
      [[r`$\frac{1}{\sqrt{3}}$`, r`That is $\tan 30^\circ$.`], [r`Not defined`, r`That is $\tan 90^\circ$. The halves add to less.`]],
      r`What angle do the halves add to?`,
      draw("Right angle at C", { C: [0, 0], A: [0, 3], B: [4, 0] }, [edge("A", "B"), edge("C", "A"), edge("C", "B"), angle("C", "B", "A")], { A: "A", B: "B", C: "C" })
    ),
    step(
      r`Let $S$ be the sum of $\tan\frac{A}{2}$ and $\tan\frac{B}{2}$, and $P$ their product. The tan of a sum gives $\dfrac{S}{1-P} = 1$.`,
      r`If $S = \frac{6}{7}$, what is $P$?`,
      r`$\frac{1}{7}$`,
      [[r`$\frac{13}{7}$`, r`You added $S$ and 1. Here $S$ and $P$ together make 1.`], [r`$\frac{6}{7}$`, r`$S$ and $P$ are not equal. Look at what $\dfrac{S}{1-P} = 1$ says.`]],
      r`$\frac{6}{7} = 1 - P$.`
    ),
    step(
      r`For roots of $px^2 + qx + r = 0$, $S = -\frac{q}{p}$ and $P = \frac{r}{p}$. Put them in $S = 1 - P$ and you get $p + q = r$.`,
      r`$\tan\frac{A}{2}$, $\tan\frac{B}{2}$ are roots of $6x^2 + qx + 1 = 0$, with $C = 90^\circ$. What is $q$?`,
      r`$-5$`,
      [[r`5`, r`$q = r - p$, so the order of taking away matters.`], [r`7`, r`That adds $p$ and $r$. Move $p$ across with a minus.`]],
      r`Put $p = 6$ and $r = 1$ in the rule.`
    ),
    step(
      r`The letters change from question to question. Only the place counts: the first number plus the second equals the third.`,
      r`Which equation can have $\tan\frac{A}{2}$ and $\tan\frac{B}{2}$ as roots, with $C = 90^\circ$?`,
      r`$15x^2 - 13x + 2 = 0$`,
      [[r`$x^2 - 5x + 6 = 0$`, r`$1 + (-5)$ is not 6.`], [r`$15x^2 + 13x + 2 = 0$`, r`$15 + 13$ is not 2. Its roots are minus.`]],
      r`Test first number plus second number against the third.`
    )
  ),

  "cettf-area-heron": teaching(
    r`$\Delta = \sqrt{s(s-a)(s-b)(s-c)} = \frac{1}{2}bc\sin A$.`,
    step(
      r`With all three sides, no angle is needed. With $s$ as half the perimeter, Heron's rule is $\Delta = \sqrt{s(s-a)(s-b)(s-c)}$.`,
      r`What is the area of the triangle with sides 13, 14, 15?`,
      r`84`,
      [[r`7056`, r`That is the value inside the root.`], [r`21`, r`21 is $s$, not the area.`]],
      r`$s = 21$, so multiply $21 \times 8 \times 7 \times 6$ and take the root.`,
      draw("Three sides, no angle", { B: [0, 0], C: [14, 0], A: [5, 12] }, [edge("B", "C", "14"), edge("A", "C", "15"), edge("A", "B", "13")], { A: "A", B: "B", C: "C" })
    ),
    step(
      r`The area is also $\frac{1}{2}bc\sin A$. So once you have the area, it gives the angle: $\sin A = \dfrac{2\Delta}{bc}$.`,
      r`Area $= 84$, $b = 14$, $c = 15$. What is $\sin A$?`,
      r`$\frac{4}{5}$`,
      [[r`$\frac{2}{5}$`, r`You left out the 2 on top.`], [r`$\frac{5}{4}$`, r`A sine can never go above 1.`]],
      r`$84 = \frac{1}{2} \times 14 \times 15 \times \sin A$.`
    ),
    step(
      r`Watch for right triangles. Sides like $3 : 4 : 5$ have a right angle, so the area is half of one shorter side times the other. No root is needed.`,
      r`What is the area of the triangle with sides 5, 12, 13?`,
      r`30`,
      [[r`60`, r`Halve the product of the two shorter sides.`], [r`$\frac{65}{2}$`, r`13 is the long side. It is not one of the sides at the right angle.`]],
      r`Check $5^2 + 12^2$ against $13^2$.`
    ),
    step(
      r`For a fixed perimeter, the area is largest when all three sides are equal.`,
      r`A triangle has perimeter 12. What is the largest area it can have?`,
      r`$4\sqrt{3}$`,
      [[r`6`, r`That is the 3, 4, 5 triangle. Equal sides give more.`], [r`8`, r`That is $\frac{1}{2} \times 4 \times 4$, but equal sides meet at $60^\circ$, not $90^\circ$.`]],
      r`Make each side 4. Then use $\frac{1}{2}bc\sin A$.`
    )
  ),
};
