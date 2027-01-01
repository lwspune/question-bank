import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Applications of Derivative: Maxima, Minima and Optimisation. */
export const TEACH: TeachSet = {
  "cetaod-critical-points": teaching(
    r`Solve $f'(x) = 0$, and add points where $f'(x)$ does not exist. These are only candidates: check each one.`,
    step(
      r`Walk over a hill. At the very top the ground is flat for a moment. Flat means slope 0, so at the top or bottom of a smooth curve $f'(x) = 0$.`,
      r`For $f(x) = x^2 - 6x$, at which $x$ is the curve flat?`,
      r`$x = 3$`,
      [[r`$x = 0$`, r`At $x = 0$ the slope is $-6$, so it is still going down.`], [r`$x = 6$`, r`There the height is 0. You need the slope to be 0.`]],
      r`Find the slope $f'(x)$ first. Then put it equal to 0.`
    ),
    step(
      r`For a greatest height, find the flat $x$, then put it back. If $x$ is also in the power, take $\log$ (base $e$) first: for $y = (1/x)^x$, $\log y = -x \log x$. Its slope is $-\log x - 1$.`,
      r`For $x > 0$, what is the greatest value of $(1/x)^x$?`,
      r`$e^{1/e}$`,
      [[r`$\frac{1}{e}$`, r`That is the $x$ where it is flat. Put it back into $(1/x)^x$.`], [r`$e^{-1/e}$`, r`At $x = \frac{1}{e}$, the base $\frac{1}{x}$ is $e$, not $\frac{1}{e}$.`]],
      r`Solve $-\log x - 1 = 0$, so $\log x = -1$. Then put that $x$ into $(1/x)^x$.`
    ),
    step(
      r`A sharp corner, like the bottom of a V, has no single slope. A top or bottom can hide there too. Flat points and corners are called critical points.`,
      r`Which $x$ is a critical point of $y = |x + 3|$?`,
      r`$-3$`,
      [[r`$3$`, r`At $x = 3$ the inside is 6, so the graph is a straight line there.`], [r`There is none`, r`The slope is never 0, but at the corner there is no slope at all. That counts.`]],
      r`Find where the inside of $|x + 3|$ turns from minus to plus.`,
      draw("A corner: no single slope", { A: [0, 2], V: [2, 0], B: [4, 2] }, [side("A", "V", undefined, false), side("V", "B", undefined, false)], { V: "corner" })
    ),
    step(
      r`A top or bottom can be only at a critical point. But not every critical point is a top or a bottom.`,
      r`$y = (x - 1)^3$ has slope 0 at $x = 1$. What is there?`,
      r`Neither a peak nor a valley`,
      [[r`A peak`, r`Just after 1 the curve is higher than at 1.`], [r`A valley`, r`Just before 1 the curve is lower than at 1.`]],
      r`Try $x = 0$, $x = 1$ and $x = 2$ and compare the heights.`
    )
  ),

  "cetaod-first-derivative-test": teaching(
    r`Slope plus then minus: maximum. Minus then plus: minimum. No change of sign: neither.`,
    step(
      r`A plus slope means the curve is going up. A minus slope means it is going down. So look at the sign of $f'(x)$ just before and just after a flat point.`,
      r`$f'(x)$ is plus just left of 3 and minus just right of 3. What is at 3?`,
      r`A maximum`,
      [[r`A minimum`, r`That is down first and then up.`], [r`Neither`, r`The sign changes, so the curve turns there.`]],
      r`Picture walking: first up, then down.`
    ),
    step(
      r`Write $f'(x)$ in factors and test one easy number on each side. For $f'(x) = (x - 2)(x - 4)$: at 1 it is plus, at 3 it is minus.`,
      r`For $f'(x) = (x - 1)(x - 5)$, what is at $x = 5$?`,
      r`A minimum`,
      [[r`A maximum`, r`At 4 the slope is minus and at 6 it is plus. It goes down, then up.`], [r`Neither`, r`The sign does change at 5. Test 4 and 6.`]],
      r`Find the sign of the product at $x = 4$ and at $x = 6$.`
    ),
    step(
      r`A squared factor is never minus, so it cannot change the sign. If only that factor is 0 at a point, there is no top or bottom there.`,
      r`$f'(x) = (x - 2)^2(x - 7)$. At which $x$ does $f$ turn?`,
      r`Only $x = 7$`,
      [[r`$x = 2$ and $x = 7$`, r`$(x - 2)^2$ stays plus on both sides of 2, so the sign stays the same.`], [r`Only $x = 2$`, r`At 2 the slope is minus on both sides. Look at 7.`]],
      r`Check the sign at 1, at 3 and at 8.`
    ),
    step(
      r`Some ranges, like $x > 0$, have no end points. Look far out too. A value the curve only creeps towards is never reached, so it is not a minimum.`,
      r`For $x > 0$, what is the minimum value of $\dfrac{1}{x}$?`,
      r`It does not exist`,
      [[r`0`, r`$\frac{1}{x}$ gets close to 0 but is never equal to it.`], [r`1`, r`At $x = 2$ the value is already smaller than 1.`]],
      r`Put $x = 10$, then $x = 100$. Is there ever a last, smallest value?`
    )
  ),

  "cetaod-second-derivative-test": teaching(
    r`At a flat point: $f''$ minus is a maximum, $f''$ plus is a minimum. If $f'' = 0$, check the sign of $f'$.`,
    step(
      r`$f''(x)$ is the slope of $f'(x)$. It tells how the curve bends. Plus bends up like a bowl, so a flat point there is the bottom. Minus bends down like a cap.`,
      r`$f'(2) = 0$ and $f''(2) = -6$. What is at $x = 2$?`,
      r`A maximum`,
      [[r`A minimum`, r`Minus bends down like a cap. Where is the flat point of a cap?`], [r`Neither`, r`The slope is 0 and $f''$ is not 0, so it is one of the two.`]],
      r`The curve bends down and is flat. Picture it.`
    ),
    step(
      r`So first solve $f'(x) = 0$. Then put each answer into $f''(x)$ and read only the sign.`,
      r`$f(x) = x^3 - 12x$ is flat at $x = \pm 2$. Where is its maximum?`,
      r`$x = -2$`,
      [[r`$x = 2$`, r`$f''(2) = 12$ is plus, so that is the bottom.`], [r`$x = 0$`, r`$f'(0) = -12$, so the curve is not flat there.`]],
      r`$f''(x) = 6x$. Which point gives a minus?`
    ),
    step(
      r`"Extreme values" means the heights, not the $x$ values. Put each flat point back into $f(x)$.`,
      r`For $f(x) = x^3 - 3x$, maximum value minus minimum value is?`,
      r`4`,
      [[r`0`, r`You added the two values. Take the smaller away from the bigger.`], [r`2`, r`That is the gap between the two $x$ values, not the heights.`]],
      r`Flat at $x = -1$ and $x = 1$. Find $f(-1)$ and $f(1)$.`
    ),
    step(
      r`If $f''$ is 0 at the flat point, this test says nothing. Go back and see how the sign of $f'$ changes.`,
      r`$f(x) = x^4$ has $f'(0) = 0$ and $f''(0) = 0$. What is at 0?`,
      r`A minimum`,
      [[r`Neither`, r`$f'' = 0$ does not decide that. Check the sign of $4x^3$.`], [r`A maximum`, r`$x^4$ is never below 0, so 0 is not the top.`]],
      r`$f'(x) = 4x^3$. Find its sign at $-1$ and at 1.`
    )
  ),

  "cetaod-extreme-value-parameters": teaching(
    r`Extreme at $x = p$ means $f'(p) = 0$. Make one equation for each point, solve, then find what is asked.`,
    step(
      r`If a question says $f$ has an extreme value at $x = p$, it is telling you that the slope is 0 there: $f'(p) = 0$.`,
      r`$f(x) = x^2 + ax$ has an extreme value at $x = 3$. What is $a$?`,
      r`$-6$`,
      [[r`$6$`, r`Put it back: the slope at 3 would be $6 + 6$, not 0.`], [r`$-3$`, r`That makes $f(3) = 0$. You need $f'(3) = 0$.`]],
      r`$f'(x) = 2x + a$. Put $x = 3$.`
    ),
    step(
      r`The slope of $\log |x|$ is $\dfrac{1}{x}$, also when $x$ is minus. A letter in front of a term stays in front.`,
      r`What is $f'(x)$ for $f(x) = \alpha \log |x| + \beta x^2 + x$?`,
      r`$\frac{\alpha}{x} + 2\beta x + 1$`,
      [[r`$\frac{\alpha}{x} + \beta x + 1$`, r`The power 2 comes down in front of $\beta$.`], [r`$\frac{\alpha}{x} + 2\beta x$`, r`The last term $x$ has slope 1. Keep it.`]],
      r`Take the three terms one at a time.`
    ),
    step(
      r`Two extreme points give two equations. When $x$ is minus, go slowly with the signs.`,
      r`What does $\frac{\alpha}{x} + 2\beta x + 1 = 0$ give at $x = -1$?`,
      r`$-\alpha - 2\beta + 1 = 0$`,
      [[r`$\alpha - 2\beta + 1 = 0$`, r`$\alpha$ divided by $-1$ is $-\alpha$.`], [r`$-\alpha + 2\beta + 1 = 0$`, r`$2\beta$ times $-1$ is $-2\beta$.`]],
      r`Put $-1$ in place of both $x$ values.`
    ),
    step(
      r`Solve the two equations together. Then stop and read what is asked: it may be $\alpha + \beta$ or $\alpha^2 + 2\beta$, not just the pair.`,
      r`$\alpha + 2\beta = 3$ and $\alpha + 8\beta = 6$. What is $\alpha + \beta$?`,
      r`$\frac{5}{2}$`,
      [[r`$2$`, r`That is only $\alpha$. Add $\beta$ to it.`], [r`$3$`, r`3 is $\alpha + 2\beta$, from the first equation.`]],
      r`Take the first equation away from the second to get $\beta$.`
    )
  ),

  "cetaod-absolute-extrema-constrained-set": teaching(
    r`Turn the set into an interval. Compare $f$ at both ends and at the flat points inside it.`,
    step(
      r`When $x$ may only go from one number to another, the greatest value can sit at an end, where the curve is not flat at all.`,
      r`What is the greatest value of $x^2$ for $x$ from $-1$ to 3?`,
      r`9`,
      [[r`0`, r`That is the value at the flat point, which is the bottom.`], [r`1`, r`That is the value at the left end. Check the other end too.`]],
      r`Find $x^2$ at both ends and at the flat point. Compare the three.`,
      draw("The end is above the hill", { A: [0.3, 1.5935], B: [4.4, 4.812] }, [{ kind: "curve", f: "(x^3-6*x^2+9*x+1)/2", x: [0.3, 4.4] }], { A: "", B: "end" })
    ),
    step(
      r`The set is often given as an inequality. Take all terms to one side and factor. $(x - a)(x - b)$ is 0 or minus only from $a$ to $b$. Such a range is an interval.`,
      r`Which $x$ satisfy $x^2 + 12 \le 7x$?`,
      r`$3 \le x \le 4$`,
      [[r`$x \le 3$ or $x \ge 4$`, r`Out there the product is plus. Try $x = 0$.`], [r`$x \le 4$`, r`Try $x = 0$: $12 \le 0$ is false.`]],
      r`Write it as $x^2 - 7x + 12 \le 0$ and factor.`
    ),
    step(
      r`Next find where $f'(x) = 0$, and keep only the points inside the interval. Add the two ends to the list.`,
      r`$f(x) = x^3 - 3x$ on $0 \le x \le 2$. Which $x$ must you try?`,
      r`$0, 1, 2$`,
      [[r`$-1, 0, 1, 2$`, r`$-1$ is a flat point, but it is outside the interval.`], [r`Only $1$`, r`The two ends can be higher than the flat point.`]],
      r`Flat where $3x^2 - 3 = 0$. Then think of the ends.`
    ),
    step(
      r`Last, put every listed $x$ into $f$ itself and pick the biggest or smallest value.`,
      r`Greatest value of $x^2 - 2x$ when $x^2 + 3 \le 4x$?`,
      r`3`,
      [[r`$-1$`, r`That is the smallest value, at $x = 1$.`], [r`8`, r`8 comes from $x = 4$, but 4 is not in the set: $19 \le 16$ is false.`]],
      r`The set is $1 \le x \le 3$. Try the ends and any flat point.`
    )
  ),

  "cetaod-optimisation-geometry-amgm": teaching(
    r`Plus numbers: fixed product, the sum is least when the parts are equal. Fixed sum, the product is most when equal.`,
    step(
      r`Two plus numbers with product 16: $2 + 8 = 10$, but $4 + 4 = 8$. With the product fixed, the sum is smallest when the two parts are equal.`,
      r`For $x > 0$, what is the minimum of $4x + \frac{9}{x}$?`,
      r`12`,
      [[r`13`, r`That is the value at $x = 1$. Make $4x$ equal to $\frac{9}{x}$ instead.`], [r`6`, r`6 is one part. There are two equal parts.`]],
      r`The product $4x \times \frac{9}{x}$ is always 36.`
    ),
    step(
      r`Turn it round. With the sum fixed, the product is biggest when the two are equal. So a rectangle of fixed boundary is biggest as a square.`,
      r`A rectangle has perimeter 36. What is its greatest area?`,
      r`81`,
      [[r`9`, r`9 is the side. The question asks for area.`], [r`324`, r`The two sides add to 18, so each one is not 18.`]],
      r`Length plus width is 18. Share it equally.`
    ),
    step(
      r`For $x^m y^n$ with $x + y$ fixed, the parts are not equal. Share the sum in the ratio $m : n$, so the bigger power gets more.`,
      r`$x + y = 10$. For which $x$ is $x^3 y^2$ greatest?`,
      r`6`,
      [[r`5`, r`An equal split is right only when the two powers are equal.`], [r`4`, r`The bigger share goes with the bigger power.`]],
      r`Cut 10 in the ratio $3 : 2$.`
    ),
    step(
      r`A margin comes off both sides: 25 cm at each side takes $\frac{1}{2}$ m off the width. A sheet of area 32 and width $w$ has height $\frac{32}{w}$. Write the printed area, then take away as little as you can.`,
      r`Area 32 m². Margins: 50 cm at top and bottom, 25 cm at each side. Which width in metres gives the most printed area?`,
      r`4`,
      [[r`16`, r`Then $w + \frac{16}{w}$ is 17. It is smaller when its two parts are equal.`], [r`8`, r`At 8, $w + \frac{16}{w}$ is 10. You can take away less.`]],
      r`Printed sides are $w - \frac{1}{2}$ and $\frac{32}{w} - 1$. Multiply, then make $w + \frac{16}{w}$ small.`
    )
  ),

  "cetaod-optimisation-mensuration": teaching(
    r`Write area or cost with one letter, using the fixed volume or rule. Then put the slope equal to 0.`,
    step(
      r`An open tank with a square base of side $x$ and height $h$ has one base and four walls, and no top. Fixed volume gives $h = \frac{V}{x^2}$.`,
      r`The volume is 32. What is the area of metal, using only $x$?`,
      r`$x^2 + \frac{128}{x}$`,
      [[r`$2x^2 + \frac{128}{x}$`, r`You counted a top. The tank is open.`], [r`$x^2 + \frac{32}{x}$`, r`There are four walls, so the wall part is $4xh$.`]],
      r`Start with $x^2 + 4xh$ and put $h = \frac{32}{x^2}$.`
    ),
    step(
      r`Now the least metal is where the slope is 0.`,
      r`For $A = x^2 + \frac{128}{x}$, which $x$ gives the least area?`,
      r`4`,
      [[r`$\sqrt[3]{128}$`, r`The slope is $2x - \frac{128}{x^2}$. Keep the 2 from $x^2$.`], [r`8`, r`Solve $x^3 = 64$, not $x^2 = 64$.`]],
      r`Set $2x = \frac{128}{x^2}$.`
    ),
    step(
      r`For cost, multiply each face by its price. If the depth is fixed, the volume fixes the base area, and a square base needs the least wall.`,
      r`Open tank: depth 2, volume 8. Base Rs 100, walls Rs 50 per square metre. Least cost?`,
      r`Rs 1200`,
      [[r`Rs 800`, r`That is the walls only. Add the base.`], [r`Rs 2000`, r`The walls cost 50 a square metre, not 100.`]],
      r`Volume divided by depth gives the base area. Then price the base and four walls.`
    ),
    step(
      r`With a rule like $r^2 + h^2 = 27$, replace $r^2$ in the volume $\pi r^2 h$. Keeping $h$ avoids a root.`,
      r`$V = \pi(27h - h^3)$. Which $h$ gives the greatest volume?`,
      r`3`,
      [[r`$\sqrt{27}$`, r`There $V$ is 0, which is the smallest it can be.`], [r`9`, r`$3h^2 = 27$ gives $h^2 = 9$. Take the root.`]],
      r`Put the slope of $27h - h^3$ equal to 0.`
    )
  ),

  "cetaod-optimisation-economics": teaching(
    r`Profit is price times number, minus cost. Put the slope to 0, then put that number back to get the profit.`,
    step(
      r`Money coming in is the price of one item times the number sold. If the price $p$ is given by an equation, first get $p$ alone.`,
      r`The price $p$ satisfies $2x = 50 - p$. Money from selling $x$ items is?`,
      r`$50x - 2x^2$`,
      [[r`$50 - 2x$`, r`That is the price of one item. Multiply by $x$.`], [r`$2x^2 - 50x$`, r`$p = 50 - 2x$, not $2x - 50$.`]],
      r`Find $p$ from the equation, then multiply it by $x$.`
    ),
    step(
      r`Profit is money in minus total cost. Take away the whole cost, every term of it.`,
      r`Money in is $20x - x^2$, cost is $4x + 10$. What is the profit?`,
      r`$-x^2 + 16x - 10$`,
      [[r`$-x^2 + 24x + 10$`, r`Cost is taken away, so both its terms turn minus.`], [r`$-x^2 + 16x + 10$`, r`The 10 is part of the cost, so take it away too.`]],
      r`Write $20x - x^2 - (4x + 10)$ and open the bracket.`
    ),
    step(
      r`The profit is greatest at the top of its curve, where the slope is 0.`,
      r`$P = -x^2 + 16x - 10$. How many items give the most profit?`,
      r`8`,
      [[r`16`, r`The slope of $x^2$ is $2x$, so $2x = 16$.`], [r`4`, r`$P' = -2x + 16$. Halve 16 only once.`]],
      r`Put $-2x + 16 = 0$.`
    ),
    step(
      r`If the question asks for the maximum profit, the number of items is not the answer. Put it back into $P$.`,
      r`For $P = -x^2 + 16x - 10$, what is the maximum profit?`,
      r`54`,
      [[r`8`, r`That is the number of items, not the money.`], [r`64`, r`Take away the 10 as well.`]],
      r`Put $x = 8$ into all three terms.`
    )
  ),

  "cetaod-trig-rational-extrema": teaching(
    r`$a\sin\theta + b\cos\theta$ goes up to $\sqrt{a^2 + b^2}$. For acute $\theta$ and $a > b$, $a\sec\theta - b\tan\theta$ goes down to $\sqrt{a^2 - b^2}$.`,
    step(
      r`$a\sin\theta + b\cos\theta$ is one single wave. It goes up to $\sqrt{a^2 + b^2}$ and down to $-\sqrt{a^2 + b^2}$.`,
      r`What is the greatest value of $3\sin\theta + 4\cos\theta$?`,
      r`5`,
      [[r`7`, r`sin and cos cannot both be 1 at the same angle.`], [r`1`, r`That is $4 - 3$. At $\theta = 0$ the value is already 4.`]],
      r`It is one wave. Its top uses the squares of both numbers.`
    ),
    step(
      r`With sec and tan it changes. For $a > b$ and an acute angle, the least value of $a\sec\theta - b\tan\theta$ is $\sqrt{a^2 - b^2}$.`,
      r`What is the least value of $5\sec\theta - 3\tan\theta$ for acute $\theta$?`,
      r`4`,
      [[r`$\sqrt{34}$`, r`The plus under the root is for sin and cos. Here it is minus.`], [r`2`, r`Square first, then subtract.`]],
      r`Use the two squares, with a minus between them under the root.`
    ),
    step(
      r`For a fraction like the one below, put the slope to 0. Then put each flat $x$ back into the fraction: one gives the top, one the bottom.`,
      r`$f(x) = \frac{x^2 - x + 1}{x^2 + x + 1}$ is flat at $x = \pm 1$. Its minimum value is?`,
      r`$\frac{1}{3}$`,
      [[r`$3$`, r`That is the value at $x = -1$, the bigger one.`], [r`$1$`, r`1 is an $x$ value. Put it into the fraction.`]],
      r`Work out $f(1)$ and $f(-1)$, then take the smaller.`
    ),
    step(
      r`If greatest minus least is asked, you need both flat points. Watch the minus sign when you subtract.`,
      r`$f(x) = \frac{2x}{x^2 + 1}$ is flat at $x = \pm 1$. Greatest minus least value is?`,
      r`2`,
      [[r`0`, r`You added the two values. Subtract the smaller one.`], [r`1`, r`That is only the greatest value.`]],
      r`The values are $f(1)$ and $f(-1)$.`
    )
  ),
};
