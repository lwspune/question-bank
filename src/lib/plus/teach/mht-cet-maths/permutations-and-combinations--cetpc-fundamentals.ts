import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Permutations and Combinations: Fundamentals. */
export const TEACH: TeachSet = {
  "cetpc-fundamental-principle-of-counting": teaching(
    r`One stage and then another: multiply. One way or another way: add.`,
    step(
      r`A job done in stages: you can join each choice of stage 1 with each choice of stage 2. So multiply. With 3 shirts and 2 pants there are $3 \times 2 = 6$ outfits.`,
      r`There are 4 roads from A to B and 5 roads from B to C. How many ways from A to C?`,
      r`20`,
      [[r`9`, r`You added. Each first road can be followed by any second road.`], [r`10`, r`That doubles one set of roads. Pair every road with every road.`]],
      r`For one road to B, there are 5 ways on. There are 4 such roads.`
    ),
    step(
      r`If you do one thing or another, and never both, add the ways.`,
      r`A student takes one book only: from 4 maths books or 5 physics books. How many choices?`,
      r`9`,
      [[r`20`, r`That takes one of each. Only one book is taken.`], [r`1`, r`You subtracted. All the books are possible choices.`]],
      r`Count every book that could be picked.`
    ),
    step(
      r`When seats get used up, the next stage has fewer left. Two people on 4 chairs: the first has 4 choices, the second 3, so 12 ways.`,
      r`Chairs are numbered 1 to 6. 2 girls sit on chairs from 1 to 3, then 2 boys on any chairs left. How many ways?`,
      r`72`,
      [[r`18`, r`You added the two stages. Both happen, so multiply.`], [r`180`, r`The girls took 2 chairs. The boys do not have all 6.`]],
      r`Girls: $3 \times 2$. Then 4 chairs are free for the boys.`
    ),
    step(
      r`"Pick and then arrange" is two stages. From A, B, C, D the pairs are AB, AC, AD, BC, BD, CD: 6 ways to pick 2. Then $k$ different letters can be put in order in $k \times (k-1) \times \dots \times 1 = k!$ ways.`,
      r`Words use 2 of 4 consonants and 1 of 2 vowels, each letter once. How many words?`,
      r`72`,
      [[r`12`, r`That only picks the letters. Now arrange the 3.`], [r`36`, r`3 letters can be ordered in $3!$ ways, not 3.`]],
      r`Pick in $6 \times 2$ ways, then multiply by $3 \times 2 \times 1$.`
    )
  ),

  "cetpc-npr-and-ncr-definitions": teaching(
    r`Order matters: $^nP_r$. Only the group matters: $^nC_r$. Both need whole numbers $0 \leq r \leq n$.`,
    step(
      r`From A, B, C there are 3 pairs: AB, AC, BC. This is $^3C_2 = 3$: order does not matter. If AB and BA are different, there are 6: that is $^3P_2$. In general $^nP_r = r! \times {}^nC_r$.`,
      r`6 people each shake hands once with every other. How many handshakes?`,
      r`15`,
      [[r`30`, r`That counts A with B and B with A as two handshakes.`], [r`36`, r`Nobody shakes their own hand, and each pair counts once.`]],
      r`Each of the 6 people shakes 5 hands. How many people share one handshake?`
    ),
    step(
      r`$n!$ means $n \times (n-1) \times \dots \times 1$. In a fraction, write the bigger one down to the smaller one and cancel. So $\dfrac{7!}{5!} = 7 \times 6$.`,
      r`What is $\dfrac{(n+2)!}{n!}$?`,
      r`$(n+2)(n+1)$`,
      [[r`$2!$`, r`You cancelled the $n$ inside the factorials. Write the factors out.`], [r`$n+2$`, r`Two factors are left above $n!$, not one.`]],
      r`Write $(n+2)!$ from the top: $(n+2)$, then 1 less each time. Stop when you reach $n!$, and cancel.`
    ),
    step(
      r`For pairs, $^nC_2 = \dfrac{n(n-1)}{2}$: we halve because AB and BA are one pair. If you know the number of pairs, double it. Then find two whole numbers in a row that multiply to that.`,
      r`There are 28 handshakes. How many people are there?`,
      r`8`,
      [[r`14`, r`$^nC_2$ is not $2n$. Use $\frac{n(n-1)}{2}$.`], [r`7`, r`Check: $\frac{7 \times 6}{2}$ is 21.`]],
      r`$n(n-1) = 56$.`
    ),
    step(
      r`$^nC_r$ exists only when $r$ and $n$ are whole numbers with $0 \leq r \leq n$. So a domain here is a list of whole numbers, not an interval.`,
      r`What is the domain of $f(x) = {}^{6-x}C_{x-1}$?`,
      r`$\{1, 2, 3\}$`,
      [[r`$[1, \frac{7}{2}]$`, r`$x$ must make both numbers whole.`], [r`$\{1, 2, 3, 4, 5\}$`, r`Try $x = 4$: you would choose 3 from only 2.`]],
      r`You need $x - 1 \geq 0$ and $x - 1 \leq 6 - x$.`
    )
  ),

  "cetpc-binomial-coefficient-identities": teaching(
    r`$^nC_r = {}^nC_{n-r}$, and $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$. The biggest is in the middle.`,
    step(
      r`Choosing $r$ to take is the same as choosing $n-r$ to leave. So $^nC_r = {}^nC_{n-r}$. If $^nC_a = {}^nC_b$ with $a \neq b$, then $a + b = n$.`,
      r`If $^nC_3 = {}^nC_7$, what is $n$?`,
      r`10`,
      [[r`4`, r`You subtracted. If you take 3 out of $n$, how many are left over?`], [r`21`, r`Do not multiply them. One group is what the other leaves.`]],
      r`Taking 3 is the same as leaving 7.`
    ),
    step(
      r`Pascal's rule: $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$. Why: to pick $r$ from $n$ old things and 1 new thing, either leave the new one out, or take it and pick $r-1$ old ones.`,
      r`What is $^7C_3 + {}^7C_2$?`,
      r`$^8C_3$`,
      [[r`$^{14}C_5$`, r`The two top numbers are not added. The top goes up by 1.`], [r`$^8C_4$`, r`The lower number stays as the bigger of the two.`]],
      r`Use the rule with $n = 7$ and $r = 3$.`
    ),
    step(
      r`Two neighbours divide neatly: $\dfrac{^nC_r}{^nC_{r-1}} = \dfrac{n-r+1}{r}$. No big factorials are needed.`,
      r`What is $\dfrac{^{10}C_4}{^{10}C_3}$?`,
      r`$\frac{7}{4}$`,
      [[r`$\frac{3}{2}$`, r`The top of the rule is $n - r + 1$. You left out the 1.`], [r`$\frac{4}{3}$`, r`The lower numbers do not divide like that.`]],
      r`Put $n = 10$ and $r = 4$.`
    ),
    step(
      r`$^nC_r$ grows and then falls. It is biggest in the middle: at $r = \frac{n}{2}$ for even $n$, and at the two middle values for odd $n$. To work out $^nC_r$, multiply $r$ numbers going down from $n$, and divide by $r!$. So $^6C_3 = \dfrac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20$.`,
      r`What is the greatest value of $^8C_r$?`,
      r`70`,
      [[r`56`, r`That is $^8C_3$. Go one step nearer the middle.`], [r`40320`, r`That is $8!$, not a value of $^8C_r$.`]],
      r`The middle is $r = 4$. Multiply 4 numbers going down from 8, and divide by $4!$.`
    )
  ),
};
