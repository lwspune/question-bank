import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

const doubling = {
  title: "Equal times multiply by the same number",
  axes: { x: "time", y: "P" },
  points: { A: [0, 1], B: [1, 2], C: [2, 4] },
  names: { A: "1", B: "2", C: "4" },
  items: [{ kind: "curve", f: "2^x", x: [0, 2.4] }],
};

const halving = {
  title: "Each half-life halves what is left",
  axes: { x: "half-lives", y: "mass (g)" },
  points: { A: [0, 8], B: [1, 4], C: [2, 2] },
  names: { A: "8", B: "4", C: "2" },
  items: [{ kind: "curve", f: "8*(1/2)^x", x: [0, 3] }],
};

/** MHT-CET Maths, Differential Equations: Growth, Decay, and Continuous Models. */
export const TEACH: TeachSet = {
  "cetde-modelling-rate": teaching(
    r`Rate proportional to amount: $\frac{dP}{dt} = kP$ (with a minus if it falls), so $\log P = kt + c$.`,
    step(
      r`A town with more people gets more new people each year. So the speed of growth depends on the size now. The rate of change of $P$ with time is written $\frac{dP}{dt}$.`,
      r`How do you write the rate of change of the number of bacteria $N$?`,
      r`$\frac{dN}{dt}$`,
      [[r`$\frac{dt}{dN}$`, r`This is upside down. Time goes at the bottom.`], [r`$\frac{N}{t}$`, r`That is a plain average, not the rate at one moment.`]],
      r`It is a derivative. Ask what changes, and with respect to what.`
    ),
    step(
      r`"Proportional to $P$" means a fixed number times $P$. So a rate proportional to $P$ gives $\frac{dP}{dt} = kP$.`,
      r`The rate of growth of $x$ is proportional to $x$. Which equation is right?`,
      r`$\frac{dx}{dt} = kx$`,
      [[r`$\frac{dx}{dt} = x$`, r`The fixed number need not be 1. Keep $k$.`], [r`$\frac{dx}{dt} = kt$`, r`It depends on the amount $x$, not on the time.`]],
      r`Rate on the left. On the right, a constant times the amount.`
    ),
    step(
      r`If the amount is falling, put a minus: $\frac{dm}{dt} = -km$, with $k$ positive.`,
      r`A car's value $V$ falls at a rate proportional to $V$. Which equation is right?`,
      r`$\frac{dV}{dt} = -kV$`,
      [[r`$\frac{dV}{dt} = kV$`, r`With $k$ positive this makes the value grow.`], [r`$\frac{dV}{dt} = V - k$`, r`Proportional means multiply by $k$, not subtract it.`]],
      r`It is falling, so the rate is negative.`
    ),
    step(
      r`Now separate: $\frac{dP}{P} = k\,dt$. Then integrate both sides.`,
      r`What do you get from $\int\frac{dP}{P} = \int k\,dt$?`,
      r`$\log P = kt + c$`,
      [[r`$P = kt + c$`, r`The integral of $\frac1P$ is a log, not $P$.`], [r`$\log P = k + c$`, r`The integral of the constant $k$ with respect to $t$ has a $t$ in it.`]],
      r`Do each side alone: $\frac1P$ in $P$, and $k$ in $t$.`
    )
  ),

  "cetde-exponential-solution": teaching(
    r`$P = P_0 e^{kt}$. Equal times multiply by equal numbers.`,
    step(
      r`From $\log P = kt + c$ we get $P = P_0 e^{kt}$. Here $P_0$ is the amount at the start, when $t = 0$.`,
      r`If $P = 700e^{kt}$, what is $P$ at $t = 0$?`,
      r`$700$`,
      [[r`$0$`, r`$e^0$ is 1, not 0.`], [r`$700e$`, r`At $t = 0$ the power is $k \times 0$.`]],
      r`Put $t = 0$. Any number to the power 0 is 1.`
    ),
    step(
      r`In equal times, $P$ is multiplied by the same number. If 500 becomes 1500 in 4 years, it is tripled. The next 4 years triple it again.`,
      r`200 becomes 600 in 5 years at such a rate. What is it 10 years from the start?`,
      r`$1800$`,
      [[r`$1000$`, r`You added 400 again. The growth multiplies.`], [r`$1200$`, r`You doubled. In each 5 years it becomes 3 times.`]],
      r`10 years is two 5-year steps. Find the multiplier for one step.`,
      doubling
    ),
    step(
      r`Read the words with care. "In another 20 years" is counted from the end of the first period. So you never need $k$, only the multiplier.`,
      r`A population grows from 4 lakh to 6 lakh in 20 years. What is it after another 20 years?`,
      r`9 lakh`,
      [[r`8 lakh`, r`You added 2 lakh again. Each period multiplies.`], [r`12 lakh`, r`You doubled. Check what 4 was multiplied by to give 6.`]],
      r`4 to 6 is times $\frac32$. Do it once more from 6.`
    ),
    step(
      r`For part of a period, take part of the power: $P = P_0 \times r^{t/T}$, where $r$ is the multiplier in time $T$.`,
      r`$P$ goes from 100 to 400 in 6 years. What is $P$ after 3 years?`,
      r`$200$`,
      [[r`$250$`, r`You went halfway by adding. Growth multiplies.`], [r`$800$`, r`800 is past 400, but 3 years comes before 6 years.`]],
      r`$r = 4$ and $\frac{t}{T} = \frac12$. Find $100 \times 4^{1/2}$.`
    )
  ),

  "cetde-population-doubling": teaching(
    r`Turn the words into a multiplier $r$ in time $T$, then $P = P_0 r^{t/T}$.`,
    step(
      r`If bacteria double every 8 hours, just count the doublings. After 16 hours there are two, so $N$ becomes $4N$.`,
      r`$N$ bacteria double every 3 hours. How many are there after 12 hours?`,
      r`$16N$`,
      [[r`$8N$`, r`Count again: 12 hours holds more than 3 periods of 3 hours.`], [r`$5N$`, r`You added $N$ each time. Each time it doubles.`]],
      r`Find how many 3-hour periods fit. Multiply by 2 that many times.`
    ),
    step(
      r`A percent rise is a multiplier. Up by 10% means times $\frac{11}{10}$, not times $\frac{1}{10}$.`,
      r`1000 bacteria rise by 20% every hour. How many are there after 2 hours?`,
      r`$1440$`,
      [[r`$1400$`, r`You added 200 twice. The second rise is 20% of 1200.`], [r`$40$`, r`You multiplied by 0.2 twice. The multiplier is 1.2.`]],
      r`Multiply by $\frac{6}{5}$, then by $\frac{6}{5}$ again.`
    ),
    step(
      r`To find a time, write an equation and take logs. A rise of 50% every 3 hours reaches 3 times when $3 = \left(\frac32\right)^{t/3}$.`,
      r`A count rises 10% every 2 hours. In how many hours does it double?`,
      r`$\frac{2\log 2}{\log(11/10)}$`,
      [[r`$\frac{\log 2}{\log(11/10)}$`, r`That counts the periods. Each period is 2 hours.`], [r`$\frac{2\log(11/10)}{\log 2}$`, r`The two logs are upside down.`]],
      r`Start with $2 = \left(\frac{11}{10}\right)^{t/2}$ and take log of both sides.`
    ),
    step(
      r`For the starting number, compare two readings to get the multiplier. Then go backwards from one of them by dividing.`,
      r`There are 3000 bacteria at 2 hours and 12000 at 4 hours. How many were there at the start?`,
      r`$750$`,
      [[r`$1500$`, r`You went back only 1 hour. The start is 2 hours before.`], [r`$3000$`, r`That is the count at 2 hours, not at the start.`]],
      r`In 2 hours it became 4 times. So go back 2 hours from 3000.`
    )
  ),

  "cetde-radioactive-halflife": teaching(
    r`$m = m_0\left(\frac12\right)^{t/h}$, $k = \frac{\log 2}{h}$, and $\frac{dm}{dt} = -km$.`,
    step(
      r`The half-life is the time to lose half. With a half-life of 5 years, 80 g becomes 40 g, and then 20 g.`,
      r`The half-life is 3 days. How much of 96 g is left after 9 days?`,
      r`12 g`,
      [[r`32 g`, r`You divided by 3. Halve once for each half-life.`], [r`24 g`, r`That is after two half-lives. Count again.`]],
      r`Count how many 3-day periods are in 9 days. Halve that many times.`,
      halving
    ),
    step(
      r`It also works backwards. Count how many halvings reach the part that is left, then multiply by the half-life.`,
      r`Half of an ice ball melts in 20 minutes. When is only $\frac18$ of it left?`,
      r`60 minutes`,
      [[r`160 minutes`, r`You took $8 \times 20$. Each 20 minutes halves what is left.`], [r`40 minutes`, r`Two halvings leave $\frac14$.`]],
      r`Go 1, then $\frac12$, then $\frac14$, and so on. Count the steps.`
    ),
    step(
      r`If the numbers are not clean halves, use $m = m_0 e^{-kt}$. Taking logs, $t = \frac1k\log\frac{m_0}{m}$.`,
      r`$\frac{dm}{dt} = -km$. How long does 6 g take to become 2 g?`,
      r`$\frac1k\log 3$`,
      [[r`$k\log 3$`, r`From $kt = \ldots$, you divide by $k$.`], [r`$\frac1k\log 4$`, r`You used the difference. Use the ratio of the two masses.`]],
      r`$2 = 6e^{-kt}$, so $e^{kt} = 3$.`
    ),
    step(
      r`From the half-life, $k = \frac{\log 2}{h}$. The rate is $\frac{dm}{dt} = -km$, and it is negative because mass is going down.`,
      r`The half-life is 10 years and the mass is 50 g. What is $\frac{dm}{dt}$ now, in g per year?`,
      r`$-5\log 2$`,
      [[r`$5\log 2$`, r`The mass is falling, so the rate has a sign.`], [r`$-500\log 2$`, r`You multiplied by 10. Divide by the half-life.`]],
      r`First $k = \frac{\log 2}{10}$. Then multiply by the mass with a minus.`
    )
  ),

  "cetde-continuous-compounding": teaching(
    r`Continuous growth of money is $A = Pe^{rt}$, with $r$ as a decimal. Doubling in $T$ years means $rT = \log 2$.`,
    step(
      r`Money that grows "continuously" earns at every moment. It follows $\frac{dA}{dt} = rA$, like a population. So $A = Pe^{rt}$.`,
      r`Rs 1000 grows continuously at rate $r$ for $t$ years. What is the amount?`,
      r`$1000e^{rt}$`,
      [[r`$1000(1 + r)^t$`, r`This adds interest once a year, not at every moment.`], [r`$1000(1 + rt)$`, r`This is simple interest.`]],
      r`It is the same shape as a growing population.`
    ),
    step(
      r`Write the rate as a decimal before you use it. A rate of 8% is $r = 0.08$.`,
      r`Rs 500 grows continuously at 6% for 5 years. What is the power of $e$?`,
      r`$0.3$`,
      [[r`$30$`, r`6% is not the number 6 here. Divide by 100.`], [r`$0.06$`, r`The power is $rt$. Use the time too.`]],
      r`Turn 6% into a decimal, then multiply by 5.`
    ),
    step(
      r`Then multiply the whole starting money by the value of $e^{rt}$ that the question gives.`,
      r`Rs 2000 grows continuously at 10% for 5 years. With $e^{0.5} = 1.648$, what is the amount?`,
      r`Rs 3296`,
      [[r`Rs 3000`, r`That is simple interest. Use the value of $e^{0.5}$.`], [r`Rs 1648`, r`You used 1000. The starting money is 2000.`]],
      r`Amount is $2000 \times e^{0.5}$.`
    ),
    step(
      r`If the money doubles in $T$ years, then $e^{rT} = 2$, so $rT = \log 2$. From this you can find the rate.`,
      r`Money doubles in 20 years. With $\log 2 = 0.6931$, what is the yearly rate?`,
      r`About 3.47%`,
      [[r`About 6.93%`, r`That rate doubles the money in 10 years.`], [r`5%`, r`You spread 100% over 20 years. Use $\log 2$.`]],
      r`$r = \frac{0.6931}{20}$, then turn it into a percent.`
    )
  ),

  "cetde-general-decay-mixed": teaching(
    r`Work with the fraction that is left. With an extra number, take out $k$ and treat the bracket as the quantity.`,
    step(
      r`A wet cloth loses water faster when it holds more, so $\frac{dP}{dt} = -kP$. Here $P$ is the water still there. Use what is left, not what is gone.`,
      r`A cloth has lost 75% of its moisture. If it started with $N$, what is $\frac{P}{N}$?`,
      r`$\frac14$`,
      [[r`$\frac34$`, r`That is the part lost.`], [r`$75$`, r`$\frac{P}{N}$ is a part of the whole, not the percent.`]],
      r`Out of 100 parts, 75 are gone. Count what stays.`
    ),
    step(
      r`"Half is lost in the first hour" means each hour halves what is left. After $t$ hours the part left is $\left(\frac12\right)^t$.`,
      r`A wet sheet loses half its moisture each hour. In how many hours is 90% lost?`,
      r`$\log_2 10$`,
      [[r`$\log_2\frac{10}{9}$`, r`You used the part lost. Use the part left.`], [r`$\frac95$`, r`You added 50% of the start each hour. Each hour halves what is left.`]],
      r`90% lost leaves $\frac{1}{10}$. Set $\left(\frac12\right)^t$ equal to it.`
    ),
    step(
      r`Some equations carry an extra number, like $\frac{dP}{dt} = 0.5P - 450$. First take out the 0.5: it is $0.5(P - 900)$.`,
      r`How can you write $2P - 600$ in the same way?`,
      r`$2(P - 300)$`,
      [[r`$2(P - 600)$`, r`The 600 must be divided by 2 as well.`], [r`$P(2 - 600)$`, r`The 600 has no $P$ with it.`]],
      r`Take 2 out of both terms.`
    ),
    step(
      r`Now $P - 900$ grows like a plain population: $P - 900 = Ce^{0.5t}$. The starting value gives $C$.`,
      r`$\frac{dP}{dt} = 0.5P - 450$ and $P(0) = 850$. When is $P = 0$?`,
      r`$2\log 18$`,
      [[r`$\log 18$`, r`You reach $\frac{t}{2} = \ldots$, so one more step is needed for $t$.`], [r`$\frac12\log 18$`, r`To undo $0.5t$, multiply by 2.`]],
      r`$C = 850 - 900 = -50$. Put $P = 0$ and solve for $t$.`
    )
  ),

  "cetde-special-rate-models": teaching(
    r`Rate like $\sqrt{x}$: $\sqrt{x}$ changes steadily. Rate like surface area: the radius changes steadily.`,
    step(
      r`Some rates go with the square root: $\frac{dx}{dt} = -k\sqrt{x}$. Separate to get $x^{-1/2}\,dx = -k\,dt$, then use the power rule.`,
      r`What does integrating $x^{-1/2}\,dx = -k\,dt$ give?`,
      r`$2\sqrt{x} = -kt + c$`,
      [[r`$\log x = -kt + c$`, r`A log comes from $\frac{dx}{x}$, not from $\frac{dx}{\sqrt x}$.`], [r`$\frac23 x^{3/2} = -kt + c$`, r`Add 1 to the power $-\frac12$ again and check.`]],
      r`Raise $-\frac12$ by 1, then divide by the new power.`
    ),
    step(
      r`So $\sqrt{x}$ falls by the same amount each year. Work with square roots, not with $x$.`,
      r`With this law, $x$ falls from 100 to 64 in 1 year. After how many years in all is $x = 0$?`,
      r`5 years`,
      [[r`$\frac{25}{9}$ years`, r`You let $x$ fall by 36 each year. Only $\sqrt{x}$ falls steadily.`], [r`4 years`, r`That is the time after the first year. Count from the start.`]],
      r`$\sqrt{x}$ goes from 10 to 8 in a year.`
    ),
    step(
      r`A balloon may change at a rate proportional to its surface area: $\frac{dV}{dt} = kS$. With $V = \frac43\pi r^3$, the left side is $4\pi r^2\frac{dr}{dt}$.`,
      r`With $S = 4\pi r^2$, what is $\frac{dr}{dt}$?`,
      r`$k$`,
      [[r`$kr$`, r`$r^2$ is on both sides, so it cancels fully.`], [r`$4\pi kr^2$`, r`You did not divide by $4\pi r^2$.`]],
      r`Write $4\pi r^2\frac{dr}{dt} = k \times 4\pi r^2$.`
    ),
    step(
      r`So the radius changes by the same amount each minute. Find the new radius first, then any area or volume.`,
      r`A balloon's radius is 3 cm, and 7 cm after 2 minutes. What is it 5 minutes from the start?`,
      r`13 cm`,
      [[r`17.5 cm`, r`You took a ratio. The radius adds the same amount each minute.`], [r`10 cm`, r`You added only 3 cm for the last 3 minutes.`]],
      r`It grows 4 cm in 2 minutes. Find the growth in 1 minute.`
    )
  ),
};
