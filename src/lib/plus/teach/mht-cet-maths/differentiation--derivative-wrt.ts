import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Differentiation: Differentiating One Function With Respect to Another. */
export const TEACH: TeachSet = {
  "cetdiff-wrt-method": teaching(
    r`$\dfrac{du}{dv} = \dfrac{du/dx}{dv/dx}$. Put the point in at the end.`,
    step(
      r`To differentiate $x^3$ against $x^2$, see how fast each changes with $x$, then divide: $\dfrac{3x^2}{2x} = \dfrac{3x}{2}$. The first one named goes on top.`,
      r`What is the derivative of $x^5$ with respect to $x^2$?`,
      r`$\dfrac52 x^3$`,
      [[r`$5x^4$`, r`That is against $x$. Divide by the rate of $x^2$.`], [r`$\dfrac{2}{5x^3}$`, r`The first function goes on top.`]],
      r`Find $\frac{du}{dx}$ and $\frac{dv}{dx}$, then divide.`
    ),
    step(
      r`With a point given, form the ratio, simplify, then put the point in.`,
      r`Find the derivative of $\sin^2x$ with respect to $\cos x$ at $x = 60^\circ$.`,
      r`$-1$`,
      [[r`1`, r`The derivative of $\cos x$ has a minus.`], [r`$-2$`, r`The derivative of $\sin^2x$ also needs $\cos x$ from the chain rule.`]],
      r`$\frac{2\sin x\cos x}{-\sin x}$.`
    ),
    step(
      r`Shorten inverse functions first. Put $x = \sin\theta$. Then $\dfrac{x}{\sqrt{1-x^2}} = \dfrac{\sin\theta}{\cos\theta}$, so $\tan^{-1}$ of it is $\theta = \sin^{-1}x$. Rates: $\sin^{-1}x$ gives $\dfrac{1}{\sqrt{1-x^2}}$, $\tan^{-1}x$ gives $\dfrac{1}{1+x^2}$.`,
      r`Find the derivative of $\tan^{-1}x$ with respect to $\cos^{-1}\sqrt{1-x^2}$ at $x = \dfrac12$.`,
      r`$\dfrac{2\sqrt3}{5}$`,
      [[r`$\dfrac45$`, r`That is only the rate of $\tan^{-1}x$. Divide by the other.`], [r`$\dfrac{5}{2\sqrt3}$`, r`It is turned over.`]],
      r`Put $x = \sin\theta$ in the second one. What is $\sqrt{1-x^2}$ then?`
    ),
    step(
      r`With $1+x^2$ inside, put $x = \tan\theta$ instead, so $\theta = \tan^{-1}x$. Then $\sqrt{1+x^2} = \sec\theta$. Also useful: $\dfrac{1-\cos\theta}{\sin\theta} = \tan\dfrac{\theta}{2}$.`,
      r`What is the derivative of $\tan^{-1}\dfrac{\sqrt{1+x^2}-1}{x}$ with respect to $\tan^{-1}x$?`,
      r`$\dfrac12$`,
      [[r`$2$`, r`It is turned over. The long function goes on top.`], [r`$1$`, r`The long function is not equal to $\theta$. Write it using $\sin\theta$ and $\cos\theta$.`]],
      r`The inside is $\dfrac{\sec\theta - 1}{\tan\theta}$. Multiply top and bottom by $\cos\theta$.`
    )
  ),

  "cetdiff-wrt-composite-given-derivatives": teaching(
    r`Chain rule on top and bottom, then use each $f'$ value at the inside value.`,
    step(
      r`$f(\sin x)$ has an inside. Its derivative is $f'(\sin x)\cdot\cos x$: slope of $f$ at the inside, times the inside's derivative.`,
      r`What is the derivative of $f(x^2)$?`,
      r`$2x\,f'(x^2)$`,
      [[r`$f'(x^2)$`, r`The inside $x^2$ has its own derivative.`], [r`$f'(2x)$`, r`The inside of $f'$ stays $x^2$.`]],
      r`Chain rule: outside, then inside.`
    ),
    step(
      r`To differentiate one composite against another, do this for both and divide.`,
      r`What is the derivative of $f(x^2)$ with respect to $g(x^3)$?`,
      r`$\dfrac{2f'(x^2)}{3x\,g'(x^3)}$`,
      [[r`$\dfrac{f'(x^2)}{g'(x^3)}$`, r`The two inside derivatives are missing.`], [r`$\dfrac{3x\,g'(x^3)}{2f'(x^2)}$`, r`$f$ is the one being differentiated. It goes on top.`]],
      r`Top $2x f'(x^2)$, bottom $3x^2 g'(x^3)$.`
    ),
    step(
      r`Find the inside value first, so you know which $f'$ and $g'$ to use. The derivative of $\cos x$ is $-\sin x$.`,
      r`$f'\left(\frac{1}{\sqrt2}\right)=6$ and $g'\left(\frac{1}{\sqrt2}\right)=3$. Differentiate $f(\sin x)$ with respect to $g(\cos x)$ at $45^\circ$.`,
      r`$-2$`,
      [[r`2`, r`$\cos x$ goes down, so its derivative has a minus.`], [r`$-\dfrac12$`, r`$f$ is on top.`]],
      r`Top $6\cos 45^\circ$, bottom $-3\sin 45^\circ$.`
    ),
    step(
      r`With $\tan x$ and $\sec x$, the inside derivatives are $\sec^2x$ and $\sec x\tan x$. Use the values of both.`,
      r`$f'(1)=2$, $g'(\sqrt2)=4$. Differentiate $f(\tan x)$ with respect to $g(\sec x)$ at $45^\circ$.`,
      r`$\dfrac{1}{\sqrt2}$`,
      [[r`$\dfrac12$`, r`The derivatives of the insides are missing.`], [r`$\sqrt2$`, r`It is upside down. $f$ is on top.`]],
      r`Top $2\sec^2 45^\circ$, bottom $4\sec45^\circ\tan45^\circ$.`
    )
  ),
};
