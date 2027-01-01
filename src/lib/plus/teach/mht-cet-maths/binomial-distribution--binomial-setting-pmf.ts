import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Binomial Distribution: The Binomial Setting and Probability Mass Function. */
export const TEACH: TeachSet = {
  "cetbd-binomial-setting": teaching(
    r`Binomial: a fixed number of tries, two results each, the same chance every time, no try affects another.`,
    step(
      r`Toss a coin 5 times and count heads. Each toss is a trial with two results: success (what you count) or failure. The number of trials is fixed before you start.`,
      r`Which one fits this?`,
      r`Throw a die 6 times and count the sixes`,
      [[r`Throw a die until a six comes`, r`The number of throws is not fixed here.`], [r`Throw a die 6 times and add the scores`, r`You must count successes, not add scores.`]],
      r`Look for a fixed number of throws, and a count of one kind of result.`
    ),
    step(
      r`The chance of success must stay the same each time, and no trial may affect another. Putting a drawn ball back does this. Keeping it out does not.`,
      r`A box has 3 red and 2 blue balls. A red one is drawn and kept out. Chance that the next is red?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{3}{5}$`, r`One red ball has left the box. Count again.`], [r`$\frac{2}{5}$`, r`Only 4 balls are left, not 5.`]],
      r`Count the red balls now left, and all the balls now left.`
    ),
    step(
      r`Call the number of successes $X$, and write $X \sim B(n, p)$. Here $n$ is the number of trials and $p$ is the chance of success. Failure has chance $q = 1 - p$.`,
      r`A fair die is thrown 4 times. $X$ is the number of sixes. Which is right?`,
      r`$X \sim B(4, \frac{1}{6})$`,
      [[r`$X \sim B(6, \frac{1}{4})$`, r`The first number is the number of throws, and the die is thrown 4 times.`], [r`$X \sim B(4, \frac{5}{6})$`, r`$\frac{5}{6}$ is the chance of not getting a six. That is $q$.`]],
      r`First count the throws. Then find the chance of a six on one throw.`
    ),
    step(
      r`$X$ is a count. It can be as small as no successes, or as large as all trials being successes.`,
      r`In 7 trials, how many different values can $X$ take?`,
      r`8`,
      [[r`7`, r`You left out 0 successes.`], [r`2`, r`2 is the number of results of one trial, not of the count.`]],
      r`List them from 0 up to 7 and count.`
    )
  ),

  "cetbd-single-pmf-term": teaching(
    r`$P(X = r) = {}^{n}C_r\,p^r q^{n-r}$. Decide first what success means.`,
    step(
      r`Take one fixed order, like success, success, failure. The trials are independent (no one affects another), so multiply: $p \times p \times q$. Here $p$ is the chance of success and $q = 1 - p$ of failure.`,
      r`$p = \frac{1}{3}$. Chance of failure, success, failure, in that order?`,
      r`$\frac{4}{27}$`,
      [[r`$\frac{2}{27}$`, r`That has two successes and one failure. Here it is the other way.`], [r`$\frac{1}{27}$`, r`A failure has chance $q = \frac{2}{3}$, not $p$.`]],
      r`Write $q$, then $p$, then $q$, and multiply.`
    ),
    step(
      r`The successes can fall in different places, and each order has the same chance. The number of orders with $r$ successes in $n$ trials is $ {}^{n}C_r$. For example $ {}^{5}C_2 = \frac{5 \times 4}{2 \times 1} = 10$, and $ {}^{5}C_4 = {}^{5}C_1 = 5$.`,
      r`In 4 tosses, how many orders give exactly 2 heads?`,
      r`6`,
      [[r`4`, r`4 is the number of orders with exactly 1 head.`], [r`2`, r`There are more places for the heads than that.`]],
      r`Name the two tosses that show heads: 1 and 2, 1 and 3, and so on. Count all such pairs.`
    ),
    step(
      r`So $P(X = r) = {}^{n}C_r\,p^r q^{n-r}$. The power of $p$ is the number of successes. The power of $q$ is the number of failures.`,
      r`$n = 3$, $p = \frac{1}{4}$. What is $P(X = 2)$?`,
      r`$\frac{9}{64}$`,
      [[r`$\frac{3}{64}$`, r`You left out $ {}^{3}C_2 = 3$.`], [r`$\frac{27}{64}$`, r`$p$ and $q$ got swapped. $p$ takes the power 2.`]],
      r`You need two successes and one failure. Find the chance of one such order, then count the orders.`
    ),
    step(
      r`Check whose chance you are given. If you are told the chance of a failure, that is $q$. For none or all, $ {}^{n}C_r$ is 1.`,
      r`A bulb is bad with chance $\frac{1}{10}$. Chance that none of 5 bulbs is bad?`,
      r`$(\frac{9}{10})^5$`,
      [[r`$(\frac{1}{10})^5$`, r`That is the chance that all five are bad.`], [r`$1 - (\frac{1}{10})^5$`, r`That is the chance that not all five are bad.`]],
      r`None bad means all five are good. What is the chance one is good?`
    )
  ),

  "cetbd-distribution-table": teaching(
    r`List $P(X = r)$ for every $r$ from 0 to $n$. The list must add up to 1.`,
    step(
      r`A distribution table gives every value of $X$ with its chance. In 2 trials, $X$ is 0, 1 or 2. One success can come first or second.`,
      r`$p = \frac{1}{3}$ and there are 2 trials. What is $P(X = 1)$?`,
      r`$\frac{4}{9}$`,
      [[r`$\frac{2}{9}$`, r`That is one order only. There are two.`], [r`$\frac{1}{9}$`, r`That is the chance of two successes.`]],
      r`Add the chance of success then failure to that of failure then success.`
    ),
    step(
      r`For 3 trials the chances are $q^3$, $3pq^2$, $3p^2q$, $p^3$. Start with no success and end with all successes.`,
      r`A fair coin is tossed 3 times. Chances of 0, 1, 2, 3 heads?`,
      r`$\frac{1}{8}, \frac{3}{8}, \frac{3}{8}, \frac{1}{8}$`,
      [[r`$\frac{1}{8}, \frac{1}{8}, \frac{1}{8}, \frac{1}{8}$`, r`The middle ones have 3 orders each.`], [r`$\frac{1}{4}, \frac{1}{4}, \frac{1}{4}, \frac{1}{4}$`, r`The four counts are not equally likely.`]],
      r`Put $p = q = \frac{1}{2}$ into the four terms.`
    ),
    step(
      r`One of the values must happen, so all the chances add to 1. This finds a missing entry, and catches a wrong table.`,
      r`$P(0) = \frac{9}{16}$, $P(2) = \frac{1}{16}$, and $X$ is 0, 1 or 2. What is $P(1)$?`,
      r`$\frac{3}{8}$`,
      [[r`$\frac{5}{8}$`, r`That is the other two added. Now take it from 1.`], [r`$\frac{7}{16}$`, r`You took only $P(0)$ from 1. $P(2)$ must come out too.`]],
      r`Take $\frac{9}{16} + \frac{1}{16}$ away from 1.`
    ),
    step(
      r`When $p = \frac{1}{2}$, $P(X = r) = \dfrac{{}^{n}C_r}{2^n}$. The list reads the same from both ends.`,
      r`$n = 5$ and $p = \frac{1}{2}$. What is $P(X \le 2)$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{5}{16}$`, r`That is only $X = 2$. Add 0 and 1 too.`], [r`$\frac{3}{16}$`, r`That stops at $X = 1$. Take 2 as well.`]],
      r`Find the chances for 0, 1 and 2 successes, each over 32, and add them.`
    )
  ),
};
