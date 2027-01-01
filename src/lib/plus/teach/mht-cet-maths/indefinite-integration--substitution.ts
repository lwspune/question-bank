import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Indefinite Integration: Integration by Substitution. */
export const TEACH: TeachSet = {
  "u-substitution-basics": teaching(
    r`Find an inside $u$ whose slope is also there. Integrate in $u$, then put $x$ back.`,
    step(
      r`In $\int \cos x\, e^{\sin x}\,dx$, the inside is $\sin x$ and its slope $\cos x$ sits beside it. Call the inside $u$. Then $du = \cos x\,dx$.`,
      r`For $\int 3x^2 \cos(x^3)\,dx$, what should $u$ be?`,
      r`$x^3$`,
      [[r`$3x^2$`, r`That is the slope of the inside, not the inside.`], [r`$\cos(x^3)$`, r`Its slope has a $\sin$, and there is no $\sin$ here.`]],
      r`Look for the part whose slope is $3x^2$.`
    ),
    step(
      r`Now the integral has only $u$. Integrate it, and at the end write the inside back in place of $u$.`,
      r`What is $\int 2x\cos(x^2)\,dx$?`,
      r`$\sin(x^2) + C$`,
      [[r`$-\sin(x^2) + C$`, r`The integral of $\cos u$ is plus $\sin u$.`], [r`$x^2\sin(x^2) + C$`, r`$2x$ is used up in $du$. Do not integrate it again.`]],
      r`With $u = x^2$ it becomes $\int \cos u\,du$.`
    ),
    step(
      r`Sometimes the slope is there except for a number. With $u = x^2$, $du = 2x\,dx$, so $x\,dx = \frac{1}{2}du$.`,
      r`What is $\int x^2 e^{x^3}\,dx$?`,
      r`$\frac{1}{3}e^{x^3} + C$`,
      [[r`$e^{x^3} + C$`, r`The slope of $x^3$ has a 3, and it is missing here.`], [r`$3e^{x^3} + C$`, r`Divide by the 3. Do not multiply.`]],
      r`Take $u = x^3$ and write $x^2\,dx$ using $du$.`
    ),
    step(
      r`The inside can look big, like $\log x$ or $\tan^{-1}$ of something. Check its slope. The slope of $\tan^{-1} x$ is $\frac{1}{1 + x^2}$. For $\tan^{-1}$ of something, put that something in place of $x$, then multiply by its slope.`,
      r`What is $\int \frac{x^2\,\sin(\tan^{-1} x^3)}{1 + x^6}\,dx$?`,
      r`$-\frac{1}{3}\cos(\tan^{-1} x^3) + C$`,
      [[r`$\frac{1}{3}\cos(\tan^{-1} x^3) + C$`, r`The integral of $\sin u$ is minus $\cos u$.`], [r`$-\cos(\tan^{-1} x^3) + C$`, r`Find the slope of $\tan^{-1} x^3$. It has a number that the top does not have.`]],
      r`Take $u = \tan^{-1} x^3$ and find $du$.`
    )
  ),

  "f-prime-over-f-log": teaching(
    r`When the top is the slope of the bottom, the answer is $\log$ of the bottom.`,
    step(
      r`If the top is exactly the slope of the bottom, the integral is $\log$ of the bottom: $\int \frac{\cos x}{\sin x}\,dx = \log|\sin x| + C$.`,
      r`What is $\int \frac{2x}{x^2 + 4}\,dx$?`,
      r`$\log(x^2 + 4) + C$`,
      [[r`$-\frac{1}{x^2 + 4} + C$`, r`That is for a bottom that is squared.`], [r`$2x\log(x^2 + 4) + C$`, r`The $2x$ is used up by the log. It does not stay outside.`]],
      r`What is the slope of $x^2 + 4$?`
    ),
    step(
      r`If the top is off by a number, put that number in and take it out in front.`,
      r`What is $\int \frac{x^2}{x^3 + 1}\,dx$?`,
      r`$\frac{1}{3}\log|x^3 + 1| + C$`,
      [[r`$\log|x^3 + 1| + C$`, r`The slope of the bottom is $3x^2$, but the top is only $x^2$.`], [r`$3\log|x^3 + 1| + C$`, r`Divide by 3, do not multiply.`]],
      r`Write $x^2$ as a third of $3x^2$.`
    ),
    step(
      r`Some hide it. Write the function as a fraction first, such as $\cot x = \frac{\cos x}{\sin x}$.`,
      r`What is $\int \tan x\,dx$?`,
      r`$-\log|\cos x| + C$`,
      [[r`$\log|\cos x| + C$`, r`The slope of $\cos x$ is minus $\sin x$.`], [r`$\sec^2 x + C$`, r`That is the derivative of $\tan x$.`]],
      r`Write $\tan x = \frac{\sin x}{\cos x}$.`
    ),
    step(
      r`The bottom can be a log itself. $\frac{1}{x}$ is the slope of $\log x$, so $\int \frac{dx}{x\log x} = \log|\log x| + C$. Also, the slope of $\log(\sec x + \tan x)$ is $\sec x$.`,
      r`What is $\int \frac{\sec x}{\log(\sec x + \tan x)}\,dx$?`,
      r`$\log|\log(\sec x + \tan x)| + C$`,
      [[r`$\log|\sec x + \tan x| + C$`, r`The bottom is the log, so take one more log of it.`], [r`$\sec x\,\log|\sec x + \tan x| + C$`, r`$\sec x$ is the slope of the bottom. It is used up.`]],
      r`Call the whole bottom $f$. What is $f'$?`
    )
  ),

  "power-of-a-function": teaching(
    r`A power of $f$ times $f'$: add 1 to the power, divide by the new power. Power $-1$ gives a log.`,
    step(
      r`If you see a power of something and the slope of that something, treat it as $u^n$: $\int \sin^2 x\cos x\,dx = \frac{\sin^3 x}{3} + C$.`,
      r`What is $\int 2x(x^2 + 3)^4\,dx$?`,
      r`$\frac{(x^2 + 3)^5}{5} + C$`,
      [[r`$4(x^2 + 3)^3 + C$`, r`You differentiated the power. Raise it instead.`], [r`$\frac{(x^2 + 3)^5}{10x} + C$`, r`The $2x$ becomes $du$. Do not divide by it.`]],
      r`With $u = x^2 + 3$ it is $\int u^4\,du$.`
    ),
    step(
      r`The slope of $\log x$ is $\frac{1}{x}$. So a power of $\log x$ over $x$ is the same shape.`,
      r`What is $\int \frac{(\log x)^3}{x}\,dx$?`,
      r`$\frac{(\log x)^4}{4} + C$`,
      [[r`$\frac{(\log x)^4}{4x} + C$`, r`$\frac{1}{x}$ is used up in $du$.`], [r`$3(\log x)^2 + C$`, r`That is differentiating. Raise the power instead.`]],
      r`Take $u = \log x$.`
    ),
    step(
      r`A squared bottom is a minus power: $\frac{1}{u^2} = u^{-2}$. The same rule works: add 1 to the power, divide by the new power.`,
      r`What is $\int \frac{2x}{(x^2 + 1)^2}\,dx$?`,
      r`$-\frac{1}{x^2 + 1} + C$`,
      [[r`$\frac{1}{x^2 + 1} + C$`, r`The new power is $-1$, and you divide by it.`], [r`$\log(x^2 + 1)^2 + C$`, r`Log is only for the bottom to power 1.`]],
      r`Take $u = x^2 + 1$. Then find $\int u^{-2}\,du$.`
    ),
    step(
      r`The slope may be hidden as a fraction. $\frac{x + 1}{x}$ is $1 + \frac{1}{x}$, the slope of $x + \log x$.`,
      r`What is $\int \frac{(x - 1)(x - \log x)^2}{x}\,dx$?`,
      r`$\frac{(x - \log x)^3}{3} + C$`,
      [[r`$\frac{(x - \log x)^3}{3x} + C$`, r`The $x$ at the bottom is part of $du$.`], [r`$(x - \log x)^3 + C$`, r`After raising the power, divide by the new power.`]],
      r`$\frac{x - 1}{x} = 1 - \frac{1}{x}$. Whose slope is that?`
    )
  ),

  "root-substitutions": teaching(
    r`Call the root $t$. Then change every $x$ and also $dx$ into $t$.`,
    step(
      r`A root gets in the way, so give it a name: $t = \sqrt{x}$. Then $x = t^2$ and $dx = 2t\,dt$. Change all of them.`,
      r`With $t = \sqrt{x}$, what does $\frac{dx}{1 + \sqrt{x}}$ become?`,
      r`$\frac{2t\,dt}{1 + t}$`,
      [[r`$\frac{dt}{1 + t}$`, r`$dx$ is not $dt$. It changes too.`], [r`$\frac{2t\,dt}{1 + t^2}$`, r`$\sqrt{x}$ is $t$, not $t^2$.`]],
      r`Replace $dx$ and $\sqrt{x}$ one at a time.`
    ),
    step(
      r`If $\frac{dx}{\sqrt{x}}$ is already there, it is $\frac{2t\,dt}{t} = 2\,dt$. So $\int \frac{e^{\sqrt{x}}}{\sqrt{x}}\,dx = 2e^{\sqrt{x}} + C$.`,
      r`What is $\int \frac{\sin\sqrt{x}}{\sqrt{x}}\,dx$?`,
      r`$-2\cos\sqrt{x} + C$`,
      [[r`$2\cos\sqrt{x} + C$`, r`Check the sign when you integrate $\sin t$.`], [r`$-\cos\sqrt{x} + C$`, r`$\frac{dx}{\sqrt{x}}$ is $2\,dt$, so a 2 is missing.`]],
      r`It is $\int \sin t \cdot 2\,dt$.`
    ),
    step(
      r`If $t$ is left on the top and bottom, divide first: $\frac{2t}{1 + t} = 2 - \frac{2}{1 + t}$.`,
      r`What is $\int \frac{dx}{1 + \sqrt{x}}$?`,
      r`$2\sqrt{x} - 2\log(1 + \sqrt{x}) + C$`,
      [[r`$\log(1 + \sqrt{x}) + C$`, r`You treated $dx$ as $dt$.`], [r`$2\sqrt{x} + 2\log(1 + \sqrt{x}) + C$`, r`The second part is taken away.`]],
      r`Integrate $2 - \frac{2}{1 + t}$, then put $t = \sqrt{x}$.`
    ),
    step(
      r`For $\sqrt{x + b}$ do the same: $t = \sqrt{x + b}$, so $x = t^2 - b$ and $dx = 2t\,dt$.`,
      r`With $t = \sqrt{x + 4}$, what is $\frac{x\,dx}{\sqrt{x + 4}}$?`,
      r`$2(t^2 - 4)\,dt$`,
      [[r`$2t^2\,dt$`, r`$x$ is $t^2 - 4$, not $t^2$.`], [r`$(t^2 - 4)\,dt$`, r`$dx = 2t\,dt$, and only the $t$ cancels.`]],
      r`Write $x$, the root and $dx$ using $t$.`
    )
  ),

  "reciprocal-power-substitution": teaching(
    r`Take the big power out, or divide by $x^2$. Then the new inside has its slope on top.`,
    step(
      r`With a big power stuck in a root, take it out. For $x > 0$, $(x^2 + 1)^{3/2} = x^3(1 + x^{-2})^{3/2}$, since $x^2$ raised to $\frac{3}{2}$ is $x^3$.`,
      r`What is $(x^4 + 1)^{1/4}$ for $x > 0$?`,
      r`$x(1 + x^{-4})^{1/4}$`,
      [[r`$x^4(1 + x^{-4})^{1/4}$`, r`The power $\frac{1}{4}$ also acts on the $x^4$ taken out.`], [r`$x^{1/4}(1 + x^{-4})^{1/4}$`, r`For a power of a power, multiply 4 by $\frac{1}{4}$.`]],
      r`Write $x^4 + 1 = x^4(1 + x^{-4})$.`
    ),
    step(
      r`Now $u = 1 + x^{-2}$ has $du = -2x^{-3}\,dx$. The $x^{-3}$ needed is already in front.`,
      r`What is $\int x^{-3}(1 + x^{-2})^{-1/2}\,dx$?`,
      r`$-(1 + x^{-2})^{1/2} + C$`,
      [[r`$(1 + x^{-2})^{1/2} + C$`, r`$du$ has a minus sign.`], [r`$-\frac{1}{2}(1 + x^{-2})^{1/2} + C$`, r`The integral of $u^{-1/2}$ is $2u^{1/2}$.`]],
      r`It is $-\frac{1}{2}\int u^{-1/2}\,du$.`
    ),
    step(
      r`Another shape: divide top and bottom by $x^2$. The slope of $x - \frac{1}{x}$ is $1 + \frac{1}{x^2}$, so match the top with it.`,
      r`The top is $1 - \frac{1}{x^2}$. What should $t$ be?`,
      r`$x + \frac{1}{x}$`,
      [[r`$x - \frac{1}{x}$`, r`Its slope has a plus in the middle.`], [r`$\frac{1}{x}$`, r`Its slope is only $-\frac{1}{x^2}$, with no 1.`]],
      r`Differentiate each choice and look for $1 - \frac{1}{x^2}$.`
    ),
    step(
      r`Then write the bottom with $t$. For $t = x - \frac{1}{x}$, squaring gives $x^2 + \frac{1}{x^2} = t^2 + 2$. Also remember $\int \frac{dt}{t^2 + 1} = \tan^{-1} t + C$.`,
      r`What is $\int \frac{x^2 + 1}{x^4 - x^2 + 1}\,dx$?`,
      r`$\tan^{-1}\left(x - \frac{1}{x}\right) + C$`,
      [[r`$\tan^{-1}\left(x + \frac{1}{x}\right) + C$`, r`The slope of $x + \frac{1}{x}$ has a minus, but your top has a plus.`], [r`$\log(x^4 - x^2 + 1) + C$`, r`The top is not the slope of the bottom.`]],
      r`Divide by $x^2$. The bottom becomes $x^2 + \frac{1}{x^2} - 1$.`
    )
  ),

  "exponential-and-special-subs": teaching(
    r`Call the inner exponential $t$. Then $dt = e^x\,dx$, or $a^x\log a\,dx$.`,
    step(
      r`Put $t = e^x$. Then $dt = e^x\,dx$. So $\int \frac{e^x}{1 + e^{2x}}\,dx$ becomes $\int \frac{dt}{1 + t^2}$.`,
      r`What is $\int e^x \cos(e^x)\,dx$?`,
      r`$\sin(e^x) + C$`,
      [[r`$e^x\sin(e^x) + C$`, r`$e^x\,dx$ is $dt$. It does not stay.`], [r`$-\sin(e^x) + C$`, r`The integral of $\cos t$ is plus $\sin t$.`]],
      r`With $t = e^x$ it is $\int \cos t\,dt$.`
    ),
    step(
      r`If there is no spare $e^x$ on top, use $dx = \frac{dt}{t}$.`,
      r`With $t = e^x$, what is $\frac{dx}{e^x + 1}$?`,
      r`$\frac{dt}{t(t + 1)}$`,
      [[r`$\frac{dt}{t + 1}$`, r`$dx$ is not $dt$ here.`], [r`$\frac{t\,dt}{t + 1}$`, r`From $dt = t\,dx$, divide by $t$.`]],
      r`First write $dx$ using $dt$ and $t$.`
    ),
    step(
      r`For $\sqrt{e^x - 1}$, call the whole root $t$. Then $t^2 = e^x - 1$, so $2t\,dt = e^x\,dx$ and $dx = \frac{2t\,dt}{t^2 + 1}$, and the integral is $\int \frac{2t^2}{t^2 + 1}\,dt$.`,
      r`What is $\int \frac{2t^2}{t^2 + 1}\,dt$?`,
      r`$2t - 2\tan^{-1} t + C$`,
      [[r`$2t + 2\tan^{-1} t + C$`, r`$t^2 = (t^2 + 1) - 1$, so the second part is minus.`], [r`$2\log(t^2 + 1) + C$`, r`The top is not the slope of the bottom.`]],
      r`Divide first: $\frac{2t^2}{t^2 + 1} = 2 - \frac{2}{t^2 + 1}$.`
    ),
    step(
      r`In a tower like $a^{a^x}$, name the inner one: $u = a^x$. Then $du = a^x\log a\,dx$, and $a^u$ integrates to $\frac{a^u}{\log a}$.`,
      r`What is $\int 2^{2^x} \cdot 2^x\,dx$?`,
      r`$\frac{2^{2^x}}{(\log 2)^2} + C$`,
      [[r`$\frac{2^{2^x}}{\log 2} + C$`, r`Check $du$ again. The slope of $2^x$ is not just $2^x$.`], [r`$2^{2^x}(\log 2)^2 + C$`, r`The logs divide when you integrate.`]],
      r`With $u = 2^x$, $2^x\,dx = \frac{du}{\log 2}$.`
    )
  ),
};
