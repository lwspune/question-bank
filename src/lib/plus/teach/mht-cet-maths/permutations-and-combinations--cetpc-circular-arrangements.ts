import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Permutations and Combinations: Circular Arrangements. */
export const TEACH: TeachSet = {
  "cetpc-round-table-and-gaps": teaching(
    r`Round table: $(n-1)!$. To keep some apart, seat the others first and use the gaps.`,
    step(
      r`At a round table, turning everyone one seat gives the same seating. So fix one person and arrange the rest: $(n-1)!$ ways.`,
      r`5 friends sit at a round table. How many ways?`,
      r`24`,
      [[r`120`, r`That is for a row. Turning the table gives repeats.`], [r`60`, r`Halving is for mirror images. At a table, left and right are different.`]],
      r`Fix one friend and arrange the other 4.`
    ),
    step(
      r`A necklace can be turned over, so a string and its mirror image are the same. Halve the count: $\dfrac{(n-1)!}{2}$.`,
      r`How many necklaces use 6 beads of different colours?`,
      r`60`,
      [[r`120`, r`The necklace can be flipped. Halve that.`], [r`360`, r`You used $6!$. A necklace can also be turned round.`]],
      r`Start with $5!$, then halve.`
    ),
    step(
      r`To keep girls apart, seat the boys first and put each girl in a gap between two boys. A row also has a gap at each end. A circle has no ends.`,
      r`5 boys sit at a round table. How many gaps are between them?`,
      r`5`,
      [[r`6`, r`That is for a row. A circle has no two ends.`], [r`4`, r`The last boy and the first boy also have a gap.`]],
      r`Count round the circle, back to the start.`,
      { title: "4 boys in a circle", items: [{ kind: "circle", center: [0, 0], r: 2, tone: "muted" }, { kind: "label", at: [0, 2], text: "B" }, { kind: "label", at: [2, 0], text: "B" }, { kind: "label", at: [0, -2], text: "B" }, { kind: "label", at: [-2, 0], text: "B" }, { kind: "label", at: [1.41, 1.41], text: "gap" }, { kind: "label", at: [1.41, -1.41], text: "gap" }, { kind: "label", at: [-1.41, -1.41], text: "gap" }, { kind: "label", at: [-1.41, 1.41], text: "gap" }] }
    ),
    step(
      r`So first seat the $b$ boys in $(b-1)!$ ways. Then the $g$ girls, all different, go into different gaps in $^bP_g$ ways.`,
      r`4 boys and 2 girls sit at a round table, girls apart. How many ways?`,
      r`72`,
      [[r`288`, r`You used $4!$ for the boys. Around a table it is $3!$.`], [r`36`, r`The two girls are different people. Their order matters.`]],
      r`Seat the boys round the table. Then put the 2 girls into 2 different gaps, in order.`
    )
  ),

  "cetpc-never-together-around-a-table": teaching(
    r`Apart at a table: all $(n-1)!$ seatings minus the seatings with the group glued.`,
    step(
      r`First count "together". Glue the people into one block, count that block as one person, seat everyone round the table, then arrange inside the block.`,
      r`6 people at a round table, A and B side by side. How many ways?`,
      r`48`,
      [[r`240`, r`The 5 units are round a table, so use $4!$, not $5!$.`], [r`24`, r`A and B can swap places inside the block.`]],
      r`With A and B glued, how many are left to seat? Then swap A and B.`
    ),
    step(
      r`"Never together" is the opposite: count all seatings, $(n-1)!$, then subtract the together count.`,
      r`6 people at a round table, A and B not side by side. How many ways?`,
      r`72`,
      [[r`672`, r`All seatings round a table are $5!$, not $6!$.`], [r`96`, r`Take away both orders inside the block.`]],
      r`Count all seatings. Then remove those with A and B glued.`
    ),
    step(
      r`"Three special people never sit all together" removes only the seatings with all three in one block. Two of them may still be neighbours.`,
      r`6 people at a round table. 3 special ones never sit all together. How many ways?`,
      r`84`,
      [[r`114`, r`The 3 in the block can be in $3!$ orders.`], [r`36`, r`36 is the count with all three together. Take it away from all.`]],
      r`Glue all 3 into one block and count those seatings. Then subtract.`
    )
  ),

  "cetpc-alternating-seats-and-adjacent-colourings": teaching(
    r`Fix one seat first. A partner can sit on either side. In a closed ring the last seat also touches the first.`,
    step(
      r`When equal numbers of boys and girls alternate round a table, fix the boys first as a circle: $(b-1)!$. The girls then fill the fixed spaces between them.`,
      r`3 boys and 3 girls sit alternately at a round table. How many ways?`,
      r`12`,
      [[r`36`, r`The boys are in a circle: $2!$, not $3!$.`], [r`4`, r`The 3 girls can be in $3!$ orders in their places.`]],
      r`Seat the boys round the table first. Then count the orders of the girls in the 3 places.`
    ),
    step(
      r`Round a table, males and females alternate and parents sit together. Fix the father. The mother sits on his left or right. Then arrange the sons and the daughters.`,
      r`Father, mother, 2 sons and 2 daughters sit alternately round a table, parents together. How many ways?`,
      r`8`,
      [[r`4`, r`The mother has two sides of the father to choose from.`], [r`12`, r`The mother already has her seat. Only the 2 daughters are left for the other female seats.`]],
      r`Count the mother's sides, the orders of the sons and the orders of the daughters. Multiply.`
    ),
    step(
      r`To colour $n$ seats in a ring with $k$ colours, no two neighbours alike, use $(k-1)^n + (-1)^n(k-1)$. It differs from a row, as the last seat also touches the first.`,
      r`4 people in a circle get hats of 3 colours, neighbours different. How many ways?`,
      r`18`,
      [[r`24`, r`That is a straight row. Here the ends also touch.`], [r`14`, r`$n$ is 4, even, so the second part is added.`]],
      r`Put $n = 4$ and $k = 3$ in the rule. Check the sign of $(-1)^4$.`
    )
  ),
};
