import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

const overlap = {
  title: "Two events that overlap",
  points: {},
  items: [
    { kind: "circle", center: [0, 0], r: 2 },
    { kind: "circle", center: [2.4, 0], r: 2 },
    { kind: "label", at: [-0.8, 0], text: "A" },
    { kind: "label", at: [3.2, 0], text: "B" },
    { kind: "label", at: [1.2, 0], text: "both" },
  ],
};

/** MHT-CET Maths, Probability Distribution: Classical Probability, Addition Theorem and Odds. */
export const TEACH: TeachSet = {
  "cetpd-classical-probability": teaching(
    r`$P(E) = \frac{\text{good outcomes}}{\text{all outcomes}}$, with all equally likely. Not $E$ is $1 - P(E)$.`,
    step(
      r`Roll a fair die. There are 6 faces, and each is equally likely. An even number comes on 3 of them, so the chance is $\frac36$.`,
      r`What is the chance of a number greater than 4?`,
      r`$\frac13$`,
      [[r`$\frac12$`, r`4 is not greater than 4.`], [r`$\frac23$`, r`That is the chance of 4 or less.`]],
      r`List the faces bigger than 4. Put that count over 6.`
    ),
    step(
      r`The outcomes counted must be equally likely. With two dice, count the 36 ordered pairs, not the sums 2 to 12.`,
      r`Two dice are thrown. What is the chance that the sum is 4?`,
      r`$\frac1{12}$`,
      [[r`$\frac1{11}$`, r`The eleven sums are not equally likely.`], [r`$\frac1{18}$`, r`The pairs $(1,3)$ and $(3,1)$ are different throws. Did you count both?`]],
      r`Write every pair that adds to 4, then put the count over 36.`
    ),
    step(
      r`The chance that $E$ does not happen is $1 - P(E)$. Use this when "not" is harder to count than $E$.`,
      r`A number from 1 to 20 is picked. What is the chance it is not a multiple of 5?`,
      r`$\frac45$`,
      [[r`$\frac15$`, r`That is the chance it is a multiple of 5.`], [r`$\frac34$`, r`Count the multiples of 5 up to 20 again.`]],
      r`Find the chance of a multiple of 5 first, then take it from 1.`
    ),
    step(
      r`Sometimes you first find which values work, then count them. A quadratic has real roots when $b^2 - 4ac \geq 0$.`,
      r`$a$ is picked from $1, 2, \ldots, 10$. What is the chance that $x^2 - ax + 9 = 0$ has real roots?`,
      r`$\frac12$`,
      [[r`$\frac25$`, r`You left out a value where $b^2 - 4ac = 0$. Equal roots are real.`], [r`$\frac35$`, r`One of your values makes $b^2 - 4ac$ negative.`]],
      r`You need $a^2 \geq 36$. Count those values of $a$.`
    )
  ),

  "cetpd-combinatorial-counting": teaching(
    r`Count all and good cases the same way. Together: tie into one block. No two together: seat the others first, then use the gaps.`,
    step(
      r`A bag has 3 red and 2 black balls. Draw 2 together. Their order does not matter, so the number of pairs is $^5C_2 = \frac{5 \times 4}{2} = 10$. Here $^nC_r$ means the ways to choose $r$ things from $n$.`,
      r`In how many ways can 2 balls be drawn from 6 balls?`,
      r`$15$`,
      [[r`$30$`, r`This counts each pair twice. Order does not matter.`], [r`$12$`, r`$6 \times 2$ is not a way of choosing.`]],
      r`Work out $^6C_2$, which is $\frac{6 \times 5}{2}$.`
    ),
    step(
      r`$n$ different things stand in a row in $n!$ ways: $3! = 3 \times 2 \times 1 = 6$. To keep two together, tie them into one block. The two can swap inside the block.`,
      r`$A, B, C, D$ stand in a row at random. What is the chance $A$ and $B$ are together?`,
      r`$\frac12$`,
      [[r`$\frac14$`, r`The block can be $AB$ or $BA$. Count both.`], [r`$\frac1{12}$`, r`$AB$ and $BA$ are only the orders inside the block. The block also moves among $C$ and $D$.`]],
      r`Arrange the block, $C$ and $D$. Double it for the swap. All rows are $4!$.`
    ),
    step(
      r`For one ball of each colour, choose 1 from each colour and multiply the counts. Choosing 1 from 5 is 5 ways. Choosing 3 from $n$ is $\frac{n(n-1)(n-2)}{6}$ ways.`,
      r`From 3 red, 4 blue and 2 green balls, 3 are drawn. What is the chance of one of each?`,
      r`$\frac27$`,
      [[r`$\frac{3}{28}$`, r`You added the counts of the colours. Multiply them.`], [r`$\frac1{84}$`, r`There is more than one red, blue and green ball to choose.`]],
      r`Good: choose one red, one blue and one green. All: choose any 3 of the 9 balls.`
    ),
    step(
      r`For "no two boys together" in a circle, seat the $g$ girls first, in $(g - 1)!$ ways. That makes $g$ gaps. Each boy takes his own gap: $g$ choices for the first, $g - 1$ for the next. With no rule, $n$ people sit in $(n - 1)!$ ways.`,
      r`2 boys and 4 girls sit in a circle. What is the chance the boys are not together?`,
      r`$\frac35$`,
      [[r`$\frac25$`, r`That is the chance that they are together.`], [r`$\frac3{10}$`, r`The two boys are different people, so which gap each takes matters.`]],
      r`Seat the 4 girls first. Count the gaps, then give the first boy a gap and then the second.`
    )
  ),

  "cetpd-mutually-exclusive-exhaustive": teaching(
    r`Events that never overlap and cover everything have chances that add to 1.`,
    step(
      r`Two events are mutually exclusive if they cannot happen together. On one die, "even" and "a 3" are like that.`,
      r`On one die, which pair is mutually exclusive?`,
      r`Odd, and a 4`,
      [[r`Even, and more than 3`, r`Some face belongs to both of these.`], [r`Odd, and less than 3`, r`One face is odd and also less than 3.`]],
      r`Look for a pair that shares no face.`
    ),
    step(
      r`Events are exhaustive if one of them must happen. If they are exclusive too, their chances add to 1.`,
      r`$A$ and $B$ are mutually exclusive and exhaustive, and $P(A) = 0.3$. What is $P(B)$?`,
      r`$0.7$`,
      [[r`$0.3$`, r`Nothing says the two are equally likely.`], [r`$1.3$`, r`The two together make 1. Do not add 1 to $P(A)$.`]],
      r`$P(A) + P(B) = 1$.`
    ),
    step(
      r`To find an unknown chance, write all of them with one letter and set the sum to 1.`,
      r`$A, B, C$ are exclusive and exhaustive, $P(B) = 2P(A)$ and $P(C) = 3P(A)$. What is $P(A)$?`,
      r`$\frac16$`,
      [[r`$\frac15$`, r`You left $P(A)$ itself out of the sum.`], [r`$\frac13$`, r`The three are not equally likely.`]],
      r`Add $P(A) + 2P(A) + 3P(A)$ and set it to 1.`
    ),
    step(
      r`Sometimes one chance is given through another that is also unknown. Change them all into the same letter first.`,
      r`$A, B, C$ are exclusive and exhaustive, $P(B) = \frac32 P(A)$ and $P(C) = \frac12 P(B)$. What is $P(A)$?`,
      r`$\frac4{13}$`,
      [[r`$\frac13$`, r`$P(C)$ is half of $P(B)$, not half of $P(A)$.`], [r`$\frac6{13}$`, r`That is $P(B)$.`]],
      r`First write $P(C)$ using $P(A)$. Then add all three to 1.`
    )
  ),

  "cetpd-addition-theorem": teaching(
    r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Exactly one is the union minus the overlap.`,
    step(
      r`$A$ or $B$ is written $A \cup B$, and both is $A \cap B$. Adding $P(A)$ and $P(B)$ counts the overlap twice, so take it off once.`,
      r`$P(A) = 0.5$, $P(B) = 0.4$, $P(A \cap B) = 0.2$. What is $P(A \cup B)$?`,
      r`$0.7$`,
      [[r`$0.9$`, r`The overlap is still counted twice.`], [r`$0.5$`, r`You took the overlap off twice.`]],
      r`Add the two, then take off $0.2$ once.`,
      overlap
    ),
    step(
      r`"Exactly one" means $A$ or $B$ but not both. So take the whole overlap out of the union: $P(A \cup B) - P(A \cap B)$.`,
      r`$P(A) = 0.6$, $P(B) = 0.3$, $P(A \cap B) = 0.1$. What is the chance of exactly one?`,
      r`$0.7$`,
      [[r`$0.8$`, r`This still has the case where both happen.`], [r`$0.9$`, r`Adding the two keeps the overlap in, twice.`]],
      r`Find the union first. Then take the overlap off it.`
    ),
    step(
      r`For three events, exactly one is: the three singles, minus twice the sum of the three pairs, plus three times all three.`,
      r`Singles are $0.6, 0.5, 0.4$. Pairs are $0.3, 0.2, 0.2$. All three is $0.1$. What is the chance of exactly one?`,
      r`$0.4$`,
      [[r`$0.9$`, r`That is the chance of at least one.`], [r`$0.8$`, r`The pairs must be taken off twice, and all three put back three times.`]],
      r`Singles add to 1.5 and pairs add to 0.7.`
    ),
    step(
      r`$A'$ means not $A$, so $P(A') + P(B') = 2 - [P(A) + P(B)]$. Also $P(A) + P(B) = P(A \cup B) + P(A \cap B)$.`,
      r`$P(A \cup B) = 0.8$ and $P(A \cap B) = 0.3$. What is $P(A') + P(B')$?`,
      r`$0.9$`,
      [[r`$1.5$`, r`You took the overlap away from the union. Add it.`], [r`$0.2$`, r`That is the chance of neither.`]],
      r`First find $P(A) + P(B)$. Then take it from 2.`
    )
  ),

  "cetpd-odds": teaching(
    r`Odds in favour are good : bad, and odds against are bad : good. The chance is good over good plus bad.`,
    step(
      r`Odds compare good cases with bad cases, not with all cases. For a 6 on a die there is 1 good and 5 bad, so the odds in favour are $1:5$.`,
      r`What are the odds in favour of a perfect square on a die?`,
      r`$1:2$`,
      [[r`$1:3$`, r`You compared good with all the faces.`], [r`$2:1$`, r`In favour puts the good cases first.`]],
      r`The squares are 1 and 4. Count the other faces.`
    ),
    step(
      r`Odds against turn the order round: bad cases first, then good.`,
      r`What are the odds against a number more than 4 on a die?`,
      r`$2:1$`,
      [[r`$1:2$`, r`That is the odds in favour.`], [r`$2:3$`, r`You compared bad with all the faces.`]],
      r`Count the faces that fail and the faces that work.`
    ),
    step(
      r`To get back a chance, the bottom is the sum of the two numbers. Odds in favour $m:n$ means $P = \frac{m}{m + n}$.`,
      r`The odds against $A$ are $3:2$. What is $P(A)$?`,
      r`$\frac25$`,
      [[r`$\frac35$`, r`That is the chance of not $A$.`], [r`$\frac23$`, r`The bottom is the sum of 3 and 2.`]],
      r`There are 3 bad for every 2 good.`
    ),
    step(
      r`"One and only one of $A, B, C$ must happen" means their chances add to 1. Change each odds to a chance first.`,
      r`Odds against $A$ are $2:1$ and against $B$ are $3:1$. What are the odds against $C$?`,
      r`$7:5$`,
      [[r`$5:7$`, r`That is the odds in favour of $C$.`], [r`$5:12$`, r`This compares good cases of $C$ with all cases, not bad with good.`]],
      r`$P(A) = \frac13$ and $P(B) = \frac14$. Find $P(C)$ from the sum.`
    )
  ),
};
