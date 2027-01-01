import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Binomial Distribution: Computing Binomial Probabilities. */
export const TEACH: TeachSet = {
  "cetbd-summing-terms": teaching(
    r`Turn the words into a list of values of $X$, then add their chances. If the other side is shorter, take it from 1.`,
    step(
      r`$X$ can be any count from 0 to $n$. A question often asks for a group of these. "At least 3" means 3 or anything bigger.`,
      r`$n = 4$. Which values of $X$ mean "at least 2"?`,
      r`$2, 3, 4$`,
      [[r`$3, 4$`, r`"At least 2" counts 2 as well.`], [r`$0, 1, 2$`, r`That is "at most 2".`]],
      r`Start at 2 and go up to the top.`
    ),
    step(
      r`"At most 2" counts 2 and everything below it. "More than 2" and "fewer than 2" leave the 2 out.`,
      r`$n = 5$. Which values mean "fewer than 3"?`,
      r`$0, 1, 2$`,
      [[r`$0, 1, 2, 3$`, r`3 is not fewer than 3.`], [r`$4, 5$`, r`These are more than 3.`]],
      r`Start at 0 and stop just before 3.`
    ),
    step(
      r`Work out $P(X = r)$ for each value in your list, then add them. Every value in the list needs its own term.`,
      r`$n = 3$, $p = \frac{1}{4}$. What is $P(X \ge 2)$?`,
      r`$\frac{5}{32}$`,
      [[r`$\frac{9}{64}$`, r`That is $X = 2$ only. Add $X = 3$.`], [r`$\frac{27}{32}$`, r`That is for 0 and 1 successes.`]],
      r`$P(2) = 3 \times \frac{1}{16} \times \frac{3}{4}$ and $P(3) = \frac{1}{64}$.`
    ),
    step(
      r`All the chances add to 1. So when the list is long, work out what is left out and take it from 1.`,
      r`$n = 4$, $p = \frac{1}{2}$. What is $P(X \le 3)$?`,
      r`$\frac{15}{16}$`,
      [[r`$\frac{11}{16}$`, r`$X = 3$ belongs in "at most 3". Only $X = 4$ is left out.`], [r`$\frac{1}{16}$`, r`That is the part left out. Take it from 1.`]],
      r`The only value left out is 4.`
    )
  ),

  "cetbd-at-least-at-most": teaching(
    r`At most one: $q^n + npq^{n-1}$. First say clearly what a success is.`,
    step(
      r`"At most one" is two cases: none, or exactly one. So $P(X \le 1) = q^n + n\,p\,q^{n-1}$.`,
      r`A fair coin is tossed 5 times. Chance of at most one head?`,
      r`$\frac{3}{16}$`,
      [[r`$\frac{1}{32}$`, r`That is no head only. One head counts too.`], [r`$\frac{5}{32}$`, r`That is exactly one head. No head counts too.`]],
      r`Add the chance of 0 heads to the chance of 1 head.`
    ),
    step(
      r`At the top end it is the same: "at least $n - 1$" means all succeed, or all but one. That is $p^n + n\,p^{n-1}q$.`,
      r`$n = 3$, $p = \frac{2}{3}$. What is $P(X \ge 2)$?`,
      r`$\frac{20}{27}$`,
      [[r`$\frac{4}{9}$`, r`That is $X = 2$ only. Add $X = 3$.`], [r`$\frac{7}{27}$`, r`That is for 0 and 1 successes.`]],
      r`$P(2) = 3 \times \frac{4}{9} \times \frac{1}{3}$ and $P(3) = \frac{8}{27}$.`
    ),
    step(
      r`Watch the words. If $p$ is the chance of solving a sum, then "fails in at most one" is about a high number of sums solved.`,
      r`There are 4 sums and $X$ is the number solved. "Fails in at most one" means`,
      r`$X = 3$ or $4$`,
      [[r`$X = 0$ or $1$`, r`That is at most one solved, not at most one failed.`], [r`$X = 3$ only`, r`Failing none is also "at most one".`]],
      r`0 failed means how many solved? 1 failed means how many?`
    ),
    step(
      r`For "at least 2", take none and one away from 1. With $n = 10$ this is $1 - q^{10} - 10pq^9 = 1 - q^9(q + 10p)$.`,
      r`$n = 10$, $p = 0.2$. Which is $P(X \ge 2)$?`,
      r`$1 - 2.8\,(0.8)^9$`,
      [[r`$1 - (0.8)^{10}$`, r`That is at least 1. Take away exactly one too.`], [r`$1 - 2\,(0.8)^9$`, r`Inside the bracket, $q + 10p$ is $0.8 + 2$.`]],
      r`Put $q = 0.8$ and $p = 0.2$ into $q + 10p$.`
    )
  ),

  "cetbd-at-least-one": teaching(
    r`At least one success: $1 - q^n$.`,
    step(
      r`"At least one" is a long list: 1, 2, 3 and so on. Only one case is left out, so find that and take it from 1.`,
      r`What is the opposite of "at least one head in 4 tosses"?`,
      r`No head at all`,
      [[r`Exactly one head`, r`One head is already part of "at least one".`], [r`All four heads`, r`Four heads is part of "at least one" too.`]],
      r`Which count of heads is not in the list 1, 2, 3, 4?`
    ),
    step(
      r`No success means every trial fails, with chance $q^n$. So $P(X \ge 1) = 1 - q^n$.`,
      r`A shot hits with chance $\frac{1}{3}$. Three shots are fired. Chance of at least one hit?`,
      r`$\frac{19}{27}$`,
      [[r`$\frac{8}{27}$`, r`That is the chance of no hit. Take it from 1.`], [r`1`, r`You took $3 \times \frac{1}{3}$. Three shots can still all miss.`]],
      r`All three miss with chance $(\frac{2}{3})^3$.`
    ),
    step(
      r`With decimals it works the same way. Find $q$ first, raise it to the power, then take it from 1.`,
      r`A shot hits with chance 0.6. Two shots. Chance of at least one hit?`,
      r`0.84`,
      [[r`0.64`, r`You raised $p$ to the power. Use the chance of a miss.`], [r`0.16`, r`That is both shots missing. Take it from 1.`]],
      r`$q = 0.4$. Square it, and take it from 1.`
    ),
    step(
      r`To find the smallest $n$, write the rule: for a coin, $1 - (\frac{1}{2})^n > 0.9$ means $(\frac{1}{2})^n < \frac{1}{10}$, so $2^n > 10$.`,
      r`A fair coin: what is the smallest $n$ so that the chance of at least one head is more than 0.95?`,
      r`5`,
      [[r`4`, r`With 4 tosses the chance is $\frac{15}{16}$, which is not more than 0.95.`], [r`6`, r`A smaller $n$ already passes 0.95.`]],
      r`Here $(\frac{1}{2})^n < \frac{1}{20}$. Write the powers of 2 until one is more than 20.`
    )
  ),

  "cetbd-ranges-complements": teaching(
    r`Turn the condition into a list from 0 to $n$. Then add the shorter side.`,
    step(
      r`$|X - 5| \le 2$ means $X$ is at most 2 steps from 5, on either side. So $X$ is from 3 to 7.`,
      r`Which values fit $|X - 4| \le 1$?`,
      r`$3, 4, 5$`,
      [[r`$4, 5$`, r`One step below 4 counts too.`], [r`$0, 1, 2, 3, 4, 5$`, r`$X$ must also be near 4 from below. $X = 0$ is 4 steps away.`]],
      r`Go one step left and one step right of 4.`,
      draw("At most 2 steps from 5", { O: [0, 0], E: [8, 0], A: [3, 0], M: [5, 0], B: [7, 0] }, [side("O", "E", undefined, false), { kind: "segment", from: "A", to: "B", tone: "brand", label: "2 steps each side" }], { A: "3", M: "5", B: "7" })
    ),
    step(
      r`$X$ can never go below 0 or above $n$. Cut the list at those ends.`,
      r`In 5 trials, which values fit $|X - 4| \le 2$?`,
      r`$2, 3, 4, 5$`,
      [[r`$2, 3, 4, 5, 6$`, r`With 5 trials, $X$ cannot be 6.`], [r`$3, 4, 5$`, r`Two steps below 4 is 2, so 2 fits.`]],
      r`Go from $4 - 2$ to $4 + 2$, then drop anything above 5.`
    ),
    step(
      r`When the list covers nearly all values, add the few that are outside it and take that from 1.`,
      r`$X \sim B(5, \frac{1}{2})$. What is $P(|X - 3| \le 2)$?`,
      r`$\frac{31}{32}$`,
      [[r`$\frac{1}{32}$`, r`That is the part outside. Take it from 1.`], [r`1`, r`$X = 0$ is 3 steps from 3, so it is outside.`]],
      r`The list is 1 to 5. Only 0 is missing.`
    ),
    step(
      r`A condition on a total can be turned into one on $X$. A coin marked 5 and 3 is tossed $n$ times with $X$ fives. Each toss gives 3, and each five gives 2 more: total $= 3n + 2X$.`,
      r`This coin is fair and tossed 3 times. Chance the total is more than 12?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{1}{8}$`, r`That is three fives only. Two fives give 13, which also counts.`], [r`$\frac{7}{8}$`, r`One five gives 11, which is not more than 12.`]],
      r`The total is $9 + 2X$. Which $X$ make it more than 12?`
    )
  ),

  "cetbd-special-counting": teaching(
    r`Fair coin, even count: $\frac{1}{2}$. Repeated $N$ times: $N \times P$. If the last trial must be a success, count the others before it.`,
    step(
      r`For a fair coin, look at the last toss. Whatever came before, it makes the number of heads even in one of its two results.`,
      r`A fair coin is tossed 51 times. Chance of an odd number of heads?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{26}{51}$`, r`You counted the odd numbers up to 51 and divided by 51. The head counts are not equally likely.`], [r`$\frac{1}{51}$`, r`Many counts are odd, not just one.`]],
      r`The last toss can keep the count or change it by one, with equal chance.`
    ),
    step(
      r`If one experiment gives an event with chance $P$, then in $N$ repeats you expect it about $N \times P$ times. Find $P$ for one experiment first.`,
      r`Two fair coins are tossed 40 times. How often do you expect two heads?`,
      r`10`,
      [[r`20`, r`That uses the chance of one head on one coin. Two heads has chance $\frac{1}{4}$.`], [r`$\frac{1}{4}$`, r`That is the chance for one toss. Multiply by 40.`]],
      r`Chance of two heads is $\frac{1}{4}$. Now take 40 of that.`
    ),
    step(
      r`"The second win comes in the 3rd game": the 3rd game must be a win. Exactly one of the first two is a win.`,
      r`A win has chance $\frac{1}{3}$. Chance that the second win comes in game 3?`,
      r`$\frac{4}{27}$`,
      [[r`$\frac{2}{9}$`, r`That lets the two wins fall anywhere. Game 3 must be a win.`], [r`$\frac{2}{27}$`, r`The first win can be in game 1 or game 2.`]],
      r`Chance of one win in two games, times the chance of winning game 3.`
    ),
    step(
      r`With marks, first find how many answers must be right. With $x$ right and the rest wrong, write the score in $x$. Then find $P(X = x)$.`,
      r`5 questions, all answered: 4 marks if right, $-1$ if wrong. How many right give 10?`,
      r`3`,
      [[r`2`, r`2 right give $8 - 3 = 5$.`], [r`4`, r`4 right give $16 - 1 = 15$.`]],
      r`Solve $4x - (5 - x) = 10$.`
    )
  ),

  "cetbd-finding-p": teaching(
    r`Count the good cases and all the cases to get $p$. Then do the binomial as usual.`,
    step(
      r`Some questions do not give $p$. You find it: good cases divided by all cases. From 00 to 99 there are 100 numbers.`,
      r`How many two-digit numbers are there from 10 to 99?`,
      r`90`,
      [[r`89`, r`Both 10 and 99 are counted, so add 1 to the difference.`], [r`100`, r`That is the count from 00 to 99.`]],
      r`Take $99 - 10$, then add 1.`
    ),
    step(
      r`Count the good numbers in order. For "digits multiply to 6" they are 16, 61, 23 and 32. If the two digits differ, turning them gives a new number.`,
      r`From 00 to 99, how many have digits that multiply to 9?`,
      r`3`,
      [[r`4`, r`33 turned around is still 33. Count it once.`], [r`2`, r`Do not miss 33, as $3 \times 3 = 9$.`]],
      r`Try the pairs $1 \times 9$ and $3 \times 3$.`
    ),
    step(
      r`Now divide. Look again at where the numbers start, as that changes the total.`,
      r`One number from 10 to 99. What is $p$ for "digits multiply to 18"?`,
      r`$\frac{4}{90}$`,
      [[r`$\frac{4}{100}$`, r`This list starts at 10, so it has 90 numbers.`], [r`$\frac{2}{90}$`, r`29 and 36 can also be turned around.`]],
      r`The pairs are 2 and 9, or 3 and 6, in both orders.`
    ),
    step(
      r`Then finish. "At least 3 times in 4" is $4p^3q + p^4$. To match an option, you may need to take out $p^3$: it becomes $p^3(4q + p)$.`,
      r`$p = \frac{1}{10}$. What is the chance of at least 3 in 4?`,
      r`$\frac{37}{10^4}$`,
      [[r`$\frac{36}{10^4}$`, r`You left out all four, which is $p^4$.`], [r`$\frac{1}{10^4}$`, r`That is all four only. Add exactly three.`]],
      r`$4 \times (\frac{1}{10})^3 \times \frac{9}{10}$, then add $(\frac{1}{10})^4$.`
    )
  ),
};
