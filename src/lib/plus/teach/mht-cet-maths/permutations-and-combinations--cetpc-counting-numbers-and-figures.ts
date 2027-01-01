import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Permutations and Combinations: Counting Numbers and Geometric Figures. */
export const TEACH: TeachSet = {
  "cetpc-digit-counting-leading-zero-and-divisibility": teaching(
    r`Fill the fussiest place first. The first digit is never 0. By 3: digit sum. By 25: last two digits.`,
    step(
      r`Make 3 digit numbers one place at a time. The first place cannot be 0, or the number is not 3 digits long. With 0, 1, 2 and no repeats, the places have 2, 2 and 1 choices.`,
      r`How many 3 digit numbers use 0, 1, 2, 3 without repeats?`,
      r`18`,
      [[r`24`, r`You let 0 stand in the first place. Count that place again.`], [r`6`, r`You left 0 out completely. It can stand in the middle or at the end.`]],
      r`First place: any digit except 0. Then count what is left for the next two places.`
    ),
    step(
      r`A number divides by 3 when its digits add to a multiple of 3. Order does not change the sum. So first choose the digits, then arrange each set.`,
      r`Using 0, 1, 2, 3 without repeats, how many 3 digit numbers divide by 3?`,
      r`10`,
      [[r`12`, r`One of your sets has a 0. That 0 cannot come first.`], [r`6`, r`You found only one set. Look for a second set whose sum divides by 3.`]],
      r`Find every set of three digits that adds to 3 or 6. Then arrange each set.`
    ),
    step(
      r`By 5, the last digit is 0 or 5. By 25, the last two digits are 00, 25, 50 or 75. Fill those end places first, then the rest.`,
      r`How many 3 digit numbers from 1, 2, 3, 5, 7, without repeats, divide by 25?`,
      r`6`,
      [[r`3`, r`You used only one ending. Look for one more.`], [r`10`, r`The two digits in the ending are used up. They cannot come again in front.`]],
      r`See which of the four endings these digits can make. Then count what can go in front.`
    ),
    step(
      r`For "greater than", go from the left. A bigger first digit always works. An equal first digit works only if the next digits are big enough.`,
      r`Using 2, 3, 5, 7 without repeats, how many 3 digit numbers are greater than 350?`,
      r`16`,
      [[r`12`, r`You counted only first digit 5 or 7. Some numbers starting with 3 are also big enough.`], [r`18`, r`Not every number starting with 3 is above 350. Check the second digit.`]],
      r`Count those starting with 5 or 7. Then add those starting with 35 or 37.`
    )
  ),

  "cetpc-inclusion-exclusion-on-multiples": teaching(
    r`A or B: add both, take away the overlap. For a gcd condition, say what must divide and what must not.`,
    step(
      r`Multiples of 5 up to 99: $99 \div 5$ gives 19 whole times. But 5 has one digit. So there are $19 - 1 = 18$ two digit multiples of 5.`,
      r`How many two digit numbers are multiples of 4?`,
      r`22`,
      [[r`24`, r`That counts from 1. The one digit multiples must come out.`], [r`25`, r`99 is not a multiple of 4. Keep only the whole part, then remove the small ones.`]],
      r`Divide 99 by 4 and keep the whole part. Then take away the one digit multiples.`
    ),
    step(
      r`To count numbers that divide by 2 or 3, add the two counts. A number like 6 got counted twice, so take the shared ones away once.`,
      r`From 1 to 30, how many numbers divide by 3 or by 5?`,
      r`14`,
      [[r`16`, r`15 and 30 are in both lists. You counted them twice.`], [r`12`, r`You removed the shared ones twice. They should stay once.`]],
      r`There are 10 multiples of 3 and 6 multiples of 5. Find how many are both.`
    ),
    step(
      r`"The gcd of n and 36 is 2": the biggest number dividing both is 2. Since $36 = 2 \times 2 \times 3 \times 3$, n must be even, but not divide by 4 and not divide by 3.`,
      r`Which number has gcd 2 with 36?`,
      r`10`,
      [[r`8`, r`8 and 36 share 4. So the gcd is bigger than 2.`], [r`6`, r`6 has a 3 in it, which 36 also has.`]],
      r`Find the even number that does not divide by 4 or by 3.`
    ),
    step(
      r`So start with the even numbers. Remove those that divide by 4, and those that divide by 6 (even and divisible by 3). Use "add both, take away the overlap" for what you remove. The overlap is the multiples of 12.`,
      r`From 1 to 36, how many numbers have gcd 2 with 36?`,
      r`6`,
      [[r`3`, r`You removed the multiples of 12 twice. Put them back once.`], [r`9`, r`You removed only the 4s. Numbers like 6 and 18 are still there.`]],
      r`Up to 36, count four things: even numbers, multiples of 4, of 6 and of 12.`
    )
  ),

  "cetpc-handshakes-diagonals-and-nc2-equations": teaching(
    r`Pairs: $\frac{n(n-1)}{2}$. Diagonals: $\frac{n(n-3)}{2}$, pairs of corners minus the sides.`,
    step(
      r`Five people each shake hands once with every other person. Each shakes 4 hands: $5 \times 4 = 20$. Each handshake was counted twice, so there are 10. This is $^5C_2$, the number of ways to pick 2 from 5.`,
      r`How many handshakes are there among 6 people?`,
      r`15`,
      [[r`30`, r`One handshake belongs to two people. You counted it twice.`], [r`11`, r`You added 6 and 5. Multiply them, then fix the double count.`]],
      r`Each of the 6 shakes 5 hands. Then halve.`
    ),
    step(
      r`Sometimes the count is given and you must find n. With 45 handshakes, $\frac{n(n-1)}{2} = 45$, so $n(n-1) = 90$. Two neighbours that multiply to 90 are 10 and 9. So $n = 10$.`,
      r`There are 28 handshakes. How many people are there?`,
      r`8`,
      [[r`7`, r`That is the smaller of the two neighbours. n is the bigger one.`], [r`14`, r`You halved 28. Double it first, then find two neighbours.`]],
      r`$n(n-1) = 56$.`
    ),
    step(
      r`Join every pair of corners of a polygon. Some of those lines are the sides. The rest are diagonals: $^nC_2 - n = \frac{n(n-3)}{2}$. Given 20 diagonals, $n(n-3) = 40 = 8 \times 5$, two numbers 3 apart, so $n = 8$.`,
      r`How many diagonals does a hexagon (6 sides) have?`,
      r`9`,
      [[r`15`, r`That counts every pair of corners. Some of those are sides.`], [r`18`, r`$6 \times 3$ counts each diagonal from both ends.`]],
      r`There are 15 pairs of corners and 6 sides.`,
      draw("A pentagon: sides and diagonals", { A: [0, 3], B: [2.853, 0.927], C: [1.763, -2.427], D: [-1.763, -2.427], E: [-2.853, 0.927] }, [side("A", "B", undefined, false), side("B", "C", undefined, false), side("C", "D", undefined, false), side("D", "E", undefined, false), side("E", "A", undefined, false), side("A", "C"), side("A", "D"), side("B", "D"), side("B", "E"), side("C", "E")])
    ),
    step(
      r`Most meeting points: two lines give 1, two circles give 2, and a line with a circle gives 2. Count each kind of pair and multiply.`,
      r`What is the most points where 3 lines and 2 circles can meet?`,
      r`17`,
      [[r`10`, r`You gave every pair one point. A pair with a circle can meet twice.`], [r`15`, r`You missed the two circles meeting each other.`]],
      r`Line pairs: 3. Circle pairs: 1. Line with circle pairs: 6.`
    )
  ),

  "cetpc-figures-from-points-with-collinear-subsets": teaching(
    r`Count all picks, then take away the flat ones. For 4 points, 3 in a line plus 1 outside is flat too.`,
    step(
      r`A triangle needs 3 points not in one line. With 5 points, $^5C_3 = 10$ picks. If 3 of them are in a line, that one pick is flat, so there are 9 triangles.`,
      r`There are 6 points, 3 of them in a line. How many triangles?`,
      r`19`,
      [[r`20`, r`That keeps the pick of the 3 points in a line. It makes no triangle.`], [r`17`, r`You took away the 3 points. Take away the number of flat picks.`]],
      r`$^6C_3 = 20$. Count the picks of 3 from the line.`,
      draw("Three of the points are in a line", { A: [0, 0], B: [2, 0], C: [4, 0], D: [1, 2], E: [3.4, 2.4] }, [side("A", "C", undefined, false)], { A: "A", B: "B", C: "C", D: "D", E: "E" })
    ),
    step(
      r`If m points are in a line, every pick of 3 from those m is flat. So the triangles are $^nC_3 - {}^mC_3$.`,
      r`8 points, 4 of them in a line. How many triangles?`,
      r`52`,
      [[r`55`, r`4 points in a line hold more than one flat set of 3.`], [r`50`, r`You took away pairs from the line. A triangle needs 3 points.`]],
      r`Find all picks of 3 from 8. Then find the picks of 3 from the 4 in the line.`
    ),
    step(
      r`For 4 sided figures, a pick fails if all 4 are on the line. It also fails if 3 are on the line and 1 is off it. Take away both kinds.`,
      r`7 points, 4 of them in a line. How many quadrilaterals?`,
      r`22`,
      [[r`34`, r`You removed only the pick with all 4 on the line. 3 on the line plus 1 outside also fails.`], [r`23`, r`You forgot the pick with all 4 points from the line.`]],
      r`Start with all picks of 4 from 7. For 3 on the line and 1 off it, multiply the two counts.`
    ),
    step(
      r`In a polygon, "no side used": from all triangles, remove those with 2 sides (3 corners in a row, n of them) and with 1 side (a side, then a corner not next to it: $n(n-4)$).`,
      r`How many triangles from a hexagon's corners use no side of it?`,
      r`2`,
      [[r`14`, r`You removed only the triangles with 2 sides. Those with 1 side go too.`], [r`8`, r`You removed only the triangles with 1 side. Those with 2 sides go too.`]],
      r`Find all picks of 3 from 6. Then put $n = 6$ into both counts and take them away.`
    )
  ),
};
