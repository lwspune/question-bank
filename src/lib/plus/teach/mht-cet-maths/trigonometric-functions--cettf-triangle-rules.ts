import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

const edge = (from: string, to: string, label?: string) => side(from, to, label, false);

/** MHT-CET Maths, Trigonometric Functions: Sine, Cosine and Projection Rules. */
export const TEACH: TeachSet = {
  "cettf-sine-rule": teaching(
    r`$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$. Sides go with sines, not with angles.`,
    step(
      r`Side $a$ is opposite angle $A$, side $b$ opposite $B$, side $c$ opposite $C$. A bigger angle faces a longer side. The sine rule says $\frac{a}{\sin A} = \frac{b}{\sin B}$.`,
      r`$A = 30^\circ$, $B = 90^\circ$ and $a = 5$. What is $b$?`,
      r`10`,
      [[r`15`, r`You scaled by the angles. Use their sines.`], [r`$\frac{5}{2}$`, r`$b$ faces the bigger angle, so it must be longer.`]],
      r`$\sin 30^\circ = \frac{1}{2}$ and $\sin 90^\circ = 1$. Then solve for $b$.`,
      draw("Each side faces its angle", { A: [0, 0], B: [5, 0], C: [1.5, 3] }, [edge("A", "B", "c"), edge("B", "C", "a"), edge("A", "C", "b")], { A: "A", B: "B", C: "C" })
    ),
    step(
      r`So the sides are in the ratio of the sines: $a : b : c = \sin A : \sin B : \sin C$. Given angles in a ratio, find the angles first.`,
      r`Angles are in the ratio $1 : 1 : 2$. What is $a : b : c$?`,
      r`$1 : 1 : \sqrt{2}$`,
      [[r`$1 : 1 : 2$`, r`That is the ratio of the angles. Take sines.`], [r`$1 : 1 : \sqrt{3}$`, r`That is for angles of $30^\circ$, $30^\circ$ and $120^\circ$.`]],
      r`The angles add to $180^\circ$, so they are $45^\circ$, $45^\circ$ and $90^\circ$.`
    ),
    step(
      r`All three fractions equal $2R$, where $R$ is the radius of the circle through the corners. So $R = \dfrac{a}{2\sin A}$.`,
      r`$a = 6$ and $A = 30^\circ$. What is $R$?`,
      r`6`,
      [[r`12`, r`12 is $2R$. Halve it.`], [r`3`, r`That is half of $a$. It works only for $A = 90^\circ$.`]],
      r`$2R = \dfrac{6}{\sin 30^\circ}$.`
    ),
    step(
      r`Angles in A.P. go up in equal steps. The three add to $180^\circ$, so the middle one is $60^\circ$. Then the sine rule finds another angle from two sides.`,
      r`Angles are in A.P. with $B = 60^\circ$, and $b : c = \sqrt{3} : \sqrt{2}$. What is $C$?`,
      r`$45^\circ$`,
      [[r`$75^\circ$`, r`That is angle $A$. The question asks for $C$.`], [r`$30^\circ$`, r`Then $\sin C$ would be $\frac{1}{2}$, and $b : c$ would be $\sqrt{3} : 1$.`]],
      r`$\sin C = \sin B \times \frac{c}{b}$.`
    )
  ),

  "cettf-cosine-rule": teaching(
    r`$c^2 = a^2 + b^2 - 2ab\cos C$. Backwards, it gives the angle from three sides.`,
    step(
      r`At $90^\circ$, $c^2 = a^2 + b^2$. For any other angle there is a correction: $c^2 = a^2 + b^2 - 2ab\cos C$, where $C$ sits between $a$ and $b$.`,
      r`$a = 3$, $b = 8$, $C = 60^\circ$. What is $c$?`,
      r`7`,
      [[r`49`, r`49 is $c^2$. Take the root.`], [r`$\sqrt{73}$`, r`You left out the correction $-2ab\cos C$.`]],
      r`$c^2 = 9 + 64 - 2 \times 3 \times 8 \times \frac{1}{2}$.`,
      draw("The angle between two sides", { C: [0, 0], B: [3, 0], A: [4, 6.93] }, [edge("C", "B", "a"), edge("C", "A", "b"), edge("A", "B", "c"), angle("C", "B", "A", "60°")], { A: "A", B: "B", C: "C" })
    ),
    step(
      r`With three sides, turn it around: $\cos C = \dfrac{a^2 + b^2 - c^2}{2ab}$. The biggest angle faces the longest side, so call that side $c$.`,
      r`Sides are 3, 5, 7. What is the largest angle?`,
      r`$120^\circ$`,
      [[r`$60^\circ$`, r`The top is minus, so the angle is wider than $90^\circ$.`], [r`$150^\circ$`, r`$\cos 150^\circ$ is $-\frac{\sqrt{3}}{2}$, not what you get here.`]],
      r`$\cos C = \dfrac{9 + 25 - 49}{30}$.`
    ),
    step(
      r`If the angle is not between the two known sides, the unknown third side sits in a quadratic. Both roots can be real sides.`,
      r`$a = 8$, $b = 7$, $B = 60^\circ$. Which values can $c$ take?`,
      r`3 or 5`,
      [[r`$-3$ or $-5$`, r`A side is never minus. Check the sign of the middle term.`], [r`Only 5`, r`Both roots are plus, so both make a triangle.`]],
      r`Use $b^2 = a^2 + c^2 - 2ac\cos B$: $49 = 64 + c^2 - 8c$.`
    ),
    step(
      r`Sides given as sums in a ratio? Add the three to get $a + b + c$, then take each sum away from it.`,
      r`$\frac{b+c}{11} = \frac{c+a}{12} = \frac{a+b}{13} = k$. What is $a : b : c$?`,
      r`$7 : 6 : 5$`,
      [[r`$11 : 12 : 13$`, r`Those are the sums of pairs, not the sides.`], [r`$5 : 6 : 7$`, r`$b + c$ is the smallest sum, so $a$ is the longest side, not the shortest.`]],
      r`Adding gives $a + b + c = 18k$. Then $a = 18k - 11k$.`
    )
  ),

  "cettf-cosine-rule-relations": teaching(
    r`Get $a^2 + b^2 - c^2 = kab$. Then $\cos C = \frac{k}{2}$.`,
    step(
      r`The top of $\cos C$ is $a^2 + b^2 - c^2$. So if a question gives $a^2 + b^2 - c^2 = kab$, then $\cos C = \dfrac{kab}{2ab} = \dfrac{k}{2}$.`,
      r`$a^2 + b^2 - c^2 = ab$. What is $C$?`,
      r`$60^\circ$`,
      [[r`$0^\circ$`, r`Here $\cos C$ is $\frac{k}{2}$, not $k$.`], [r`$120^\circ$`, r`That needs $-ab$ on the right.`]],
      r`Here $k = 1$. Now find $\cos C$.`
    ),
    step(
      r`Often it is hidden in brackets. $(a+b+c)(a+b-c)$ is $(a+b)^2 - c^2$, a difference of squares.`,
      r`$(a+b+c)(a+b-c) = ab$. What is $C$?`,
      r`$120^\circ$`,
      [[r`$60^\circ$`, r`$(a+b)^2$ has $2ab$ in it. Take that across and watch the sign.`], [r`$90^\circ$`, r`That needs $a^2 + b^2 - c^2 = 0$.`]],
      r`Open it: $a^2 + 2ab + b^2 - c^2 = ab$.`
    ),
    step(
      r`The same works for sums of cosines. Write each cosine with sides, for example $\dfrac{\cos A}{a} = \dfrac{b^2 + c^2 - a^2}{2abc}$. The others have the same bottom.`,
      r`What is $\dfrac{\cos A}{a} + \dfrac{\cos B}{b} + \dfrac{\cos C}{c}$?`,
      r`$\dfrac{a^2 + b^2 + c^2}{2abc}$`,
      [[r`$\dfrac{a^2 + b^2 + c^2}{abc}$`, r`The 2 in the bottom stays.`], [r`$\dfrac{a + b + c}{2abc}$`, r`The tops have squares, so the sum keeps squares.`]],
      r`Add the three tops. Two of each square are plus and one is minus.`
    )
  ),

  "cettf-projection-rule": teaching(
    r`$a = b\cos C + c\cos B$. Take each other side times the cos of the angle it makes with this side, and add.`,
    step(
      r`In this triangle, drop a line from $A$ straight down to $BC$. It cuts side $a$ into two parts, one next to $B$ and one next to $C$.`,
      r`Look at the right triangle $ABD$. Its longest side is $c$. How long is $BD$?`,
      r`$c\cos B$`,
      [[r`$c\sin B$`, r`That is the height of the dropped line.`], [r`$b\cos C$`, r`That is the other part, next to $C$.`]],
      r`$BD$ lies next to angle $B$. Cos is the side next to the angle over the longest side.`,
      draw("The foot cuts BC in two", { B: [0, 0], C: [7, 0], A: [2.5, 4], D: [2.5, 0] }, [edge("A", "B", "c"), edge("A", "C", "b"), edge("B", "C"), side("A", "D"), angle("D", "C", "A")], { A: "A", B: "B", C: "C", D: "D" })
    ),
    step(
      r`The two parts make the whole side: $a = b\cos C + c\cos B$. In the same way, $b = c\cos A + a\cos C$ and $c = a\cos B + b\cos A$. For a half angle, use $\cos^2\frac{C}{2} = \frac{1 + \cos C}{2}$.`,
      r`What is $b\cos^2\frac{C}{2} + c\cos^2\frac{B}{2}$?`,
      r`$\dfrac{a + b + c}{2}$`,
      [[r`$a + b + c$`, r`Each half angle formula has a 2 in the bottom. Keep it.`], [r`$\dfrac{b + c}{2}$`, r`You left out the cos parts: $b\cos C + c\cos B$ is not 0.`]],
      r`Use the half angle rule on both. Then look for $b\cos C + c\cos B$.`
    ),
    step(
      r`In long sums, pick out the pairs that match a rule. For example, $a\cos B$ pairs with $b\cos A$ to make $c$.`,
      r`What is $(a+b)\cos C + (b+c)\cos A + (c+a)\cos B$?`,
      r`$a + b + c$`,
      [[r`$2(a + b + c)$`, r`There are six terms, and each pair gives one side.`], [r`$0$`, r`Every pair adds to a side. None of them cancel.`]],
      r`Open it into six terms. Put $b\cos C$ with $c\cos B$, and so on.`
    ),
    step(
      r`$a\cos B$ and $b\cos A$ are the two parts of side $c$. If they are equal, the foot from $C$ is the middle of $AB$.`,
      r`If $a\cos B = b\cos A$, the triangle has`,
      r`$a = b$`,
      [[r`$C = 90^\circ$`, r`The equal parts sit on side $c$. This says nothing about angle $C$.`], [r`$b = c$`, r`The two equal parts lie along $c$, next to sides $a$ and $b$.`]],
      r`A height that lands in the middle of the base means two equal sides.`
    )
  ),
};
