import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Indefinite Integration: Trigonometric Integrals II, Rational Forms and Substitutions. */
export const TEACH: TeachSet = {
  "weierstrass-half-angle": teaching(
    r`Plain $\sin x$ or $\cos x$ below: put $t = \tan\frac{x}{2}$, with $dx = \frac{2\,dt}{1 + t^2}$.`,
    step(
      r`For $\frac{1}{a + b\cos x}$, put $t = \tan\frac{x}{2}$. Then $\sin x = \frac{2t}{1 + t^2}$, $\cos x = \frac{1 - t^2}{1 + t^2}$ and $dx = \frac{2\,dt}{1 + t^2}$. Everything is now in $t$ only.`,
      r`What is $2 + \cos x$ in $t$?`,
      r`$\frac{3 + t^2}{1 + t^2}$`,
      [[r`$\frac{3 - t^2}{1 + t^2}$`, r`The 2 becomes $2 + 2t^2$, and that changes the $t^2$ part too.`], [r`$\frac{3 + t^2}{1 - t^2}$`, r`The bottom of $\cos x$ is $1 + t^2$, and it stays.`]],
      r`Write 2 as $\frac{2 + 2t^2}{1 + t^2}$ and add the tops.`,
      draw("The triangle behind the formulas", { O: [0, 0], A: [3, 0], B: [3, 4] }, [side("O", "A", "1 - t²", false), side("A", "B", "2t", false), side("O", "B", "1 + t²", false), angle("O", "A", "B", "x"), angle("A", "B", "O")])
    ),
    step(
      r`So $\int \frac{dx}{2 + \cos x}$ turns into $\int \frac{2\,dt}{t^2 + 3}$, as the $1 + t^2$ cancels. Now it is the $\tan^{-1}$ form.`,
      r`What is $\int \frac{2\,dt}{t^2 + 3}$?`,
      r`$\frac{2}{\sqrt{3}}\tan^{-1}\frac{t}{\sqrt{3}} + c$`,
      [[r`$2\tan^{-1}\frac{t}{\sqrt{3}} + c$`, r`The $\frac{1}{a}$ in front of $\tan^{-1}$ is missing.`], [r`$\frac{1}{\sqrt{3}}\tan^{-1}\frac{t}{\sqrt{3}} + c$`, r`The 2 on top got lost.`]],
      r`$\int \frac{dt}{t^2 + a^2} = \frac{1}{a}\tan^{-1}\frac{t}{a}$, with $a = \sqrt{3}$.`
    ),
    step(
      r`With $\sin x$ below, use $\sin x = \frac{2t}{1 + t^2}$ the same way. Then $1 + \sin x = \frac{(1 + t)^2}{1 + t^2}$.`,
      r`What is $\int \frac{dx}{1 + \sin x}$?`,
      r`$-\frac{2}{1 + \tan\frac{x}{2}} + c$`,
      [[r`$\frac{2}{1 + \tan\frac{x}{2}} + c$`, r`Integrating $\frac{1}{(1 + t)^2}$ brings a minus.`], [r`$-\frac{1}{1 + \tan\frac{x}{2}} + c$`, r`The 2 from $dx$ got lost.`]],
      r`The integral becomes $\int \frac{2\,dt}{(1 + t)^2}$.`
    ),
    step(
      r`For $\frac{1}{\sin x + \cos x}$, the bottom is $1 + 2t - t^2$ over $1 + t^2$. Write $1 + 2t - t^2 = 2 - (t - 1)^2$. Then use $\int \frac{du}{a^2 - u^2} = \frac{1}{2a}\log\left|\frac{a + u}{a - u}\right|$.`,
      r`What is $\int \frac{2\,dt}{2 - (t - 1)^2}$?`,
      r`$\frac{1}{\sqrt{2}}\log\left|\frac{\sqrt{2} + t - 1}{\sqrt{2} - t + 1}\right| + c$`,
      [[r`$\frac{1}{2\sqrt{2}}\log\left|\frac{\sqrt{2} + t - 1}{\sqrt{2} - t + 1}\right| + c$`, r`The 2 on top got lost.`], [r`$\frac{1}{\sqrt{2}}\log\left|\frac{\sqrt{2} - t + 1}{\sqrt{2} + t - 1}\right| + c$`, r`It is upside down. Match the two parts of the log with the rule again.`]],
      r`Here $a = \sqrt{2}$ and $u = t - 1$. The 2 on top stays in front.`
    )
  ),

  "divide-by-cos-squared": teaching(
    r`Squares of sin and cos, or $\sin 2x$: get everything in $t = \tan x$, then complete the square if needed.`,
    step(
      r`For squares like $\sin^2 x$, divide top and bottom by $\cos^2 x$. The top becomes $\sec^2 x$. A plain number becomes that number times $\sec^2 x$.`,
      r`In $\int \frac{dx}{1 + \sin^2 x}$, what does the bottom become after dividing?`,
      r`$1 + 2\tan^2 x$`,
      [[r`$1 + \tan^2 x$`, r`The 1 is divided too, and it becomes $\sec^2 x$. Then add the other part.`], [r`$2 + \tan^2 x$`, r`$\sec^2 x$ is $1 + \tan^2 x$. Add $\tan^2 x$ to it, and count the plain numbers and the tan parts again.`]],
      r`Divide each part: $\frac{1}{\cos^2 x} + \frac{\sin^2 x}{\cos^2 x}$.`
    ),
    step(
      r`Now $t = \tan x$, and $\sec^2 x\,dx = dt$. So $\int \frac{dx}{4\cos^2 x + 9\sin^2 x} = \int \frac{dt}{4 + 9t^2} = \frac{1}{6}\tan^{-1}\frac{3t}{2}$.`,
      r`What is $\int \frac{dx}{\cos^2 x + 4\sin^2 x}$?`,
      r`$\frac{1}{2}\tan^{-1}(2\tan x) + c$`,
      [[r`$\tan^{-1}(2\tan x) + c$`, r`Differentiating $2t$ gives an extra 2. Divide by it.`], [r`$\frac{1}{2}\tan^{-1}\frac{\tan x}{2} + c$`, r`$4t^2$ is $(2t)^2$, so the inside is $2t$.`]],
      r`It becomes $\int \frac{dt}{1 + (2t)^2}$.`
    ),
    step(
      r`$\sin 2x$ can be divided too. It is $2\sin x\cos x$, so $\frac{\sin 2x}{\cos^2 x} = 2\tan x$. Then put $t = \tan x$ as before.`,
      r`What does $\int \frac{dx}{2 + \sin 2x}$ become?`,
      r`$\int \frac{dt}{2t^2 + 2t + 2}$`,
      [[r`$\int \frac{dt}{2t + 2}$`, r`The plain 2 is divided too. It becomes $2\sec^2 x$, which has a $t^2$ in it.`], [r`$\int \frac{2\,dt}{2t^2 + 2t + 2}$`, r`The top is $\sec^2 x\,dx$, which is just $dt$.`]],
      r`Divide each part by $\cos^2 x$: first the 2, then $\sin 2x$.`
    ),
    step(
      r`If a middle term is left, complete the square: $t^2 + t + 1 = \left(t + \frac{1}{2}\right)^2 + \frac{3}{4}$. Then it is the $\tan^{-1}$ form.`,
      r`What is $\int \frac{dt}{t^2 + t + 1}$?`,
      r`$\frac{2}{\sqrt{3}}\tan^{-1}\frac{2t + 1}{\sqrt{3}} + c$`,
      [[r`$\frac{1}{\sqrt{3}}\tan^{-1}\frac{2t + 1}{\sqrt{3}} + c$`, r`Here $a = \frac{\sqrt{3}}{2}$, so work out $\frac{1}{a}$ again.`], [r`$\tan^{-1}(t^2 + t) + c$`, r`The $\tan^{-1}$ rule needs a square plus a number below.`]],
      r`Use $\frac{1}{a}\tan^{-1}\frac{u}{a}$ with $u = t + \frac{1}{2}$ and $a = \frac{\sqrt{3}}{2}$.`
    )
  ),

  "product-of-sines": teaching(
    r`Take the sine of the difference of the two angles. It splits the fraction into two cots, or two tans.`,
    step(
      r`Look at $\frac{1}{\sin(x - a)\sin(x - b)}$. If you take one angle away from the other, $x$ goes. Only a fixed number is left.`,
      r`What is $(x - a) - (x - b)$?`,
      r`$b - a$`,
      [[r`$a - b$`, r`Open the brackets again. Taking away $-b$ gives $+b$.`], [r`$2x - a - b$`, r`You added them. Taking away makes $x$ cancel.`]],
      r`It is $x - a - x + b$.`
    ),
    step(
      r`Use $\sin(A - B) = \sin A\cos B - \cos A\sin B$. Divide by $\sin A\sin B$: $\frac{\sin(A - B)}{\sin A\sin B} = \cot B - \cot A$.`,
      r`Take $A = x + a$ and $B = x$. What is $\frac{\sin a}{\sin x\,\sin(x + a)}$?`,
      r`$\cot x - \cot(x + a)$`,
      [[r`$\cot(x + a) - \cot x$`, r`It is cot of $B$ first, then cot of $A$.`], [r`$\tan x - \tan(x + a)$`, r`Dividing by sines gives $\frac{\cos}{\sin}$ parts.`]],
      r`Put $B = x$ first in $\cot B - \cot A$.`
    ),
    step(
      r`The number $\sin a$ has no $x$, so it stays outside. And $\int \cot x\,dx = \log|\sin x|$.`,
      r`What is $\int \frac{dx}{\sin x\,\sin(x + a)}$?`,
      r`$\frac{1}{\sin a}\log\left|\frac{\sin x}{\sin(x + a)}\right| + c$`,
      [[r`$\sin a\,\log\left|\frac{\sin x}{\sin(x + a)}\right| + c$`, r`You had $\sin a$ times the fraction. So divide by it.`], [r`$\frac{1}{\sin a}\log\left|\frac{\sin(x + a)}{\sin x}\right| + c$`, r`The part that is taken away goes below in the log.`]],
      r`It is $\frac{1}{\sin a}\int(\cot x - \cot(x + a))\,dx$.`
    ),
    step(
      r`With cos it is the same, but tans come: $\frac{\sin(A - B)}{\cos A\cos B} = \tan A - \tan B$. Remember $\int \tan x\,dx = -\log|\cos x|$.`,
      r`What is $\int \frac{dx}{\cos x\,\cos(x + 1)}$?`,
      r`$\frac{1}{\sin 1}\log\left|\frac{\cos x}{\cos(x + 1)}\right| + c$`,
      [[r`$\frac{1}{\sin 1}\log\left|\frac{\cos(x + 1)}{\cos x}\right| + c$`, r`Each tan integrates with a minus, so the fraction turns over.`], [r`$\frac{1}{\sin 1}\log|\cos x\,\cos(x + 1)| + c$`, r`One tan is taken from the other, so the logs are too.`]],
      r`It is $\frac{1}{\sin 1}\int(\tan(x + 1) - \tan x)\,dx$.`
    )
  ),

  "trig-to-partial-fraction": teaching(
    r`A spare $\cos x\,dx$ gives $t = \sin x$, a spare $\sin x\,dx$ gives $t = \cos x$. Then split into simple fractions.`,
    step(
      r`In $\int \frac{\cos x\,dx}{(1 + \sin x)(3 + \sin x)}$, the top is the derivative of $\sin x$. Put $t = \sin x$, and you get $\int \frac{dt}{(1 + t)(3 + t)}$.`,
      r`With $t = \cos x$, what is $\int \frac{\sin x\,dx}{(1 + \cos x)(2 + \cos x)}$?`,
      r`$-\int \frac{dt}{(1 + t)(2 + t)}$`,
      [[r`$\int \frac{dt}{(1 + t)(2 + t)}$`, r`The derivative of $\cos x$ has a minus.`], [r`$-\int \frac{t\,dt}{(1 + t)(2 + t)}$`, r`$\sin x\,dx$ is all used up in $dt$. No $t$ stays on top.`]],
      r`$dt = -\sin x\,dx$.`
    ),
    step(
      r`Now split. $\frac{1}{(t + 1)(t + 3)} = \frac{1}{2}\left(\frac{1}{t + 1} - \frac{1}{t + 3}\right)$. The 2 is the gap between 1 and 3.`,
      r`How does $\frac{1}{(t + 1)(t + 2)}$ split?`,
      r`$\frac{1}{t + 1} - \frac{1}{t + 2}$`,
      [[r`$\frac{1}{t + 2} - \frac{1}{t + 1}$`, r`Join them again: the top comes out as minus 1.`], [r`$\frac{1}{2}\left(\frac{1}{t + 1} - \frac{1}{t + 2}\right)$`, r`The number in front comes from the gap. Find the gap between 1 and 2 again.`]],
      r`Join each choice into one fraction and look at the top.`
    ),
    step(
      r`Each simple piece gives a log. Then put $\sin x$ back for $t$.`,
      r`What is $\int \frac{\cos x\,dx}{(1 + \sin x)(2 + \sin x)}$?`,
      r`$\log\left|\frac{1 + \sin x}{2 + \sin x}\right| + c$`,
      [[r`$\log|(1 + \sin x)(2 + \sin x)| + c$`, r`The second piece is taken away, so its log is too.`], [r`$\log\left|\frac{2 + \sin x}{1 + \sin x}\right| + c$`, r`It is upside down. The first piece goes on top.`]],
      r`Integrate $\frac{1}{t + 1} - \frac{1}{t + 2}$.`
    ),
    step(
      r`If the top is $\cos^3 x$, take one $\cos x$ out: $\cos^3 x = (1 - \sin^2 x)\cos x$. Then put $t = \sin x$, and everything is in $t$.`,
      r`What is $\int \frac{\cos^3 x}{\sin^2 x + \sin x}\,dx$?`,
      r`$\log|\sin x| - \sin x + c$`,
      [[r`$\log|\sin x| + \sin x + c$`, r`After cancelling $1 + t$, the top is $1 - t$.`], [r`$\log|\cos x| - \cos x + c$`, r`Here $t$ stands for $\sin x$.`]],
      r`$\frac{(1 - t)(1 + t)}{t(1 + t)}$. Cancel, then split.`
    )
  ),

  "fractional-power-tan-trick": teaching(
    r`Powers of sin and cos adding to $-2, -4, \ldots$: write it with $\tan x$ and $\sec^2 x$, then $t = \tan x$.`,
    step(
      r`$\sin^{1/3}x\,\cos^{-7/3}x$ looks hard. The powers add to $-2$. So take $\tan^{1/3}x$, and what is left is $\cos^{-2}x = \sec^2 x$.`,
      r`What is $\sin^{1/2}x\,\cos^{-5/2}x$?`,
      r`$\tan^{1/2}x\,\sec^2 x$`,
      [[r`$\tan^{1/2}x\,\cos^2 x$`, r`The cos left over has a minus power.`], [r`$\tan^{-5/2}x\,\sec^2 x$`, r`$\tan$ takes the power of sin, not of cos.`]],
      r`Split $\cos^{-5/2}x$ as $\cos^{-1/2}x \cdot \cos^{-2}x$.`
    ),
    step(
      r`Now $t = \tan x$ and $dt = \sec^2 x\,dx$. Only a power of $t$ is left, even if it is a fraction.`,
      r`What is $\int \sqrt{\tan x}\,\sec^2 x\,dx$?`,
      r`$\frac{2}{3}\tan^{3/2}x + c$`,
      [[r`$\frac{3}{2}\tan^{3/2}x + c$`, r`You divide by the new power, so the fraction turns over.`], [r`$\frac{1}{2}\tan^{-1/2}x + c$`, r`That is the derivative. Raise the power instead.`]],
      r`It is $\int t^{1/2}\,dt$.`
    ),
    step(
      r`When $\sin x\cos x$ is below, write $\frac{1}{\sin x\cos x} = \frac{\sec^2 x}{\tan x}$.`,
      r`What is $\int \frac{\sqrt{\tan x}}{\sin x\cos x}\,dx$?`,
      r`$2\sqrt{\tan x} + c$`,
      [[r`$\frac{1}{2}\sqrt{\tan x} + c$`, r`Dividing by $\frac{1}{2}$ means times 2.`], [r`$\frac{2}{3}\tan^{3/2}x + c$`, r`The $\tan x$ below takes one power away.`]],
      r`It is $\int t^{1/2} \cdot t^{-1}\,dt$.`
    ),
    step(
      r`If the powers add to $-4$, you get $\sec^4 x$. Keep one $\sec^2 x$ for $dt$. Write the other as $1 + t^2$.`,
      r`What is $\int \frac{\sec^4 x}{\sqrt{\tan x}}\,dx$, with $t = \tan x$?`,
      r`$2\sqrt{t} + \frac{2}{5}t^{5/2} + c$`,
      [[r`$2\sqrt{t} + c$`, r`Only one $\sec^2 x$ went into $dt$. The other is still there.`], [r`$2\sqrt{t} + \frac{5}{2}t^{5/2} + c$`, r`Dividing by $\frac{5}{2}$ turns the fraction over.`]],
      r`It is $\int (1 + t^2)\,t^{-1/2}\,dt$.`
    )
  ),

  "linear-combination-numerator": teaching(
    r`Top $= A \times$ bottom $+ B \times$ derivative of bottom. The answer is $Ax + B\log|\text{bottom}|$.`,
    step(
      r`For $\int \frac{2\sin x + 3\cos x}{\sin x + \cos x}\,dx$, two things are easy: bottom over bottom, and derivative over bottom. So write the top using these two.`,
      r`What is the derivative of the bottom, $\sin x + \cos x$?`,
      r`$\cos x - \sin x$`,
      [[r`$\sin x - \cos x$`, r`Both signs are turned around.`], [r`$\cos x + \sin x$`, r`The derivative of $\cos x$ is minus $\sin x$.`]],
      r`Differentiate $\sin x$ and $\cos x$ one at a time.`
    ),
    step(
      r`Write top $= A(\sin x + \cos x) + B(\cos x - \sin x)$. Match the $\sin x$ numbers, and then the $\cos x$ numbers.`,
      r`$A - B = 2$ and $A + B = 3$. What are $A$ and $B$?`,
      r`$A = \frac{5}{2}$, $B = \frac{1}{2}$`,
      [[r`$A = \frac{1}{2}$, $B = \frac{5}{2}$`, r`These are swapped. Check $A - B = 2$.`], [r`$A = \frac{5}{2}$, $B = -\frac{1}{2}$`, r`Then $A + B$ is 2, not 3.`]],
      r`Add the two equations first.`
    ),
    step(
      r`Then the first part gives $Ax$. The second gives $B\log|\text{bottom}|$.`,
      r`What is $\int \frac{3\sin x + \cos x}{\sin x + \cos x}\,dx$?`,
      r`$2x - \log|\sin x + \cos x| + c$`,
      [[r`$2x + \log|\sin x + \cos x| + c$`, r`Check $B$ again: $A + B$ must be the number with $\cos x$.`], [r`$-x + 2\log|\sin x + \cos x| + c$`, r`$A$ goes with $x$, and $B$ with the log.`]],
      r`$A - B = 3$ and $A + B = 1$.`
    ),
    step(
      r`A fraction in $\tan x$ is the same thing. Multiply top and bottom by $\cos x$ first, so that only sin and cos stay.`,
      r`What is $\int \frac{dx}{1 + \tan x}$?`,
      r`$\frac{x}{2} + \frac{1}{2}\log|\sin x + \cos x| + c$`,
      [[r`$\frac{x}{2} - \frac{1}{2}\log|\sin x + \cos x| + c$`, r`The top is $\cos x$, so $A + B = 1$ and $A - B = 0$.`], [r`$\log|1 + \tan x| + c$`, r`The top is not the derivative of $1 + \tan x$.`]],
      r`It is $\int \frac{\cos x}{\cos x + \sin x}\,dx$.`
    )
  ),
};
