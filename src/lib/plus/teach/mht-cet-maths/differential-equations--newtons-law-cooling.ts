import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

const cooling = {
  title: "Hot tea cooling towards room temperature",
  axes: { x: "time", y: "temperature" },
  points: {},
  items: [
    { kind: "curve", f: "25+60*2^(-x)", x: [0, 4], label: "tea" },
    { kind: "segment", from: [0, 25], to: [4, 25], dash: true, label: "room", tone: "muted" },
  ],
};

const gaps = {
  title: "The gap shrinks by the same multiplier in equal times",
  axes: { x: "steps", y: "gap" },
  points: { A: [0, 40], B: [1, 20], C: [2, 10] },
  names: { A: "40", B: "20", C: "10" },
  items: [{ kind: "curve", f: "40*(1/2)^x", x: [0, 2.6] }],
};

/** MHT-CET Maths, Differential Equations: Newton's Law of Cooling. */
export const TEACH: TeachSet = {
  "cetde-cooling-model": teaching(
    r`Cooling rate is proportional to the gap: $\frac{d\theta}{dt} = -k(\theta - \theta_s)$.`,
    step(
      r`Hot tea cools fast at first, and slowly when it is near room temperature. What matters is the gap: tea temperature minus room temperature.`,
      r`Tea is at $85^\circ$ in a room at $25^\circ$. What is the gap?`,
      r`$60^\circ$`,
      [[r`$85^\circ$`, r`That is the tea alone. Take the room away.`], [r`$110^\circ$`, r`The gap is a difference, not a sum.`]],
      r`How many degrees is the tea above the room?`,
      cooling
    ),
    step(
      r`Newton's law: the rate of cooling is proportional to that gap. With body temperature $\theta$ and surroundings $\theta_s$, and $\frac{d\theta}{dt}$ for how fast $\theta$ changes, $\frac{d\theta}{dt} = -k(\theta - \theta_s)$, where $k$ is positive.`,
      r`Water is cooling in a room at $20^\circ$. Which equation is right?`,
      r`$\frac{d\theta}{dt} = -k(\theta - 20)$`,
      [[r`$\frac{d\theta}{dt} = -k\theta$`, r`This uses the temperature itself, not the gap.`], [r`$\frac{d\theta}{dt} = k(\theta - 20)$`, r`With $k$ positive, this makes hot water get hotter.`]],
      r`Put the room temperature in the bracket and keep the sign for cooling.`
    ),
    step(
      r`The same equation says this: when the gap is half as big, the body cools half as fast.`,
      r`In air at $20^\circ$, a body cools from $100^\circ$ to $80^\circ$ in 5 minutes. How long for $80^\circ$ to $60^\circ$?`,
      r`More than 5 minutes`,
      [[r`Exactly 5 minutes`, r`The drop is the same, but the gap is now smaller.`], [r`Less than 5 minutes`, r`A smaller gap cools more slowly, not faster.`]],
      r`Compare the gaps: at the start of each drop, how far is the body above $20^\circ$?`
    )
  ),

  "cetde-solving-log-form": teaching(
    r`$\theta - \theta_s = (\theta_0 - \theta_s)e^{-kt}$, where $\theta_0$ is the start. Shrink the gap, then add the surroundings back.`,
    step(
      r`Separate: $\frac{d\theta}{\theta - \theta_s} = -k\,dt$. Integrating gives $\log(\theta - \theta_s) = -kt + c$. The log is of the gap.`,
      r`The room is at $20^\circ$ and the body at $70^\circ$. Which number goes inside the log?`,
      r`$50$`,
      [[r`$70$`, r`That is the temperature, not the gap.`], [r`$90$`, r`The gap is a difference, not a sum.`]],
      r`Take the room temperature away from the body temperature.`
    ),
    step(
      r`Undo the log, and use the start. The gap at time $t$ is the starting gap times $e^{-kt}$.`,
      r`A body starts at $80^\circ$ in a room at $30^\circ$. What is $\theta$ at time $t$?`,
      r`$30 + 50e^{-kt}$`,
      [[r`$80e^{-kt}$`, r`Only the gap shrinks, not the whole temperature.`], [r`$50e^{-kt}$`, r`That is the gap. Add the room back.`]],
      r`Find the starting gap. Shrink it, then add $30$.`
    ),
    step(
      r`A handy case: if $kt = \log 2$, then $e^{-kt} = \frac12$. The gap is halved.`,
      r`A body at $70^\circ$ is in air at $20^\circ$, and $k = \frac{\log 2}{10}$ per minute. What is $\theta$ after 10 minutes?`,
      r`$45^\circ$`,
      [[r`$35^\circ$`, r`You halved the temperature. Halve the gap.`], [r`$25^\circ$`, r`That is the gap. Add the air temperature.`]],
      r`The starting gap is 50. Halve it, then add 20.`
    ),
    step(
      r`To find a time when the gap halves in the given time: each further halving takes that same time. Count the halvings to the gap you want.`,
      r`In air at 290 K, a body cools from 370 K to 330 K in 10 minutes. When does it reach 295 K?`,
      r`After 40 minutes`,
      [[r`After 50 minutes`, r`Count the halvings, not the gaps in your list.`], [r`After 30 minutes`, r`After three halvings the gap is still 10 K.`]],
      r`The gaps are 80, then 40. Keep halving until the gap is 5.`
    )
  ),

  "cetde-two-stage-cooling": teaching(
    r`Find the multiplier of the gap in one interval. Use it again for each further interval.`,
    step(
      r`The first reading tells how much the gap shrinks. In a room at $30^\circ$, a body goes from $90^\circ$ to $60^\circ$. The gap goes from 60 to 30, so it is multiplied by $\frac12$.`,
      r`In a room at $20^\circ$, a body goes from $80^\circ$ to $60^\circ$. The gap is multiplied by what?`,
      r`$\frac23$`,
      [[r`$\frac34$`, r`You used the temperatures. Use the gaps.`], [r`$\frac13$`, r`That is the part of the gap lost, not the part left.`]],
      r`Find both gaps. Divide the new one by the old one.`
    ),
    step(
      r`In the next interval of the same length, the gap is multiplied by the same number again.`,
      r`In a room at $30^\circ$, a body cools from $80^\circ$ to $60^\circ$ in 30 minutes. What is it after 1 hour?`,
      r`$48^\circ$`,
      [[r`$40^\circ$`, r`You took away 20 again. The drop gets smaller each time.`], [r`$45^\circ$`, r`You multiplied the temperature. Multiply the gap.`]],
      r`The gap went from 50 to 30. Apply the same multiplier to 30, then add the room.`
    ),
    step(
      r`For more intervals, multiply by the same number once for each one. With 15 minute intervals, 60 minutes is 4 intervals, so the gap is multiplied 4 times.`,
      r`In a room at $25^\circ$, a body cools from $89^\circ$ to $57^\circ$ in 10 minutes. What is it after 30 minutes?`,
      r`$33^\circ$`,
      [[r`$41^\circ$`, r`That is after two intervals. Count again.`], [r`$8^\circ$`, r`That is the gap. Add the room back.`]],
      r`Gaps: 64, then 32. How many 10 minute steps are in 30?`
    )
  ),

  "cetde-equal-step-ratio-shortcut": teaching(
    r`Equal times: gaps form a G.P. The gap after $n$ steps is (starting gap) $\times r^n$.`,
    step(
      r`Take readings at equal time steps. Each gap is the one before times the same number $r$, like 40, 20, 10.`,
      r`The gaps in two readings are 54 and 36. What is the next gap, one step later?`,
      r`$24$`,
      [[r`$18$`, r`You took away 18 again. The gaps keep one ratio, not one drop.`], [r`$12$`, r`That multiplies by the part lost. Use the part left.`]],
      r`$r = \frac{36}{54}$. Multiply 36 by it.`,
      gaps
    ),
    step(
      r`After $n$ steps the gap is the starting gap times $r^n$. Here $n$ is total time divided by step length, not the number of minutes.`,
      r`The starting gap is 40 and it halves every 10 minutes. What is the gap after 30 minutes?`,
      r`$5$`,
      [[r`$10$`, r`That is after two steps.`], [r`$40\left(\frac12\right)^{30}$`, r`30 is the number of minutes, not of steps.`]],
      r`$n = \frac{30}{10}$. Halve 40 that many times.`
    ),
    step(
      r`To find the surroundings, use equal steps with temperatures $A$, $B$, $C$: $\frac{B - \theta_s}{A - \theta_s} = \frac{C - \theta_s}{B - \theta_s}$.`,
      r`Water cools from $100^\circ$ to $80^\circ$ in 10 minutes, then to $65^\circ$ in the next 10. What is the room temperature?`,
      r`$20^\circ$`,
      [[r`$30^\circ$`, r`Then the gaps are 70, 50, 35. They do not keep one ratio.`], [r`$25^\circ$`, r`Then the gaps are 75, 55, 40. They do not keep one ratio.`]],
      r`Solve $(80 - \theta_s)^2 = (100 - \theta_s)(65 - \theta_s)$.`
    ),
    step(
      r`For a time question, keep multiplying the gap by $r$ until you reach the one you want. Then multiply the number of steps by the step length.`,
      r`In a room at $20^\circ$, a body cools from $100^\circ$ to $60^\circ$ in 20 minutes. After how long in all is it at $30^\circ$?`,
      r`60 minutes`,
      [[r`35 minutes`, r`You used a steady 2 degrees a minute. Cooling slows down.`], [r`80 minutes`, r`That is four halvings, which is past $30^\circ$.`]],
      r`The gap goes from 80 to 40 in 20 minutes. Keep halving until it is 10.`
    )
  ),
};
