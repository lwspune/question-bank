import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** Two bags, then red or white: the chances sit on the branches. */
const bagTree = (title: string, top: string, bottom: string) =>
  draw(
    title,
    { S: [0, 0], A: [4, 2], B: [4, -2], C: [8, 3], D: [8, 1], E: [8, -1], F: [8, -3] },
    [
      side("S", "A", undefined, false), side("S", "B", undefined, false),
      side("A", "C", undefined, false), side("A", "D", undefined, false),
      side("B", "E", undefined, false), side("B", "F", undefined, false),
      { kind: "label", at: [1.6, 1.6], text: "1/2" }, { kind: "label", at: [1.6, -1.6], text: "1/2" },
      { kind: "label", at: [5.8, 3.1], text: top }, { kind: "label", at: [5.8, -0.9], text: bottom },
    ],
    { A: "Bag I", B: "Bag II", C: "red", D: "white", E: "red", F: "white" }
  );

/** MHT-CET Maths, Probability Distribution: Conditional Probability, Independence and Bayes' Theorem. */
export const TEACH: TeachSet = {
  "cetpd-conditional-definition": teaching(
    r`$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. Divide by the one that is given.`,
    step(
      r`A die is rolled and you are told the number is odd. Now only 1, 3, 5 can be there. So the chance of a 5 is 1 out of 3, not 1 out of 6.`,
      r`You are told the number is even. What is the chance it is more than 3?`,
      r`$\frac{2}{3}$`,
      [[r`$\frac{1}{2}$`, r`That is the chance before the news. Now only the even numbers are left.`], [r`$\frac{1}{3}$`, r`You still divided by 6. Only 2, 4, 6 are possible now.`]],
      r`Write the even numbers. How many of them are bigger than 3?`
    ),
    step(
      r`We write this $P(A \mid B)$ or $P(A/B)$: the chance of A, given B. $A \cap B$ means both A and B. Take the chance of both, and divide by the chance of B: $\dfrac{P(A \cap B)}{P(B)}$.`,
      r`$P(B) = \frac{1}{2}$ and $P(A \cap B) = \frac{1}{5}$. What is $P(A \mid B)$?`,
      r`$\frac{2}{5}$`,
      [[r`$\frac{1}{10}$`, r`You multiplied. The given event goes underneath.`], [r`$\frac{1}{5}$`, r`That is the overlap alone. Now divide it by $P(B)$.`]],
      r`Divide $\frac{1}{5}$ by $\frac{1}{2}$.`,
      draw("The part of A inside B", { O: [0, 0], C: [2.4, 0] }, [{ kind: "circle", center: "O", r: 2 }, { kind: "circle", center: "C", r: 2, tone: "brand" }, { kind: "label", at: [-1, 0], text: "A" }, { kind: "label", at: [3.4, 0], text: "B" }, { kind: "label", at: [1.2, 0], text: "both" }])
    ),
    step(
      r`Turn it around to get the overlap: $P(A \cap B) = P(A)\,P(B \mid A)$. Then you can divide by $P(B)$ to get the other direction.`,
      r`$P(A) = \frac{1}{2}$, $P(B \mid A) = \frac{1}{3}$, $P(B) = \frac{1}{4}$. What is $P(A \mid B)$?`,
      r`$\frac{2}{3}$`,
      [[r`$\frac{1}{6}$`, r`That is the overlap. Divide it by $P(B)$.`], [r`$\frac{1}{3}$`, r`That is B given A. The other direction divides by $P(B)$.`]],
      r`First $\frac{1}{2} \times \frac{1}{3}$. Then divide by $\frac{1}{4}$.`
    ),
    step(
      r`$A'$ means not A. "$A'$ or B", written $A' \cup B$, fails in only one case: A happens and B does not. So $P(A' \cup B) = 1 - [P(A) - P(A \cap B)]$.`,
      r`$P(A) = \frac{1}{2}$ and $P(A \cap B) = \frac{1}{5}$. What is $P(A' \cup B)$?`,
      r`$\frac{7}{10}$`,
      [[r`$\frac{3}{10}$`, r`That is A without B, the case that fails. Take it from 1.`], [r`$\frac{4}{5}$`, r`You took the overlap from 1. Take away A without B.`]],
      r`A without B is $\frac{1}{2} - \frac{1}{5}$.`
    )
  ),

  "cetpd-multiplication-sequential": teaching(
    r`Draws in a row: multiply, and shrink the bag each time. Then add every order that works.`,
    step(
      r`A bag has 5 red and 3 blue balls. Two are drawn, and not put back. Red then red is $\frac{5}{8} \times \frac{4}{7}$, as one red has already gone.`,
      r`Now 3 red and 2 blue. Two are drawn, not put back. What is the chance both are red?`,
      r`$\frac{3}{10}$`,
      [[r`$\frac{9}{25}$`, r`That puts the first ball back. After one red goes, the bag is smaller.`], [r`$\frac{6}{25}$`, r`The red count went down, but the total goes down too.`]],
      r`The first is $\frac{3}{5}$. For the second, count the reds left and the balls left.`
    ),
    step(
      r`When the order is not fixed, work out each order and add them. "Odd, even" and "even, odd" are two different ways.`,
      r`Tickets 1 to 5. Two are drawn, not put back. What is the chance of one odd and one even?`,
      r`$\frac{3}{5}$`,
      [[r`$\frac{3}{10}$`, r`That is one order only. The even ticket can also come first.`], [r`$\frac{12}{25}$`, r`That puts the first ticket back. Only 4 are left for the second draw.`]],
      r`There are 3 odd and 2 even. Start with odd then even, then do the other order.`
    ),
    step(
      r`One ball from each of different bags is easier. One bag does not change another, so nothing shrinks. Multiply, then add each way that works.`,
      r`Bag P gives white with chance $\frac{1}{2}$, bag Q with $\frac{1}{3}$. One ball from each. What is the chance of exactly one white?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{1}{3}$`, r`That is white from P only. Q can be the white one too.`], [r`$\frac{1}{6}$`, r`That is white from both bags.`]],
      r`One way: white from P, not from Q. The other way: not from P, white from Q.`
    )
  ),

  "cetpd-conditional-computed": teaching(
    r`Find everything in the given event. Count or add only the part of it that also does A. Divide.`,
    step(
      r`With two dice, first list the given event. "The sum is 4" has only $(1,3)$, $(2,2)$, $(3,1)$. Then count inside that list.`,
      r`The sum of two dice is 6. What is the chance that a die shows 2?`,
      r`$\frac{2}{5}$`,
      [[r`$\frac{1}{18}$`, r`You divided by all 36 pairs. Divide by the pairs with sum 6.`], [r`$\frac{1}{5}$`, r`The 2 can be on the first die or on the second.`]],
      r`Write the pairs with sum 6, starting from $(1,5)$.`
    ),
    step(
      "In a table, add the chances. The bottom takes all columns in the given event, the top only those that fit both.\n| $X$ | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| $P$ | 0.1 | 0.2 | 0.3 | 0.4 |",
      r`For this table, what is $P(X \geq 1 \mid X \leq 2)$?`,
      r`$\frac{5}{6}$`,
      [[r`$\frac{1}{2}$`, r`That is the top only. Divide by $P(X \leq 2)$.`], [r`$\frac{5}{9}$`, r`You divided by $P(X \geq 1)$. The given event is the one after the bar.`]],
      r`The columns 1 and 2 fit both. The given event has columns 0, 1, 2.`
    ),
    step(
      r`"At least one" is easiest as 1 minus "none". With three coins, at least one head is $1 - \frac{1}{8}$.`,
      r`Two coins are tossed. At least one is a head. What is the chance both are heads?`,
      r`$\frac{1}{3}$`,
      [[r`$\frac{1}{4}$`, r`That forgets the news. Divide by the chance of at least one head.`], [r`$\frac{1}{2}$`, r`The news does not fix which coin is the head.`]],
      r`At least one head is $1 - \frac{1}{4}$. Divide the chance of two heads by it.`
    ),
    step(
      r`Odds against an event are "not happening : happening". When A is given, count both of these inside A only.`,
      r`A has 10 outcomes, and 3 of them are also in B. What are the odds against B, given A?`,
      r`$7 : 3$`,
      [[r`$3 : 7$`, r`That is the odds in favour. Against puts "not B" first.`], [r`$7 : 10$`, r`That compares "not B" with all of A. Odds compare it with B.`]],
      r`Inside A, how many are not in B, and how many are?`
    )
  ),

  "cetpd-independence-union-algebra": teaching(
    r`Independent: $P(A \cap B) = P(A)\,P(B)$. Then "not A" and "not B" are independent too.`,
    step(
      r`Independent means one event does not change the chance of the other. The test: $P(A \cap B)$ equals $P(A) \times P(B)$.`,
      r`One die. A is "3 or 5". B is "odd". What is true of A and B?`,
      r`Not independent`,
      [[r`Independent`, r`Independent needs $P(A \cap B) = P(A)\,P(B)$. Work out both sides.`], [r`They cannot happen together`, r`A roll of 3 is in both.`]],
      r`Find $P(A)$, $P(B)$ and $P(A \cap B)$. Then test the product.`
    ),
    step(
      r`$A \cup B$ means A or B. For independent events, $P(A \cup B) = P(A) + P(B) - P(A)\,P(B)$. With one value missing, put $x$ and solve.`,
      r`A and B are independent. $P(A) = \frac{1}{2}$, $P(A \cup B) = \frac{2}{3}$. What is $P(B)$?`,
      r`$\frac{1}{3}$`,
      [[r`$\frac{1}{6}$`, r`You only took $P(A)$ away. The overlap has to be counted too.`], [r`$\frac{2}{3}$`, r`That is the union itself. B is only a part of it.`]],
      r`$\frac{2}{3} = \frac{1}{2} + x - \frac{1}{2}x$.`
    ),
    step(
      r`If A and B are independent, B tells nothing about "not A" either. So $P(A' \mid B) = P(A')$, and that is $1 - P(A)$.`,
      r`A and B are independent, $P(A) = \frac{1}{4}$, $P(B) = \frac{2}{5}$. What is $P(A' \mid B)$?`,
      r`$\frac{3}{4}$`,
      [[r`$\frac{1}{4}$`, r`That is for A. The question asks about not A.`], [r`$\frac{3}{10}$`, r`That is $P(A' \cap B)$. "Given B" still divides by $P(B)$.`]],
      r`B makes no change. So you only need the chance of not A.`
    ),
    step(
      r`Odds in favour $2 : 5$ means 2 good parts and 5 bad parts, 7 in all. So the chance is $\frac{2}{7}$. Odds against list the bad parts first.`,
      r`The odds against A are $3 : 1$. What is $P(A)$?`,
      r`$\frac{1}{4}$`,
      [[r`$\frac{3}{4}$`, r`That is the chance that A does not happen.`], [r`$\frac{1}{3}$`, r`Divide by all the parts, not by the other side.`]],
      r`There are $3 + 1$ parts. How many are for A?`
    )
  ),

  "cetpd-at-least-one-exactly-one": teaching(
    r`At least one: $1 -$ all fail. Exactly one: one wins and the rest fail, then add the cases.`,
    step(
      r`A problem is solved if at least one student solves it. It stays unsolved only when all fail. When each works alone, multiply the chances of failing. Then take that from 1.`,
      r`Two students solve it alone with chances $\frac{1}{2}$ and $\frac{1}{3}$. What is the chance it is solved?`,
      r`$\frac{2}{3}$`,
      [[r`$\frac{5}{6}$`, r`You added the chances. That counts "both solve" twice.`], [r`$\frac{1}{3}$`, r`That is the chance that both fail. Take it from 1.`]],
      r`The chances of failing are $\frac{1}{2}$ and $\frac{2}{3}$. Multiply them first.`
    ),
    step(
      r`"Exactly one" means one succeeds and the other fails. There are two such cases: work out each and add.`,
      r`A husband is selected with chance $\frac{1}{4}$, his wife with $\frac{1}{3}$. What is the chance exactly one is selected?`,
      r`$\frac{5}{12}$`,
      [[r`$\frac{1}{2}$`, r`That is at least one. It also has the case where both are selected.`], [r`$\frac{7}{12}$`, r`You added the two chances. In each case the other one must fail.`]],
      r`Case 1: he is in, she is out. Case 2: he is out, she is in.`
    ),
    step(
      r`"Hit by P or Q, but not by R": R must miss. So find the chance that P or Q hits, and multiply by the chance that R misses.`,
      r`P, Q, R shoot on their own. They hit with chances $\frac{1}{2}$, $\frac{1}{2}$, $\frac{1}{3}$. What is the chance that P or Q hits but R does not?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{3}{4}$`, r`That is P or Q hitting. You still need R to miss.`], [r`$\frac{1}{4}$`, r`You used the chance that R hits. R must miss.`]],
      r`P or Q hits is $1 -$ both miss. R misses is $1 - \frac{1}{3}$.`
    )
  ),

  "cetpd-total-probability": teaching(
    r`Split into roads. Multiply along each road, then add the roads.`,
    step(
      r`One of two bags is picked at random, then a ball is drawn. There are two roads to red: through Bag I or through Bag II. Multiply along each road, then add.`,
      r`Bag I gives red with chance $\frac{1}{2}$, Bag II with $\frac{1}{4}$. What is the chance of red?`,
      r`$\frac{3}{8}$`,
      [[r`$\frac{3}{4}$`, r`You left out the chance of picking each bag.`], [r`$\frac{1}{8}$`, r`That is only the road through Bag II. Add the other road.`]],
      r`Each road starts with $\frac{1}{2}$. Then take that bag's chance of red.`,
      bagTree("Two roads to red", "1/2", "1/4")
    ),
    step(
      r`The roads need not be equally likely. Give each one its own weight, the chance of going that way.`,
      r`Machine X makes 60% of items, 1% faulty. Machine Y makes 40%, 2% faulty. What part of all items is faulty?`,
      r`1.4%`,
      [[r`1.5%`, r`That is a plain average. X makes more items, so it counts more.`], [r`3%`, r`You added the two rates. Weigh each by its share first.`]],
      r`Take 0.6 of 1% and 0.4 of 2%, then add.`
    ),
    step(
      r`When a ball moves from bag A to bag B, the roads are the colour that moved. Bag B then has one extra ball of that colour.`,
      r`A has 2 white, 1 black. B has 1 white, 1 black. One ball moves from A to B, then one is drawn from B. Chance it is white?`,
      r`$\frac{5}{9}$`,
      [[r`$\frac{1}{2}$`, r`That is bag B before the ball came in.`], [r`$\frac{4}{9}$`, r`That is only the road where a white moved. Add the black road.`]],
      r`A white moves with chance $\frac{2}{3}$, and then B has 2 white out of 3. Now do the black road.`
    ),
    step(
      r`Sometimes the drawn ball goes back with extra balls. You do not know the first colour, so there are two roads. On each road, count the new bag. Then multiply and add.`,
      r`A bag has 2 red, 3 black. One ball is drawn. It goes back, with 5 balls of the other colour. What is the chance the next ball is red?`,
      r`$\frac{1}{2}$`,
      [[r`$\frac{2}{5}$`, r`That is the old bag. It changes before the next draw.`], [r`$\frac{21}{50}$`, r`That is only the road where black came first. Add the red road.`]],
      r`Red first, with chance $\frac{2}{5}$: 5 black go in, so 2 of 10 are red. Now do black first.`
    )
  ),

  "cetpd-bayes-theorem": teaching(
    r`$P(\text{road} \mid \text{result}) = \dfrac{\text{that road}}{\text{all roads to the result}}$.`,
    step(
      r`Now go backwards. A red ball has come out: which bag was it? Of all the roads that give red, see what share goes through that bag.`,
      r`The road to red through Bag I has chance $\frac{3}{8}$, through Bag II $\frac{1}{4}$. Red came out. What is the chance it was Bag I?`,
      r`$\frac{3}{5}$`,
      [[r`$\frac{3}{8}$`, r`That is the road before you knew it was red. Divide by all the red roads.`], [r`$\frac{1}{2}$`, r`The bags are equal only before the draw. Red points more to one of them.`]],
      r`All the red roads together are $\frac{3}{8} + \frac{1}{4}$.`,
      bagTree("Red has come out", "3/4", "1/2")
    ),
    step(
      r`Each road is "how many of that group" times "how often it gives the result". If you know the literate part, take the illiterate part from 100% first.`,
      r`Men : women is $3 : 2$. 90% of men and 70% of women are literate. One person is illiterate. Chance it is a man?`,
      r`$\frac{1}{3}$`,
      [[r`$\frac{3}{5}$`, r`That is the chance before you knew the person is illiterate.`], [r`$\frac{27}{41}$`, r`You used the literate parts. The person is illiterate.`]],
      r`The roads are $3 \times 10$ for men and $2 \times 30$ for women.`
    ),
    step(
      r`If the roads are equally likely to be picked, that chance is the same on top and bottom, so it cancels. Only the chances of the result are left.`,
      r`$E_1$, $E_2$ are equally likely, and one of them must happen. $P(A \mid E_1) = 0.1$, $P(A \mid E_2) = 0.4$. What is $P(E_1 \mid A)$?`,
      r`$\frac{1}{5}$`,
      [[r`$\frac{1}{4}$`, r`The bottom is all the roads, its own one too.`], [r`$\frac{1}{10}$`, r`That is A given $E_1$. The question asks the other way.`]],
      r`Put 0.1 over the sum of the two chances.`
    )
  ),
};
