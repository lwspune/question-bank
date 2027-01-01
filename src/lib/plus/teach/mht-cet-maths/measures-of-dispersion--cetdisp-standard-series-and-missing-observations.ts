import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Measures of Dispersion: Standard Series and Missing Observations. */
export const TEACH: TeachSet = {
  "cetdisp-variance-of-first-n-naturals": teaching(
    r`Variance of 1 to $n$ is $\frac{n^2 - 1}{12}$. Evens are 4 times that.`,
    step(
      r`For the natural numbers 1, 2, 3 up to $n$, the variance is $\frac{n^2 - 1}{12}$. For 1, 2, 3 that is $\frac{8}{12}$.`,
      r`What is the variance of 1, 2, 3, 4, 5?`,
      r`2`,
      [[r`3`, r`3 is the mean. The question asks for the variance.`], [r`$\dfrac{25}{12}$`, r`The top is $n^2 - 1$, not $n^2$.`]],
      r`$n = 5$.`
    ),
    step(
      r`For the first $2n$ numbers, put $2n$ where $n$ was. Square the whole of $2n$.`,
      r`What is the variance of the first $2n$ natural numbers?`,
      r`$\dfrac{4n^2 - 1}{12}$`,
      [[r`$\dfrac{2n^2 - 1}{12}$`, r`$(2n)^2$ squares the 2 too.`], [r`$\dfrac{n^2 - 1}{6}$`, r`You doubled the answer for $n$. Put $2n$ into the formula instead.`]],
      r`$\frac{(2n)^2 - 1}{12}$.`
    ),
    step(
      r`The even numbers 2, 4, 6 are the naturals doubled. Doubling every value makes the variance 4 times bigger.`,
      r`What is the variance of 2, 4, 6, 8, 10?`,
      r`8`,
      [[r`4`, r`You doubled the variance. It takes the square of 2.`], [r`2`, r`That is for 1 to 5. These are twice as big.`]],
      r`Find it for 1 to 5, then multiply by 4.`
    ),
    step(
      r`For any other set, like some primes, use the usual way: mean of the squares minus the square of the mean.`,
      r`What is the variance of 3, 5, 10?`,
      r`$\dfrac{26}{3}$`,
      [[r`$\dfrac{134}{3}$`, r`That is the mean of the squares. Take away the square of the mean.`], [r`13`, r`You divided by 2. Divide by the number of values, 3.`]],
      r`Mean 6. The squares add to 134.`
    )
  ),

  "cetdisp-two-missing-observations": teaching(
    r`Mean gives $x + y$. Variance gives $x^2 + y^2$. Then $2xy = (x+y)^2 - (x^2+y^2)$.`,
    step(
      r`Two values are unknown. The total of all values is the mean times how many there are. Take away the ones you know. What is left is $x + y$.`,
      r`Five values have mean 6. Three are 5, 6, 7 and the others are $x$ and $y$. What is $x + y$?`,
      r`12`,
      [[r`18`, r`That is the total of the known ones. Take it from the whole total.`], [r`30`, r`That is the total of all five. Take away the known ones.`]],
      r`All five add to $5 \times 6$.`
    ),
    step(
      r`The variance gives the squares. $\sum x^2$ means all the squares added up. It equals $n(\sigma^2 + \bar{x}^2)$: $n$ values, variance $\sigma^2$, mean $\bar{x}$. Take away the known squares, and $x^2 + y^2$ is left.`,
      r`Same five values (mean 6, three of them 5, 6, 7). The variance is 2. What is $x^2 + y^2$?`,
      r`80`,
      [[r`190`, r`That is the sum of all five squares. Take away the known ones.`], [r`172`, r`Take away the squares of 5, 6 and 7, not the numbers.`]],
      r`All squares: $5 \times (2 + 36)$. The known squares are 25, 36, 49.`
    ),
    step(
      r`$(x+y)^2 = x^2 + y^2 + 2xy$. So $2xy = (x+y)^2 - (x^2 + y^2)$. If $x + y = 8$ and $x^2 + y^2 = 34$, then $2xy = 30$.`,
      r`$x + y = 12$ and $x^2 + y^2 = 80$. What is $xy$?`,
      r`32`,
      [[r`64`, r`That is $2xy$. Halve it.`], [r`112`, r`Take the sum of squares away, do not add it.`]],
      r`$144 - 80 = 2xy$.`
    ),
    step(
      r`To finish, write the quadratic with roots $x$ and $y$: $t^2 - (x+y)t + xy = 0$. For 3 and 5 it is $t^2 - 8t + 15 = 0$.`,
      r`$x + y = 12$ and $xy = 32$. Which equation has $x$ and $y$ as roots?`,
      r`$t^2 - 12t + 32 = 0$`,
      [[r`$t^2 + 12t + 32 = 0$`, r`The middle term carries a minus.`], [r`$t^2 - 32t + 12 = 0$`, r`The sum goes with $t$ and the product stands alone.`]],
      r`Put the sum with $t$ and the product at the end.`
    )
  ),

  "cetdisp-one-unknown-from-a-given-variance": teaching(
    r`The mean also holds $k$. Write both with $k$, put them in the variance formula, and solve.`,
    step(
      r`One value is $k$. Then the mean has $k$ in it too. For $-1$, 0, 1 and $k$, the mean is $\frac{k}{4}$.`,
      r`What is the mean of 1, 2, 3 and $k$?`,
      r`$\dfrac{6 + k}{4}$`,
      [[r`$\dfrac{6 + k}{3}$`, r`There are four values, counting $k$.`], [r`$\dfrac{6}{4} + k$`, r`$k$ is part of the total, so it is divided too.`]],
      r`Add all four, then divide by 4.`
    ),
    step(
      r`Then variance is still the mean of squares minus the square of the mean, both written with $k$.`,
      r`What is the variance of 0 and $k$?`,
      r`$\dfrac{k^2}{4}$`,
      [[r`$\dfrac{k^2}{2}$`, r`You forgot to take away the square of the mean.`], [r`$\dfrac{k^2}{2} - \dfrac{k}{2}$`, r`Square the mean before you take it away.`]],
      r`Mean $\frac{k}{2}$. Mean of squares $\frac{k^2}{2}$.`
    ),
    step(
      r`Put the variance equal to the given number and solve. The condition on $k$ picks the root.`,
      r`$-1$, 1 and $k$ have variance $\frac{8}{3}$ and $k > 0$. What is $k$?`,
      r`3`,
      [[r`$\sqrt{6}$`, r`You forgot the mean. It is $\frac{k}{3}$, not 0.`], [r`9`, r`That is $k^2$. Take the root.`]],
      r`$\frac{2 + k^2}{3} - \frac{k^2}{9} = \frac{8}{3}$.`
    ),
    step(
      r`If the mean is given, first find the missing value from the total. Then find each gap from the mean. The average of the squared gaps is the variance. Its root is the SD.`,
      r`2, 4, 6 and a missing value have mean 5. What is the variance?`,
      r`5`,
      [[r`20`, r`That is the sum of the squared gaps. Divide by 4.`], [r`$\sqrt{5}$`, r`That is the standard deviation, not the variance.`]],
      r`The missing value is 8. Gaps from 5: $-3$, $-1$, 1, 3.`
    )
  ),
};
