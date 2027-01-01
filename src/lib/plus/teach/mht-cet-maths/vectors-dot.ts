import { step, teaching } from "../core";
import { angle, arrow, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Vectors: Dot Product, Angle, and Projection. */
export const DOT: TeachSet = {
  "cetvec-dot-definition-two-forms": teaching(
    r`One number, two ways to get it: $a_1b_1 + a_2b_2 + a_3b_3$, or $|@a||@b|\cos\theta$.`,
    step(
      r`The dot product tells how much two arrows agree. Multiply the matching numbers and add: $#i$ with $#i$, $#j$ with $#j$, $#k$ with $#k$.`,
      r`What is $(3#i - #j)\cdot(#i + 4#j)$?`,
      r`$-1$`,
      [[r`$3#i - 4#j$`, r`The products are right. Now add them: the answer is one number.`], [r`11`, r`You crossed them. Match $#i$ with $#i$ and $#j$ with $#j$.`]],
      r`$3 \times 1 = 3$ and $-1 \times 4 = -4$. Add.`
    ),
    step(
      r`The same number comes from lengths and the angle: $@a\cdot@b = |@a||@b|\cos\theta$. Use this when no $#i, #j, #k$ are given.`,
      r`$|@a| = 4$, $|@b| = 3$ and the angle is $60^\circ$. What is $@a\cdot@b$?`,
      r`6`,
      [[r`12`, r`You left out $\cos 60^\circ$.`], [r`$6\sqrt{3}$`, r`You used sin. The dot product takes cos.`]],
      r`$4 \times 3 \times \frac{1}{2}$.`,
      draw("The angle between a and b", { O: [0, 0], A: [4, 0], B: [1.5, 2.598] }, [arrow("O", "A", "a"), arrow("O", "B", "b"), angle("O", "A", "B", "60°")])
    ),
    step(
      r`Two special cases. At $90^\circ$, cos is 0, so the dot product is 0. A vector with itself is at $0^\circ$, so $@a\cdot@a = |@a|^2$.`,
      r`$|@a| = 5$. What is $@a\cdot@a$?`,
      r`25`,
      [[r`5`, r`It is $5 \times 5 \times \cos 0^\circ$.`], [r`0`, r`0 is for right angles. A vector agrees fully with itself.`]],
      r`Both lengths are 5, and $\cos 0^\circ = 1$.`
    )
  ),

  "cetvec-dot-magnitude-of-combination": teaching(
    r`With numbers: combine, then find the length. Without: open the square, and keep the middle term.`,
    step(
      r`If $@a$ and $@b$ are given in $#i, #j, #k$, just combine them into one vector and find its length.`,
      r`$@a = #i - 2#j$, $@b = #i - 4#j$. What is $@a - 2@b$?`,
      r`$-#i + 6#j$`,
      [[r`$-#i - 10#j$`, r`$-2 \times (-4)$ is $+8$, so it is $-2 + 8$.`], [r`$-#i + 2#j$`, r`That takes away $@b$ once in $#j$. Double it first.`]],
      r`$2@b = 2#i - 8#j$. Take it from $@a$, one column at a time.`
    ),
    step(
      r`If only lengths and an angle are given, open the square. $|2@a + 3@b|^2$ opens like $(2x + 3y)^2$: $4|@a|^2 + 12\,@a\cdot@b + 9|@b|^2$.`,
      r`How does $|@a - 2@b|^2$ open?`,
      r`$|@a|^2 - 4\,@a\cdot@b + 4|@b|^2$`,
      [[r`$|@a|^2 - 4|@b|^2$`, r`That is not how a square opens. The middle term is missing, and the last is plus.`], [r`$|@a|^2 - 2\,@a\cdot@b + 2|@b|^2$`, r`The 2 is squared in the last term, and doubled in the middle one.`]],
      r`Think of $(x - 2y)^2 = x^2 - 4xy + 4y^2$.`
    ),
    step(
      r`Put the numbers in, and take the root only at the end.`,
      r`$|@a| = 3$, $|@b| = 1$, $@a\cdot@b = 1$. What is $|@a - 2@b|$?`,
      r`3`,
      [[r`9`, r`9 is the square. Take the root.`], [r`1`, r`You took $3 - 2$. Lengths do not subtract unless the arrows are in line.`]],
      r`$9 - 4 + 4 = 9$. That is the square.`
    ),
    step(
      r`It works backwards too. If the length of the sum is given, square it, and find the dot product from it.`,
      r`$|@a| = 2$, $|@b| = 3$, $|@a + @b| = 4$. What is $@a\cdot@b$?`,
      r`$\frac{3}{2}$`,
      [[r`3`, r`3 is $2\,@a\cdot@b$. Halve it.`], [r`$-\frac{9}{2}$`, r`Square the 4 as well: $16 = 4 + 9 + 2\,@a\cdot@b$.`]],
      r`$16 = 4 + 9 + 2\,@a\cdot@b$.`
    )
  ),

  "cetvec-dot-perpendicularity-parameter": teaching(
    r`Perpendicular means dot product 0. Write it, and solve for the unknown.`,
    step(
      r`At a right angle, neither arrow goes any way along the other. So $@a\cdot@b = 0$. It works both ways: if the dot product is 0, they are perpendicular.`,
      r`Which is perpendicular to $2#i + 3#j$?`,
      r`$3#i - 2#j$`,
      [[r`$3#i + 2#j$`, r`$6 + 6 = 12$, not 0. One sign must change.`], [r`$-2#i - 3#j$`, r`That is the same line, turned around.`]],
      r`Dot each one with $2#i + 3#j$ and look for 0.`,
      draw("A right angle: dot product 0", { O: [0, 0], A: [2, 3], B: [3, -2] }, [arrow("O", "A", "a"), arrow("O", "B", "b"), angle("O", "B", "A")])
    ),
    step(
      r`If a number is unknown, write the dot product with it inside, and put 0.`,
      r`$\lambda#i + 2#j$ is perpendicular to $3#i - 6#j$. What is $\lambda$?`,
      r`4`,
      [[r`$-4$`, r`$3\lambda - 12 = 0$, so $3\lambda$ is $+12$.`], [r`$-1$`, r`That makes them parallel. Perpendicular needs the dot product 0.`]],
      r`$3\lambda + 2 \times (-6) = 0$.`
    ),
    step(
      r`For $@a + \lambda@b$ perpendicular to $@c$, do not open everything. Find two numbers first, $@a\cdot@c$ and $@b\cdot@c$. Then $@a\cdot@c + \lambda(@b\cdot@c) = 0$.`,
      r`$@a\cdot@c = 6$ and $@b\cdot@c = 3$. What is $\lambda$?`,
      r`$-2$`,
      [[r`2`, r`$6 + 3\lambda = 0$. The 6 changes sign when it crosses.`], [r`$-\frac{1}{2}$`, r`It is $-6$ divided by 3, not 3 divided by 6.`]],
      r`$6 + 3\lambda = 0$.`
    ),
    step(
      r`If a vector has no $#k$, that number is 0. Write the 0, so that the others stay in line.`,
      r`What is $(#i + #j + 4#k)\cdot(2#i + #j)$?`,
      r`3`,
      [[r`7`, r`The 4 meets a 0, so it gives nothing.`], [r`6`, r`4 was multiplied by 1. But that 1 belongs to $#j$.`]],
      r`$1 \times 2 + 1 \times 1 + 4 \times 0$.`
    )
  ),

  "cetvec-dot-perpendicularity-disguises": teaching(
    r`Square both sides. If all that is left is $@a\cdot@b = 0$, it was a right angle in disguise.`,
    step(
      r`$|@a + @b|$ and $|@a - @b|$ are the two diagonals of the parallelogram on $@a$ and $@b$.`,
      r`Both diagonals are equal. What shape is it?`,
      r`A rectangle`,
      [[r`A rhombus`, r`A rhombus has equal sides. Its diagonals can be very different.`], [r`Any parallelogram`, r`In a leaning one, one diagonal is longer.`]],
      r`Push a rectangle sideways: one diagonal grows and the other shrinks. When are they equal?`,
      draw("Equal diagonals", { O: [0, 0], A: [4, 0], C: [4, 3], B: [0, 3] }, [arrow("O", "A", "a"), arrow("O", "B", "b"), side("A", "C"), side("B", "C"), side("O", "C", undefined, false), side("A", "B", undefined, false)])
    ),
    step(
      r`See it in algebra. Square both sides of $|@a + @b| = |@a - @b|$. The squares cancel, and $2\,@a\cdot@b = -2\,@a\cdot@b$ is left.`,
      r`So $@a\cdot@b$ is`,
      r`0`,
      [[r`$|@a|^2$`, r`That would say $@a = @b$. The lengths of the diagonals say something else.`], [r`Any number`, r`A number equal to its own minus can be only one thing.`]],
      r`$4\,@a\cdot@b = 0$.`
    ),
    step(
      r`Another disguise: $|@a + @b|^2 = |@a|^2 + |@b|^2$. Compare it with the full square. The term $2\,@a\cdot@b$ is missing, so it is 0.`,
      r`$|@a| = 5$, $|@b| = 12$, $|@a + @b| = 13$. What is the angle between $@a$ and $@b$?`,
      r`$90^\circ$`,
      [[r`$60^\circ$`, r`Then $2\,@a\cdot@b$ would be 60 and the sum would be longer.`], [r`$0^\circ$`, r`In one line the sum would be 17 long.`]],
      r`$25 + 144 = 169$, and $13^2 = 169$. Nothing is left for the dot product.`
    )
  ),

  "cetvec-dot-angle-formula": teaching(
    r`$\cos\theta$ is the dot product divided by both lengths. Its sign tells sharp, right or wide.`,
    step(
      r`Turn $@a\cdot@b = |@a||@b|\cos\theta$ around: $\cos\theta = \dfrac{@a\cdot@b}{|@a||@b|}$. Three small jobs: one dot product and two lengths.`,
      r`$@a\cdot@b = 3$, $|@a| = 2$, $|@b| = 3$. What is $\theta$?`,
      r`$60^\circ$`,
      [[r`$30^\circ$`, r`$\cos 30^\circ$ is $\frac{\sqrt{3}}{2}$. Here it is $\frac{1}{2}$.`], [r`$\cos^{-1}\frac{3}{5}$`, r`Multiply the two lengths, do not add them.`]],
      r`$\cos\theta = \dfrac{3}{2 \times 3} = \dfrac{1}{2}$.`
    ),
    step(
      r`The lengths are always plus, so the sign comes from the dot product. Plus: less than $90^\circ$. Zero: $90^\circ$. Minus: more than $90^\circ$.`,
      r`What kind of angle is between $#i + 2#j$ and $3#i - 2#j$?`,
      r`More than $90^\circ$`,
      [[r`Less than $90^\circ$`, r`$3 - 4$ is $-1$. Minus means a wide angle.`], [r`$90^\circ$`, r`The dot product is $-1$, not 0.`]],
      r`$1 \times 3 + 2 \times (-2)$. Look at the sign.`
    ),
    step(
      r`For the angle between two combinations, like $@a + @b$ and $@a - @b$, first make each into one vector. Then use the formula on those two.`,
      r`$@a = 2#i$, $@b = #j$. What is $\cos\theta$ between $@a + @b$ and $@a - @b$?`,
      r`$\frac{3}{5}$`,
      [[r`0`, r`That is for $@a$ and $@b$. Use the two new vectors.`], [r`$\frac{3}{\sqrt{5}}$`, r`Divide by both lengths: $\sqrt{5} \times \sqrt{5}$.`]],
      r`They are $2#i + #j$ and $2#i - #j$. The dot product is $4 - 1$.`
    )
  ),

  "cetvec-dot-unit-vector-constraint-angle": teaching(
    r`Open the bracket. Each square is 1, each $@a\cdot@b$ is $\cos\theta$. Solve.`,
    step(
      r`$@a$ and $@b$ are unit vectors. So $@a\cdot@a = 1$, $@b\cdot@b = 1$ and $@a\cdot@b = \cos\theta$. Those three are all you need.`,
      r`What is $(@a + @b)\cdot(@a - @b)$ for unit vectors?`,
      r`0`,
      [[r`$1 - \cos\theta$`, r`The middle terms cancel, and $@b\cdot@b$ is 1, not $\cos\theta$.`], [r`2`, r`The last term is $-@b\cdot@b$, so it is $1 - 1$.`]],
      r`It opens to $@a\cdot@a - @b\cdot@b$.`
    ),
    step(
      r`Open $(@a + 2@b)\cdot(5@a - 4@b)$ like ordinary brackets: $5 - 4\cos\theta + 10\cos\theta - 8$.`,
      r`What does it come to?`,
      r`$6\cos\theta - 3$`,
      [[r`$14\cos\theta - 3$`, r`One of the middle terms is minus: $10 - 4$.`], [r`$6\cos\theta$`, r`The squares are 1, not 0. So $5 - 8$ stays.`]],
      r`$10 - 4 = 6$ in front of $\cos\theta$, and $5 - 8 = -3$.`
    ),
    step(
      r`"Perpendicular" says this is 0. So $6\cos\theta = 3$.`,
      r`What is $\theta$?`,
      r`$60^\circ$`,
      [[r`$120^\circ$`, r`That needs $\cos\theta = -\frac{1}{2}$. Here it is plus.`], [r`$30^\circ$`, r`$\cos 30^\circ$ is $\frac{\sqrt{3}}{2}$.`]],
      r`$\cos\theta = \frac{1}{2}$.`
    ),
    step(
      r`Be careful: if the signs are placed differently, the angle changes. $(5@a + 4@b)\cdot(@a - 2@b) = 0$ looks almost the same.`,
      r`What is $\cos\theta$ now?`,
      r`$-\frac{1}{2}$`,
      [[r`$\frac{1}{2}$`, r`The middle is $-10 + 4 = -6$ this time.`], [r`$-\frac{3}{14}$`, r`The middle terms are $-10$ and $+4$. Join them with their signs.`]],
      r`$5 - 10\cos\theta + 4\cos\theta - 8 = 0$.`
    )
  ),

  "cetvec-dot-projection": teaching(
    r`Shadow of $@a$ on $@b$: the dot product divided by $|@b|$. As a vector, multiply it by $#b$.`,
    step(
      r`Shine a light straight down on $@b$. The shadow of $@a$ is its projection. In the triangle, the shadow is $|@a|\cos\theta$.`,
      r`$|@a| = 6$ and the angle with $@b$ is $60^\circ$. How long is the shadow?`,
      r`3`,
      [[r`6`, r`The shadow is as long as $@a$ only when $@a$ lies along $@b$.`], [r`$3\sqrt{3}$`, r`That is the height, with sin. The shadow takes cos.`]],
      r`$6 \times \cos 60^\circ$.`,
      draw("The shadow of a on b", { O: [0, 0], B: [7, 0], A: [3, 5.196], F: [3, 0] }, [arrow("O", "B", "b"), arrow("O", "A", "a", "amber"), side("A", "F"), angle("O", "B", "A", "60°")])
    ),
    step(
      r`No angle given? $@a\cdot@b = |@a|\cos\theta \times |@b|$. That is the shadow times $|@b|$. So the shadow is $\dfrac{@a\cdot@b}{|@b|}$.`,
      r`$@a\cdot@b = 12$, $|@a| = 5$, $|@b| = 3$. What is the projection of $@a$ on $@b$?`,
      r`4`,
      [[r`12`, r`12 still has $|@b|$ in it. Divide by 3.`], [r`$\frac{12}{5}$`, r`That is the shadow of $@b$ on $@a$. Divide by the one it falls on.`]],
      r`The shadow falls on $@b$, so divide by $|@b| = 3$.`
    ),
    step(
      r`The shadow as a vector: its length, in the direction of $@b$. So $\dfrac{@a\cdot@b}{|@b|} \times \dfrac{@b}{|@b|} = \dfrac{@a\cdot@b}{|@b|^2}\,@b$.`,
      r`$@a\cdot@b = 10$ and $@b = #i + 2#j$. What is the projection vector?`,
      r`$2#i + 4#j$`,
      [[r`$10#i + 20#j$`, r`Divide by $|@b|^2 = 5$.`], [r`$2\sqrt{5}$`, r`That is its length. The question wants a vector.`]],
      r`$|@b|^2 = 5$, and $10 \div 5 = 2$. So it is 2 times $@b$.`
    ),
    step(
      r`If the angle is wide, the shadow falls behind, and the number is minus. Its size is the same without the sign.`,
      r`$@a\cdot@b = -6$, $|@b| = 3$. What is the magnitude of the projection?`,
      r`2`,
      [[r`$-2$`, r`That is the projection with its sign. A magnitude is never minus.`], [r`6`, r`Divide by $|@b|$ too.`]],
      r`$-6 \div 3 = -2$. Now drop the sign.`
    )
  ),

  "cetvec-dot-projection-on-normal": teaching(
    r`Perpendicular to a plane: cross product first. Then the usual shadow, divided by its length.`,
    step(
      r`The normal is the arrow that stands straight up from a plane. For the plane of $@p$ and $@q$, it must be perpendicular to both.`,
      r`Which product gives it?`,
      r`$@p \times @q$`,
      [[r`$@p\cdot@q$`, r`That is only a number. It has no direction.`], [r`$@p + @q$`, r`That lies flat in the same plane.`]],
      r`You need a vector, and one that is perpendicular to both.`
    ),
    step(
      r`Call it $@n$. For $@p = #i + #j$ and $@q = #j + #k$, it is $@n = #i - #j + #k$.`,
      r`How can you check this $@n$ quickly?`,
      r`$@n\cdot@p = 0$ and $@n\cdot@q = 0$`,
      [[r`$@n\cdot@p = 1$`, r`Perpendicular gives 0, not 1.`], [r`$|@n| = 1$`, r`A normal can have any length. Here it is $\sqrt{3}$.`]],
      r`It must be perpendicular to both. What does the dot product say then?`
    ),
    step(
      r`Now it is a plain projection: the shadow of $@v$ on $@n$ is $\dfrac{|@v\cdot@n|}{|@n|}$.`,
      r`$@v = #i + #j + #k$ and $@n = #i - #j + #k$. What is the projection?`,
      r`$\frac{1}{\sqrt{3}}$`,
      [[r`1`, r`1 is the dot product. Divide by $|@n|$.`], [r`$\sqrt{3}$`, r`The dot product is $1 - 1 + 1 = 1$, not 3.`]],
      r`$@v\cdot@n = 1$ and $|@n| = \sqrt{3}$.`
    )
  ),

  "cetvec-dot-mutually-orthogonal-system": teaching(
    r`Each "perpendicular to" is one equation. Two unknowns need two of them.`,
    step(
      r`$@c = m#i + #j + n#k$ is perpendicular to two vectors. Each one gives its own equation: dot product 0.`,
      r`What does $@c \perp (#i + #j + #k)$ give?`,
      r`$m + n = -1$`,
      [[r`$m + n = 0$`, r`The middle gives $1 \times 1 = 1$. Count it.`], [r`$m + n = 1$`, r`$m + 1 + n = 0$. The 1 changes sign when it crosses.`]],
      r`$m \times 1 + 1 \times 1 + n \times 1 = 0$.`
    ),
    step(
      r`The second vector gives the second equation. Keep each unknown in its own place.`,
      r`What does $@c \perp (2#i - 4#j + #k)$ give?`,
      r`$2m + n = 4$`,
      [[r`$2m + n = -4$`, r`$2m - 4 + n = 0$. Move the $-4$ across.`], [r`$m + 2n = 4$`, r`The 2 is with $#i$, so it meets $m$.`]],
      r`$2m - 4 + n = 0$.`
    ),
    step(
      r`Now solve $m + n = -1$ and $2m + n = 4$. Subtract the first from the second.`,
      r`What are $m$ and $n$?`,
      r`$5$ and $-6$`,
      [[r`$-6$ and $5$`, r`These are swapped. Check: $2 \times (-6) + 5$ is not 4.`], [r`$3$ and $-4$`, r`$4 - (-1)$ is 5, not 3.`]],
      r`$2m - m = 4 - (-1)$.`
    ),
    step(
      r`Options often show the same pair turned around or with signs changed. So put your pair back into both equations before you tick.`,
      r`Three vectors are mutually perpendicular. How many equations do you get?`,
      r`3`,
      [[r`1`, r`Each pair gives one. Count the pairs.`], [r`2`, r`ab, bc, and there is one more: ca.`]],
      r`The pairs are ab, bc and ca.`
    )
  ),

  "cetvec-dot-unit-vector-of-combination": teaching(
    r`Add first. Then divide by the length of the sum. Square to remove the root.`,
    step(
      r`"The unit vector along the sum of $@p$ and $@q$": make the sum, find its length, divide.`,
      r`$@p = 2#i + #j$, $@q = #j + #k$. What is the length of their sum?`,
      r`3`,
      [[r`$\sqrt{5} + \sqrt{2}$`, r`Those are the two lengths added. Add the vectors first.`], [r`$\sqrt{5}$`, r`The sum is $2#i + 2#j + #k$. Both have a $#j$.`]],
      r`The sum is $2#i + 2#j + #k$. So $\sqrt{4 + 4 + 1}$.`
    ),
    step(
      r`"The scalar product of $@w$ with the unit vector along $@s$ is 1" means $\dfrac{@w\cdot@s}{|@s|} = 1$.`,
      r`So which is the same thing?`,
      r`$@w\cdot@s = |@s|$`,
      [[r`$@w\cdot@s = 1$`, r`That would be with $@s$ itself. Here it is with $@s$ made 1 long.`], [r`$@w = @s$`, r`One number being equal does not make the vectors equal.`]],
      r`Multiply both sides by $|@s|$.`
    ),
    step(
      r`With an unknown inside, $|@s|$ has a root. Square both sides to remove it.`,
      r`$\lambda + 6 = \sqrt{\lambda^2 + 44}$. What is $\lambda$?`,
      r`$\frac{2}{3}$`,
      [[r`$\frac{20}{3}$`, r`$12\lambda = 44 - 36$, not $44 + 36$.`], [r`$\sqrt{44} - 6$`, r`The root covers both terms. Square both sides first.`]],
      r`$\lambda^2 + 12\lambda + 36 = \lambda^2 + 44$. The $\lambda^2$ cancels.`
    )
  ),

  "cetvec-dot-identities-and-bounds": teaching(
    r`A square is never below 0. Write the expression as a fixed number minus a square.`,
    step(
      r`Open $|@a - @b|^2 + |@b - @c|^2 + |@c - @a|^2$. Each letter is in two of the brackets.`,
      r`So how many times does $|@a|^2$ come?`,
      r`2`,
      [[r`1`, r`$@a$ is in the first bracket and also in the last.`], [r`3`, r`The middle bracket, $@b - @c$, has no $@a$.`]],
      r`Count the brackets that have $@a$ in them.`
    ),
    step(
      r`So it is $2(|@a|^2 + |@b|^2 + |@c|^2)$ minus 2 times all the dot products. And $|@a + @b + @c|^2$ also has 2 times all the dot products. Use it to replace them.`,
      r`For unit vectors, $|@a + @b + @c|^2$ equals 3 plus 2 times the dot products. So 2 times the dot products is`,
      r`$|@a + @b + @c|^2 - 3$`,
      [[r`$3 - |@a + @b + @c|^2$`, r`The signs are turned around.`], [r`$|@a + @b + @c|^2$`, r`Take away the 3 first.`]],
      r`Move the 3 to the other side.`
    ),
    step(
      r`So for unit vectors the whole thing is $6 - (|@a + @b + @c|^2 - 3) = 9 - |@a + @b + @c|^2$.`,
      r`What is the largest it can be?`,
      r`9`,
      [[r`6`, r`That is when the dot products add up to 0. They can go below 0.`], [r`There is no largest`, r`You take away a square. The least a square can be is 0.`]],
      r`You take away something that is 0 or more. To get the most, take away the least.`
    ),
    step(
      r`For any lengths, the largest value is $3(|@a|^2 + |@b|^2 + |@c|^2)$. "Does not exceed" in a question means this largest value.`,
      r`Lengths are 1, 2, 2. What does the expression not exceed?`,
      r`27`,
      [[r`18`, r`That is 2 times the sum of squares. The largest is 3 times.`], [r`15`, r`Square the lengths first: 1, 4, 4.`]],
      r`$3 \times (1 + 4 + 4)$.`
    )
  ),

  "cetvec-dot-with-cross-constraints": teaching(
    r`Find the missing length first. A length like $|@c - @a|$, squared, then gives the dot product.`,
    step(
      r`These questions look long, but they hide small steps. One: $|@c - @a|^2 = |@c|^2 + |@a|^2 - 2\,@a\cdot@c$. Three lengths give the dot product.`,
      r`$|@a| = 3$, $|@c| = 2$, $|@c - @a| = 3$. What is $@a\cdot@c$?`,
      r`2`,
      [[r`4`, r`4 is $2\,@a\cdot@c$. Halve it.`], [r`$-2$`, r`$9 = 4 + 9 - 2\,@a\cdot@c$, so $2\,@a\cdot@c$ is $+4$.`]],
      r`$9 = 4 + 9 - 2\,@a\cdot@c$.`
    ),
    step(
      r`Two: sometimes $|@c|$ is hidden. "$@a\cdot@c = |@c|$" can be put straight into that line, and then $|@c|$ is the only unknown.`,
      r`$|@a| = 3$, $|@c - @a| = 2\sqrt{2}$, $@a\cdot@c = |@c|$. What is $|@c|$?`,
      r`1`,
      [[r`$-1$`, r`A length is never minus.`], [r`17`, r`$(2\sqrt{2})^2$ is 8. It stands on the other side from 9.`]],
      r`$8 = |@c|^2 + 9 - 2|@c|$, so $|@c|^2 - 2|@c| + 1 = 0$.`
    ),
    step(
      r`Three: $@b\times@c = @b\times@a$ does not say $@c = @a$. Move it over: $@b\times(@c - @a) = \vec{0}$. So $@c - @a$ is parallel to $@b$.`,
      r`So $@c$ is`,
      r`$@a + \lambda@b$`,
      [[r`$@a$`, r`You cannot cancel $@b$ in a cross product.`], [r`$\lambda@b$`, r`$@c - @a$ is along $@b$, not $@c$ itself.`]],
      r`$@c - @a = \lambda@b$. Move $@a$ across.`
    ),
    step(
      r`Then a dot condition finds $\lambda$.`,
      r`$@c = @a + \lambda@b$ with $@c\cdot@a = 0$, $|@a|^2 = 6$, $@a\cdot@b = 3$. What is $\lambda$?`,
      r`$-2$`,
      [[r`2`, r`$6 + 3\lambda = 0$, so $\lambda$ is minus.`], [r`0`, r`Then $@c = @a$, and $@a\cdot@a$ is 6, not 0.`]],
      r`Dot with $@a$: $6 + 3\lambda = 0$.`
    )
  ),

  "cetvec-dot-obtuse-for-all-x": teaching(
    r`Wide angle for every x: the quadratic stays below 0. Opens down, and never touches.`,
    step(
      r`An angle of more than $90^\circ$ means the dot product is below 0. So first write the dot product.`,
      r`What is $(Cx#i - 6#j - 3#k)\cdot(x#i + 2#j + 2Cx#k)$?`,
      r`$Cx^2 - 6Cx - 12$`,
      [[r`$Cx^2 + 6Cx - 12$`, r`$-3 \times 2Cx$ is $-6Cx$.`], [r`$Cx^2 - 6Cx + 12$`, r`$-6 \times 2$ is $-12$.`]],
      r`Three products: $Cx \times x$, $-6 \times 2$ and $-3 \times 2Cx$.`
    ),
    step(
      r`This must be below 0 for every $x$. So the whole curve lies under the x axis.`,
      r`Which way must the curve open?`,
      r`Downwards`,
      [[r`Upwards`, r`Then its ends go up and cross above 0.`], [r`Either way`, r`If it opens up, a big enough $x$ always makes it plus.`]],
      r`Think of the two ends of the curve, far left and far right. They must stay below.`,
      { title: "Always below the axis", axes: { ticks: false }, y: [-6, 2], items: [{ kind: "curve", f: "-0.5*x^2 + x - 1.5", x: [-2, 4] }] }
    ),
    step(
      r`It must not touch the axis either, as touching means 0, a right angle. No roots means $B^2 - 4AC < 0$.`,
      r`For $Cx^2 - 6Cx - 12$, what is $B^2 - 4AC$?`,
      r`$36C^2 + 48C$`,
      [[r`$36C^2 - 48C$`, r`The last number is $-12$, so $-4 \times C \times (-12)$ is plus.`], [r`$-36C^2 + 48C$`, r`$(-6C)^2$ is $+36C^2$.`]],
      r`$(-6C)^2 - 4 \times C \times (-12)$.`
    ),
    step(
      r`So $12C(3C + 4) < 0$, and also $C < 0$.`,
      r`Which values of $C$ work?`,
      r`$-\frac{4}{3} < C < 0$`,
      [[r`$C < 0$`, r`Try $C = -2$: $144 - 96$ is plus, so it fails.`], [r`$C < -\frac{4}{3}$`, r`There both factors are minus, so the product is plus.`]],
      r`A product is minus between its two roots, $-\frac{4}{3}$ and 0.`
    )
  ),

  "cetvec-dot-moving-point-farthest": teaching(
    r`Square the distance: it becomes $1 + (#a\cdot#b)\sin 2t$. Farthest when $\sin 2t = 1$.`,
    step(
      r`$@{OP} = #a\cos t + #b\sin t$ moves as $t$ changes. To find when it is farthest, work with the distance squared, not with the root.`,
      r`In the square, what do $\cos^2 t$ and $\sin^2 t$ add to?`,
      r`1`,
      [[r`$\sin 2t$`, r`That comes from the middle term, $2\sin t\cos t$.`], [r`2`, r`$\sin^2 t + \cos^2 t$ is always 1.`]],
      r`$#a$ and $#b$ are 1 long, so you just add $\cos^2 t$ and $\sin^2 t$.`
    ),
    step(
      r`The middle term is $2\sin t\cos t\,(#a\cdot#b)$.`,
      r`So what is $|@{OP}|^2$?`,
      r`$1 + (#a\cdot#b)\sin 2t$`,
      [[r`$1 + 2(#a\cdot#b)\sin 2t$`, r`The 2 is already used up: $2\sin t\cos t = \sin 2t$.`], [r`$1 + #a\cdot#b$`, r`That is its largest value. It still depends on $t$.`]],
      r`Use $2\sin t\cos t = \sin 2t$.`
    ),
    step(
      r`The angle between $#a$ and $#b$ is sharp, so $#a\cdot#b$ is plus. The distance is largest when $\sin 2t$ is largest.`,
      r`At which $t$ is that?`,
      r`$\frac{\pi}{4}$`,
      [[r`$\frac{\pi}{2}$`, r`Then $2t = \pi$ and its sin is 0.`], [r`0`, r`Then $\sin 2t = 0$.`]],
      r`$\sin 2t = 1$ when $2t = \frac{\pi}{2}$.`
    ),
    step(
      r`At $t = \frac{\pi}{4}$, sin and cos are equal. So $@{OP}$ is along $#a + #b$, and its length is $\sqrt{1 + #a\cdot#b}$.`,
      r`$#a$ and $#b$ are at $60^\circ$. What is the largest distance?`,
      r`$\sqrt{\frac{3}{2}}$`,
      [[r`$\frac{3}{2}$`, r`That is the square of it.`], [r`$\sqrt{2}$`, r`$#a\cdot#b$ is $\frac{1}{2}$, and it comes once.`]],
      r`$#a\cdot#b = \frac{1}{2}$. So it is $\sqrt{1 + \frac{1}{2}}$.`
    )
  ),

  "cetvec-dot-orthocentre-perpendicular-interpretation": teaching(
    r`Turn each bracket into an arrow. Dot product 0 means a right angle, so look for the altitudes.`,
    step(
      r`$@a - @d$ is the arrow from D to A. End take away start. Read every bracket like this.`,
      r`Which arrow is $@b - @c$?`,
      r`$@{CB}$`,
      [[r`$@{BC}$`, r`That is $@c - @b$. The end comes first.`], [r`$@{DB}$`, r`D is not in this bracket.`]],
      r`End take away start: it ends at B.`
    ),
    step(
      r`So $(@a - @d)\cdot(@b - @c) = 0$ says that the line DA is perpendicular to BC.`,
      r`A line from A that is perpendicular to BC is called`,
      r`An altitude`,
      [[r`A median`, r`A median goes to the middle of BC. Nothing here says middle.`], [r`A bisector`, r`A bisector halves the angle at A.`]],
      r`It is the height of the triangle from A.`,
      draw("DA is perpendicular to BC", { B: [0, 0], C: [6, 0], A: [2, 5], F: [2, 0], D: [2, 1.6] }, [side("A", "B", undefined, false), side("B", "C", undefined, false), side("A", "C", undefined, false), side("A", "F"), angle("F", "C", "A")], { A: "A", B: "B", C: "C", D: "D" })
    ),
    step(
      r`The second condition says D is on the altitude from B too. Altitudes meet in one point.`,
      r`So D is the`,
      r`Orthocentre`,
      [[r`Circumcentre`, r`That one is equally far from A, B and C. It comes from lengths.`], [r`Centroid`, r`That is where medians meet.`]],
      r`Which centre is made by the heights?`
    ),
    step(
      r`Now the other kind. Lengths instead of right angles: $|@d - @a| = |@d - @b| = |@d - @c|$.`,
      r`Which centre is D then?`,
      r`Circumcentre`,
      [[r`Orthocentre`, r`That comes from dot products being 0.`], [r`Incentre`, r`That is equally far from the sides, not from the corners.`]],
      r`D is equally far from A, B and C. A circle around D passes through all three.`
    )
  ),
};
