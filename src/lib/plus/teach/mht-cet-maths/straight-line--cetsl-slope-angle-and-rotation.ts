import { step, teaching } from "../core";
import { angle, draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Straight Line: Slope, Angle Between Lines and Rotation. */
export const TEACH: TeachSet = {
  "cetsl-slope-inclination-parallel-perpendicular": teaching(
    r`Slope $= \tan\theta$. Parallel: same slope. Perpendicular: slopes multiply to $-1$.`,
    step(
      r`Slope tells how steep a line is: how far it goes up for each 1 step right. From two points it is the change in $y$ divided by the change in $x$.`,
      r`What is the slope through $(1, 2)$ and $(3, 8)$?`,
      r`3`,
      [[r`$\frac{1}{3}$`, r`You put the change in $x$ on top. The change in $y$ goes on top.`], [r`6`, r`That is only the rise. Divide by the change in $x$.`]],
      r`$y$ goes up by 6 while $x$ goes up by 2.`
    ),
    step(
      r`From an equation $ax + by + c = 0$, the slope is $-\dfrac{a}{b}$. Make $y$ the subject and you see why.`,
      r`What is the slope of $4x - 2y + 7 = 0$?`,
      r`2`,
      [[r`$-2$`, r`Here $b = -2$, so the two minus signs make a plus.`], [r`4`, r`First divide by the number with $y$.`]],
      r`Write it as $2y = 4x + 7$.`
    ),
    step(
      r`The inclination is the angle $\theta$ from the positive $x$ axis, turning left. It lies from 0 up to $\pi$ (that is $180^\circ$), and slope $= \tan\theta$. A falling line has a wide angle, as $\tan(180^\circ - \theta) = -\tan\theta$.`,
      r`What is the inclination of a line with slope $-\sqrt{3}$?`,
      r`$\frac{2\pi}{3}$`,
      [[r`$\frac{\pi}{3}$`, r`That line rises. Yours falls, so the angle is wide.`], [r`$-\frac{\pi}{3}$`, r`Inclination is never minus. It starts at 0 and turns left.`]],
      r`$\tan 60^\circ = \sqrt{3}$. For a minus slope, measure that $60^\circ$ from the other side.`,
      draw("A falling line: a wide angle", { O: [0, 0], X: [3, 0], A: [-2, 2], B: [2, -2] }, [side("O", "X", undefined, false), side("A", "B"), angle("O", "X", "A", "135°")], { O: "", X: "x", A: "", B: "" })
    ),
    step(
      r`Parallel lines are equally steep: $m_1 = m_2$. Perpendicular lines have $m_1 m_2 = -1$: turn one slope over and change its sign.`,
      r`A line with slope $\frac{k}{4}$ is perpendicular to one with slope 2. What is $k$?`,
      r`$-2$`,
      [[r`8`, r`That makes them parallel. Here the product is $-1$.`], [r`2`, r`The product must be minus 1, not plus 1.`]],
      r`Put $2 \times \frac{k}{4} = -1$.`
    )
  ),

  "cetsl-angle-between-two-lines": teaching(
    r`$\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$. Vertical line: $\left|\frac{1}{m}\right|$.`,
    step(
      r`The angle between two lines is the gap between their inclinations. Opening $\tan(\theta_1 - \theta_2)$ gives $\tan\theta = \dfrac{m_1 - m_2}{1 + m_1 m_2}$.`,
      r`Two lines have slopes 3 and 1. What is $\tan$ of the angle between them?`,
      r`$\frac{1}{2}$`,
      [[r`2`, r`That is only the top. Divide by $1 + 3 \times 1$.`], [r`$-1$`, r`The bottom is $1 + m_1 m_2$, with a plus.`]],
      r`Top: $3 - 1$. Bottom: $1 + 3$.`,
      { title: "The angle is a difference", axes: true, x: [-1, 4], y: [-1, 5], items: [{ kind: "segment", from: [0, 0], to: [1.6, 4.8] }, { kind: "segment", from: [0, 0], to: [3.6, 3.6] }, { kind: "angle", at: [0, 0], from: [1, 1], to: [1, 3], label: "θ" }] }
    ),
    step(
      r`For the acute angle, drop the minus sign: take the whole fraction as positive. If it is not a known value, write $\theta = \tan^{-1}$ of it: the angle with that $\tan$.`,
      r`What is the acute angle between lines of slopes 3 and $-2$?`,
      r`$45^\circ$`,
      [[r`$135^\circ$`, r`$\tan\theta = -1$ gives the wide angle. Drop the sign.`], [r`$\tan^{-1}\frac{1}{7}$`, r`You used 2. The second slope is $-2$, in both places.`]],
      r`The fraction is $\dfrac{3 - (-2)}{1 + 3 \times (-2)}$.`
    ),
    step(
      r`Check the bottom first. If $1 + m_1 m_2 = 0$, the lines are at $90^\circ$. If $m_1 = m_2$, the top is 0 and they are parallel.`,
      r`What is the angle between $y = 2x + 1$ and $x + 2y = 6$?`,
      r`$90^\circ$`,
      [[r`$0^\circ$`, r`The slopes are 2 and $-\frac{1}{2}$, not equal.`], [r`$45^\circ$`, r`Find both slopes and put them into $1 + m_1 m_2$.`]],
      r`The second line has slope $-\frac{1}{2}$. Multiply the slopes.`
    ),
    step(
      r`A vertical line like $x = 3$ has no slope. Then use $\tan\theta = \left|\dfrac{1}{m}\right|$, where $m$ is the slope of the other line.`,
      r`What is the acute angle between $x = 3$ and a line of slope $\frac{1}{\sqrt{3}}$?`,
      r`$60^\circ$`,
      [[r`$30^\circ$`, r`That is the angle with the $x$ axis. The vertical line is at $90^\circ$.`], [r`$90^\circ$`, r`Only a flat line meets $x = 3$ at a right angle.`]],
      r`Here $m = \frac{1}{\sqrt{3}}$. Turn it over to get $\tan\theta$.`
    )
  ),

  "cetsl-lines-through-a-point-at-a-given-angle": teaching(
    r`A given angle with a line gives two answers: inclinations $\theta_1 \pm \alpha$.`,
    step(
      r`Through one point, two lines make the same acute angle $\alpha$ with a given line: one on each side. Their inclinations are $\theta_1 + \alpha$ and $\theta_1 - \alpha$.`,
      r`A line has inclination $45^\circ$. What inclinations make $45^\circ$ with it?`,
      r`$0^\circ$ and $90^\circ$`,
      [[r`$90^\circ$ only`, r`There is also one on the other side.`], [r`$30^\circ$ and $60^\circ$`, r`Those are only $15^\circ$ away from the line. It must be $45^\circ$.`]],
      r`Turn $45^\circ$ from the line, once each way.`,
      { title: "Two lines, one on each side", items: [{ kind: "segment", from: [-1.8, -2.145], to: [1.8, 2.145], label: "given", tone: "brand" }, { kind: "segment", from: [-0.244, -2.789], to: [0.244, 2.789], dash: true }, { kind: "segment", from: [-2.705, -0.725], to: [2.705, 0.725], dash: true }] }
    ),
    step(
      r`With slopes, put $\tan\alpha$ equal to $\left|\dfrac{m - m_1}{1 + mm_1}\right|$. Remove the bars with $\pm$, and you get two values of $m$.`,
      r`Which slopes make $45^\circ$ with a line of slope 3?`,
      r`$-2$ and $\frac{1}{2}$`,
      [[r`4 and 2`, r`You added and took away 1. Add angles, not slopes.`], [r`2 and $-\frac{1}{2}$`, r`The signs are swapped. Put 2 back into the fraction.`]],
      r`Solve $m - 3 = 1 + 3m$ and $m - 3 = -(1 + 3m)$.`
    ),
    step(
      r`Then write each line through the given point with $y - y_1 = m(x - x_1)$. Both are answers, so check both lines in an option.`,
      r`Which line passes through $(1, 4)$ with slope $-2$?`,
      r`$2x + y - 6 = 0$`,
      [[r`$2x - y + 2 = 0$`, r`That line has slope plus 2.`], [r`$2x + y - 9 = 0$`, r`You swapped the two coordinates of the point.`]],
      r`$y - 4 = -2(x - 1)$.`
    ),
    step(
      r`Read the whole question. A flat line above or below the $x$ axis never meets it. So words like meets the $x$ axis remove that line.`,
      r`A line through $(1, 2)$ makes $60^\circ$ with a line of inclination $60^\circ$, and meets the $x$ axis. What is its slope?`,
      r`$-\sqrt{3}$`,
      [[r`0`, r`A flat line above or below the axis never meets it.`], [r`$\sqrt{3}$`, r`That is the slope of the given line. Turn $60^\circ$ away from it.`]],
      r`The inclinations are $60^\circ + 60^\circ$ and $60^\circ - 60^\circ$. One of these lines is flat.`
    )
  ),

  "cetsl-rotation-about-a-point": teaching(
    r`Anticlockwise adds to the inclination, clockwise takes away. The turning point stays.`,
    step(
      r`Turning a line about a point on it changes only its inclination. Anticlockwise, add the angle. Then the new slope is $\tan$ of the new inclination.`,
      r`A line at $30^\circ$ turns $30^\circ$ anticlockwise. What is its new slope?`,
      r`$\sqrt{3}$`,
      [[r`$\frac{2}{\sqrt{3}}$`, r`You doubled the slope. Add the angles, then take $\tan$.`], [r`0`, r`You took 30 away. Anticlockwise adds.`]],
      r`The new inclination is $60^\circ$.`
    ),
    step(
      r`Clockwise turns the other way, so take the angle away. Two values to keep: $\tan 15^\circ = 2 - \sqrt{3}$ and $\tan 75^\circ = 2 + \sqrt{3}$.`,
      r`A line with slope 1 turns $15^\circ$ clockwise. What is its new slope?`,
      r`$\frac{1}{\sqrt{3}}$`,
      [[r`$\sqrt{3}$`, r`You added. Clockwise takes away.`], [r`$2 - \sqrt{3}$`, r`That is $\tan 15^\circ$, the turn itself. Find the new inclination.`]],
      r`Slope 1 means $45^\circ$.`
    ),
    step(
      r`The turning point stays on the new line. If the new inclination is $90^\circ$, there is no slope: the line is upright, $x =$ a number.`,
      r`$x - y - 3 = 0$ turns $45^\circ$ anticlockwise about $(3, 0)$. What is the new line?`,
      r`$x = 3$`,
      [[r`$y = 0$`, r`That is a clockwise turn. Anticlockwise gives $90^\circ$.`], [r`$y = 3$`, r`That line is flat. At $90^\circ$ the line is upright.`]],
      r`The old inclination is $45^\circ$.`,
      { title: "The point stays fixed", axes: true, x: [-1, 6], y: [-3, 4], points: { M: [3, 0] }, names: { M: "(3, 0)" }, items: [{ kind: "line", through: ["M", [5, 2]], label: "old" }] }
    ),
    step(
      r`A single point can also be turned about the origin. After turning $(x, y)$ by $\theta$ anticlockwise, the new $y$ is $x\sin\theta + y\cos\theta$.`,
      r`$(2, 4)$ turns $60^\circ$ anticlockwise about the origin. What is its new $y$?`,
      r`$\sqrt{3} + 2$`,
      [[r`$2\sqrt{3} + 1$`, r`sin goes with $x$ and cos with $y$.`], [r`$2 - \sqrt{3}$`, r`That is a clockwise turn. Use plus here.`]],
      r`$2\sin 60^\circ + 4\cos 60^\circ$.`
    )
  ),

  "cetsl-angle-bisector-and-reflection-of-a-line": teaching(
    r`Bisector: average the two directions from the vertex. Reflected line: same angle, other side.`,
    step(
      r`To halve $\angle PQR$, stand at $Q$ and note which way each arm points. The direction is the angle from the positive $x$ axis, and it can be more than $90^\circ$.`,
      r`From the origin, which direction does $(-3, 3)$ point?`,
      r`$135^\circ$`,
      [[r`$45^\circ$`, r`That points up and right. This point is to the left.`], [r`$315^\circ$`, r`That points down. This point is above.`]],
      r`It is left and up by the same amount.`
    ),
    step(
      r`The bisector runs midway between the two arms. So its direction is the average of the two, when they are less than $180^\circ$ apart.`,
      r`$QP$ points at $180^\circ$ and $QR$ at $30^\circ$. Which way does the bisector point?`,
      r`$105^\circ$`,
      [[r`$15^\circ$`, r`You took $QP$ as $0^\circ$. It points left, at $180^\circ$.`], [r`$210^\circ$`, r`That is the sum. Halve it.`]],
      r`Add the two and divide by 2.`,
      { title: "The bisector lies midway", points: { Q: [0, 0], P: [-3, 0], R: [2.6, 1.5] }, items: [{ kind: "segment", from: "Q", to: "P" }, { kind: "segment", from: "Q", to: "R" }] }
    ),
    step(
      r`Now use slope $= \tan$ of that direction, and write the line through $Q$.`,
      r`Bisector at $150^\circ$ through the origin. Which line is it?`,
      r`$x + \sqrt{3}y = 0$`,
      [[r`$\sqrt{3}x + y = 0$`, r`That has slope $-\sqrt{3}$. Find $\tan 150^\circ$ again.`], [r`$x - \sqrt{3}y = 0$`, r`That line rises. At $150^\circ$ it falls.`]],
      r`$\tan 150^\circ = -\frac{1}{\sqrt{3}}$.`
    ),
    step(
      r`Reflecting a line keeps its angle with the mirror, on the other side. So if the mirror is at $\theta$ and one line at $\theta + \alpha$, the other is at $\theta - \alpha$. Also, if two equal paths run from one point to a line, both make the same angle with that line.`,
      r`A line at $75^\circ$ is reflected in $y = x$. What is the new inclination?`,
      r`$15^\circ$`,
      [[r`$105^\circ$`, r`That is reflection in the $y$ axis. The mirror is at $45^\circ$.`], [r`$30^\circ$`, r`30 is only the gap from the mirror. The inclination is measured from the $x$ axis.`]],
      r`The mirror is at $45^\circ$, and the line is $30^\circ$ above it.`
    )
  ),
};
