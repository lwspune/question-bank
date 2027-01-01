import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Limits: Exponential, Logarithmic and 1^infinity Limits. */
export const TEACH: TeachSet = {
  "cetlim-exp-log-standard-limits": teaching(
    r`Near 0: $a^x - 1$ acts like $x\log a$, and $\log(1 + x)$ acts like $x$.`,
    step(
      r`Here $e$ is a number, about 2.718, and $\log$ means log to base $e$. The curve $e^x$ starts at height 1 with slope 1, so $\frac{e^x - 1}{x}$ heads to 1. For another base the slope is $\log a$: $\frac{a^x - 1}{x}$ heads to $\log a$.`,
      r`What is $\lim_{x\to0} \frac{5^x - 1}{x}$?`,
      r`$\log 5$`,
      [[r`5`, r`The slope is the log of the base, not the base.`], [r`1`, r`Slope 1 is only for base $e$.`]],
      r`The base here is 5, not $e$. Look at the slope for another base.`,
      { title: "e^x leaves 1 with slope 1", axes: { ticks: false }, x: [-2, 1.5], y: [-1, 4], points: { P: [0, 1] }, names: { P: "(0, 1)" }, items: [{ kind: "curve", f: "2.718281828^x", x: [-2, 1.3] }, { kind: "line", through: ["P", [1, 2]], tone: "amber" }] }
    ),
    step(
      r`Near 0, $\log(1 + x)$ acts like $x$: the two are almost equal. So $\log(1 + kx)$ acts like $kx$.`,
      r`What is $\lim_{x\to0} \frac{\log(1 + 4x)}{x}$?`,
      r`4`,
      [[r`1`, r`The inside has $4x$, and the bottom has only $x$.`], [r`$\log 4$`, r`$\log a$ belongs to $a^x - 1$, not to this one.`]],
      r`First say what $\log(1 + 4x)$ acts like. Then put it over $x$.`
    ),
    step(
      r`In a fraction, swap each small piece: $e^{kx} - 1$ becomes $kx$, $a^x - 1$ becomes $x\log a$, and $\log(1 + kx)$ becomes $kx$. Then cancel. The same works for $x^2$ in place of $x$.`,
      r`What is $\lim_{x\to0} \frac{e^{3x} - 1}{\log(1 + 2x)}$?`,
      r`$\frac{3}{2}$`,
      [[r`$\log\frac{3}{2}$`, r`The base is $e$, so no log comes out. Use the small forms.`], [r`$\frac{2}{3}$`, r`You turned it over.`]],
      r`Write $3x$ on top and $2x$ below.`
    ),
    step(
      r`If the $x$ terms cancel, go one term further. Near 0, $\log(1 + x)$ is close to $x - \frac{x^2}{2}$.`,
      r`What is $\lim_{h\to0} \frac{\log(1 + 4h) - 2\log(1 + 2h)}{h^2}$?`,
      r`$-4$`,
      [[r`0`, r`The $h$ terms cancel, but the $h^2$ terms stay.`], [r`4`, r`Check the sign: $-8h^2$ comes first, then $+4h^2$.`]],
      r`$(4h - 8h^2) - 2(2h - 2h^2)$.`
    )
  ),

  "cetlim-factorise-exponential-sums": teaching(
    r`$(bc)^x - b^x - c^x + 1 = (b^x - 1)(c^x - 1)$, which acts like $x^2\log b\log c$.`,
    step(
      r`Since $6^x = 3^x \times 2^x$, the expression $6^x - 3^x - 2^x + 1$ groups into $(3^x - 1)(2^x - 1)$. Open it to check.`,
      r`$35^x - 7^x - 5^x + 1$ equals`,
      r`$(7^x - 1)(5^x - 1)$`,
      [[r`$(7^x - 1)(5^x + 1)$`, r`Open it: you get $+7^x$, but the given has $-7^x$.`], [r`$(7^x + 1)(5^x - 1)$`, r`Open it: you get $+5^x$, but the given has $-5^x$.`]],
      r`$35^x = 7^x \times 5^x$. Take $7^x$ common from two terms.`
    ),
    step(
      r`Each bracket acts like $x$ times a log, so the product needs $x^2$ below. $\frac{(3^x - 1)(2^x - 1)}{x^2}$ heads to $\log 3 \log 2$. Also useful: $\log 9 = \log 3^2 = 2\log 3$.`,
      r`What is $\lim_{x\to0} \frac{15^x - 5^x - 3^x + 1}{x^2}$?`,
      r`$\log 5 \log 3$`,
      [[r`$\log 15$`, r`The two logs are multiplied, not added.`], [r`0`, r`Putting 0 in gives $\frac{0}{0}$. Factor first.`]],
      r`Factor the top, then give one $x$ to each bracket.`
    ),
    step(
      r`The bottom may be $x\sin x$, $x\tan x$ or $1 - \cos x$. Near 0 these act like $x^2$, $x^2$ and $\frac{x^2}{2}$.`,
      r`What is $\lim_{x\to0} \frac{10^x - 5^x - 2^x + 1}{1 - \cos x}$?`,
      r`$2\log 5 \log 2$`,
      [[r`$\log 5 \log 2$`, r`$1 - \cos x$ is about $\frac{x^2}{2}$, not $x^2$.`], [r`$\frac{1}{2}\log 5 \log 2$`, r`The half is on the bottom, so it turns over.`]],
      r`The top acts like $x^2\log 5\log 2$. Now divide by what the bottom acts like.`
    ),
    step(
      r`If $x$ heads to 1, put $h = x - 1$. Then $2^{2x - 2} - 2^x + 1 = (2^h)^2 - 2 \times 2^h + 1$, a perfect square.`,
      r`What is $\lim_{x\to1} \frac{9^{x - 1} - 2 \times 3^{x - 1} + 1}{(x - 1)^2}$?`,
      r`$(\log 3)^2$`,
      [[r`$\log 9$`, r`The top is a square of $3^h - 1$, so the logs multiply.`], [r`$\log 3$`, r`There are two brackets, so there are two logs.`]],
      r`The top is $(3^h - 1)^2$ and the bottom is $h^2$.`
    )
  ),

  "cetlim-substitute-t-equals-a-to-the-x": teaching(
    r`Call the smallest power $t$. Move the point to $t$ too, then factor and cancel.`,
    step(
      r`When all powers have one base, call one of them $t$. With $t = 2^x$: $4^x = t^2$ and $2^{x+1} = 2t$.`,
      r`With $t = 3^x$, what is $9^x - 3^{x+2}$?`,
      r`$t^2 - 9t$`,
      [[r`$t^2 - 6t$`, r`$3^{x+2}$ is $3^x \times 3^2$.`], [r`$t^2 - t - 2$`, r`Adding in the power means multiplying the numbers.`]],
      r`Split $3^{x+2}$ into two factors.`
    ),
    step(
      r`Take the smallest power as $t$, so there are no roots. Then the point moves too: with $t = 5^{x/2}$, $x \to 2$ becomes $t \to 5$.`,
      r`With $t = 3^{x/2}$, where does $t$ head as $x \to 4$?`,
      r`9`,
      [[r`81`, r`That is $3^x$. Here the power is halved.`], [r`4`, r`That is where $x$ heads. Find where $t$ heads.`]],
      r`Put 4 in place of $x$ in $3^{x/2}$.`
    ),
    step(
      r`A minus in the power goes below: $5^{3 - x} = \frac{125}{5^x}$. With $t = 5^{x/2}$ it is $\frac{125}{t^2}$.`,
      r`With $t = 2^{x/2}$, what is $2^{4 - x}$?`,
      r`$\frac{16}{t^2}$`,
      [[r`$\frac{16}{t}$`, r`$2^x$ is $t^2$ here, not $t$.`], [r`$16 - t^2$`, r`A minus in the power means divide, not take away.`]],
      r`Write it as $2^4$ divided by $2^x$.`
    ),
    step(
      r`Now factor and cancel in $t$. If $t$ lands below, as in $t - \frac{4}{t}$, write one fraction: $\frac{t^2 - 4}{t}$. Then $\frac{t^2 - 4}{t(t - 2)} = \frac{t + 2}{t}$.`,
      r`What is $\lim_{x\to2} \frac{2^x + 2^{3 - x} - 6}{2^x - 4}$?`,
      r`$\frac{1}{2}$`,
      [[r`$2$`, r`There is still a $t$ below after cancelling.`], [r`$0$`, r`Top and bottom both go to 0. Factor and cancel first.`]],
      r`With $t = 2^x$ the top is $t + \frac{8}{t} - 6 = \frac{(t - 2)(t - 4)}{t}$.`
    )
  ),

  "cetlim-composite-exponential-forms": teaching(
    r`$e^u - 1$ acts like $u$ for any small $u$. Split a mixed top by adding and taking away 1.`,
    step(
      r`$e^u - 1$ acts like $u$ whenever $u \to 0$, even if $u$ is a long expression. So $e^{\sin 2x} - 1$ acts like $\sin 2x$.`,
      r`What is $\lim_{x\to0} \frac{e^{\sin 3x} - 1}{x}$?`,
      r`3`,
      [[r`1`, r`Divide by the power itself to get 1. Here you divide by $x$.`], [r`0`, r`Both parts go to 0, so compare how fast.`]],
      r`It acts like $\frac{\sin 3x}{x}$.`
    ),
    step(
      r`With two powers, take one out: $e^a - e^b = e^b(e^{a - b} - 1)$. Near 0, $e^b$ is 1 and the bracket acts like $a - b$.`,
      r`What is $\lim_{x\to0} \frac{e^{5x} - e^{2x}}{x}$?`,
      r`3`,
      [[r`7`, r`The powers are taken away, not added.`], [r`$\frac{5}{2}$`, r`The top is a difference, not a ratio.`]],
      r`$a - b = 5x - 2x$.`
    ),
    step(
      r`For $e^{x^2} - \cos x$, write it as $(e^{x^2} - 1) + (1 - \cos x)$. These act like $x^2$ and $\frac{x^2}{2}$.`,
      r`What is $\lim_{x\to0} \frac{e^{x^2} - \cos 2x}{x^2}$?`,
      r`3`,
      [[r`5`, r`$1 - \cos 2x$ is about $\frac{4x^2}{2}$.`], [r`$-1$`, r`The two parts are added.`]],
      r`Add $x^2$ and $\frac{(2x)^2}{2}$.`
    ),
    step(
      r`Do the bottom the same way. In $\frac{e^{x^2} - \cos 3x}{\sin x\log(1 + 2x)}$, the top acts like $\frac{11}{2}x^2$ and the bottom like $2x^2$. So it heads to $\frac{11}{4}$.`,
      r`What is $\lim_{x\to0} \frac{e^{x^2} - \cos 2x}{x\log(1 + 3x)}$?`,
      r`1`,
      [[r`3`, r`The bottom is about $3x^2$.`], [r`$\frac{5}{3}$`, r`You left out the half in $1 - \cos 2x$.`]],
      r`Top is about $3x^2$. Now work out the bottom.`
    )
  ),

  "cetlim-one-to-the-infinity": teaching(
    r`Base to 1, power to infinity: the answer is $e$ raised to $\lim (f - 1)g$.`,
    step(
      r`A base just above 1 with a huge power is not 1. The small extra piles up: $(1 + \frac{1}{x})^x$ heads to $e$, and $(1 + \frac{k}{x})^x$ to $e^k$.`,
      r`What is $\lim_{x\to\infty} (1 + \frac{5}{x})^x$?`,
      r`$e^5$`,
      [[r`1`, r`The power grows as fast as the extra shrinks.`], [r`$5e$`, r`The 5 goes into the power of $e$.`]],
      r`Match it with $(1 + \frac{k}{x})^x$. What is $k$ here?`,
      { title: "The value levels off", axes: { ticks: false }, x: [0, 12], y: [0, 3.5], items: [{ kind: "curve", f: "(1+1/x)^x", x: [0.2, 12] }, { kind: "segment", from: [0, 2.718], to: [12, 2.718], dash: true, tone: "muted", label: "e" }] }
    ),
    step(
      r`Say the base $f$ heads to 1 and the power $g$ grows huge. Then $f^g$ heads to $e^L$, where $L = \lim (f - 1)g$.`,
      r`What is $\lim_{x\to0} (1 + 3x)^{2/x}$?`,
      r`$e^6$`,
      [[r`$e^5$`, r`Multiply $f - 1$ by $g$. Do not add.`], [r`$e^{3/2}$`, r`$g$ is $\frac{2}{x}$, so the 2 multiplies.`]],
      r`$f - 1 = 3x$ and $g = \frac{2}{x}$.`
    ),
    step(
      r`First take 1 away from the base and make one fraction: $\frac{x + 3}{x - 1} - 1 = \frac{4}{x - 1}$. With power $x$, $L = 4$.`,
      r`What is $\lim_{x\to\infty} (\frac{x + 4}{x + 1})^x$?`,
      r`$e^3$`,
      [[r`$e^4$`, r`Take 1 away first: the extra is not $\frac{4}{x}$.`], [r`1`, r`The base heads to 1, but the power is huge.`]],
      r`$\frac{x + 4}{x + 1} - 1$ is what?`
    ),
    step(
      r`It works at a point too. For $(3x - 5)^{4/(x - 2)}$ at 2: $f - 1 = 3(x - 2)$, so $L = 12$.`,
      r`What is $\lim_{x\to1} (2x - 1)^{3/(x - 1)}$?`,
      r`$e^6$`,
      [[r`$e^3$`, r`$f - 1 = 2x - 2$, so there is a 2 as well.`], [r`$e^2$`, r`The 3 on top of the power stays.`]],
      r`Multiply $2x - 2$ by $\frac{3}{x - 1}$.`
    )
  ),

  "cetlim-zero-power-forms-via-logs": teaching(
    r`For $0^0$ or $\infty^0$, take the log first. $x\log x$ heads to 0.`,
    step(
      r`In $x^x$, both the base and the power go to 0. Take the log: the power comes down in front, $\log x^x = x\log x$.`,
      r`What is the log of $x^{\sin x}$?`,
      r`$\sin x \log x$`,
      [[r`$x \log(\sin x)$`, r`The power comes down. The base stays inside the log.`], [r`$(\log x)^{\sin x}$`, r`The log brings the power down to multiply.`]],
      r`Use $\log a^b = b\log a$.`,
      { title: "y = x^x for x > 0", axes: true, x: [0, 2], y: [0, 3], items: [{ kind: "curve", f: "x^x", x: [0.01, 1.7] }] }
    ),
    step(
      r`$x\log x$ heads to 0 as $x \to 0^+$, because $x$ shrinks faster than the size of $\log x$ grows. So $\log x^x \to 0$, and $x^x \to e^0 = 1$.`,
      r`What is $\lim_{x\to0^+} x^{2x}$?`,
      r`1`,
      [[r`0`, r`That is where the log heads. Now undo the log.`], [r`$e^2$`, r`The log is $2 \times x\log x$, and that heads to 0.`]],
      r`Find where $2x\log x$ heads, then take $e$ to it.`
    ),
    step(
      r`Not every power needs logs. $(\sin x)^{1/x}$ at $0^+$ is a tiny base with a huge power, so it heads to 0.`,
      r`What is $\lim_{x\to0^+} x^{-1/x}$?`,
      r`$\infty$`,
      [[r`1`, r`The power does not go to 0. Its size grows huge.`], [r`0`, r`The minus in the power turns the number over.`]],
      r`Try $x = 0.1$: it is $0.1^{-10}$.`
    ),
    step(
      r`A huge base with a tiny power also needs logs. $\log (\frac{1}{x})^{\sin x} = -\sin x\log x$, which acts like $-x\log x \to 0$. So it heads to 1. In a sum, do each part alone.`,
      r`What is $\lim_{x\to0^+} [(\sin x)^{1/x} + (\frac{1}{x})^x]$?`,
      r`1`,
      [[r`2`, r`The first part is not $0^0$. Check its power.`], [r`0`, r`The second part does not go to 0. Take its log.`]],
      r`Do the two parts one at a time. For the second, take its log first.`
    )
  ),
};
