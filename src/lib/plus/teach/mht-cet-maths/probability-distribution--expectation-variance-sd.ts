import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Probability Distribution: Expectation, Variance and Standard Deviation. */
export const TEACH: TeachSet = {
  "cetpd-expectation-idea": teaching(
    r`$E(X)$ is the sum of value times chance. It is the long-run average.`,
    step(
      r`$X$ is your score in a game: 2 in 7 games of 10, and 12 in 3. Average score: $2 \times 0.7 + 12 \times 0.3 = 5$. This average is called $E(X)$, or the mean.`,
      r`$X$ is 0 with chance 0.8, and 10 with chance 0.2. What is $E(X)$?`,
      r`2`,
      [[r`5`, r`That treats both values as equally likely.`], [r`8`, r`You gave 10 the chance that belongs to 0.`]],
      r`Work out $0 \times 0.8$ and $10 \times 0.2$, then add.`
    ),
    step(
      r`$P(X = 1)$ means the chance that $X$ is 1. All the chances add to 1, so find a missing one first. Then multiply and add.`,
      r`$X$ takes 1, 2, 3. $P(X = 1) = 0.5$ and $P(X = 2) = 0.3$. What is $E(X)$?`,
      r`1.7`,
      [[r`2`, r`That is the plain middle of 1, 2, 3. The chances are not equal.`], [r`1.1`, r`You left out $X = 3$. It has a chance too.`]],
      r`First find $P(X = 3)$.`
    ),
    step(
      r`If every value is changed to $aX + b$, the average changes the same way: $E(aX + b) = a\,E(X) + b$.`,
      r`$E(X) = 2$. What is $E(3X - 1)$?`,
      r`5`,
      [[r`6`, r`You left out the $-1$.`], [r`3`, r`Multiply by 3 first, then take 1 away.`]],
      r`Put 2 where $E(X)$ goes in the rule.`
    )
  ),

  "cetpd-mean-from-pmf": teaching(
    r`Find every chance first, then add $x$ times $P(x)$. For a sum, add the means.`,
    step(
      r`Let the chance of $x$ be $kx$, for $x = 1, 2, 3$. The chances $k$, $2k$, $3k$ add to 1, so $k = \frac{1}{6}$. Then $E(X) = \frac{1 \times 1 + 2 \times 2 + 3 \times 3}{6}$.`,
      r`$P = kx^2$ at $x = 1, 2$. What is $E(X)$?`,
      r`$\frac{9}{5}$`,
      [[r`$\frac{5}{3}$`, r`You used $kx$. The rule here is $kx^2$.`], [r`9`, r`You did not use $k$. Find it from the total.`]],
      r`The chances are $k$ and $4k$.`
    ),
    step(
      r`A value of $X$ can be minus. Keep its sign when you multiply.`,
      r`$X$ takes $-1$, 0, 1 with chances 0.2, 0.3, 0.5. What is $E(X)$?`,
      r`0.3`,
      [[r`0.7`, r`The $-1$ lost its sign.`], [r`0`, r`That is the plain average of the values. Use the chances.`]],
      r`$(-1) \times 0.2 + 0 \times 0.3 + 1 \times 0.5$.`
    ),
    step(
      r`For a sum, you can add the means: $E(X + Y) = E(X) + E(Y)$. One fair die has mean 3.5, so two dice give 7.`,
      r`Three fair dice are thrown. What is the mean of the total?`,
      r`10.5`,
      [[r`9`, r`The mean of one die is not 3. Add the numbers 1 to 6, then divide by 6.`], [r`3.5`, r`That is one die. There are three.`]],
      r`Add the mean of one die three times.`
    )
  ),

  "cetpd-variance-sd": teaching(
    r`$\mathrm{Var}(X) = E(X^2) - [E(X)]^2$, and SD is its square root.`,
    step(
      r`Variance tells how spread out $X$ is. Take each distance from the mean, square it so minus signs do not cancel, and average.`,
      r`$X$ is 4 or 6, each with chance $\frac{1}{2}$. What is the variance?`,
      r`1`,
      [[r`5`, r`That is the mean. Now see how far each value is from it.`], [r`0`, r`The distances $-1$ and 1 cancel. Square them first.`]],
      r`The mean is 5. Square each distance from it.`
    ),
    step(
      r`A quicker way: $\mathrm{Var}(X) = E(X^2) - [E(X)]^2$. For $E(X^2)$, square each value, multiply by its chance, and add.`,
      r`$X$ is 0 with chance 0.8, and 5 with chance 0.2. What is $\mathrm{Var}(X)$?`,
      r`4`,
      [[r`5`, r`That is $E(X^2)$. Take away the square of the mean.`], [r`0`, r`The average of the squares is not the square of the average.`]],
      r`Here $E(X) = 1$. Now find $E(X^2)$.`
    ),
    step(
      r`The standard deviation is the square root of the variance. Read which one is asked.`,
      r`$E(X) = 3$ and $E(X^2) = 13$. What is the standard deviation?`,
      r`2`,
      [[r`4`, r`That is the variance. Take its root.`], [r`$\sqrt{10}$`, r`Take away the square of $E(X)$, not $E(X)$ itself.`]],
      r`First find $13 - 3^2$.`
    ),
    step(
      r`$F(x)$ is the chance that $X$ is $x$ or less. The first chance is $F$ itself. Each next chance is the jump: $F(x) - F(\text{before})$.`,
      r`$X$ takes 1 and 2, with $F(1) = 0.3$, $F(2) = 1$. What is $E(X)$?`,
      r`1.7`,
      [[r`2.3`, r`You used $F$ as the chances. $F(2)$ is a total.`], [r`1.5`, r`The two chances are not equal.`]],
      r`$P(1) = 0.3$. Find $P(2)$.`
    )
  ),

  "cetpd-expected-payoff": teaching(
    r`Money won is plus, money lost is minus. Expected value is money times chance, added. 0 means fair.`,
    step(
      r`In a game, the money is the value of $X$. A loss goes in as a minus number. Then add money times chance.`,
      r`You win Rs 12 on a six and lose Rs 3 otherwise. What is the expected gain in rupees?`,
      r`$-0.5$`,
      [[r`4.5`, r`The loss is a minus amount.`], [r`9`, r`Each amount must be multiplied by its chance.`]],
      r`$12 \times \frac{1}{6}$ and $(-3) \times \frac{5}{6}$.`
    ),
    step(
      r`A game is fair when the expected gain is 0. Put it equal to 0 and solve.`,
      r`Two coins: you win Rs 9 for two heads, else you pay Rs $x$. What $x$ makes it fair?`,
      r`3`,
      [[r`9`, r`Winning is less likely than paying, so you pay less than you can win.`], [r`27`, r`The chances are the other way: win $\frac{1}{4}$, pay $\frac{3}{4}$.`]],
      r`$9 \times \frac{1}{4} = x \times \frac{3}{4}$.`
    ),
    step(
      r`Count the chances by listing results. Two coins give HH, HT, TH, TT. So "both the same" is 2 results out of 4.`,
      r`Three coins: you win Rs 6 if all show the same face, else you lose Rs 2. Expected gain?`,
      r`0`,
      [[r`$-1$`, r`All the same happens in two ways: all heads and all tails.`], [r`2`, r`Winning and losing are not equally likely.`]],
      r`Three coins give 8 results. Count those that are HHH or TTT.`
    ),
    step(
      r`For the variance of the winnings, use the money as $X$: $E(X^2) - [E(X)]^2$.`,
      r`You win Rs 4 or Rs 0, each with chance $\frac{1}{2}$. What is the variance?`,
      r`4`,
      [[r`2`, r`That is the expected winning, not the variance.`], [r`8`, r`That is $E(X^2)$. Take away the square of the mean.`]],
      r`$E(X) = 2$. Find $E(X^2)$.`
    )
  ),

  "cetpd-uniform-mean-variance": teaching(
    r`For 1 to $n$, equally likely: mean $\frac{n+1}{2}$, variance $\frac{n^2-1}{12}$.`,
    step(
      r`If $X$ is 1, 2, up to $n$, each equally likely, the mean is the middle: $\frac{n+1}{2}$.`,
      r`$X$ takes 1 to 9, equally likely. What is $E(X)$?`,
      r`5`,
      [[r`4.5`, r`The list starts at 1, not 0, so the middle is $\frac{n+1}{2}$.`], [r`45`, r`That is the sum. Each value has chance $\frac{1}{9}$.`]],
      r`Which number is in the middle of 1 to 9?`
    ),
    step(
      r`The variance of the same list is $\dfrac{n^2 - 1}{12}$.`,
      r`What is the variance of the score on a fair die?`,
      r`$\frac{35}{12}$`,
      [[r`$\frac{35}{6}$`, r`The bottom is 12.`], [r`$\frac{37}{12}$`, r`Take 1 away from $n^2$, do not add it.`]],
      r`Put $n = 6$.`
    ),
    step(
      r`Since $n^2 - 1 = (n - 1)(n + 1)$, dividing variance by mean leaves $\dfrac{n - 1}{6}$. This finds $n$ fast.`,
      r`$\mathrm{Var}(X) = 2\,E(X)$ for this list. What is $n$?`,
      r`13`,
      [[r`7`, r`That is when the two are equal. Here the ratio is 2.`], [r`12`, r`That is $n - 1$. The question asks for $n$.`]],
      r`$\dfrac{n - 1}{6} = 2$.`
    ),
    step(
      r`$P(x) = \dfrac{2x}{n(n+1)}$ is not equally likely: big $x$ is more likely. Then $E(X) = \dfrac{2n+1}{3}$.`,
      r`$P(x) = \dfrac{x}{10}$ for $x = 1$ to 4. What is $E(X)$?`,
      r`3`,
      [[r`$\frac{5}{2}$`, r`That is for equal chances. Here 4 is more likely than 1.`], [r`10`, r`That is $1 + 2 + 3 + 4$. Multiply each $x$ by its chance.`]],
      r`$n = 4$. Or add $x \times \frac{x}{10}$.`
    )
  ),

  "cetpd-unknown-prob-from-mean": teaching(
    r`Two unknowns need two facts: total 1, and the mean or a link between chances.`,
    step(
      r`Two unknown chances need two equations. One is always total $= 1$. The other comes from the mean: value times chance, added.`,
      r`$X$ takes 0, 1, 2 with chances 0.1, $A$, $B$, and $E(X) = 1.3$. Which equation is from the mean?`,
      r`$A + 2B = 1.3$`,
      [[r`$A + B = 1.3$`, r`Each chance is multiplied by its value. $B$ goes with 2.`], [r`$0.1 + A + 2B = 1.3$`, r`The value with chance 0.1 is 0, so it adds nothing.`]],
      r`Multiply 0, 1 and 2 by their chances.`
    ),
    step(
      r`Now solve the pair. Take one equation from the other, and one letter drops out. With minus values of $X$, watch the signs.`,
      r`$A + B = 0.9$ and $A + 2B = 1.3$. What is $B$?`,
      r`0.4`,
      [[r`0.5`, r`That is $A$. The question asks $B$.`], [r`2.2`, r`You added the equations. Subtract to remove $A$.`]],
      r`Second minus first.`
    ),
    step(
      r`Sometimes a link is given, like $P(3) = 2P(1)$. Write $P(1) = a$ and $P(3) = 2a$, so only one letter is left.`,
      r`$P(1) = a$ and $P(3) = 2a$. What do $X = 1$ and $X = 3$ add to the mean?`,
      r`$7a$`,
      [[r`$3a$`, r`That adds the chances. Multiply each by its value.`], [r`$4a$`, r`The chance at 3 is $2a$, not $a$.`]],
      r`$1 \times a$ plus $3 \times 2a$.`
    ),
    step(
      r`If the chances depend on $p$, each one must be from 0 to 1. That gives the range of $p$. The smallest and largest mean come at the ends of this range.`,
      r`The chances are $p$, $1 - 2p$, $p$. Which values can $p$ take?`,
      r`$0 \leq p \leq \frac{1}{2}$`,
      [[r`$0 \leq p \leq 1$`, r`At $p = 1$ the middle chance is $-1$.`], [r`$p \geq \frac{1}{2}$`, r`Above $\frac{1}{2}$, the middle chance $1 - 2p$ goes below 0.`]],
      r`Check the middle one: $1 - 2p$ must not be below 0.`
    )
  ),

  "cetpd-standard-distribution-means": teaching(
    r`Wait for first success: $\frac{1}{p}$. Drawing without putting back: $\frac{nK}{N}$.`,
    step(
      r`Throw a die until a six comes. A six comes once in 6 throws on average, so the mean number of throws is 6. In general it is $\frac{1}{p}$, where $p$ is the chance of success in one try.`,
      r`A die is thrown until 5 or 6 comes. What is the mean number of throws?`,
      r`3`,
      [[r`$\frac{1}{3}$`, r`That is the chance of success. Turn it over.`], [r`6`, r`Two faces count as success here, not one.`]],
      r`First find the chance of 5 or 6.`
    ),
    step(
      r`Draw $n$ things from $N$, of which $K$ are the wanted kind. On average you get $\dfrac{nK}{N}$ of them: $n$ times the share.`,
      r`A bag has 10 balls, 4 of them red. 5 are drawn without putting back. Mean number of red?`,
      r`2`,
      [[r`0.4`, r`That is the share of red. Multiply by the 5 drawn.`], [r`4`, r`That is all the red balls. You draw only half of the bag.`]],
      r`$5 \times \frac{4}{10}$.`
    ),
    step(
      r`When the count is unknown, put it in $K$ and also in the total $N$, then solve.`,
      r`6 red and $N$ green balls. 2 are drawn, and the mean number of green is 1. What is $N$?`,
      r`6`,
      [[r`3`, r`The total is $6 + N$, not 6.`], [r`12`, r`Then the mean would be $\frac{4}{3}$.`]],
      r`$\dfrac{2N}{6 + N} = 1$.`
    ),
    step(
      r`Draw two numbers from 1 to $m$. $k$ is the larger when the other is below it, so $P(X = k) = \dfrac{k - 1}{^{m}C_2}$, where $^{m}C_2 = \dfrac{m(m - 1)}{2}$ counts the pairs. Then add $k$ times $P(X = k)$.`,
      r`Two numbers are drawn from 1, 2, 3, 4. $X$ is the larger. What is $E(X)$?`,
      r`$\frac{10}{3}$`,
      [[r`$\frac{5}{2}$`, r`That is the average of all four numbers. $X$ is the larger one.`], [r`3`, r`That takes 2, 3, 4 as equally likely. Bigger values come up more often.`]],
      r`There are 6 pairs. Write the larger number of each, then average.`
    )
  ),
};
