import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Measures of Dispersion: Mean and Variance From Sums. */
export const TEACH: TeachSet = {
  "cetdisp-variance-from-sum-of-squares": teaching(
    r`Variance is the mean of the squares minus the square of the mean. Turn it round to get $\sum x^2$.`,
    step(
      r`Variance tells how spread out the numbers are. A quick way: the mean of the squares, take away the square of the mean. $\sum x^2$ means all the squares added. For 1 and 3: $\frac{10}{2} - 2^2 = 1$.`,
      r`For 2, 4, 6, 8 the mean is 5 and $\sum x^2 = 120$. What is the variance?`,
      r`5`,
      [[r`30`, r`That is the mean of the squares. Take away the square of the mean.`], [r`25`, r`That is the square of the mean. Take it away from the other part.`]],
      r`$\frac{120}{4} - 5^2$.`
    ),
    step(
      r`Turn the formula round. Since $\sigma^2 = \frac{\sum x^2}{n} - \bar{x}^2$, we get $\sum x^2 = n(\sigma^2 + \bar{x}^2)$. Here $\bar{x}$ is the mean and $\sigma$ is the standard deviation, so $\sigma^2$ is the variance.`,
      r`$n = 10$, mean $= 4$, standard deviation $= 3$. What is $\sum x^2$?`,
      r`250`,
      [[r`90`, r`You left out the square of the mean.`], [r`190`, r`The formula takes the square of the standard deviation.`]],
      r`$10 \times (9 + 16)$.`
    ),
    step(
      r`A variance of 0 means no spread: every number equals the mean. So each square equals $\bar{x}^2$, and $\sum x^2 = n\bar{x}^2$.`,
      r`Mean 3, variance 0, $\sum x^2 = 72$. What is $n$?`,
      r`8`,
      [[r`24`, r`You divided by the mean. Divide by its square.`], [r`12`, r`You divided by twice the mean. A square is not twice.`]],
      r`Each number is 3, so each square is 9.`
    ),
    step(
      r`The standard deviation is the root of the variance. So find the variance first, then take the root at the very end.`,
      r`$n = 10$, $\sum x = 60$, $\sum x^2 = 400$. What is the standard deviation?`,
      r`2`,
      [[r`4`, r`That is the variance. Take the root.`], [r`$\sqrt{40}$`, r`You forgot to take away the square of the mean.`]],
      r`Mean 6. Variance is $40 - 36$.`
    )
  ),

  "cetdisp-deviations-from-an-assumed-mean": teaching(
    r`With $d = x - a$: mean $= a + \frac{\sum d}{n}$ and variance $= \frac{\sum d^2}{n} - \left(\frac{\sum d}{n}\right)^2$.`,
    step(
      r`A question may give deviations $x - a$ from a guess $a$. The average deviation tells how far the real mean is from $a$. So $\bar{x} = a + \frac{\sum (x-a)}{n}$.`,
      r`50 numbers have $\sum (x - 30) = 100$. What is their mean?`,
      r`32`,
      [[r`2`, r`That is only the average deviation. Add the guess $a$.`], [r`130`, r`Divide the sum of deviations by 50 before you add it.`]],
      r`$30 + \frac{100}{50}$.`
    ),
    step(
      r`Moving every number by the same amount does not change the spread. So use the same variance formula on the deviations: mean of their squares minus the square of their mean.`,
      r`$n = 10$, $\sum (x - 5) = 20$, $\sum (x - 5)^2 = 90$. What is the variance?`,
      r`5`,
      [[r`9`, r`You did not take away the square of the mean deviation.`], [r`7`, r`Square the mean deviation before you take it away.`]],
      r`$\frac{90}{10} - \left(\frac{20}{10}\right)^2$.`
    ),
    step(
      r`For the standard deviation, take the root of that variance. The guess $a$ drops out at this point.`,
      r`$n = 20$, $\sum (x - 2) = 40$, $\sum (x - 2)^2 = 260$. What is the standard deviation?`,
      r`3`,
      [[r`9`, r`That is the variance. Take the root.`], [r`$\sqrt{13}$`, r`Take away the square of the mean deviation first.`]],
      r`$13 - 2^2$, then the root.`
    ),
    step(
      r`A special case: if the deviations add to 0, the average deviation is 0. Then nothing has to be taken away.`,
      r`$\sum (x - a) = 0$. What does that tell you about $a$?`,
      r`$a$ is the mean`,
      [[r`The variance is 0`, r`Deviations can cancel even when the numbers are spread out.`], [r`Every $x$ equals $a$`, r`Plus and minus deviations can add to 0 without each being 0.`]],
      r`Use $\bar{x} = a + \frac{\sum (x-a)}{n}$.`
    )
  ),

  "cetdisp-corrected-and-added-observations": teaching(
    r`Correct $\sum x$ and $\sum x^2$ first, then find the new mean, then the new variance.`,
    step(
      r`One value was written wrongly. First mend the total: take the wrong one out and put the right one in.`,
      r`10 values have mean 20. A value read as 15 was really 25. What is the new mean?`,
      r`21`,
      [[r`20`, r`The total has changed, so the mean changes too.`], [r`22.5`, r`You added 25 but did not take out the 15.`]],
      r`Old total 200. Take away 15, add 25.`
    ),
    step(
      r`The sum of squares changes by the squares. Take away the wrong square and add the right square.`,
      r`$\sum x^2 = 500$. A value read as 4 was really 6. What is the new $\sum x^2$?`,
      r`520`,
      [[r`502`, r`That adds the difference of the values. Use the squares.`], [r`504`, r`That squares the difference. Take one square away and add the other.`]],
      r`$500 - 16 + 36$.`
    ),
    step(
      r`Now use the new sums in the usual formula. The mean must be the new mean too, not the old one.`,
      r`After mending: $n = 5$, $\sum x = 20$, $\sum x^2 = 100$. What is the variance?`,
      r`4`,
      [[r`20`, r`You forgot to take away the square of the mean.`], [r`16`, r`Square the mean before you take it away.`]],
      r`Mean 4. Then $20 - 4^2$.`
    ),
    step(
      r`If new values join and the mean stays the same, they must average to that mean too.`,
      r`A set has mean 5. Three numbers join and the mean stays 5. Two are 4 and 7. What is the third?`,
      r`4`,
      [[r`5`, r`The other two do not average 5, so the third is not 5.`], [r`11`, r`That is the total of the two you know. The three must add to 15.`]],
      r`The three new numbers add to $3 \times 5$.`
    )
  ),

  "cetdisp-grouped-data-mean-and-sd": teaching(
    r`Use the middle of each class, weight by $f$, then $\frac{\sum fx^2}{N} - \bar{x}^2$.`,
    step(
      r`In a class like 10 to 20 we do not know each value, so we use the middle, 15. Multiply each middle by its frequency $f$, add, and divide by $N = \sum f$.`,
      r`Classes 0 to 10 and 10 to 20 have $f$ = 2 and 3. What is the mean?`,
      r`11`,
      [[r`10`, r`That averages the two middles. The frequencies are not equal.`], [r`16`, r`You used the upper ends. Use the middle of each class.`]],
      r`$\frac{2 \times 5 + 3 \times 15}{5}$.`
    ),
    step(
      r`For the variance, each square counts $f$ times: $\frac{\sum fx^2}{N}$, then take away $\bar{x}^2$.`,
      r`Values 2 and 6 have $f$ = 3 and 1. What is the variance?`,
      r`3`,
      [[r`4`, r`That treats each value once. Use the frequencies.`], [r`12`, r`That is the mean of the squares. Take away the square of the mean.`]],
      r`Mean is 3. The squares with $f$ add to $3 \times 4 + 36$.`
    ),
    step(
      r`Sometimes the frequencies hold an unknown $x$. Add them to get $N$ and solve. A frequency cannot be negative.`,
      r`Frequencies are $x + 1$, $x^2$ and 3, and $N = 10$. What is $x$?`,
      r`2`,
      [[r`$-3$`, r`Then $x + 1$ would be negative. Pick the other root.`], [r`6`, r`That is the total of the parts with $x$. Solve the equation.`]],
      r`$x^2 + x + 4 = 10$.`
    )
  ),
};
