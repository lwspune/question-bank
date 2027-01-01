import { step, teaching } from "../core";
import { angle, arrow, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Vectors: Section Formula and Geometry. */
export const SECTION: TeachSet = {
  "cetvec-geo-section-formula": teaching(
    r`Cross the ratio: m goes with the far point B. Inside, add. Outside, subtract.`,
    step(
      r`The middle of two points is their average: $\dfrac{@a + @b}{2}$. Both points pull equally.`,
      r`What is the midpoint of $2#i + 4#j$ and $6#i$?`,
      r`$4#i + 2#j$`,
      [[r`$8#i + 4#j$`, r`That is the sum. An average is half of it.`], [r`$2#i - 2#j$`, r`You subtracted. The middle needs the sum, then half.`]],
      r`Add them: $8#i + 4#j$. Now take half.`
    ),
    step(
      r`If $AR : RB = 2 : 1$, then R is nearer to B, so B pulls harder. Give 2 to $@b$ and 1 to $@a$: $@r = \dfrac{2@b + 1@a}{3}$.`,
      r`If $AR : RB = 1 : 3$, what is $@r$?`,
      r`$\frac{@b + 3@a}{4}$`,
      [[r`$\frac{3@b + @a}{4}$`, r`That pulls R towards B. But R is nearer to A here.`], [r`$\frac{@b + 3@a}{3}$`, r`Divide by all the parts, $1 + 3$.`]],
      r`R is near A, so $@a$ gets the bigger number, 3.`,
      draw("R is nearer to B", { A: [0, 0], R: [4, 0], B: [6, 0] }, [side("A", "R", "2 parts", false), side("R", "B", "1 part", false)], { A: "A", R: "R", B: "B" })
    ),
    step(
      r`For any ratio $m : n$ inside AB: $@r = \dfrac{m@b + n@a}{m + n}$.`,
      r`A is $2#i + #j$, B is $5#i + 7#j$, ratio $2 : 1$ inside. Where is R?`,
      r`$4#i + 5#j$`,
      [[r`$3#i + 3#j$`, r`You gave the 2 to A. It goes to the far point, B.`], [r`$12#i + 15#j$`, r`Divide by 3 at the end.`]],
      r`$2@b = 10#i + 14#j$. Add $@a$, then divide by 3.`
    ),
    step(
      r`If R is outside AB, on the same line but past an end, the signs change: $@r = \dfrac{m@b - n@a}{m - n}$.`,
      r`R divides AB outside in the ratio $2 : 1$. What is $@r$?`,
      r`$2@b - @a$`,
      [[r`$\frac{2@b + @a}{3}$`, r`That point lies between A and B. This one is outside.`], [r`$2@a - @b$`, r`The 2 goes with B, the far point.`]],
      r`Put $m = 2$ and $n = 1$. The bottom is $2 - 1 = 1$.`
    )
  ),

  "cetvec-geo-centroid-median": teaching(
    r`Centroid: add all the corners, divide by how many. Median from A: half of $@{AB} + @{AC}$.`,
    step(
      r`The centroid is the balance point of a triangle. Every corner pulls the same, so it is the average: $\dfrac{@a + @b + @c}{3}$.`,
      r`Corners are $#i$, $2#i + 3#j$ and $3#i$. Where is the centroid?`,
      r`$2#i + #j$`,
      [[r`$6#i + 3#j$`, r`That is the sum. Divide by 3.`], [r`$3#i + 1.5#j$`, r`You divided by 2. There are three corners.`]],
      r`The sum is $6#i + 3#j$. There are three corners.`
    ),
    step(
      r`A median goes from a corner to the middle of the side across. D is halfway between B and C, so from A: $@{AD} = \dfrac{@{AB} + @{AC}}{2}$.`,
      r`$@{AB} = 2#i + 6#j$ and $@{AC} = 4#i - 2#j$. What is $@{AD}$?`,
      r`$3#i + 2#j$`,
      [[r`$#i - 4#j$`, r`That is half of $@{AC} - @{AB}$, which is half of BC.`], [r`$6#i + 4#j$`, r`That is the sum. D is at half of it.`]],
      r`Add the two arrows: $6#i + 4#j$. Halfway is the middle of BC.`,
      draw("The median AD", { A: [0, 0], B: [2, 4], C: [6, 0], D: [4, 2] }, [arrow("A", "B"), arrow("A", "C"), side("B", "C", undefined, false), arrow("A", "D", undefined, "amber")], { A: "A", B: "B", C: "C", D: "D" })
    ),
    step(
      r`The centroid G cuts every median in the ratio $2 : 1$, and the long part is next to the corner.`,
      r`The median AD is 9 long. How long is AG?`,
      r`6`,
      [[r`4.5`, r`G is not the middle of the median. It is two thirds of the way.`], [r`3`, r`3 is GD, the short part. AG is next to the corner.`]],
      r`Cut 9 into three equal parts. AG takes two of them.`
    ),
    step(
      r`A tetrahedron has four corners. The idea is the same: add all four, divide by 4.`,
      r`If O is the centroid of a triangle and we measure from O, what is $@a + @b + @c$?`,
      r`$\vec{0}$`,
      [[r`$3@a$`, r`That would need all three corners to be at one place.`], [r`It depends on the triangle`, r`The average of the three is O itself, for every triangle.`]],
      r`The average of the corners is the centroid. Here the centroid is the zero point.`
    )
  ),

  "cetvec-geo-ratio-collinearity": teaching(
    r`Write the point with an unknown ratio, match one coordinate, check with another.`,
    step(
      r`Ratio not known? Call it $k : 1$. Then $@r = \dfrac{k@b + @a}{k + 1}$, and one coordinate is enough to find $k$.`,
      r`A has $x = 1$, B has $x = 7$, R has $x = 3$. In what ratio does R cut AB?`,
      r`$1 : 2$`,
      [[r`$2 : 1$`, r`R is 2 from A and 4 from B, so the first part is the small one.`], [r`$3 : 7$`, r`Use the gaps between the points, not the coordinates.`]],
      r`From A to R is $3 - 1$. From R to B is $7 - 3$.`
    ),
    step(
      r`If C is on the line AB, then $@c = \lambda@a + \mu@b$ and the two numbers add up to 1. They are the shares from the section formula.`,
      r`$@c = \frac{2}{5}@a + \mu@b$ and C is on AB. What is $\mu$?`,
      r`$\frac{3}{5}$`,
      [[r`$\frac{2}{5}$`, r`The shares need not be equal. They must add up to 1.`], [r`$-\frac{2}{5}$`, r`These two add up to 0. They must add up to 1.`]],
      r`$\frac{2}{5} + \mu = 1$.`
    ),
    step(
      r`Two lines from two corners meet at G. G is on both, so write it twice, once for each line, and match the numbers of $@a$ and of $@b$.`,
      r`On one line $@g = t@a + (1 - t)@b$. On the other $@g = 2s@a + s@b$. Which pair of equations follows?`,
      r`$t = 2s$ and $1 - t = s$`,
      [[r`$t = s$ and $1 - t = 2s$`, r`The $@a$ numbers are $t$ and $2s$. You crossed them.`], [r`$t + 2s = 1$ only`, r`G is one point, so each number must match on its own.`]],
      r`What stands before $@a$ in each? Those are equal. Then do the same for $@b$.`
    ),
    step(
      r`Inside or outside in the same ratio $2 : 3$? Inside: $\dfrac{2@q + 3@p}{5}$. Outside: $\dfrac{2@q - 3@p}{2 - 3}$. The bottom is $-1$, so the signs turn.`,
      r`What is the outside point?`,
      r`$3@p - 2@q$`,
      [[r`$2@q - 3@p$`, r`You still have to divide by $-1$.`], [r`$\frac{2@q - 3@p}{5}$`, r`Outside, the bottom is $2 - 3$, not $2 + 3$.`]],
      r`Divide $2@q - 3@p$ by $-1$: both signs change.`
    )
  ),

  "cetvec-geo-triangle-centres": teaching(
    r`Incentre: each corner times the side across from it. Bisector: add unit vectors, not the vectors.`,
    step(
      r`The bisector cuts an angle in half. If two arrows are equally long, their sum goes right down the middle. So first make both of length 1: the bisector is along $#a + #b$.`,
      r`Which is along the bisector of the angle between $3#i$ and $5#j$?`,
      r`$#i + #j$`,
      [[r`$3#i + 5#j$`, r`That leans to the longer arrow. Make both 1 long first.`], [r`$5#i + 3#j$`, r`The middle of x and y must treat both the same.`]],
      r`The unit vectors are $#i$ and $#j$. Add them.`,
      draw("Two arrows of length 1", { O: [0, 0], A: [3, 0], B: [1.8, 2.4], C: [4.8, 2.4] }, [arrow("O", "A"), arrow("O", "B"), side("A", "C"), side("B", "C"), arrow("O", "C", "bisector", "amber")])
    ),
    step(
      r`In a triangle, the bisector from A meets BC at D, and $BD : DC = AB : AC$. The longer side takes the longer part.`,
      r`$AB = 6$ and $AC = 4$. What is $BD : DC$?`,
      r`$3 : 2$`,
      [[r`$2 : 3$`, r`BD touches B, so it goes with AB, the longer one.`], [r`$1 : 1$`, r`That is the median. The bisector follows the sides.`]],
      r`BD goes with AB, and DC goes with AC. So $6 : 4$.`
    ),
    step(
      r`The incentre is where the three bisectors meet. It is $\dfrac{a@a + b@b + c@c}{a + b + c}$. Small $a$ is the side across from A, that is BC.`,
      r`In the incentre formula, which side length goes with corner B?`,
      r`CA`,
      [[r`AB`, r`AB touches B. Take the side that does not touch it.`], [r`BC`, r`BC touches B too. Take the side across.`]],
      r`Cover the letter B. The two letters left name the side.`
    ),
    step(
      r`Try one: $A(0,0)$, $B(4,0)$, $C(0,3)$. Then $a = BC = 5$, $b = CA = 3$, $c = AB = 4$, and the sum is 12.`,
      r`What is the x coordinate of the incentre?`,
      r`1`,
      [[r`$\frac{4}{3}$`, r`That is the centroid, where all corners count the same.`], [r`$\frac{5}{3}$`, r`B is at $x = 4$ and its weight is $b = CA = 3$.`]],
      r`Only B has an x: $\dfrac{3 \times 4}{12}$.`
    )
  ),

  "cetvec-geo-triangle-parallelogram": teaching(
    r`Write the sides as vectors from one corner. Then the dot product tests angles and the lengths test sides.`,
    step(
      r`Is the angle at A a right angle? Take both arrows that leave A, and dot them. It is $90^\circ$ when $@{AB}\cdot@{AC} = 0$.`,
      r`To test the angle at B, which two do you dot?`,
      r`$@{BA}$ and $@{BC}$`,
      [[r`$@{AB}$ and $@{AC}$`, r`Both of these leave A, so they test the angle at A.`], [r`$@{AC}$ and $@{BC}$`, r`These meet at C. Both must start from B.`]],
      r`Stand at B. Which two arrows start there?`
    ),
    step(
      r`An unknown in a corner is found the same way: make the two arrows, dot them, put 0.`,
      r`$@{AB} = 2#i - #j - #k$ and $@{AC} = #i + t#j + #k$. The angle at A is right. What is $t$?`,
      r`1`,
      [[r`$-1$`, r`$2 - t - 1 = 0$. Move $t$ to the other side with care.`], [r`3`, r`The last product is $-1 \times 1 = -1$, not $+1$.`]],
      r`$2 \times 1 + (-1) \times t + (-1) \times 1 = 0$.`
    ),
    step(
      r`PQRS is a parallelogram when $@{PQ} = @{SR}$: same length, same direction. Its diagonals are the sum and the difference of two sides.`,
      r`In parallelogram PQRS, $@{PQ} = @a$ and $@{PS} = @b$. What is $@{PR}$?`,
      r`$@a + @b$`,
      [[r`$@a - @b$`, r`That runs from S to Q, the other diagonal.`], [r`$@b - @a$`, r`That runs from Q to S, the other diagonal.`]],
      r`Walk from P to Q, then Q to R. QR is the same arrow as PS.`,
      draw("Parallelogram PQRS", { P: [0, 0], Q: [5, 0], R: [6.5, 3], S: [1.5, 3] }, [arrow("P", "Q", "a"), arrow("P", "S", "b"), side("Q", "R"), side("S", "R"), arrow("P", "R", undefined, "amber")], { P: "P", Q: "Q", R: "R", S: "S" })
    ),
    step(
      r`Now name the shape. Equal diagonals: rectangle. Diagonals at right angles: rhombus. Both: square. Neither: only a parallelogram.`,
      r`A parallelogram has diagonals $3#i + #j$ and $#i - 3#j$. What is it?`,
      r`A square`,
      [[r`A rectangle, not a square`, r`They are equal, yes. But $3 - 3 = 0$, so they are also at right angles.`], [r`A rhombus, not a square`, r`At right angles, yes. But both are $\sqrt{10}$ long too.`]],
      r`Check two things: the dot product, and the two lengths.`
    )
  ),
};
