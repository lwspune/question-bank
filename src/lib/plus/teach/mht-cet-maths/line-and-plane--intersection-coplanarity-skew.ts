import { step, teaching } from "../core";
import { arrow, draw } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Line and Plane: Intersection, Coplanarity, and Skew Lines. */
export const TEACH: TeachSet = {
  "cetlp-line-parametric-point": teaching(
    r`Put each fraction equal to $t$, then solve for $x$, $y$, $z$. The numbers with $t$ are the direction.`,
    step(
      r`Start at a point of the line and walk along its direction. After $t$ steps you are at: point plus $t$ times direction. This is the general point. In $@r = @a + t@d$, $@a$ is the point and $@d$ the direction; $\hat{i}, \hat{j}, \hat{k}$ mark their three numbers.`,
      r`A line starts at $(1, 2, 0)$ with direction $(3, 0, 1)$. Which point is at $t = 2$?`,
      r`$(7, 2, 2)$`,
      [[r`$(6, 0, 2)$`, r`That is only the walk. Add the starting point.`], [r`$(4, 2, 1)$`, r`That is one step. You need two.`]],
      r`Double the direction, then add $(1, 2, 0)$.`
    ),
    step(
      r`In $\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c} = t$, the point is $(x_1, y_1, z_1)$ and the direction is $(a, b, c)$.`,
      r`What is a general point on $\frac{x-2}{3} = \frac{y+1}{-1} = \frac{z-4}{2}$?`,
      r`$(2+3t, -1-t, 4+2t)$`,
      [[r`$(2+3t, -1+t, 4+2t)$`, r`The bottom number under $y + 1$ is minus 1.`], [r`$(3t-2, 1-t, 2t-4)$`, r`The point's signs are turned. $x - 2 = 3t$ gives $x = 3t + 2$.`]],
      r`Solve each one: $x - 2 = 3t$, then $y + 1 = -t$, then $z - 4 = 2t$.`
    ),
    step(
      r`Sometimes a top is not in this shape, like $2x - 4$. Then just solve that fraction for $x$.`,
      r`If $\frac{2x-4}{6} = t$, what is $x$?`,
      r`$3t+2$`,
      [[r`$6t+2$`, r`$6t$ must be halved too.`], [r`$3t+4$`, r`Halve the 4 as well.`]],
      r`$2x = 6t + 4$. Now halve everything.`
    ),
    step(
      r`A point is on the line only if all three of its numbers come from the same $t$.`,
      r`Which point is on the line $(1+2t, 2-t, 3t)$?`,
      r`$(5, 0, 6)$`,
      [[r`$(5, 4, 6)$`, r`$x$ and $z$ give $t = 2$, but then $y$ is 0.`], [r`$(3, 1, 9)$`, r`$x$ and $y$ give $t = 1$, but then $z$ is 3.`]],
      r`For each choice, find $t$ from $x$, then test $y$ and $z$.`
    )
  ),

  "cetlp-line-meets-plane-pt": teaching(
    r`Put the general point into the plane, solve for $t$, put $t$ back.`,
    step(
      r`A line goes through a plane at one point. That point is on both. So put the line's general point into the plane's equation.`,
      r`Put $(t, 2t, 1+t)$ into $x + y + z = 9$. What is $t$?`,
      r`2`,
      [[r`$\frac{9}{4}$`, r`The 1 in the last part was left out.`], [r`$\frac{5}{2}$`, r`The 1 moves across as minus: $4t = 8$.`]],
      r`$t + 2t + 1 + t = 9$.`
    ),
    step(
      r`Then put that $t$ back into the general point.`,
      r`The general point is $(1+2t, 2-3t, 4t-5)$ and $t = 1$. Where does the line meet the plane?`,
      r`$(3, -1, -1)$`,
      [[r`$(2, -3, 4)$`, r`That is only the direction. Add the starting numbers.`], [r`$(3, 5, -1)$`, r`The middle is $2 - 3$, not $2 + 3$.`]],
      r`Write 1 in place of $t$ in each part.`,
      draw("A line meets a plane", { A: [0, 0], B: [7, 0], C: [1.5, 2.4], D: [5.5, -2.4], M: [3.5, 0] }, [{ kind: "line", through: ["A", "B"], label: "plane" }, { kind: "line", through: ["C", "D"], label: "line" }], { M: "M" })
    ),
    step(
      r`The coordinate planes are easy. A plane is named by the two axes in it, and the missing letter is 0. So on the XZ plane (also written XOZ), $y = 0$.`,
      r`Which is 0 on the YZ plane?`,
      r`$x$`,
      [[r`$y$`, r`$y$ is in the name YZ. The missing letter is the one.`], [r`$z$`, r`$z$ is in the name YZ. The missing letter is the one.`]],
      r`Which of $x$, $y$, $z$ is not in "YZ"?`
    ),
    step(
      r`For a line through two points A and B, the direction is B take away A. Then do the same steps.`,
      r`Where does the line from $(4, 1, 3)$ to $(2, 5, -1)$ meet the XY plane?`,
      r`$(\frac{5}{2}, 4, 0)$`,
      [[r`$(0, 9, -5)$`, r`You made $x$ zero. That is the YZ plane.`], [r`$(\frac{9}{2}, 0, 4)$`, r`You made $y$ zero. On the XY plane $z = 0$.`]],
      r`The point is $(4-2t, 1+4t, 3-4t)$. Put the last part equal to 0.`
    )
  ),

  "cetlp-two-lines-intersection-point": teaching(
    r`Two lines, two letters. Solve two equations, check the third, then find the point.`,
    step(
      r`Where two lines meet, they have the same $x$, $y$ and $z$. Each line gets its own letter, $t$ and $s$, as each reaches the point in its own number of steps.`,
      r`The lines are $(1+t, 2t, 1+t)$ and $(2+s, 3+s, 5-2s)$. What does $x$ give?`,
      r`$1+t = 2+s$`,
      [[r`$1+t = 2+t$`, r`The second line has its own letter, $s$.`], [r`$1+t = 3+s$`, r`That puts the $x$ of one line with the $y$ of the other.`]],
      r`Write the first part of each line with "equals" between them.`,
      draw("Two lines meet at one point", { A: [0, 0], B: [6, 4], C: [0, 4], D: [6, 0], M: [3, 2] }, [{ kind: "line", through: ["A", "B"] }, { kind: "line", through: ["C", "D"] }], { M: "M" })
    ),
    step(
      r`Solve two of them together for $t$ and $s$, say $x$ and $y$. If one has an unknown letter in it, pick the other two.`,
      r`$t - s = 1$ and $2t - s = 3$. What are $t$ and $s$?`,
      r`$t=2, s=1$`,
      [[r`$t=1, s=2$`, r`These are swapped. $1 - 2$ is minus 1, not 1.`], [r`$t=4, s=3$`, r`This fits the first, but $8 - 3$ is 5, not 3.`]],
      r`Take the first equation away from the second.`
    ),
    step(
      r`Now test the third equation. Two equations almost always have an answer, even when the lines miss. The third one decides. If it holds an unknown letter, it gives that letter.`,
      r`$t = 2$, $s = 1$. The third equation is $1+t = 5-2s$. Do the lines meet?`,
      r`Yes, both sides are 3`,
      [[r`No, the sides are 3 and 5`, r`$2s$ was not taken away. The right side is $5 - 2$.`], [r`Yes, no test is needed`, r`Without the test you may get a point for lines that never meet.`]],
      r`Put 2 in place of $t$ and 1 in place of $s$.`
    ),
    step(
      r`Put $t$ into the first line to get the point. Then read what the question really asks: often a distance from this point.`,
      r`The lines meet at $(3, 4, 3)$. How far is it from $(1, 2, 2)$?`,
      r`3`,
      [[r`9`, r`That is the square of the distance. Take the root.`], [r`$\sqrt{34}$`, r`That is the distance from the origin, not from $(1, 2, 2)$.`]],
      r`The differences are 2, 2 and 1. Square, add, root.`
    )
  ),

  "cetlp-coplanarity-condition-k": teaching(
    r`Lines in one plane: the determinant of joining vector and two directions is 0.`,
    step(
      r`Two lines in one plane (meeting or parallel) keep three arrows flat: both directions, and the arrow joining a point of each. First find that joining arrow.`,
      r`One line has the point $(1, 2, 3)$, the other $(4, 2, 1)$. What is the joining arrow?`,
      r`$(3, 0, -2)$`,
      [[r`$(5, 4, 4)$`, r`You added the points. Take the first from the second.`], [r`$(3, 4, -2)$`, r`Both middle numbers are 2, so the difference is 0.`]],
      r`Second point take away first point, part by part.`
    ),
    step(
      r`Flat means their scalar triple product is 0. So write a determinant: joining arrow, then the two directions. If not 0, the lines miss (skew). To open: each number of row 1 times the 2 by 2 left after crossing out its row and column, signs $+,-,+$.`,
      r`Open the determinant with rows $(1, 1, 0)$, $(1, k, 1)$, $(0, 1, 1)$.`,
      r`$k-2$`,
      [[r`$k$`, r`The middle term of the opening has a minus sign.`], [r`$k-1$`, r`The second number of row 1 is 1, so its term counts too.`]],
      r`$1(k \cdot 1 - 1 \cdot 1) - 1(1 \cdot 1 - 1 \cdot 0) + 0$.`
    ),
    step(
      r`When $k$ is in both direction rows, you can get $k^2$. So solve the equation fully, and do not stop at the first value you find.`,
      r`The determinant gives $k^2 - 5k + 6 = 0$. Which values of $k$ work?`,
      r`2 and 3`,
      [[r`2 only`, r`A square equation has a second root here. Find it too.`], [r`$-2$ and $-3$`, r`The signs are turned. These add to minus 5, but they must add to 5.`]],
      r`Two numbers that add to 5 and multiply to 6.`
    ),
    step(
      r`Some questions then ask for the plane holding both lines. If the lines meet, its normal is $@d_1\times@d_2$, and it passes through a point of either line. A plane with normal $(a,b,c)$ is $ax+by+cz+d=0$.`,
      r`A plane has normal $(0, 1, -1)$ and passes through $(1, 2, 3)$. What is its equation?`,
      r`$y - z + 1 = 0$`,
      [[r`$y - z = 0$`, r`The point does not fit: $2 - 3$ is not 0.`], [r`$y - z - 1 = 0$`, r`The sign of the last number is wrong. $2 - 3 - 1$ is not 0.`]],
      r`Write $y - z + d = 0$ and put the point in to find $d$.`
    )
  ),

  "cetlp-four-points-coplanar": teaching(
    r`Four points in one plane: the triple product of AB, AC and AD is 0.`,
    step(
      r`Pick one point, A, and draw arrows from it to the other three. Each arrow is end take away start.`,
      r`$A(1, 1, 2)$ and $B(3, 1, 5)$. What is $@{AB}$?`,
      r`$(2, 0, 3)$`,
      [[r`$(4, 2, 7)$`, r`You added the points. Take A from B.`], [r`$(-2, 0, -3)$`, r`That is BA. Start at A, end at B.`]],
      r`Take each number of A from the same number of B.`
    ),
    step(
      r`If all four points are on one flat sheet, the three arrows are flat too. They make a box with no volume.`,
      r`Which must be 0 for A, B, C, D to be in one plane?`,
      r`$[@{AB}\ @{AC}\ @{AD}]$`,
      [[r`$@{AB}\times@{AC}$`, r`That is 0 when A, B and C are on one line.`], [r`$@{AB}\cdot@{AD}$`, r`That is 0 when there is a right angle at A.`]],
      r`You need the volume of the box on the three arrows.`
    ),
    step(
      r`Write the three arrows as rows of a determinant and put it equal to 0. An unknown in one point gives a simple equation.`,
      r`The rows are $(1, 0, 1)$, $(0, 1, 2)$, $(1, 1, p)$. What is $p$?`,
      r`3`,
      [[r`2`, r`The third number of row 1 is 1, so its term also counts.`], [r`1`, r`The third term is $1(0 \cdot 1 - 1 \cdot 1)$, which is minus 1.`]],
      r`It opens to $1(p - 2) - 0 + 1(0 - 1)$.`
    ),
    step(
      r`Do all of it: three arrows from A, then the determinant. Rows with zeros make it quick.`,
      r`$A(1,1,1)$, $B(2,1,1)$, $C(1,2,2)$ and $D(3,4,p)$ are in one plane. What is $p$?`,
      r`4`,
      [[r`3`, r`3 is the value of $p - 1$. Add the 1.`], [r`$-2$`, r`The sign turned. You get $(p-1) - 3 = 0$.`]],
      r`The arrows are $(1,0,0)$, $(0,1,1)$ and $(2,3,p-1)$.`
    )
  ),

  "cetlp-shortest-distance-skew": teaching(
    r`Shortest distance: $\dfrac{|(@a_2 - @a_1)\cdot@n|}{|@n|}$ with $@n = @d_1\times@d_2$.`,
    step(
      r`Skew lines never meet and are not parallel. The shortest gap between them is at right angles to both lines.`,
      r`Two lines have directions $@d_1$ and $@d_2$. Which gives the direction of the shortest gap?`,
      r`$@d_1\times@d_2$`,
      [[r`$@d_1\cdot@d_2$`, r`That is a number, with no direction.`], [r`$@d_1 + @d_2$`, r`A sum is not at right angles to both.`]],
      r`You need the product that stands at right angles to both.`
    ),
    step(
      r`Work out that cross product with care. $(a,b,c)\times(p,q,r) = (br-cq,\ -(ar-cp),\ aq-bp)$. Mind the middle minus.`,
      r`What is $(2, 3, 4)\times(3, 4, 5)$?`,
      r`$(-1, 2, -1)$`,
      [[r`$(-1, -2, -1)$`, r`The middle sign is wrong: $-(2 \cdot 5 - 4 \cdot 3) = +2$.`], [r`$(6, 12, 20)$`, r`A cross product does not multiply matching parts.`]],
      r`First part $3 \cdot 5 - 4 \cdot 4$. Middle $-(2 \cdot 5 - 4 \cdot 3)$.`
    ),
    step(
      r`Let $@n = @d_1\times@d_2$, and $@a_2 - @a_1$ join a point of each line. The shadow of that arrow on $@n$ is the gap: dot it with $@n$, drop any minus, divide by $|@n|$. Dot: multiply matching parts and add. $|@n|$: root of the sum of squares.`,
      r`$@a_2 - @a_1 = (1, 2, 1)$ and $@n = (2, 1, 2)$. What is the shortest distance?`,
      r`2`,
      [[r`6`, r`6 is the top only. Divide by $|@n|$.`], [r`$\frac{2}{3}$`, r`You divided by $|@n|^2 = 9$. Divide by $|@n| = 3$.`]],
      r`The dot product is $2 + 2 + 2$, and $|@n| = 3$.`
    ),
    step(
      r`If the distance is given and a number is unknown, put the formula equal to it. The bars allow both signs, so check the condition in the question.`,
      r`$\frac{|\alpha+4|}{3} = 3$ and $\alpha > 0$. What is $\alpha$?`,
      r`5`,
      [[r`$-13$`, r`It fits the bars, but the question says $\alpha > 0$.`], [r`13`, r`$\alpha + 4 = 9$, so take the 4 away.`]],
      r`$|\alpha + 4| = 9$, so $\alpha + 4$ is $9$ or $-9$.`
    )
  ),

  "cetlp-plane-intersection-direction": teaching(
    r`Line where two planes meet: its direction is $@n_1\times@n_2$.`,
    step(
      r`Two planes meet in a line, like two walls in a corner. The line lies in both, so it is at right angles to both normals.`,
      r`What gives its direction?`,
      r`$@n_1\times@n_2$`,
      [[r`$@n_1 + @n_2$`, r`The sum is not at right angles to the normals.`], [r`$@n_1\cdot@n_2$`, r`That is a number, not a direction.`]],
      r`One product gives an arrow at right angles to two arrows.`
    ),
    step(
      r`Only the numbers in front of $x$, $y$, $z$ are used. The constants on the right play no part. In $@r\cdot@n = d$, the normal is $@n$.`,
      r`The normals are $(2, 1, -1)$ and $(1, 1, 1)$. What is the direction of the line?`,
      r`$(2, -3, 1)$`,
      [[r`$(2, 3, 1)$`, r`The middle part has a minus: $-(2 \cdot 1 - (-1) \cdot 1) = -3$.`], [r`$(3, 2, 0)$`, r`You added the normals. Take the cross product.`]],
      r`First part $1 \cdot 1 - (-1) \cdot 1$. Middle $-(2 \cdot 1 - (-1) \cdot 1)$.`
    ),
    step(
      r`A direction can be made longer or turned round. So any number times it, except 0, is also right.`,
      r`Which is parallel to $(2, -3, 1)$?`,
      r`$(-4, 6, -2)$`,
      [[r`$(-4, -6, -2)$`, r`The middle sign did not change with the others.`], [r`$(4, -6, 1)$`, r`The last number was not doubled.`]],
      r`All three parts must be multiplied by the same number.`
    ),
    step(
      r`Check a choice fast: its dot product with each normal must be 0.`,
      r`The normals are $(1, 1, 0)$ and $(0, 1, 1)$. Which is the direction of the line?`,
      r`$(1, -1, 1)$`,
      [[r`$(1, -1, -1)$`, r`It passes the first normal, but with the second it gives minus 2.`], [r`$(1, 1, 1)$`, r`Its dot product with each normal is 2, not 0.`]],
      r`Test each choice with both normals.`
    )
  ),

  "cetlp-transversal-two-lines": teaching(
    r`Take A on one line and B on the other. Make $@{AB}$ parallel to the given direction.`,
    step(
      r`A third line cuts line 1 at A and line 2 at B. Write A with the letter $a$ and B with its own letter $b$.`,
      r`$A = (a, 2a, 3a)$ and $B = (1+b, b, 2)$. What is $@{AB}$?`,
      r`$(1+b-a, b-2a, 2-3a)$`,
      [[r`$(1+b+a, b+2a, 2+3a)$`, r`You added. AB is B take away A.`], [r`$(1, -a, 2-3a)$`, r`You put $a$ in place of $b$. Each line has its own letter.`]],
      r`Take each part of A from the same part of B.`
    ),
    step(
      r`$@{AB}$ lies along the third line. So it is parallel to that line's direction: its parts are in the same ratio.`,
      r`Which $@{AB}$ is parallel to $(1, -4, 2)$?`,
      r`$(3, -12, 6)$`,
      [[r`$(3, 12, 6)$`, r`The middle sign must be minus.`], [r`$(3, -2, 4)$`, r`You added 2 to each part. Parallel means the same number multiplies each part.`]],
      r`Look for one number that multiplies all of $(1, -4, 2)$.`
    ),
    step(
      r`Put the parts divided by the direction numbers equal to each other. That gives two equations for the two letters.`,
      r`$@{AB} = (a+1, 2a-1, b)$ is parallel to $(1, 1, 1)$. What are $a$ and $b$?`,
      r`$a=2, b=3$`,
      [[r`$a=0, b=1$`, r`Then the middle part is minus 1, not 1.`], [r`$a=2, b=1$`, r`With $a = 2$ the first part is 3, so $b$ must be 3.`]],
      r`All three parts are equal. Start with $a + 1 = 2a - 1$.`
    ),
    step(
      r`Put $a$ and $b$ back to get the two points. Each letter goes into its own line only.`,
      r`$A = (a, 2a, 3a)$, $B = (1+2b, 1+b, 1+b)$ with $a = 1$, $b = -1$. What are A and B?`,
      r`A$(1,2,3)$, B$(-1,0,0)$`,
      [[r`A$(1,2,3)$, B$(3,2,2)$`, r`$b$ is minus 1. The sign was dropped.`], [r`A$(-1,-2,-3)$, B$(3,2,2)$`, r`The two letters were swapped. $a$ belongs to A.`]],
      r`Write 1 for $a$ in A, and $-1$ for $b$ in B.`
    )
  ),

  "cetlp-line-in-plane-condition": teaching(
    r`Line in a plane: $@d\cdot@n = 0$, and one point of the line fits the plane.`,
    step(
      r`To lie in a plane, a line must first run level with it. That means its direction $@d$ is at right angles to the normal $@n$, the arrow standing straight out of the plane: $(a,b,c)$ in $ax+by+cz=d$. Dot: multiply matching parts and add.`,
      r`How do you write that?`,
      r`$@d\cdot@n = 0$`,
      [[r`$@d\times@n = \vec{0}$`, r`That makes $@d$ parallel to the normal, so the line stands up from the plane.`], [r`$@d = @n$`, r`Then the line goes straight out of the plane.`]],
      r`Which product is 0 for a right angle?`,
      draw("Level with the plane: on it, or above it", { A: [0, 0], B: [7, 0], C: [1, 1.8], D: [6, 1.8], M: [2, 0], N: [5, 0] }, [{ kind: "line", through: ["A", "B"], label: "plane" }, { kind: "line", through: ["C", "D"], label: "line above" }, arrow("M", "N", "line in it")], { M: "" })
    ),
    step(
      r`Level is not enough: the line could float above. So one point of the line must also fit the plane's equation.`,
      r`A line has direction $(2,1,0)$ and point $(1,1,1)$. The plane is $x - 2y + z = 5$. Where is the line?`,
      r`Parallel, outside the plane`,
      [[r`Inside the plane`, r`The point gives $1 - 2 + 1 = 0$, not 5.`], [r`It cuts the plane once`, r`The dot product $2 - 2 + 0$ is 0, so the line never cuts through.`]],
      r`Test both: the dot product with $(1,-2,1)$, then the point.`
    ),
    step(
      r`With two unknowns, use one fact for each. The dot product finds an unknown in the direction or the normal.`,
      r`A line with direction $(1, 2, k)$ lies in $2x + y - z = 4$. What is $k$?`,
      r`4`,
      [[r`$-4$`, r`The last part is $k$ times minus 1. Keep that minus sign.`], [r`0`, r`Then the dot product is 4, not 0.`]],
      r`Dot $(1, 2, k)$ with $(2, 1, -1)$.`
    ),
    step(
      r`The point finds the constant. Put the point of the line into the plane.`,
      r`The point $(1, -1, 2)$ lies on $x - 2y + z = c$. What is $c$?`,
      r`5`,
      [[r`1`, r`$-2 \times (-1)$ is plus 2.`], [r`3`, r`The $y$ part was left out.`]],
      r`$c = 1 - 2(-1) + 2$.`
    )
  ),
};
