import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

const RANGE_TABLE = "| $x$ | 1 | 2 | 3 | 4 | 5 |\n|---|---|---|---|---|\n| $P$ | 0.1 | 0.2 | 0.3 | 0.25 | 0.15 |";

/** MHT-CET Maths, Probability Distribution: Discrete Random Variables, PMF and CDF. */
export const TEACH: TeachSet = {
  "cetpd-rv-pmf-foundation": teaching(
    r`Each chance is from 0 to 1, and all of them add to 1.`,
    step(
      r`A random variable $X$ gives a number to each result. Toss two coins and let $X$ be the number of heads. Then $X$ can be 0, 1 or 2.`,
      r`Three coins are tossed, and $X$ is the number of heads. Which values can $X$ take?`,
      r`0, 1, 2, 3`,
      [[r`1, 2, 3`, r`All three coins can show tails. Then there are no heads.`], [r`0, 1, 2`, r`That was for two coins. Now there are three.`]],
      r`What is the fewest heads you can get, and the most?`
    ),
    step(
      r`A table of $X$ with its chances is called the probability mass function. Each chance is from 0 to 1, and all of them add to 1.`,
      r`Which list can be the chances of $X$?`,
      r`0.2, 0.3, 0.5`,
      [[r`0.4, 0.4, 0.4`, r`These add to more than 1.`], [r`0.6, 0.6, $-0.2$`, r`A chance is never below 0, even if the total is 1.`]],
      r`Check two things in each list: no minus, and the total is 1.`
    ),
    step(
      r`So one missing chance is easy to find: add the others and take the sum from 1.`,
      "The chances of $X$ are 0.1, 0.3, $p$ and 0.2. What is $p$?",
      r`0.4`,
      [[r`0.6`, r`That is the sum of the others. Take it from 1.`], [r`0.5`, r`You left out one of the chances.`]],
      r`First add 0.1, 0.3 and 0.2.`
    )
  ),

  "cetpd-constant-linear": teaching(
    r`Write every entry, add them all, put the sum equal to 1.`,
    step(
      r`When the chances have an unknown $k$, use the total. For $2k$, $3k$, $5k$ the sum is $10k = 1$, so $k = \frac{1}{10}$.`,
      r`The chances are $k$, $2k$, $4k$. What is $k$?`,
      r`$\frac{1}{7}$`,
      [[r`$\frac{1}{3}$`, r`You counted the entries. Add the numbers in front of $k$.`], [r`7`, r`$7k = 1$, so divide 1 by 7.`]],
      r`Add the numbers in front of $k$ first.`
    ),
    step(
      r`A plain number in the table is part of the total too. If one chance is 0.1 and the rest add to $6k$, write $0.1 + 6k = 1$.`,
      r`The chances are 0.2, $k$, $3k$. What is $k$?`,
      r`0.2`,
      [[r`0.25`, r`You left out the 0.2. It is part of the total.`], [r`0.3`, r`Take 0.2 away from 1, do not add it.`]],
      r`Start with $0.2 + 4k = 1$.`
    ),
    step(
      r`Some questions give a rule, like $kx$ for small $x$ and $k(5 - x)$ for big $x$. Write out each entry with its own rule, then add.`,
      r`$P = kx$ for $x = 1, 2$, and $P = k(5 - x)$ for $x = 3$. What is $k$?`,
      r`$\frac{1}{5}$`,
      [[r`$\frac{1}{6}$`, r`At $x = 3$ you used $kx$. Use the second rule there.`], [r`$\frac{1}{3}$`, r`The entries are not all $k$. Put each $x$ in its rule.`]],
      r`The three entries are $k$, $2k$ and then $k(5 - 3)$.`
    ),
    step(
      r`When you see something like $4P(1) = 5P(2)$, call both sides $t$. Here $P(1)$ means $P(X = 1)$. Then $P(1) = \frac{t}{4}$, $P(2) = \frac{t}{5}$. Add, and put 1.`,
      r`$X$ is 1 or 2, and $2P(X = 1) = 3P(X = 2)$. What is $P(X = 1)$?`,
      r`$\frac{3}{5}$`,
      [[r`$\frac{2}{5}$`, r`That is $P(X = 2)$. The one with the smaller number in front is bigger.`], [r`$\frac{1}{2}$`, r`The two chances are not equal.`]],
      r`$P(1) = \frac{t}{2}$ and $P(2) = \frac{t}{3}$.`
    )
  ),

  "cetpd-range-probability": teaching(
    r`Check each end: $<$ leaves it out, $\leq$ keeps it. For a long tail, use 1 minus the rest.`,
    step(
      "For a range, add the chances of the values inside it. The sign $<$ leaves the end out, and $\\leq$ keeps it.\n" + RANGE_TABLE,
      r`What is $P(2 \leq X < 4)$?`,
      r`0.5`,
      [[r`0.75`, r`You added 4 as well. The sign at 4 is $<$.`], [r`0.3`, r`You left out 2. The sign at 2 is $\leq$.`]],
      r`Which values are from 2 up to, but not including, 4?`
    ),
    step(
      r`When the range is long, count what is outside it and take that from 1: $P(X \geq a) = 1 - P(X < a)$.`,
      r`$P(X = 1) = 0.1$ and $X$ takes 1, 2, 3, 4, 5. What is $P(X \geq 2)$?`,
      r`0.9`,
      [[r`0.1`, r`That is the part outside. Take it from 1.`], [r`1`, r`$X = 1$ is not in $X \geq 2$, so its chance must go.`]],
      r`Only one value is outside.`
    ),
    step(
      "\"E or F\", written $E \\cup F$, takes every value that is in either one, and counts it once. Let E be \"$X$ is prime\" and F be \"$X < 4$\".\n" + RANGE_TABLE,
      r`What is $P(E \cup F)$?`,
      r`0.75`,
      [[r`1.25`, r`Some values are in both, and you counted them twice.`], [r`0.5`, r`That is only the values in both. "Or" takes all from either.`]],
      r`List the primes up to 5, and the values below 4. Write each value once. 1 is not a prime.`
    )
  ),

  "cetpd-constant-quadratic": teaching(
    r`Sum = 1 gives a quadratic in $k$. Keep the root that makes every chance from 0 to 1.`,
    step(
      r`If some chances have $k^2$, the total still equals 1. Keep $k$ and $k^2$ apart, and you get a quadratic.`,
      r`The chances are $k$, $2k$, $3k^2$. Which equation do they give?`,
      r`$3k^2 + 3k - 1 = 0$`,
      [[r`$6k - 1 = 0$`, r`$k^2$ is not $k$. They cannot be added.`], [r`$3k^2 + 3k = 0$`, r`The total of the chances is 1, not 0.`]],
      r`Add the three, then put equal to 1.`
    ),
    step(
      r`Factor it: $6k^2 + 5k - 1 = (6k - 1)(k + 1)$. So $k = \frac{1}{6}$ or $-1$. A chance cannot be minus, so $-1$ goes.`,
      r`Which $k$ is allowed for $10k^2 + 9k - 1 = 0$, when $k$ is one of the chances?`,
      r`$\frac{1}{10}$`,
      [[r`$-1$`, r`That solves it, but a chance cannot be below 0.`], [r`$\frac{1}{9}$`, r`That drops the $10k^2$ term.`]],
      r`Write it as two brackets, one of them is $(k + 1)$.`
    ),
    step(
      r`Now add only the entries asked for, and square where it says $k^2$.`,
      r`$P(1), \ldots, P(5)$ are $k$, $2k$, $k^2$, $2k$, $5k^2$, with $k = \frac{1}{6}$. What is $P(X > 2)$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{5}{6}$`, r`That includes $X = 2$. The sign is $>$.`], [r`$\frac{4}{3}$`, r`You used $k$ where it says $k^2$. A chance cannot be more than 1.`]],
      r`Add $k^2 + 2k + 5k^2$.`
    ),
    step(
      r`With options for $k$, or a higher power like $k^3$, you can test: put $k$ in every entry. Each one must be from 0 to 1, and they must add to 1.`,
      r`One entry is $5k - 1$. Which $k$ is not allowed?`,
      r`$\frac{1}{10}$`,
      [[r`$\frac{1}{3}$`, r`It gives $\frac{2}{3}$, which is a fine chance.`], [r`$\frac{2}{5}$`, r`It gives 1, and a chance of 1 is allowed.`]],
      r`Work out $5k - 1$ for each and look for a minus.`
    )
  ),

  "cetpd-constant-exponential": teaching(
    r`Write every term from the first $x$ to the last. $r^0 = 1$.`,
    step(
      r`For $P = k \cdot 3^x$ with $x = 0, 1, 2$, the entries are $k$, $3k$, $9k$. Their sum $13k$ is 1.`,
      r`$P = k \cdot 2^x$ for $x = 0, 1, 2, 3$. What is $k$?`,
      r`$\frac{1}{15}$`,
      [[r`$\frac{1}{14}$`, r`At $x = 0$ the term is $k$, because $2^0 = 1$.`], [r`$\frac{1}{7}$`, r`You stopped at $x = 2$. There is one more term.`]],
      r`There are four terms. The first is $k \times 2^0$.`
    ),
    step(
      r`For a long list there is a short way: $1 + r + \ldots + r^n = \dfrac{r^{n+1} - 1}{r - 1}$. The list ends, so use this, not $\frac{1}{1 - r}$.`,
      r`What is $1 + 3 + 9 + 27$ by this rule?`,
      r`40`,
      [[r`80`, r`Divide by $r - 1$, which is 2 here.`], [r`13`, r`Here the last power is $3^3$, so $n + 1$ is 4.`]],
      r`$r = 3$ and $n = 3$.`
    ),
    step(
      r`Once $k$ is known, add the terms the question asks for. If your value is not among the options, "none of these" can be right.`,
      r`$P = \dfrac{2^x}{31}$ for $x = 0$ to 4. What is $P(X \geq 3)$?`,
      r`$\frac{24}{31}$`,
      [[r`$\frac{16}{31}$`, r`You took only $x = 4$. $x = 3$ counts too.`], [r`$\frac{7}{31}$`, r`That is the part below 3.`]],
      r`Add $2^3$ and $2^4$, over 31.`
    )
  ),

  "cetpd-constant-agp-series": teaching(
    r`$1 + 2r + 3r^2 + \ldots = \dfrac{1}{(1 - r)^2}$ for $0 < r < 1$, so $k = (1 - r)^2$.`,
    step(
      r`$P(X = x) = k(x + 1)r^x$ for $x = 0, 1, 2, \ldots$ never ends. The entries are $k$, $2kr$, $3kr^2$ and so on.`,
      r`For $k(x + 1)\left(\frac{1}{2}\right)^x$, what is $P(X = 2)$?`,
      r`$\frac{3k}{4}$`,
      [[r`$\frac{k}{4}$`, r`You left out the $(x + 1)$ part.`], [r`$\frac{3k}{2}$`, r`The power is 2, so square the $\frac{1}{2}$.`]],
      r`Put $x = 2$ in both places.`
    ),
    step(
      r`Let $S = 1 + 2r + 3r^2 + \ldots$. Then $S - rS = 1 + r + r^2 + \ldots = \frac{1}{1 - r}$. So $S = \dfrac{1}{(1 - r)^2}$, when $0 < r < 1$.`,
      r`What is $S$ when $r = \frac{1}{3}$?`,
      r`$\frac{9}{4}$`,
      [[r`$\frac{3}{2}$`, r`That is $1 + r + r^2 + \ldots$, without the 2, 3 in front.`], [r`$\frac{4}{9}$`, r`That is $(1 - r)^2$. $S$ is 1 over it.`]],
      r`First find $1 - r$, square it, then turn it over.`
    ),
    step(
      r`The total is $kS = 1$. So $k = \dfrac{1}{S} = (1 - r)^2$.`,
      r`For $k(x + 1)\left(\frac{1}{4}\right)^x$, what is $k$?`,
      r`$\frac{9}{16}$`,
      [[r`$\frac{3}{4}$`, r`Square $1 - r$.`], [r`$\frac{16}{9}$`, r`That is $S$. $k$ is 1 over $S$.`]],
      r`$1 - r$ is $\frac{3}{4}$ here.`
    ),
    step(
      r`Now put the asked $x$ into $k(x + 1)r^x$. At $x = 0$ this is just $k$.`,
      r`$r = \frac{1}{3}$ and $k = \frac{4}{9}$. What is $P(X = 1)$?`,
      r`$\frac{8}{27}$`,
      [[r`$\frac{4}{27}$`, r`You left out $x + 1$, which is 2 here.`], [r`$\frac{4}{9}$`, r`That is $P(X = 0)$.`]],
      r`$\frac{4}{9} \times 2 \times \frac{1}{3}$.`
    )
  ),

  "cetpd-construct-distribution": teaching(
    r`List the values of $X$, find each chance from the experiment, and check the total is 1.`,
    step(
      r`To build the table, list the values of $X$ and count the results for each. With two coins: TT, then HT and TH, then HH. So $\frac{1}{4}$, $\frac{1}{2}$, $\frac{1}{4}$.`,
      r`Three coins are tossed. What is the chance of exactly one head?`,
      r`$\frac{3}{8}$`,
      [[r`$\frac{1}{4}$`, r`The four values of $X$ are not equally likely.`], [r`$\frac{1}{8}$`, r`The head can be on any of the three coins.`]],
      r`There are 8 results. List those with one H.`
    ),
    step(
      r`Things taken without putting back: count the ways to choose. $^{n}C_1 = n$ and $^{n}C_2 = \frac{n(n - 1)}{2}$ count the ways to pick 1 or 2 out of $n$. Pick 2 from 8 batteries, 3 of them bad. Both bad: $\dfrac{^{3}C_2}{^{8}C_2} = \dfrac{3}{28}$. One bad and one good: $\dfrac{^{3}C_1 \times {}^{5}C_1}{^{8}C_2} = \dfrac{15}{28}$.`,
      r`6 batteries, 2 of them bad. Two are picked. What is the chance that none is bad?`,
      r`$\frac{2}{5}$`,
      [[r`$\frac{4}{9}$`, r`That puts the first battery back.`], [r`$\frac{2}{3}$`, r`That is the chance for the first pick only.`]],
      r`Choose 2 of the 4 good ones, over all ways to choose 2 of 6.`
    ),
    step(
      r`With putting back, or with repeated throws, the chance stays the same each time. "Exactly one" in two tries has two orders: $2p(1 - p)$, where $p$ is the chance in one try.`,
      r`A die is thrown twice, $X$ is the number of sixes. What is $P(X = 1)$?`,
      r`$\frac{5}{18}$`,
      [[r`$\frac{5}{36}$`, r`That is one order only. The six can come first or second.`], [r`$\frac{1}{3}$`, r`The other throw must not be a six.`]],
      r`$p = \frac{1}{6}$.`
    ),
    step(
      r`"Toss until a head, or 4 tails": with $X$ the number of tosses, $X = 4$ takes both TTTH and TTTT, as you stop there either way.`,
      r`A coin is tossed until a head comes, or 3 tails come. What is $P(X = 3)$, where $X$ is the number of tosses?`,
      r`$\frac{1}{4}$`,
      [[r`$\frac{1}{8}$`, r`That is TTH only. You also stop at TTT.`], [r`$\frac{1}{3}$`, r`The three values of $X$ are not equally likely.`]],
      r`Which strings of three tosses end the game at toss 3?`
    )
  ),

  "cetpd-cdf-discrete": teaching(
    r`$F(x)$ is the running total. One chance is the jump: this $F$ minus the one before.`,
    step(
      r`$F(x) = P(X \leq x)$ is a running total. With chances 0.2, 0.5, 0.3 at 1, 2, 3, we get $F(1) = 0.2$, $F(2) = 0.7$, $F(3) = 1$.`,
      r`The chances at 1, 2, 3, 4 are 0.1, 0.3, 0.4, 0.2. What is $F(3)$?`,
      r`0.8`,
      [[r`0.4`, r`That is only $P(X = 3)$. $F$ adds all up to 3.`], [r`0.6`, r`You started from 3 and added the ones above. $F$ adds the ones below.`]],
      r`Add the chances at 1, 2 and 3.`
    ),
    step(
      r`To get one chance back, take the jump: $P(X = 3)$ is $F(3) - F(2)$. At the first value, the chance is just $F$.`,
      r`$F(1) = 0.2$, $F(2) = 0.5$, $F(3) = 0.9$, $F(4) = 1$. What is $P(X = 3)$?`,
      r`0.4`,
      [[r`0.9`, r`That is the total up to 3, not the chance at 3.`], [r`0.1`, r`That is the jump from 3 to 4.`]],
      r`Take away the total just before 3.`
    ),
    step(
      "Watch the sign: $P(X < a)$ is the total before $a$, without $a$ itself.\n| $x$ | $-3$ | $-1$ | 0 | 1 | 3 |\n|---|---|---|---|---|---|\n| $F(x)$ | 0.1 | 0.3 | 0.5 | 0.8 | 1 |",
      r`What is $P(X < 0)$?`,
      r`0.3`,
      [[r`0.5`, r`That is $P(X \leq 0)$. It includes 0.`], [r`0.2`, r`That is only the chance at $-1$. Keep all values below 0.`]],
      r`Which is the last value below 0?`
    ),
    step(
      r`For the other side use 1 minus: $P(X > a) = 1 - F(a)$.`,
      r`$F(0) = 0.5$ and $F(1) = 0.8$. What is $P(X > 1)$?`,
      r`0.2`,
      [[r`0.5`, r`That is $1 - F(0)$, which counts $X = 1$ as well.`], [r`0.8`, r`That is $P(X \leq 1)$.`]],
      r`Take $F(1)$ from 1.`
    )
  ),

  "cetpd-continuous-pdf-cdf": teaching(
    r`Chance is area under $f(x)$. The whole area is 1. $P(a < X < b) = F(b) - F(a)$.`,
    step(
      r`When $X$ can be any number in a range, chance is the area under a curve $f(x)$ that never goes below 0. The whole area must be 1.`,
      r`$f(x) = k$ from $x = 1$ to $x = 5$, and 0 elsewhere. What is $k$?`,
      r`$\frac{1}{4}$`,
      [[r`$\frac{1}{5}$`, r`The width is from 1 to 5, not from 0.`], [r`1`, r`The area is 1, not the height.`]],
      r`It is a rectangle. Width times height is 1.`,
      { title: "A flat f(x): area is 1", axes: { x: "x", y: "f", ticks: false }, x: [0, 6], y: [-0.5, 2], points: { A: [1, 0], B: [5, 0], C: [5, 1], D: [1, 1] }, names: { A: "", B: "", C: "", D: "" }, items: [{ kind: "polygon", points: ["A", "B", "C", "D"] }, { kind: "label", at: [3, 1.35], text: "k" }, { kind: "label", at: [1, -0.25], text: "1" }, { kind: "label", at: [5, -0.25], text: "5" }] }
    ),
    step(
      r`For a curve, area means integral. So integrate $f(x)$ over the range where it is not 0, and put it equal to 1. Remember $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.`,
      r`$f(x) = kx^2$ for $0 \leq x \leq 3$, and 0 elsewhere. What is $k$?`,
      r`$\frac{1}{9}$`,
      [[r`$\frac{1}{14}$`, r`That adds the values at 1, 2, 3. Here you must integrate.`], [r`$\frac{1}{27}$`, r`The integral of $x^2$ is $\frac{x^3}{3}$. You left out the 3 below.`]],
      r`$\int_0^3 kx^2\,dx = 1$.`
    ),
    step(
      r`If $f$ has pieces, find the area of each piece and add them all. Here it rises as $kx$, stays at $k$, then falls back to 0.`,
      r`The pieces are over 0 to 1, 1 to 2 and 2 to 3, with top height $k$. What is $k$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{1}{3}$`, r`The two sloping pieces are triangles, half as big as the middle one.`], [r`1`, r`Then the middle square alone has area 1.`]],
      r`Triangle, rectangle, triangle. Each has width 1.`,
      { title: "f(x) in three pieces", axes: { x: "x", y: "f", ticks: false }, x: [0, 4], y: [-0.5, 2], points: { O: [0, 0], A: [1, 1], B: [2, 1], C: [3, 0] }, names: { O: "", A: "", B: "", C: "" }, items: [{ kind: "polygon", points: ["O", "A", "B", "C"] }, { kind: "segment", from: "A", to: [1, 0], dash: true }, { kind: "segment", from: "B", to: [2, 0], dash: true }, { kind: "label", at: [1.5, 1.3], text: "k" }, { kind: "label", at: [1, -0.25], text: "1" }, { kind: "label", at: [2, -0.25], text: "2" }, { kind: "label", at: [3, -0.25], text: "3" }] }
    ),
    step(
      r`$F(x)$ is the area from the start up to $x$, and $F'(x) = f(x)$. So $P(a < X < b) = F(b) - F(a)$, with $<$ or $\leq$ alike. Also, $|X| < 1$ means $-1 < X < 1$.`,
      r`$f(x) = \frac{1}{4}$ for $-2 \leq x \leq 2$, so $F(x) = \frac{x + 2}{4}$. What is $P(|X| < 1)$?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{3}{4}$`, r`That is $F(1)$. Take away the area up to $-1$.`], [r`$\frac{1}{4}$`, r`That is from 0 to 1 only. $X$ can also be from $-1$ to 0.`]],
      r`Work out $F(1)$ and $F(-1)$, then subtract.`
    )
  ),
};
