import { circle, columns, figure, line, numberLine, numbers, words } from "../figures";
import { graph } from "../graphFigures";
import { bars, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** Money or terms as columns: [name under it, value]. */
const grown = (...list: [string, number][]) => columns(...list.map(([name, v]): [string, [number, string][]] => [name, [[v, `${v}`]]]));
/** 1/2, 1/4, 1/6 on one line and their reciprocals 2, 4, 6 on another: uneven gaps above, even gaps below. */
const flipped = () => {
  const row = (y: number, top: number, list: [number, string][], ink: number, step: number) => [
    line([40, y], [540, y], { step }),
    ...list.flatMap(([v, says]) => [circle(60 + (v / top) * 450, y, 8, { fill: ink, step }), words(60 + (v / top) * 450, y + 30, says, { step, bold: true })]),
  ];
  return figure(
    "The terms 1/6, 1/4 and 1/2 are unevenly spaced on a number line. Their reciprocals 6, 4 and 2 are evenly spaced.",
    190,
    words(280, 20, "HP: the terms", { bold: true, step: 1 }),
    row(55, 0.55, [[1 / 6, "1/6"], [1 / 4, "1/4"], [1 / 2, "1/2"]], 0, 1),
    words(280, 118, "flipped: an AP", { bold: true, step: 2 }),
    row(150, 6.6, [[2, "2"], [4, "4"], [6, "6"]], 1, 2),
  );
};
/** x + 2ay + a = 0 and its two partners for a = −1, b = 1, c = 1/3: one shared point. */
const threeLines = () =>
  graph("The lines x − 2y − 1 = 0, x + 3y + 1 = 0 and 3x + 4y + 1 = 0 all pass through one point.", {
    from: -3,
    to: 3,
    low: -3,
    high: 2.2,
    curves: [
      { f: (x) => (x - 1) / 2, says: "a" },
      { f: (x) => -(x + 1) / 3, says: "b" },
      { f: (x) => -(3 * x + 1) / 4, says: "c" },
    ],
    dots: [[0.2, -0.4, ""]],
  });
/** S1(1 + S3) / 4 S2² for n from 1 to 20, coming down to 9/32. */
const ratio = () =>
  graph("The value of the expression starts at 1/2 for n = 1, falls fast and settles at 9/32 as n grows.", {
    from: -3,
    to: 20,
    low: 0.2,
    high: 0.55,
    curves: [
      { f: (n) => (n < 1 ? NaN : ((n * (n + 1)) / 2) * (1 + (n * (n + 1)) ** 2 / 4) / (4 * ((n * (n + 1) * (2 * n + 1)) / 6) ** 2)) },
      { f: (n) => (n < 0 ? NaN : 9 / 32), dashed: true },
    ],
    up: [[9 / 32, "9/32"], [0.5, "1/2"]],
    across: [[1, "1"], [10, "10"], [20, "n = 20"]],
  });

/** u² − 4u + 4 with u = √(log₃ x): it touches zero only at u = 2. */
const rootOfLog = () =>
  graph("With u the square root of log x to base 3, the curve u squared minus 4u plus 4 touches zero only at u = 2.", {
    from: 0,
    to: 4,
    low: -0.8,
    high: 4,
    curves: [{ f: (u) => (u - 2) ** 2 }],
    across: [[2, "u = √(log₃ x) = 2"]],
    dots: [[2, 0, ""]],
  });
/** The flipped terms for α = 120°, θ = 45°, drawn to scale: equal gaps. */
const flippedSines = () => {
  const x = (v: number) => 70 + ((v + 1.035) / 4.899) * 420;
  return figure(
    "For alpha 120 degrees and theta 45 degrees the reciprocals of the three sines are about minus 1.04, 1.41 and 3.86, equally spaced.",
    110,
    words(280, 20, "flipped, α = 120°, θ = 45°", { bold: true }),
    line([40, 55], [540, 55]),
    ([[-1.035, "−1.04"], [1.414, "1.41"], [3.864, "3.86"]] as [number, string][]).flatMap(([v, says]) => [circle(x(v), 55, 8, { fill: 1 }), words(x(v), 88, says, { bold: true })]),
  );
};

/** MHT-CET Sequences and Series. From /notes/mht-cet-maths and the past questions. */
export const CET_MATHS_SEQUENCES_AND_SERIES = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Sequences and Series", slug: "cet-maths-sequences-and-series" },
  [
    {
      title: "Doubling money, HP, logs and sums",
      goal: "Solve the series types the paper asks: repeated doubling, flipped APs, logs and power sums.",
      recall: [
        ask("Double it", "₹100 doubles every year. How much is it after 3 years?", "₹800: 100 → 200 → 400 → 800.", undefined, after(grown(["0", 100], ["1", 200], ["2", 400], ["3", 800]))),
        ask("Flip the terms", r`Take the reciprocals of $\frac13, \frac15, \frac17$. What kind of list is it?`, "3, 5, 7: an AP with difference 2.", undefined, after(grown(["1st", 3], ["2nd", 5], ["3rd", 7]))),
      ],
      basic: [
        ask("Count the doublings", "A sum doubles every 6 years. How many times has it doubled after 18 years, and by what factor has it grown?", "3 times, so 8 times the money.", r`$18 \div 6 = 3$ and $2^3 = 8$.`, after(numberLine(0, 18, [6, "×2"], [12, "×4"], [18, "×8"]))),
        idea("Continuous compounding is a GP", r`A = P\,e^{rt} \qquad \text{doubling time } T:\ A = P \cdot 2^{t/T}`, ["Equal times multiply the money by the same factor.", "So amounts at equal gaps form a GP.", "Count how many doubling times fit in t."], grown(["0 yr", 500], ["5 yr", 1000], ["10 yr", 2000], ["15 yr", 4000])),
        q("21791853-082f-4c58-ba7d-408915a35943", after(grown(["0", 400], ["6", 800], ["12", 1600], ["18", 3200], ["24", 6400], ["30", 12800])), {
          trap: "18101.76 is the amount after 33 years, which is 5.5 doublings. Here 30 ÷ 6 = 5.",
          faster: r`5 doublings: $400 \times 32 = 12800$. No need to find $r$.`,
        }),
        idea("HP means flipped AP", r`a, b, c \text{ in HP} \iff \frac2b = \frac1a + \frac1c \iff b = \frac{2ac}{a+c}`, ["Flip every term, then use AP rules.", "Never average the HP terms themselves."], flipped()),
        q("c31873ba-f6e4-45b5-a43d-4b0194ab3c29", after(threeLines()), { trap: r`$2ac = ab + bc$ is not an AP in $a, b, c$. Divide by $abc$: $\frac2b = \frac1a + \frac1c$.` }),
      ],
      build: [
        ask("Two bases", r`$\log_2 x + \log_4 x = 3$. Find $x$.`, r`$x = 4$.`, r`$\log_4 x = \frac12 \log_2 x$, so $\frac32 \log_2 x = 3$.`, after(bars(["sum = 3", [[2, "log₂ x = 2"], [1, "log₄ x = 1"]]]))),
        idea("Logs to bases that are powers", r`\log_{a^m} b^n = \frac nm \log_a b`, ["Bring every log to the smallest base.", r`Put $t = \log_a x$ and solve for $t$.`, r`Then $x = a^t$.`], bars(["log₂ x", [[12, "log₂ x"]]], ["log₄ x", [[6, "half"]]], ["log₈ x", [[4, "third"]]])),
        q("6bbc9164-d2c8-408c-b978-7331545b2cba", after(bars(["sum = 25k/12", [[12, "k"], [6, "k/2"], [4, "k/3"], [3, "k/4"]]]))),
        ask("Count the digits", r`How many digits does $10^3$ have? And $\log_{10} 10^3$?`, "4 digits, but the log is 3.", r`Digits of $N$ = whole part of $\log_{10} N$, plus 1.`, after(numbers(["1", "0", "0", "0"]))),
        q("44f5c11b-8b3e-41e8-85c7-5066b969a5e8", after(numbers([..."10240000000000"], (_, i) => i < 4, 14)), {
          trap: "log = 13.01, so 13 looks right. The number of digits is the whole part plus 1.",
          faster: r`$20^{10} = 1024 \times 10^{10}$: 4 digits and 10 zeros make 14.`,
        }),
      ],
      exam: [
        q("5b7772a8-4ba2-40bd-9a18-29446a38e4ed", after(rootOfLog()), { faster: r`Try $x = 81 = 3^4$: $\sqrt{64} + 9 \times \left(-\frac13\right) = 8 - 3 = 5$.` }),
        idea("Sums of powers", r`\Sigma r = \frac{n(n+1)}{2}, \quad \Sigma r^2 = \frac{n(n+1)(2n+1)}{6}, \quad \Sigma r^3 = \left[\frac{n(n+1)}{2}\right]^2`, ["In a limit, only the highest power of n counts.", r`So $\Sigma r \approx \frac{n^2}{2}$, $\Sigma r^2 \approx \frac{n^3}{3}$, $\Sigma r^3 \approx \frac{n^4}{4}$.`], grown(["S₁, n = 4", 10], ["S₂, n = 4", 30], ["S₃, n = 4", 100])),
        q("7254602a-133d-4e04-b9b2-3754ba469a5f", after(ratio()), { trap: r`$\frac98$ is what you get if you drop the 4 in $4S_2^2$.` }),
        challenge("5044c336-d253-4f30-b2ed-9e4388120959", after(flippedSines()), {
          faster: r`Put $\alpha = 120^\circ$: the HP gives $\sin^2\theta = \cos^2\theta$, so $\cos^2\theta = \frac12$. Only A gives $\frac12$.`,
        }),
      ],
      close: [
        wrong("Averaging the HP terms", r`$\frac16, b, \frac12$ in HP, so $b = \frac13$`, r`Flip: 6, $\frac1b$, 2 is an AP, so $\frac1b = 4$ and $b = \frac14$.`, numberLine(0, 0.6, [1 / 6, "1/6"], [1 / 4, "1/4"], [1 / 3, "1/3"], [1 / 2, "1/2"])),
        recap("Doubling money: count the doublings.", "HP: flip, then use AP.", "Logs: one base, then put t.", "Big n: keep the highest powers."),
        ...homework("ee662f8b-c140-40e2-912f-d3df6c95e111", "a7dc07a2-7e74-44de-9fbf-83ca0e8fde4e", "4cf28812-e2c9-48d9-a5de-cd22a2205525", "712d7755-4315-43b4-97df-85562e816419"),
      ],
    },
  ]
);
