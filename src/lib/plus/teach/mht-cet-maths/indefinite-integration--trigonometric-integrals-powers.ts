import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Indefinite Integration: Trigonometric Integrals I, Powers and Identities. */
export const TEACH: TeachSet = {
  "standard-trig-integrals": teaching(
    r`tan gives $\log|\sec x|$, cot gives $\log|\sin x|$, sec gives $\log|\sec x + \tan x|$, cosec gives $\log|\mathrm{cosec}\,x - \cot x|$.`,
    step(
      r`When the top is the derivative of the bottom, the integral is the log of the bottom. $\tan x = \frac{\sin x}{\cos x}$, and the top is minus the derivative of the bottom. So $\int \tan x\,dx = -\log|\cos x| + c$, which is also $\log|\sec x| + c$.`,
      r`Use the same idea. What is $\int \cot x\,dx$?`,
      r`$\log|\sin x| + c$`,
      [[r`$-\log|\sin x| + c$`, r`The derivative of $\sin x$ is plus $\cos x$, so no minus comes.`], [r`$\log|\cos x| + c$`, r`Take the log of the bottom. Write cot as a fraction and see what is below.`]],
      r`$\cot x = \frac{\cos x}{\sin x}$. Is the top the derivative of the bottom?`
    ),
    step(
      r`For $\sec x$ there is a trick. Multiply top and bottom by $\sec x + \tan x$. The top becomes $\sec^2 x + \sec x\tan x$, which is the derivative of the new bottom.`,
      r`So what is $\int \sec x\,dx$?`,
      r`$\log|\sec x + \tan x| + c$`,
      [[r`$\log|\sec x| + c$`, r`Look at the new bottom. It is more than $\sec x$.`], [r`$\sec x\tan x + c$`, r`That is the derivative of $\sec x$. We want the integral.`]],
      r`Top is the derivative of the bottom, so take the log of the bottom.`
    ),
    step(
      r`For $\mathrm{cosec}\,x$, use $\mathrm{cosec}\,x - \cot x$ in the same way. This works only if the new top is the derivative of that bracket.`,
      r`What is the derivative of $\mathrm{cosec}\,x - \cot x$?`,
      r`$\mathrm{cosec}^2 x - \mathrm{cosec}\,x\cot x$`,
      [[r`$-\mathrm{cosec}\,x\cot x - \mathrm{cosec}^2 x$`, r`The derivative of $\cot x$ is minus, and the minus in front turns it into plus.`], [r`$\mathrm{cosec}\,x\cot x - \mathrm{cosec}^2 x$`, r`Both signs are turned around.`]],
      r`Derivative of $\mathrm{cosec}\,x$ is $-\mathrm{cosec}\,x\cot x$. Derivative of $\cot x$ is $-\mathrm{cosec}^2 x$.`
    ),
    step(
      r`So $\int \mathrm{cosec}\,x\,dx = \log|\mathrm{cosec}\,x - \cot x| + c$. If the angle is like $3x$, use the same result and divide by 3.`,
      r`What is $\int \tan 5x\,dx$?`,
      r`$\frac{1}{5}\log|\sec 5x| + c$`,
      [[r`$\log|\sec 5x| + c$`, r`Differentiate this and an extra 5 comes out. Take care of it.`], [r`$5\log|\sec 5x| + c$`, r`Differentiating multiplies by 5, so integrating does the opposite.`]],
      r`First write the answer for $\tan x$. Then put $5x$ and fix the extra 5.`
    )
  ),

  "power-reduction": teaching(
    r`Keep one $\sec^2 x$ next to a power of $\tan x$. For an odd power of sin, keep one $\sin x$ and put $t = \cos x$.`,
    step(
      r`We have no direct result for $\tan^2 x$, but we do for $\sec^2 x$. So write $\tan^2 x = \sec^2 x - 1$. Then $\int \tan^2 x\,dx = \tan x - x + c$.`,
      r`$\cot^2 x = \mathrm{cosec}^2 x - 1$. What is $\int \cot^2 x\,dx$?`,
      r`$-\cot x - x + c$`,
      [[r`$\cot x - x + c$`, r`$\int \mathrm{cosec}^2 x\,dx$ comes with a minus.`], [r`$\frac{\cot^3 x}{3} + c$`, r`The power rule needs the derivative of $\cot x$ next to it. It is not there.`]],
      r`Integrate $\mathrm{cosec}^2 x$ and $-1$ one at a time.`
    ),
    step(
      r`$\sec^2 x$ is the derivative of $\tan x$. So with $t = \tan x$, $\int \tan^2 x \sec^2 x\,dx = \int t^2\,dt = \frac{\tan^3 x}{3} + c$.`,
      r`What is $\int \cot^2 x\,\mathrm{cosec}^2 x\,dx$?`,
      r`$-\frac{\cot^3 x}{3} + c$`,
      [[r`$\frac{\cot^3 x}{3} + c$`, r`The derivative of $\cot x$ is $-\mathrm{cosec}^2 x$, with a minus.`], [r`$-\cot^3 x + c$`, r`$\int t^2\,dt$ has a 3 below it.`]],
      r`Put $t = \cot x$. Then what is $\mathrm{cosec}^2 x\,dx$?`
    ),
    step(
      r`For a 4th power, take out one square and change it: $\tan^4 x = \tan^2 x \sec^2 x - \tan^2 x$. Now both parts are ones you can do.`,
      r`$\cot^4 x = \cot^2 x\,\mathrm{cosec}^2 x - \cot^2 x$. What is $\int \cot^4 x\,dx$?`,
      r`$-\frac{\cot^3 x}{3} + \cot x + x + c$`,
      [[r`$-\frac{\cot^3 x}{3} - \cot x - x + c$`, r`The second integral is taken away, so both of its signs change.`], [r`$\frac{\cot^3 x}{3} + \cot x + x + c$`, r`The first part needs a minus, as $t = \cot x$ gives $dt$ with a minus.`]],
      r`You found both integrals in the last two steps. Take the second away from the first.`
    ),
    step(
      r`For an odd power of sin, keep one $\sin x$ aside: $\sin^3 x = (1 - \cos^2 x)\sin x$. Put $t = \cos x$, so $\sin x\,dx = -dt$.`,
      r`$\sin^5 x = (1 - \cos^2 x)^2 \sin x$ and $t = \cos x$. What is $\int \sin^5 x\,dx$?`,
      r`$-t + \frac{2t^3}{3} - \frac{t^5}{5} + c$`,
      [[r`$t - \frac{2t^3}{3} + \frac{t^5}{5} + c$`, r`$\sin x\,dx$ is $-dt$, so a minus must stay.`], [r`$-t + \frac{t^5}{5} + c$`, r`$(1 - t^2)^2$ has a middle term. Open it fully.`]],
      r`$(1 - t^2)^2 = 1 - 2t^2 + t^4$. Integrate, with a minus in front.`
    )
  ),

  "identity-simplification": teaching(
    r`Before integrating, use one identity to remove the power, the product or the $1 + \cos x$.`,
    step(
      r`A square of sin or cos cannot be integrated directly. Remove the square: $\cos^2 x = \frac{1 + \cos 2x}{2}$ and $\sin^2 x = \frac{1 - \cos 2x}{2}$.`,
      r`What is $\int \sin^2 x\,dx$?`,
      r`$\frac{x}{2} - \frac{\sin 2x}{4} + c$`,
      [[r`$\frac{x}{2} - \frac{\sin 2x}{2} + c$`, r`Integrating $\cos 2x$ gives one more 2 below.`], [r`$\frac{\sin^3 x}{3} + c$`, r`The power rule needs $\cos x$ next to $\sin^2 x$. It is not there.`]],
      r`Integrate $\frac{1}{2}$ and $-\frac{\cos 2x}{2}$ one at a time.`
    ),
    step(
      r`For $\frac{1}{\sin^2 x\cos^2 x}$, write the top 1 as $\sin^2 x + \cos^2 x$ and split. You get $\sec^2 x + \mathrm{cosec}^2 x$. So a product of sec and cosec squares becomes a sum.`,
      r`What is $\int \sec^2 2x\,\mathrm{cosec}^2 2x\,dx$?`,
      r`$\frac{1}{2}(\tan 2x - \cot 2x) + c$`,
      [[r`$\tan 2x - \cot 2x + c$`, r`The angle is $2x$, so you must also divide by 2.`], [r`$\frac{1}{2}(\tan 2x + \cot 2x) + c$`, r`$\int \mathrm{cosec}^2$ gives minus cot.`]],
      r`It is $\int (\sec^2 2x + \mathrm{cosec}^2 2x)\,dx$.`
    ),
    step(
      r`For $\sin^3 x\cos^3 x$, first use $\sin x\cos x = \frac{1}{2}\sin 2x$. Then $\sin^3\theta = \frac{3\sin\theta - \sin 3\theta}{4}$. So it becomes $\frac{1}{32}(3\sin 2x - \sin 6x)$, with no powers.`,
      r`What is $\int \sin^3 x\cos^3 x\,dx$?`,
      r`$\frac{1}{32}\left(-\frac{3}{2}\cos 2x + \frac{1}{6}\cos 6x\right) + c$`,
      [[r`$\frac{1}{32}\left(\frac{3}{2}\cos 2x - \frac{1}{6}\cos 6x\right) + c$`, r`The integral of sin is minus cos.`], [r`$\frac{1}{32}(-3\cos 2x + \cos 6x) + c$`, r`Divide each term by its inside number.`]],
      r`Integrate $3\sin 2x$ and $\sin 6x$ one at a time.`
    ),
    step(
      r`$1 + \cos x$ on the bottom is a sign to use half angles: $1 + \cos x = 2\cos^2\frac{x}{2}$. So $\int \frac{dx}{1 + \cos x} = \int \frac{1}{2}\sec^2\frac{x}{2}\,dx = \tan\frac{x}{2} + c$.`,
      r`$1 - \cos x = 2\sin^2\frac{x}{2}$. What is $\int \frac{dx}{1 - \cos x}$?`,
      r`$-\cot\frac{x}{2} + c$`,
      [[r`$\cot\frac{x}{2} + c$`, r`$\int \mathrm{cosec}^2$ comes with a minus.`], [r`$-\frac{1}{2}\cot\frac{x}{2} + c$`, r`The angle $\frac{x}{2}$ gives a 2 on top, which removes your $\frac{1}{2}$.`]],
      r`It is $\int \frac{1}{2}\,\mathrm{cosec}^2\frac{x}{2}\,dx$.`
    )
  ),

  "inverse-trig-argument": teaching(
    r`Make the inside a tan or a sin. The inverse cancels it, and only a simple expression in $x$ is left.`,
    step(
      r`$\tan^{-1}$ undoes $\tan$, so for small angles $\tan^{-1}(\tan x) = x$. Then $\int \tan^{-1}(\tan x)\,dx = \int x\,dx = \frac{x^2}{2} + c$.`,
      r`For small $x$, what is $\int \sin^{-1}(\sin 3x)\,dx$?`,
      r`$\frac{3x^2}{2} + c$`,
      [[r`$3x + c$`, r`That is the function after cancelling. It still has to be integrated.`], [r`$\frac{x^2}{6} + c$`, r`The 3 is on top. It stays there when you integrate $3x$.`]],
      r`First cancel $\sin^{-1}$ with $\sin$. Then integrate what is left.`
    ),
    step(
      r`Often the inside is not a plain tan yet. Use double angles: $\frac{\sin 2x}{1 + \cos 2x} = \frac{2\sin x\cos x}{2\cos^2 x} = \tan x$.`,
      r`So what is $\frac{\sin x}{1 + \cos x}$?`,
      r`$\tan\frac{x}{2}$`,
      [[r`$\tan x$`, r`That came from $\sin 2x$ over $1 + \cos 2x$. Here the angles are not $2x$.`], [r`$\cot\frac{x}{2}$`, r`That is $\frac{1 + \cos x}{\sin x}$, the upside down one.`]],
      r`The example had $2x$ and gave $x$. Here you start with $x$.`
    ),
    step(
      r`If $\sin^{-1}$ has a cos inside, change the cos to a sin: $\cos x = \sin\left(\frac{\pi}{2} - x\right)$. For $x$ between 0 and $\frac{\pi}{2}$ the two then cancel.`,
      r`What is $\int \sin^{-1}(\cos x)\,dx$?`,
      r`$\frac{\pi x}{2} - \frac{x^2}{2} + c$`,
      [[r`$\frac{\pi x}{2} + \frac{x^2}{2} + c$`, r`The minus in front of $x$ stays.`], [r`$\frac{\pi}{2} - x + c$`, r`That is the function after cancelling. Now integrate it.`]],
      r`The inside gives $\frac{\pi}{2} - x$. Integrate term by term.`
    ),
    step(
      r`For a root like $\sqrt{\frac{1 - \sin x}{1 + \sin x}}$, change sin to cos of $\frac{\pi}{2} - x$ and use half angles. It becomes $\tan\left(\frac{\pi}{4} - \frac{x}{2}\right)$.`,
      r`What is $\int \tan^{-1}\sqrt{\frac{1 - \sin x}{1 + \sin x}}\,dx$?`,
      r`$\frac{\pi x}{4} - \frac{x^2}{4} + c$`,
      [[r`$\frac{\pi x}{4} + \frac{x^2}{4} + c$`, r`The $\frac{x}{2}$ has a minus in front of it.`], [r`$\frac{\pi x}{4} - \frac{x^2}{2} + c$`, r`$\frac{x}{2}$ already has a 2 below, and integrating adds another.`]],
      r`$\tan^{-1}$ cancels tan. Integrate $\frac{\pi}{4} - \frac{x}{2}$.`
    )
  ),
};
