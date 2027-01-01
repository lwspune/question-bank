import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Binomial Distribution: Mean, Variance and Standard Deviation. */
export const TEACH: TeachSet = {
  "cetbd-mean-np": teaching(
    r`Mean of $B(n, p)$ is $np$: trials times the chance of success.`,
    step(
      r`The mean is the number of successes you get on average. Toss a fair coin 10 times: half the tosses give heads on average, so the mean is 5.`,
      r`A success has chance $\frac{1}{4}$. In 20 trials, what is the mean number of successes?`,
      r`5`,
      [[r`15`, r`That is the average number of failures.`], [r`$\frac{1}{4}$`, r`That is the chance in one trial. There are 20 trials.`]],
      r`Take one quarter of the 20 trials.`
    ),
    step(
      r`So for $X \sim B(n, p)$, the mean is $E(X) = np$. No table and no adding are needed.`,
      r`A fair die is thrown 30 times. What is the mean number of sixes?`,
      r`5`,
      [[r`$\frac{25}{6}$`, r`You also multiplied by $q$. The mean is only $np$.`], [r`$\frac{1}{6}$`, r`That is $p$. Multiply it by the number of throws.`]],
      r`Here $n = 30$ and $p = \frac{1}{6}$.`
    ),
    step(
      r`Often you must find $p$ first. Count the good results on one trial. $p$ must be the same on every trial, as when a card drawn is put back.`,
      r`A die is thrown 12 times. A success is a prime number. What is the mean?`,
      r`6`,
      [[r`4`, r`There are three primes on a die: 2, 3 and 5.`], [r`8`, r`1 is not a prime number, so only three faces count.`]],
      r`Count the primes from 1 to 6, then find $p$.`
    ),
    step(
      r`A question may give $P(X = r)$ as a formula. Read $n$ and $p$ from it: $n$ is on top of $C$, and $p$ has the power $r$.`,
      r`$P(X = r) = {}^{8}C_r (\frac{1}{4})^r (\frac{3}{4})^{8-r}$. What is the mean?`,
      r`2`,
      [[r`6`, r`You used $\frac{3}{4}$, which is $q$.`], [r`$\frac{1}{4}$`, r`That is $p$. The mean is $np$.`]],
      r`$n = 8$. Which number has the power $r$?`
    )
  ),

  "cetbd-variance-npq": teaching(
    r`Variance $= npq$. Standard deviation $= \sqrt{npq}$.`,
    step(
      r`Variance tells how much the count spreads. Each trial adds $pq$, so for $n$ trials it is $npq$. It is always less than the mean.`,
      r`$X \sim B(16, \frac{1}{2})$. What is the variance?`,
      r`4`,
      [[r`8`, r`8 is the mean. Multiply by $q$ also.`], [r`2`, r`2 is the square root of the variance.`]],
      r`Multiply 16, $\frac{1}{2}$ and $\frac{1}{2}$.`
    ),
    step(
      r`The standard deviation is the square root of the variance. Read which of the two is asked.`,
      r`A variable has variance 9. What is its standard deviation?`,
      r`3`,
      [[r`9`, r`That is the variance itself. Take the root.`], [r`81`, r`You squared. The standard deviation takes the root.`]],
      r`Which number times itself gives 9?`
    ),
    step(
      r`If the mean is given, first get $p$ from $np$. Then $q = 1 - p$, and multiply the mean by $q$.`,
      r`$X \sim B(10, p)$ and the mean is 4. What is the variance?`,
      r`2.4`,
      [[r`1.6`, r`You multiplied the mean by $p$. Use $q$.`], [r`4`, r`4 is the mean. Multiply it by $q$.`]],
      r`$p = \frac{4}{10}$, so $q = 0.6$.`
    ),
    step(
      r`A table with rows $q^3, 3q^2p, 3qp^2, p^3$ is just $B(3, p)$. Spot it, and use $npq$ without any adding.`,
      r`$X = 0, 1, 2$ have chances $q^2, 2qp, p^2$. What is the variance?`,
      r`$2pq$`,
      [[r`$2p$`, r`That is the mean.`], [r`$3pq$`, r`The table stops at 2, so there are 2 trials.`]],
      r`Find $n$ from the largest value of $X$.`
    )
  ),

  "cetbd-recover-n-p": teaching(
    r`Variance divided by mean is $q$. Then $p = 1 - q$ and $n = \dfrac{\text{mean}}{p}$.`,
    step(
      r`The mean is $np$ and the variance is $npq$. Divide the variance by the mean: $np$ cancels and only $q$ is left.`,
      r`The mean is 6 and the variance is 4. What is $q$?`,
      r`$\frac{2}{3}$`,
      [[r`$\frac{1}{3}$`, r`That is $p$. The division gives $q$.`], [r`$\frac{3}{2}$`, r`Divide the variance by the mean, not the other way.`]],
      r`Put 4 on top and 6 below.`
    ),
    step(
      r`Next, $p = 1 - q$. Then since $np$ is the mean, $n$ is the mean divided by $p$.`,
      r`The mean is 4 and the variance is 3. What is $n$?`,
      r`16`,
      [[r`$\frac{16}{3}$`, r`You divided the mean by $q$. Divide it by $p$.`], [r`1`, r`You multiplied 4 by $p$. Divide instead.`]],
      r`First $q = \frac{3}{4}$, so $p = \frac{1}{4}$.`
    ),
    step(
      r`With $n$ and $p$ you can find any chance. No success is $q^n$, and at least one is $1 - q^n$.`,
      r`The mean is 2 and the variance is 1. What is $P(X \ge 1)$?`,
      r`$\frac{15}{16}$`,
      [[r`$\frac{1}{16}$`, r`That is no success at all. Take it from 1.`], [r`$\frac{1}{2}$`, r`That is the chance in one trial. Find $n$ too.`]],
      r`$q = \frac{1}{2}$ and $n = 4$.`
    ),
    step(
      r`For "at most 2", add the terms for 0, 1 and 2. When $p = \frac{1}{2}$ this is $\dfrac{{}^{n}C_0 + {}^{n}C_1 + {}^{n}C_2}{2^n}$.`,
      r`The mean is 3 and the variance is $\frac{3}{2}$. What is $P(X \le 2)$?`,
      r`$\frac{11}{32}$`,
      [[r`$\frac{15}{64}$`, r`That is $X = 2$ only. Add 0 and 1.`], [r`$\frac{7}{64}$`, r`That stops at $X = 1$. Include 2.`]],
      r`Here $q = \frac{1}{2}$ and $n = 6$.`
    )
  ),

  "cetbd-sum-mean-variance": teaching(
    r`Mean $+$ variance $= np(2 - p)$. Solve for $p$, and drop a value above 1 or below 0.`,
    step(
      r`Some questions give only the mean and variance added: $np + npq$. Take out $np$ to get $np(1 + q)$.`,
      r`$n = 10$ and $p = \frac{1}{2}$. What is mean plus variance?`,
      r`7.5`,
      [[r`5`, r`That is the mean alone. Add the variance.`], [r`2.5`, r`That is the variance alone. Add the mean.`]],
      r`The mean is 5. Find $npq$ and add.`
    ),
    step(
      r`Now put $q = 1 - p$, so only $p$ is unknown. Do this inside the bracket $1 + q$ as well.`,
      r`Mean plus variance is 1.8 for 5 trials. Which equation is right?`,
      r`$5p(2 - p) = 1.8$`,
      [[r`$5p(1 + p) = 1.8$`, r`$q$ is $1 - p$, so $1 + q$ is not $1 + p$.`], [r`$5p(1 - p) = 1.8$`, r`That is the variance alone.`]],
      r`Write $5p(1 + q)$ and replace $q$.`
    ),
    step(
      r`This gives a quadratic with two roots. A chance must lie from 0 to 1, so drop the other root.`,
      r`$p(2 - p) = \frac{3}{4}$. What is $p$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{3}{2}$`, r`It solves the equation, but a chance cannot be more than 1.`], [r`$\frac{3}{4}$`, r`$p(2 - p)$ is $\frac{3}{4}$, not $p$ itself.`]],
      r`Solve $4p^2 - 8p + 3 = 0$.`
    ),
    step(
      r`Finally, answer what is asked. It may be $p$, $q$, the mean or the variance.`,
      r`8 trials, mean plus variance is 6, and $p = \frac{1}{2}$. What is the variance?`,
      r`2`,
      [[r`4`, r`4 is the mean.`], [r`$\frac{1}{2}$`, r`That is $p$. Now find $npq$.`]],
      r`Multiply 8, $p$ and $q$.`
    )
  ),
};
