import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

const bar = (x: number, h: number) => [
  { kind: "polygon", points: [[x - 0.35, 0], [x + 0.35, 0], [x + 0.35, h], [x - 0.35, h]] },
  { kind: "label", at: [x, -0.6], text: String(x) },
];

/** MHT-CET Maths, Binomial Distribution: Parameter Estimation and the Probability Ratio. */
export const TEACH: TeachSet = {
  "cetbd-binomial-recall": teaching(
    r`$P(X = r) = {}^{n}C_r\,p^r q^{n-r}$, mean $np$, variance $npq$.`,
    step(
      r`$X \sim B(n, p)$ means $n$ tries, each a success with chance $p$. $X$ counts the successes, and $q = 1 - p$ is the chance of failure. Then $P(X = r) = {}^{n}C_r\,p^r q^{n-r}$. Here $ {}^{n}C_r$ counts which $r$ tries succeed: $ {}^{n}C_0 = 1$, $ {}^{n}C_1 = n$, $ {}^{n}C_2 = \dfrac{n(n - 1)}{2}$.`,
      r`$X \sim B(4, \frac{1}{2})$. What is $P(X = 1)$?`,
      r`$\frac{1}{4}$`,
      [[r`$\frac{1}{16}$`, r`You left out $ {}^{4}C_1 = 4$.`], [r`$\frac{3}{8}$`, r`That is $P(X = 2)$.`]],
      r`Count the places for the one success. Then multiply by the chance of one such order.`
    ),
    step(
      r`The mean $E(X)$, the average count, is $np$. The variance $\mathrm{Var}(X)$, the spread, is $npq$. With $n$ and $p$ known, "at most one" is $P(0) + P(1)$.`,
      r`$n = 6$ and $p = \frac{1}{2}$. What is $P(X \le 1)$?`,
      r`$\frac{7}{64}$`,
      [[r`$\frac{1}{64}$`, r`That is $P(0)$ only. Add $P(1)$.`], [r`$\frac{6}{64}$`, r`That is $P(1)$ only. Add $P(0)$.`]],
      r`Count the ways for no success and for one success. Each way has chance $\frac{1}{64}$.`
    ),
    step(
      r`If the sum and product of mean and variance are given, find the two numbers. The bigger one is the mean, as $npq$ is less than $np$.`,
      r`Mean $+$ variance is 5 and mean $\times$ variance is 6. What is the mean?`,
      r`3`,
      [[r`2`, r`That is the variance. The mean is the bigger one.`], [r`6`, r`6 is the product of the two.`]],
      r`Which two numbers add to 5 and multiply to 6?`
    ),
    step(
      r`Then $q = \dfrac{\text{variance}}{\text{mean}}$, $p = 1 - q$ and $n = \dfrac{\text{mean}}{p}$. $q^n$ is the chance of no success, so $P(X > 0) = 1 - q^n$.`,
      r`The mean is 3 and the variance is 2. What is $P(X > 0)$?`,
      r`$1 - (\frac{2}{3})^9$`,
      [[r`$(\frac{2}{3})^9$`, r`That is no success at all. Take it from 1.`], [r`$1 - (\frac{1}{3})^9$`, r`You used $p$. No success needs $q$.`]],
      r`Find $q$ first, then $p$, then $n$. No success at all has chance $q^n$.`
    )
  ),

  "cetbd-successive-term-ratio": teaching(
    r`$\dfrac{P(X = k)}{P(X = k - 1)} = \dfrac{n - k + 1}{k} \cdot \dfrac{p}{q}$.`,
    step(
      r`Divide one chance by the one just before it, such as $P(X = 2)$ by $P(X = 1)$. Write both in full, and most $p$'s and $q$'s cancel.`,
      r`In $\dfrac{P(X = 3)}{P(X = 2)}$, what is left of $p$ and $q$?`,
      r`$\frac{p}{q}$`,
      [[r`$\frac{q}{p}$`, r`The top has more successes, so $p$ stays on top.`], [r`$\frac{p^2}{q^2}$`, r`The top has just one more success than the bottom.`]],
      r`Write $\dfrac{p^3 q^{n-3}}{p^2 q^{n-2}}$ and cancel.`
    ),
    step(
      r`The numbers of ways also cancel neatly: $\dfrac{{}^{n}C_k}{{}^{n}C_{k-1}} = \dfrac{n - k + 1}{k}$. For $n = 6$, $k = 2$ it is $\frac{15}{6} = \frac{5}{2}$.`,
      r`What is $\dfrac{{}^{8}C_3}{{}^{8}C_2}$?`,
      r`2`,
      [[r`$\frac{5}{3}$`, r`The top is $n - k + 1$, not $n - k$.`], [r`$\frac{3}{2}$`, r`The bottom is $k$, not $k + 1$.`]],
      r`Put $n = 8$ and $k = 3$ into $\dfrac{n - k + 1}{k}$.`
    ),
    step(
      r`So the whole ratio is the ways part times $\frac{p}{q}$.`,
      r`$n = 5$, $p = \frac{1}{3}$. What is $\dfrac{P(X = 2)}{P(X = 1)}$?`,
      r`1`,
      [[r`2`, r`That is the ways part only. Multiply by $\frac{p}{q}$.`], [r`4`, r`You used $\frac{q}{p}$. It is $\frac{p}{q}$.`]],
      r`First find $\dfrac{n - k + 1}{k}$ with $k = 2$. Then find $q$ and multiply by $\frac{p}{q}$.`
    ),
    step(
      r`To check a formula from a list, put $k = 1$. $P(1)$ divided by $P(0)$ is $n \cdot \frac{p}{q}$, so the part before $\frac{p}{q}$ must give $n$.`,
      r`Which part gives $n$ when $k = 1$?`,
      r`$\dfrac{n + 1}{k} - 1$`,
      [[r`$\dfrac{n + 1}{k}$`, r`At $k = 1$ this gives $n + 1$.`], [r`$\dfrac{n}{k} - 1$`, r`At $k = 1$ this gives $n - 1$.`]],
      r`Put 1 in place of $k$ in each.`
    )
  ),

  "cetbd-find-p-from-condition": teaching(
    r`Write both chances in full, cancel, get a link between $p$ and $q$, then use $q = 1 - p$.`,
    step(
      r`A question may link two chances, like $5P(X = 0) = P(X = 1)$. First write each one with the formula.`,
      r`$n = 4$. What is $P(X = 1)$?`,
      r`$4pq^3$`,
      [[r`$4p^3q$`, r`One success means $p$ once and $q$ three times.`], [r`$pq^3$`, r`There are 4 places for the one success.`]],
      r`$ {}^{4}C_1$, then $p$ for the success and $q$ for each failure.`
    ),
    step(
      r`Then cancel the same $p$'s and $q$'s from both sides. From $4pq^3 = 6p^2q^2$ only $2q = 3p$ is left.`,
      r`$n = 4$ and $2P(X = 0) = P(X = 1)$. What is left?`,
      r`$q = 2p$`,
      [[r`$p = 2q$`, r`The $q$ stays on the side that had $q^4$.`], [r`$q = 4p$`, r`You left out the 2 on the left side.`]],
      r`Write $2q^4 = 4pq^3$ and cancel $q^3$.`
    ),
    step(
      r`Now put $q = 1 - p$, so there is one unknown.`,
      r`$2q = 3p$. What is $p$?`,
      r`$\frac{2}{5}$`,
      [[r`$\frac{3}{5}$`, r`That is $q$.`], [r`$\frac{2}{3}$`, r`That is $p$ divided by $q$, not $p$.`]],
      r`$2(1 - p) = 3p$.`
    ),
    step(
      r`If the two chances are two successes apart, like $P(X = 4)$ and $P(X = 2)$, squares are left after cancelling. Take the square root, using the plus value. Then check what is asked: $p$, $q$ or $npq$.`,
      r`$4p^2 = q^2$. What is $p$?`,
      r`$\frac{1}{3}$`,
      [[r`$\frac{1}{5}$`, r`Take the root first: $2p = q$, not $4p = q$.`], [r`$\frac{2}{3}$`, r`That is $q$.`]],
      r`Take the square root of both sides first. Then use $q = 1 - p$.`
    )
  ),

  "cetbd-p-from-given-probabilities": teaching(
    r`Two chances given: divide them. One given: read it as powers of $p$ and $q$.`,
    step(
      r`With $n = 5$, $P(X = 1) = 0.4096$ and $P(X = 2) = 0.2048$. Divide the first by the second. This is 2, and also $\dfrac{5q}{10p}$.`,
      r`$\dfrac{5q}{10p} = 2$ gives`,
      r`$q = 4p$`,
      [[r`$p = 4q$`, r`$q$ is on top, so $q$ is the bigger one.`], [r`$q = p$`, r`Then the left side would be $\frac{1}{2}$, not 2.`]],
      r`Multiply both sides by $10p$.`
    ),
    step(
      r`Then use $p + q = 1$ to find $p$.`,
      r`$q = 4p$. What is $p$?`,
      r`$\frac{1}{5}$`,
      [[r`$\frac{1}{4}$`, r`$p + 4p = 1$, so there are 5 parts.`], [r`$\frac{4}{5}$`, r`That is $q$.`]],
      r`Put $4p$ in place of $q$ in $p + q = 1$.`
    ),
    step(
      r`The question asks for a new chance, not the ones given. Put $p$ and $q$ into the formula again.`,
      r`$n = 3$, $p = \frac{1}{5}$. What is $P(X = 2)$?`,
      r`$\frac{12}{125}$`,
      [[r`$\frac{48}{125}$`, r`That is $P(X = 1)$. $p$ needs the power 2.`], [r`$\frac{4}{125}$`, r`You left out $ {}^{3}C_2 = 3$.`]],
      r`There are two successes and one failure. Count the places for them too.`
    ),
    step(
      r`If only one chance is given as a fraction, try simple values of $p$. A bottom number like 64, a power of 4, hints at $\frac{1}{4}$ or $\frac{3}{4}$.`,
      r`$n = 4$ and $P(X = 3) = \frac{3}{64}$. Which $p$ fits?`,
      r`$\frac{1}{4}$`,
      [[r`$\frac{3}{4}$`, r`That gives $P(X = 3) = \frac{27}{64}$.`], [r`$\frac{1}{2}$`, r`That gives $P(X = 3) = \frac{1}{4}$.`]],
      r`Test each one in $4p^3q$.`
    )
  ),

  "cetbd-combination-identity": teaching(
    r`$ {}^{n}C_a = {}^{n}C_b$ with $a \ne b$ means $n = a + b$. All the $ {}^{n}C_r$ add to $2^n$.`,
    step(
      r`Choosing 2 things to take is the same as choosing the other $n - 2$ to leave. So $ {}^{n}C_a = {}^{n}C_b$, with $a \ne b$, means $a + b = n$.`,
      r`$ {}^{n}C_3 = {}^{n}C_5$. What is $n$?`,
      r`8`,
      [[r`2`, r`You took the difference. Add the two numbers.`], [r`15`, r`You multiplied. Add the two numbers.`]],
      r`Taking 3 leaves $n - 3$ behind. Match that with the other number.`
    ),
    step(
      r`For a fair coin every chance is $ {}^{n}C_r$ over $2^n$. So equal chances mean equal $ {}^{n}C_r$.`,
      r`Fair coin, $P(4 \text{ tails}) = P(6 \text{ tails})$. What is $P(2 \text{ tails})$?`,
      r`$\frac{45}{2^{10}}$`,
      [[r`$\frac{1}{2^{10}}$`, r`You left out $ {}^{10}C_2$.`], [r`$\frac{10}{2^{10}}$`, r`10 is $ {}^{10}C_1$. You need $ {}^{10}C_2$.`]],
      r`Use the two equal chances to find $n$. Then count the ways to get 2 tails.`
    ),
    step(
      r`All chances add to 1, and all the $ {}^{n}C_r$ add to $2^n$. So if $P(X = r) = {}^{n}C_r \times k$, then $k \times 2^n = 1$.`,
      r`$P(X = r) = \dfrac{{}^{n}C_r}{64}$. What is $n$?`,
      r`6`,
      [[r`32`, r`$2^n$ is 64, not $2n$.`], [r`64`, r`64 is $2^n$. Find the power.`]],
      r`How many 2s multiply to make 64?`
    ),
    step(
      r`Now any chance can be found. "At most" means add from 0 upwards.`,
      r`$P(X = r) = \dfrac{{}^{6}C_r}{64}$. What is $P(X \le 1)$?`,
      r`$\frac{7}{64}$`,
      [[r`$\frac{6}{64}$`, r`You left out $X = 0$.`], [r`$\frac{1}{64}$`, r`That is $X = 0$ only.`]],
      r`Which values of $X$ are 1 or less? Add their chances.`
    )
  ),

  "cetbd-most-probable-value": teaching(
    r`Fair coin: the most likely count is the middle, $\frac{n}{2}$. For odd $n$, the two middle values.`,
    step(
      r`For a fair coin, $P(X = r)$ is $ {}^{n}C_r$ over $2^n$. So it is biggest where $ {}^{n}C_r$ is biggest. For 4 tosses: 1, 4, 6, 4, 1.`,
      r`A fair coin is tossed 8 times. Which number of heads is most likely?`,
      r`4`,
      [[r`8`, r`All heads can happen in only one way.`], [r`5`, r`$ {}^{8}C_5 = 56$, but one count has 70 ways.`]],
      r`Heads can be 0 to 8. Where was the tallest bar for 4 tosses?`,
      { title: "Ways to get each number of heads in 4 tosses", items: [1, 4, 6, 4, 1].flatMap((h, x) => bar(x, h)) }
    ),
    step(
      r`When $n$ is odd there is no single middle. For 5 tosses the ways are 1, 5, 10, 10, 5, 1: two values tie.`,
      r`A fair coin is tossed 99 times. Which number of heads is most likely?`,
      r`49 and 50 both`,
      [[r`50 only`, r`49 has exactly the same chance as 50.`], [r`50 and 51 both`, r`The middle of 0 to 99 lies a little lower.`]],
      r`Halve 99. Take the whole numbers on both sides.`
    ),
    step(
      r`For any $p$, look at the ratio $\dfrac{P(X = r)}{P(X = r - 1)}$. Above 1, the chances are still rising. Below 1, they are falling.`,
      r`$\dfrac{P(X = 3)}{P(X = 2)} = 0.5$. Which is more likely?`,
      r`$X = 2$`,
      [[r`$X = 3$`, r`A ratio below 1 means the top one is smaller.`], [r`Both the same`, r`That needs a ratio of exactly 1.`]],
      r`The ratio is the top chance divided by the bottom one. Is the top one bigger or smaller?`
    )
  ),
};
