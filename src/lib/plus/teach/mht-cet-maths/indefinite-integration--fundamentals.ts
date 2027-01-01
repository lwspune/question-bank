import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Indefinite Integration: Foundations. */
export const TEACH: TeachSet = {
  "antiderivative-and-constant": teaching(
    r`Integrating undoes differentiating. Add $+C$, and check by differentiating your answer.`,
    step(
      r`Differentiating takes $x^3$ to $3x^2$. Integrating goes the other way: it asks which function has this slope.`,
      r`Which function has the derivative $2x$?`,
      r`$x^2$`,
      [[r`$2$`, r`That is the derivative of $2x$. Go the other way.`], [r`$2x^2$`, r`Its derivative is $4x$.`]],
      r`Differentiate each option and look for $2x$.`
    ),
    step(
      r`A plain number has slope 0. So $x^3$, $x^3 + 1$ and $x^3 - 8$ all have slope $3x^2$. Their curves are the same shape, moved up or down.`,
      r`Which one does not have the derivative $3x^2$?`,
      r`$x^3 + x$`,
      [[r`$x^3 + 5$`, r`The 5 adds no slope, so this one does give $3x^2$.`], [r`$x^3 - 2$`, r`The $-2$ adds no slope, so this one does give $3x^2$.`]],
      r`Which added part has a slope of its own?`,
      { title: "Same slope, moved up or down", axes: { ticks: false }, items: [{ kind: "curve", f: "x^3", x: [-1.3, 1.3] }, { kind: "curve", f: "x^3+1.5", x: [-1.3, 1.3] }, { kind: "curve", f: "x^3-1.5", x: [-1.3, 1.3] }] }
    ),
    step(
      r`We cannot tell which number was there. So we write $+C$ for any number: $\int 2x\,dx = x^2 + C$. Read $\int \ldots dx$ as: integrate this, with $x$ as the letter.`,
      r`What is $\int 4x^3\,dx$?`,
      r`$x^4 + C$`,
      [[r`$x^4$`, r`That is only one of the answers. Any number can be added.`], [r`$12x^2 + C$`, r`You differentiated. Integrate instead.`]],
      r`Which function has the slope $4x^3$? Then allow any number.`
    ),
    step(
      r`So if a question gives you the result of an integral, differentiate it. That gives back everything that was inside. Then compare the two sides.`,
      r`$\int g(x)\,e^x\,dx = x e^x + C$. What is $g(x)$?`,
      r`$x + 1$`,
      [[r`$x$`, r`That is read off the result. Differentiate $x e^x$ first, then compare.`], [r`$x e^x + e^x$`, r`That is all of $g(x)\,e^x$. Take the $e^x$ out to leave $g(x)$.`]],
      r`Product rule: the slope of $x$ times $e^x$, plus $x$ times the slope of $e^x$, which is $e^x$.`
    )
  ),

  "standard-formulae-table": teaching(
    r`Power: add 1, divide by the new power. But $\int \frac{1}{x}\,dx = \log|x| + C$.`,
    step(
      r`For a power of $x$: raise the power by 1, then divide by the new power. Differentiate and you get the power back.`,
      r`What is $\int x^4\,dx$?`,
      r`$\frac{x^5}{5} + C$`,
      [[r`$4x^3 + C$`, r`That is the derivative.`], [r`$x^5 + C$`, r`Differentiating $x^5$ gives $5x^4$. Divide by 5.`]],
      r`The new power is 5.`
    ),
    step(
      r`For $\frac{1}{x}$ that rule would divide by 0. It has its own answer: $\int \frac{1}{x}\,dx = \log|x| + C$.`,
      r`What is $\int \left(x^2 + \frac{1}{x}\right) dx$?`,
      r`$\frac{x^3}{3} + \log|x| + C$`,
      [[r`$\frac{x^3}{3} - \frac{1}{x^2} + C$`, r`$-\frac{1}{x^2}$ is the derivative of $\frac{1}{x}$.`], [r`$\frac{x^3}{3} + x + C$`, r`$x$ is the integral of 1, not of $\frac{1}{x}$.`]],
      r`Take the two terms one at a time.`
    ),
    step(
      r`Three from trigonometry: $\sin x$ gives $-\cos x$, $\cos x$ gives $\sin x$, and $\sec^2 x$ gives $\tan x$. $e^x$ stays $e^x$.`,
      r`What is $\int (\sin x + \sec^2 x)\,dx$?`,
      r`$-\cos x + \tan x + C$`,
      [[r`$\cos x + \tan x + C$`, r`The slope of $\cos x$ is $-\sin x$, so a minus is needed.`], [r`$-\cos x + \sec x + C$`, r`The slope of $\sec x$ is not $\sec^2 x$.`]],
      r`Check each term by differentiating it.`
    ),
    step(
      r`One more: $\int \frac{dx}{\sqrt{a^2 - (x - k)^2}} = \sin^{-1}\frac{x - k}{a} + C$, for $a > 0$. To use it, first make a square: $2x - x^2 = 1 - (x - 1)^2$.`,
      r`What is $\int \frac{dx}{\sqrt{4x - x^2}}$?`,
      r`$\sin^{-1}\frac{x - 2}{2} + C$`,
      [[r`$\sin^{-1}(x - 2) + C$`, r`Here $a^2$ is 4, so divide by $a = 2$.`], [r`$\sin^{-1}\frac{x + 2}{2} + C$`, r`$(x + 2)^2$ would give $-4x$. Check the sign.`]],
      r`Write $4x - x^2$ as $4 - (x - 2)^2$.`
    )
  ),

  "linear-argument-rule": teaching(
    r`Inside is $ax + b$: use the usual formula, then divide by $a$. Only for a linear inside.`,
    step(
      r`The slope of $\sin 3x$ is $3\cos 3x$: an extra 3 comes out. Going back, we divide by it: $\int \cos 3x\,dx = \frac{\sin 3x}{3} + C$.`,
      r`What is $\int e^{5x}\,dx$?`,
      r`$\frac{e^{5x}}{5} + C$`,
      [[r`$5e^{5x} + C$`, r`Multiplying by 5 is for differentiating.`], [r`$e^{5x} + C$`, r`Its slope is $5e^{5x}$, five times too big.`]],
      r`Differentiate $e^{5x}$ and see what extra number appears.`
    ),
    step(
      r`This works for any inside of the form $ax + b$. Use the usual rule on the whole bracket, then divide by $a$.`,
      r`What is $\int (2x + 1)^3\,dx$?`,
      r`$\frac{(2x + 1)^4}{8} + C$`,
      [[r`$\frac{(2x + 1)^4}{4} + C$`, r`Divide by the 2 in front of $x$ as well.`], [r`$\frac{(2x + 1)^4}{2} + C$`, r`The new power 4 must divide too.`]],
      r`Divide by the new power and also by 2.`
    ),
    step(
      r`If the number in front of $x$ is minus, divide by that minus number.`,
      r`What is $\int \frac{dx}{1 - 3x}$?`,
      r`$-\frac{1}{3}\log|1 - 3x| + C$`,
      [[r`$\frac{1}{3}\log|1 - 3x| + C$`, r`The number in front of $x$ is $-3$, not 3.`], [r`$-3\log|1 - 3x| + C$`, r`Divide by $-3$, do not multiply.`]],
      r`Start with $\log|1 - 3x|$ and fix the number.`
    ),
    step(
      r`We could divide because the slope of $ax + b$ is one fixed number, $a$. Such an inside is called linear. If the slope of the inside changes with $x$, this shortcut fails.`,
      r`For which one can you just divide by a number?`,
      r`$\int \cos(4x - 1)\,dx$`,
      [[r`$\int \cos(x^2)\,dx$`, r`The slope of $x^2$ is $2x$, which changes with $x$.`], [r`$\int (x^2 + 1)^5\,dx$`, r`The inside has $x^2$, so it is not linear.`]],
      r`Find the slope of each inside. Which one has no $x$ left in it?`
    )
  ),

  "algebraic-pre-processing": teaching(
    r`Simplify first: cancel, split the fraction, divide out or use an identity. Then integrate.`,
    step(
      r`There is no rule for integrating a top and a bottom separately. Cancel first: $\frac{x^2 - 9}{x - 3}$ is just $x + 3$.`,
      r`What is $\int \frac{x^2 - 4}{x + 2}\,dx$?`,
      r`$\frac{x^2}{2} - 2x + C$`,
      [[r`$\frac{x^2}{2} + 2x + C$`, r`Check the factor that is left after cancelling.`], [r`$x - 2 + C$`, r`You cancelled but did not integrate.`]],
      r`Factor $x^2 - 4$ as a difference of squares.`
    ),
    step(
      r`If the bottom is one term, divide every term of the top by it: $\frac{x^3 + 1}{x} = x^2 + \frac{1}{x}$.`,
      r`What is $\int \frac{x^2 + 3}{x}\,dx$?`,
      r`$\frac{x^2}{2} + 3\log|x| + C$`,
      [[r`$\frac{x^2}{2} + 3x + C$`, r`The 3 must be divided by $x$ too.`], [r`$x + \frac{3}{x} + C$`, r`That is the split fraction. Now integrate it.`]],
      r`It splits into $x$ and $\frac{3}{x}$.`
    ),
    step(
      r`If the top's power is as big as the bottom's, make the bottom appear on top: $x^2 = (x^2 + 1) - 1$. Also use $\int \frac{dx}{x^2 + 1} = \tan^{-1} x + C$.`,
      r`What is $\int \frac{x^2}{x^2 + 1}\,dx$?`,
      r`$x - \tan^{-1} x + C$`,
      [[r`$x + \tan^{-1} x + C$`, r`A 1 was taken away, so the second part is minus.`], [r`$\log(x^2 + 1) + C$`, r`The slope of the bottom is $2x$, and the top is not that.`]],
      r`It is $1 - \frac{1}{x^2 + 1}$.`
    ),
    step(
      r`An identity can clear a hard-looking function. For $0 \le x \le 1$, $\sin^{-1}\sqrt{1 - x^2}$ is just $\cos^{-1} x$.`,
      r`What is $\int (\sin^{-1} x + \cos^{-1} x)\,dx$?`,
      r`$\frac{\pi x}{2} + C$`,
      [[r`$\frac{\pi}{2} + C$`, r`That is what is inside. Now integrate it.`], [r`$C$`, r`The two angles add to a right angle, not to 0.`]],
      r`$\sin^{-1} x$ means the angle whose sine is $x$. In a right triangle, what do the two sharp angles add to?`
    )
  ),

  "boundary-value-problems": teaching(
    r`Integrate first, keep $C$, then put the given point in to find $C$.`,
    step(
      r`A given value picks one curve out of the whole family. Integrate, then put the point in to find $C$.`,
      r`$f'(x) = 2x$ and $f(3) = 10$. What is $f(x)$?`,
      r`$x^2 + 1$`,
      [[r`$x^2 + 10$`, r`10 is the value of $f(3)$, not of $C$.`], [r`$x^2$`, r`Then $f(3)$ would be 9.`]],
      r`$f(x) = x^2 + C$. Put $x = 3$.`
    ),
    step(
      r`Write a power from the bottom as a minus power: $\frac{2}{x^3} = 2x^{-3}$. Add 1 to the power and divide: $-\frac{1}{x^2}$.`,
      r`What is $\int \frac{4}{x^3}\,dx$?`,
      r`$-\frac{2}{x^2} + C$`,
      [[r`$\frac{2}{x^2} + C$`, r`You divide by $-2$, so a minus comes.`], [r`$-\frac{1}{x^4} + C$`, r`Add 1 to $-3$. Do not take 1 away.`]],
      r`Start from $4x^{-3}$.`
    ),
    step(
      r`With two terms it is the same. Integrate every term first, keep $C$, and only then put in the point.`,
      r`$f'(x) = 3x^2 - \frac{1}{x^2}$ and $f(1) = 5$. What is $C$?`,
      r`3`,
      [[r`5`, r`Check a sign. $-\frac{1}{x^2}$ integrates to plus $\frac{1}{x}$.`], [r`7`, r`You added the other terms to 5. Take them away.`]],
      r`$f(x) = x^3 + \frac{1}{x} + C$.`
    ),
    step(
      r`If $f'$ has an unknown $k$, use the value of $f'$ to find $k$. Then integrate, and use the value of $f$ to find $C$.`,
      r`$f'(x) = k\cos x$, $f'(0) = 3$ and $f\left(\frac{\pi}{2}\right) = 8$. What is $f(x)$?`,
      r`$3\sin x + 5$`,
      [[r`$3\sin x + 8$`, r`$\sin\frac{\pi}{2}$ is 1, so $C$ is not 8.`], [r`$-3\sin x + 11$`, r`The integral of $\cos x$ is plus $\sin x$.`]],
      r`Find $k$ from $f'(0) = 3$ first. Then integrate.`
    )
  ),

  "reconstruct-the-function": teaching(
    r`First find $f(x)$ in plain form. Then simplify, and only then integrate.`,
    step(
      r`$(f \circ f)(x)$ means $f(f(x))$: put the whole of $f(x)$ in place of $x$.`,
      r`$f(x) = x + 2$. What is $f(f(x))$?`,
      r`$x + 4$`,
      [[r`$(x + 2)^2$`, r`That multiplies $f$ by itself. Put $f$ inside $f$.`], [r`$2x + 4$`, r`That adds $f$ twice. Put $f$ inside $f$.`]],
      r`Write $f$ of $(x + 2)$.`
    ),
    step(
      r`With a fraction, do the same. Then multiply top and bottom by the bottom of the small fraction to clear it.`,
      r`$f(x) = \frac{x}{1 - x}$. What is $f(f(x))$?`,
      r`$\frac{x}{1 - 2x}$`,
      [[r`$\frac{x^2}{(1 - x)^2}$`, r`That is $f$ times $f$.`], [r`$\frac{x}{1 - x^2}$`, r`In the new bottom, $x$ is taken away again, not multiplied.`]],
      r`It is $\frac{x}{1 - x}$ divided by $1 - \frac{x}{1 - x}$.`
    ),
    step(
      r`Now integrate what you built. If the top's power equals the bottom's, divide first: $\frac{x}{x - 1} = 1 + \frac{1}{x - 1}$.`,
      r`What is $\int \frac{x}{x + 1}\,dx$?`,
      r`$x - \log|x + 1| + C$`,
      [[r`$x + \log|x + 1| + C$`, r`$x = (x + 1) - 1$, so the second part is minus.`], [r`$x\log|x + 1| + C$`, r`The top $x$ cannot be taken out of the integral.`]],
      r`It is $1 - \frac{1}{x + 1}$.`
    ),
    step(
      r`If you are told $f(g(x))$, call $t = g(x)$, write $x$ using $t$, and put it in. That gives $f(t)$.`,
      r`$f(2x + 1) = 4x$. What is $f(t)$?`,
      r`$2t - 2$`,
      [[r`$4t$`, r`$t$ is $2x + 1$, not $x$.`], [r`$2t + 2$`, r`$x = \frac{t - 1}{2}$, with a minus.`]],
      r`From $t = 2x + 1$, find $x$, then work out $4x$.`
    )
  ),

  "cetii-trig-simplification-toolkit": teaching(
    r`$1 + \cos x = 2\cos^2\frac{x}{2}$, $1 - \cos x = 2\sin^2\frac{x}{2}$. A root of a square needs the sign checked.`,
    step(
      r`One plus or minus a cosine becomes 2 times a square, and the angle halves: $1 - \cos 4x = 2\sin^2 2x$. With plus you get $\cos^2$.`,
      r`What is $1 + \cos 6x$?`,
      r`$2\cos^2 3x$`,
      [[r`$2\cos^2 6x$`, r`The angle must halve.`], [r`$2\sin^2 3x$`, r`$\sin^2$ goes with the minus sign.`]],
      r`Plus means cos. Take half of $6x$.`
    ),
    step(
      r`This turns a hard bottom into a standard integral. $\frac{1}{1 + \cos x} = \frac{1}{2}\sec^2\frac{x}{2}$, and its integral is $\tan\frac{x}{2} + C$. Its partner: the slope of $\cot x$ is $-\csc^2 x$, where $\csc x = \frac{1}{\sin x}$.`,
      r`What is $\int \frac{dx}{1 - \cos x}$?`,
      r`$-\cot\frac{x}{2} + C$`,
      [[r`$\cot\frac{x}{2} + C$`, r`The slope of $\cot$ is minus $\csc^2$.`], [r`$-\frac{1}{2}\cot\frac{x}{2} + C$`, r`Dividing by the $\frac{1}{2}$ from $\frac{x}{2}$ doubles it.`]],
      r`It is $\frac{1}{2}\csc^2\frac{x}{2}$.`
    ),
    step(
      r`$1 - \sin 2x = (\sin x - \cos x)^2$. Its root is never minus, so take the difference the way that is plus on the interval.`,
      r`For $0 < x < \frac{\pi}{4}$, what is $\sqrt{1 - \sin 2x}$?`,
      r`$\cos x - \sin x$`,
      [[r`$\sin x - \cos x$`, r`Below $45^\circ$ this is minus, and a root is never minus.`], [r`$\cos x + \sin x$`, r`That is the root of $1 + \sin 2x$.`]],
      r`Below $45^\circ$, which is bigger: sin or cos?`
    ),
    step(
      r`Two more to know: $\sec x + \tan x = \tan\left(\frac{\pi}{4} + \frac{x}{2}\right)$ and $\sec x - \tan x = \tan\left(\frac{\pi}{4} - \frac{x}{2}\right)$. Then $\tan^{-1}$ can undo the tan.`,
      r`For small $x$, what is $\int \tan^{-1}(\sec x - \tan x)\,dx$?`,
      r`$\frac{\pi x}{4} - \frac{x^2}{4} + C$`,
      [[r`$\frac{\pi x}{4} + \frac{x^2}{4} + C$`, r`That comes from the plus sign, $\sec x + \tan x$.`], [r`$\frac{\pi}{4} - \frac{x}{2} + C$`, r`That is what is inside. Now integrate it.`]],
      r`Write the inside as one tan, drop the $\tan^{-1}$, then integrate term by term.`
    )
  ),
};
