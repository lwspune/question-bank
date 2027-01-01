import { balls, box, branches, circle, columns, figure, line, numbers, poly, squares, venn, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

const SIX = ["1", "2", "3", "4", "5", "6"];
/** The 36 results of two dice with their sums, the ones that count shaded. */
const dice = (mark: (a: number, b: number) => boolean = () => false) =>
  squares({ across: SIX, down: SIX, shade: (a, d) => mark(a + 1, d + 1), inside: (a, d) => `${a + d + 2}` });

/** Two independent events as a rectangle cut both ways, to scale: A across, B down. */
const both = (p: number, s: number, mark: (a: boolean, b: boolean) => boolean, says: [a: string, b: string]) => {
  const [x, y, w, h] = [90, 36, 440, 180];
  const cells = [true, false].flatMap((a) => [true, false].map((b) => ({ a, b })));
  return figure(
    `A rectangle cut to scale: ${says[0]} across and ${says[1]} down, the wanted parts shaded.`,
    226,
    cells.map(({ a, b }, i) =>
      box(a ? x : x + w * p, b ? y : y + h * s, a ? w * p : w * (1 - p), b ? h * s : h * (1 - s), mark(a, b) ? { fill: 0, step: i + 1 } : {}),
    ),
    words(x + (w * p) / 2, 18, says[0], { bold: true }),
    words(x + w * p + (w * (1 - p)) / 2, 18, "not"),
    words(x - 10, y + (h * s) / 2, says[1], { side: "end", bold: true }),
    words(x - 10, y + h * s + (h * (1 - s)) / 2, "not", { side: "end" }),
  );
};

/** The die game to scale: money won stands above the line, money lost hangs below it. */
const stakes = () =>
  figure(
    "Money for each face, to scale: faces 1 to 5 hang below the line at −1, −4, −9, −16 and −25; face 6 stands above it at +36.",
    252,
    [
      line([20, 138], [540, 138]),
      ...[-1, -4, -9, -16, -25, 36].flatMap((money, i): Shape[] => {
        const middle = 65 + i * 86;
        const tall = Math.abs(money) * 3;
        const won = money > 0;
        return [
          { ...box(middle - 28, won ? 138 - tall : 138, 56, tall, { fill: won ? 0 : 1, step: i + 1 }), grow: true } as Shape,
          words(middle, won ? 138 - tall - 14 : 138 + tall + 16, won ? `+${money}` : `−${-money}`, { step: i + 1 }),
          words(middle, won ? 156 : 120, `${i + 1}`, { bold: true }),
        ];
      }),
    ],
  );
/** A probability table as columns to scale: [value, height, label]. The wanted ones shaded; `mean` puts a support under the balance point. */
const pmf = (cols: [x: string, p: number, label: string][], want: (i: number) => boolean = () => false, mean?: [at: number, says: string]) => {
  const ground = 176;
  const slot = 540 / cols.length;
  const most = Math.max(...cols.map((c) => c[1]));
  const middle = (i: number) => 10 + slot * (i + 0.5);
  const shapes: Shape[] = cols.flatMap(([x, p, label], i): Shape[] => {
    const tall = (p / most) * 130;
    const wide = Math.min(56, slot * 0.6);
    return [
      { ...box(middle(i) - wide / 2, ground - tall, wide, tall, want(i) ? { fill: 1, step: i + 1 } : { fill: 0, step: 1 }), grow: true } as Shape,
      words(middle(i), ground - tall - 16, label, { step: 1 }),
      words(middle(i), 196, x, { bold: true }),
    ];
  });
  if (mean) {
    const [at, says] = mean;
    const xs = cols.map((c) => +c[0]);
    const px = middle(0) + ((at - xs[0]) / (xs[xs.length - 1] - xs[0])) * (middle(cols.length - 1) - middle(0));
    shapes.push(poly([[px, 211], [px - 12, 230], [px + 12, 230]], { fill: 1, step: 2 }), words(px + 20, 224, says, { side: "start", bold: true, step: 2 }));
  }
  return figure(
    `A probability table as columns: ${cols.map(([x, , l]) => `${x} has ${l}`).join(", ")}.${mean ? ` Balance point ${mean[1]}.` : ""}`,
    mean ? 240 : 212,
    line([0, ground], [560, ground]),
    shapes,
  );
};

/** The values of a cumulative table as a staircase. */
const stairs = (cols: [x: string, total: number, label: string][], mark = -1) => {
  const ground = 180;
  const slot = 540 / cols.length;
  return figure(
    `A staircase of running totals: ${cols.map(([x, , l]) => `F at ${x} is ${l}`).join(", ")}.`,
    214,
    line([0, ground], [560, ground]),
    cols.flatMap(([x, t, l], i) => [
      { ...box(10 + slot * i, ground - t * 140, slot, t * 140, { fill: i === mark ? 1 : 0, step: i + 1 }), grow: true } as Shape,
      words(10 + slot * (i + 0.5), ground - t * 140 - 16, l, { step: i + 1 }),
      words(10 + slot * (i + 0.5), 200, x, { bold: true }),
    ]),
  );
};

/** The area under a density between two ends, with the curve. */
const density = (alt: string, f: (x: number) => number, from: number, to: number, high: number, a: number, b: number, says: string, ticks: number[] = [a, b], breaks: number[] = []) =>
  graph(alt, {
    from,
    to,
    low: 0,
    high,
    curves: [{ f, breaks }],
    areas: [{ f, from: a, to: b, says }],
    across: ticks.map((t): [number, string] => [t, `${+t.toFixed(2)}`.replace("-", "−")]),
  });

/** Seats around a table: which are taken by boys. */
const table = (boys: number[]) =>
  figure(
    `Ten seats around a circle, boys in ${boys.length} of them, no two side by side.`,
    236,
    circle(280, 118, 62),
    Array.from({ length: 10 }, (_, i) => {
      const t = (i / 10) * 2 * Math.PI;
      const [x, y] = [280 + 96 * Math.sin(t), 118 - 96 * Math.cos(t)];
      const boy = boys.includes(i);
      return [circle(x, y, 19, { fill: boy ? 1 : 0, step: boy ? boys.indexOf(i) + 2 : 1 }), words(x, y, boy ? "B" : "G", { step: boy ? boys.indexOf(i) + 2 : 1 })];
    }).flat(),
  );

const urn = (white: number, black: number) => balls(["white", white], ["black", black]);

/** MHT-CET Probability Distribution. From the notes and the past questions. */
export const CET_MATHS_PROBABILITY_DISTRIBUTION = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Probability Distribution", slug: "cet-maths-probability-distribution" },
  [
    {
      title: "Chance, odds and independent events",
      goal: "Count a chance, turn it into odds, and multiply chances of events that do not affect each other.",
      recall: [
        ask("Two dice", "Two dice are thrown. How many results are there?", "36.", "6 faces on the first, 6 on the second.", after(dice())),
        ask("Choose 3 of 9", "What is $^{9}C_3$?", "84.", r`$\frac{9\times8\times7}{3\times2\times1}$.`, after(balls(["balls", 9]))),
      ],
      basic: [
        ask("Odds", "A die is thrown. What are the odds in favour of a 6?", "1 : 5.", "1 way to win, 5 ways to lose.", after(numbers(SIX, (v) => v === "6", 6))),
        idea("Chance and odds", r`P(E)=\frac{n(E)}{n(S)}`, ["Odds in favour = win : lose.", "Odds against = lose : win.", "Odds $a:b$ in favour mean $P=\\frac{a}{a+b}$."], balls(["win", 2], ["lose", 5])),
        q("29c5c63e-4e6b-4b74-904e-e06b479411ac", after(numbers(SIX, (v) => v === "1" || v === "4", 6)), { trap: "1/3 is the probability. Odds compare 2 squares with 4 others." }),
        q("6e8611fe-91e7-4e38-a579-649c865aed9a", after(dice((a, b) => a + b >= 9)), { faster: "Ways for sums 9, 10, 11, 12 are 4, 3, 2, 1. Total 10 of 36." }),
        q("5f96333c-8714-440a-a2d6-ee76457ca7c7", after(balls(["red", 3], ["blue", 4], ["green", 2])), { trap: "One of each colour: multiply 3 × 4 × 2. Do not add them." }),
        q("a0155b2a-82c1-4a35-a5a4-d94a7aa7488b", after(numbers(["5 5 5 5", "2 2 2", "1 1"], () => true, 3)), { trap: "If you count 9! orders below, the top is 3! × 4! × 3! × 2!, not just 3!." }),
      ],
      build: [
        idea("Independent events", r`P(A\cap B)=P(A)\,P(B)`, ["One does not change the chance of the other.", "Exactly one: $A$ and not $B$, or $B$ and not $A$.", "At least one: $1-P(\\text{none})$."], both(0.4, 0.3, (a, b) => a || b, ["A", "B"])),
        q("48328a0c-04e7-4f89-8b44-ee66ec853abd", after(both(1 / 5, 1 / 7, (a, b) => a !== b, ["H", "W"])), { trap: "Exactly one leaves out the case where both are selected." }),
        q("268f6693-fe2d-4efa-83e5-08d2e174c9c9", after(numbers(["1/2 fails", "2/3 fails", "3/4 fails"], () => true, 3)), { trap: "Adding 1/2 + 1/3 + 1/4 gives more than 1." }),
        q("a0e8b7df-005f-4fd7-87b9-057c8f2c3726", after(both(0.25, 8 / 15, (a, b) => a || b, ["A", "B"])), { faster: "P(neither) = P(A')P(B'), so 0.35 = 0.75 (1 − p)." }),
      ],
      exam: [
        q("785ee11c-df21-4e20-9c53-3ecbf466fbc3", after(columns(["WWB", [[24, "24"]]], ["WBW", [[4, "4"]]], ["BWW", [[9, "9"]]])), { trap: "Two white can come from any two urns. Add all three orders." }),
        q("bf4055e4-d36e-47fe-baf4-c26f01091b0b", after(columns(["AB only", [[66, "66"]]], ["AC only", [[84, "84"]]], ["BC only", [[90, "90"]]])), { trap: "Odds 2 : 5 mean a chance of 2/7, not 2/5." }),
        challenge("a5f68430-df0d-4a87-9a7a-ddfc58e09e59", after(table([0, 2, 5, 7])), { trap: "In a circle the girls have 5! orders, not 6!.", faster: "5! cancels into 9!: (6 × 5 × 4 × 3) over (9 × 8 × 7 × 6)." }),
      ],
      close: [
        wrong("Odds read as probability", r`Odds in favour $2:5$, so $P=\frac25$`, r`$P=\frac{2}{2+5}=\frac27$.`, balls(["win", 2], ["lose", 5])),
        recap("Odds a : b in favour give a/(a+b).", "Independent: multiply.", "Exactly one: two products added.", "At least one: 1 − none."),
        ...homework("94edfaa8-5093-4d16-8b83-ad892b57c5b7", "b218f414-c2a7-4195-8223-7131f0dc65bc", "42335a28-7f19-4fc4-b222-991b677dc178", "4b5b0356-4ccd-4b7a-84bc-69212b10c44a", "d2329ce1-b9b7-4dc8-b3b7-6624aa40384f", "e74989bf-8df0-4481-97ad-ba90027ba3f0"),
      ],
    },
    {
      title: "Given that, and Bayes' theorem",
      goal: "Work inside the cases that are left, and find which cause gave the result.",
      recall: [
        ask("A die", "The die shows an even number. Chance it is a 6?", r`$\frac13$.`, "Only 2, 4, 6 are left.", after(numbers(SIX, (v) => +v % 2 === 0, 6))),
        ask("Overlap", r`$P(A)=0.5,\ P(B)=0.4,\ P(A\cap B)=0.2$. Find $P(A\cup B)$.`, "0.7.", "0.5 + 0.4 − 0.2.", after(venn(["A", 3], 2, ["B", 2], 3))),
      ],
      basic: [
        ask("Two children", "A family has two children and at least one is a girl. Chance both are girls?", r`$\frac13$.`, "Left: GG, GB, BG. One of the 3.", after(numbers(["GG", "GB", "BG", "BB"], (v) => v.includes("G"), 4))),
        idea("Given that", r`P(A\mid B)=\frac{P(A\cap B)}{P(B)}`, ["Only the cases inside $B$ are left.", "Count inside $B$, then divide.", "$P(A\\cap B)=P(B)\\,P(A\\mid B)$."], venn(["A", 2], 1, ["B", 3])),
        q("8cb03af5-fcd2-4da3-8c87-1792aaaeba21", after(numbers(["GGG", "GGB", "GBG", "BGG", "GBB", "BGB", "BBG", "BBB"], (v) => v.includes("G"), 4)), { trap: "1/8 is the chance with no condition. Only 7 of the 8 cases have a girl." }),
        q("79683298-7532-4571-a887-f23cdb8d5135", after(numbers(["08", "17", "26", "35", "44"], (v) => v === "17", 5)), { faster: "List only the 5 tickets with digit sum 8. One has product 7." }),
        q("7c083af0-19f6-44c0-835e-95093f923cbb", after(venn(["A", 2], 2, ["B", 1], 1, "/6")), { faster: "Fill the regions in sixths: A only 2, both 2, B only 1, outside 1." }),
      ],
      build: [
        idea("Two routes", r`P(E)=\sum P(H_i)\,P(E\mid H_i)`, ["Draw one branch for each cause.", "Multiply along a branch.", "Add the branches that end in $E$."], branches([["H₁", "1/2", [["E", "0.2"], ["no", "0.8"]]], ["H₂", "1/2", [["E", "0.3"], ["no", "0.7"]]]], (_, b) => b === "E")),
        q("2fbbb323-18b3-406c-a847-4f7b58eba7ef", after(branches([["move W", "3/8", [["W", "5/8"], ["B", "3/8"]]], ["move B", "5/8", [["W", "4/8"], ["B", "4/8"]]]], (_, b) => b === "W")), { trap: "Bag B now has 8 balls, not 7." }),
        q("d767dbcd-f74b-4e8a-9f93-d3573dac4827", after(branches([["Bag I", "1/2", [["green", "2/5"], ["red", "3/5"]]], ["Bag II", "1/2", [["green", "3/8"], ["red", "5/8"]]]], (_, b) => b === "green")), { faster: "Equal bags cancel: 2/5 over (2/5 + 3/8) is 16/31." }),
        q("91017f1b-60ef-43eb-91b3-1ca012450745", after(columns(["d1", [[7, "0.7"]]], ["d2", [[5, "0.5"]]], ["d3", [[8, "0.8"]]])), { faster: "Equal chances cancel: 0.5 out of 0.7 + 0.5 + 0.8." }),
      ],
      exam: [
        idea("Bayes", r`P(H_k\mid E)=\frac{P(H_k)P(E\mid H_k)}{\sum P(H_i)P(E\mid H_i)}`, ["Top: only the route you are asked about.", "Bottom: all routes that give $E$.", "Read what was seen. That is $E$."], columns(["H₁", [[2, "0.1"]]], ["H₂", [[3, "0.15"]]])),
        q("cbf32a1d-67a8-4ea5-b2ed-06b1ef0a0da4", after(branches([["Man", "5/9", [["illiterate", "0.2"], ["literate", "0.8"]]], ["Woman", "4/9", [["illiterate", "0.1"], ["literate", "0.9"]]]], (_, b) => b === "illiterate")), { trap: "The event seen is illiterate. Use 0.2 and 0.1, not 0.8 and 0.9." }),
        q("cb7cb3fc-5591-4007-9846-47b9579f93a7", after(columns(["sick +ve", [[98, "98"]]], ["well +ve", [[495, "495"]]])), { trap: "98% is the test's rate for sick people, not the answer.", faster: "In 10000 people: 98 sick positives, 495 well positives." }),
        q("35c26092-5031-4595-9099-87351766a1b3", after(columns(["knows", [[900, "900"]]], ["guess right", [[25, "25"]]])), { trap: "Guessing gets it right only 1 time in 4." }),
        challenge("c35a5a1d-4041-42f0-8b8f-87d763caf126", after(columns(["true six", [[3, "3"]]], ["false six", [[5, "5"]]])), { trap: "He says six either because it is 6, or because he lies." }),
      ],
      close: [
        wrong("Swapped condition", r`$P(H\mid E)=P(E\mid H)$`, r`They differ. $P(E\mid H)$ is the test. $P(H\mid E)$ needs all routes.`, branches([["sick", "0.01", [["+ve", "0.98"], ["−ve", "0.02"]]], ["well", "0.99", [["+ve", "0.05"], ["−ve", "0.95"]]]], (_, b) => b === "+ve")),
        recap("Given B: count inside B.", "Total: multiply, then add routes.", "Bayes: one route ÷ all routes.", "Equal priors cancel."),
        ...homework("21f1ae93-481e-4cd8-b295-3f2a4bba86ef", "20344b0d-7aba-4788-8a4e-d1ee2d063073", "943d7a89-54b3-4674-87e7-17f1d5a2adda", "72c4a058-0390-4842-a0e3-6012f470f966", "b9e47c2e-b811-48c8-a59a-9e58222136d3", "67d372b0-4f92-4347-b125-f952adea86bb"),
      ],
    },
    {
      title: "Probability tables",
      goal: "Find k from the total, then add the right columns.",
      recall: [
        ask("Total", "Three results have chances 0.2, 0.5 and x. Find x.", "0.3.", "All chances add to 1.", after(pmf([["1", 0.2, "0.2"], ["2", 0.5, "0.5"], ["3", 0.3, "x"]]))),
        ask("Range", r`$X$ takes 0 to 5. Which values are in $2<X\le4$?`, "3 and 4.", "2 is out, 4 is in.", after(numbers(["0", "1", "2", "3", "4", "5"], (v) => +v > 2 && +v <= 4, 6))),
      ],
      basic: [
        ask("Two coins", "Two coins are tossed and $X$ is the number of heads. Chance that $X=1$?", r`$\frac12$.`, "HT and TH out of 4.", after(pmf([["0", 1, "1/4"], ["1", 2, "1/2"], ["2", 1, "1/4"]]))),
        idea("The two rules", r`0\le p_i\le1,\quad \sum p_i=1`, ["The values of $X$ are listed with their chances.", "An unknown $k$ comes from the total.", "Reject a $k$ that gives a negative chance."], pmf([["0", 1, "k"], ["1", 2, "2k"], ["2", 4, "4k"], ["3", 2, "2k"], ["4", 1, "k"]])),
        q("943bddc9-b890-4c2d-ba29-5be6c3504fab", after(pmf([["0", 10, "10/28"], ["1", 15, "15/28"], ["2", 3, "3/28"]])), { faster: "X starts at 0, so A or C. P(0) = 5/8 × 4/7 = 10/28 gives A." }),
        q("15e29eab-3298-4d28-9b66-ad59daf9c259", after(pmf([["0", 2, "2k"], ["1", 1, "k"], ["2", 2, "2k"], ["3", 4, "4k"], ["4", 1, "k"]], (i) => i === 2 || i === 3)), { trap: "x < 3 stops at 2. The range 2 ≤ X < 4 is 2 and 3." }),
        q("576155d1-8fbd-4955-b735-440c6f649f8b", after(pmf([["0", 2, "0.1"], ["1", 3, "k"], ["2", 6, "2k"], ["3", 6, "2k"], ["4", 3, "k"]], (i) => i >= 2)), { trap: "0.1 is part of the total, so 6k = 0.9, not 1." }),
      ],
      build: [
        q("3a6ad7e9-04ff-43d2-8483-88eb8bbb8c3d", after(pmf([["0", 1, "k"], ["1", 2, "2k"], ["2", 4, "4k"], ["3", 2, "2k"], ["4", 1, "k"]], (i) => i === 1 || i === 2)), { faster: "k cancels. Count units: (2 + 4) over (1 + 2 + 4).", trap: "3 is not in X ≤ 2, so it drops from the top." }),
        idea("Squares of k", r`8k^2+7k-1=(8k-1)(k+1)`, ["The total gives a quadratic.", "$k$ cannot be negative.", "Keep $k^2$ as $k^2$ when you add."], pmf([["1", 1, "8k²"], ["2", 5, "5k"], ["3", 2, "2k"]])),
        q("3813b098-705e-457a-8baf-117ce107ef4d", after(pmf([["0", 0, "0"], ["1", 10, "k"], ["2", 20, "2k"], ["3", 20, "2k"], ["4", 30, "3k"], ["5", 1, "k²"], ["6", 2, "2k²"], ["7", 17, "7k²+k"]], (i) => i >= 6)), { trap: "9/100 is 9k² alone, and it is an option. Add the k from 7k² + k." }),
        q("744ae82b-313d-4f62-9812-04777df07e57", after(pmf([["1", 1, "k²"], ["2", 12, "2k"], ["3", 6, "k"], ["4", 12, "2k"], ["5", 5, "5k²"]], (i) => i >= 2)), { faster: "P(X > 2) = 1 − k² − 2k, with k = 1/6: 1 − 13/36." }),
      ],
      exam: [
        q("4ae9a67f-4bc7-48d1-a29c-aa68a2987c35", after(numbers(["1", "2", "3", "4", "5", "6", "7", "8"], (v) => ["1", "2", "3", "5", "7"].includes(v), 8)), { trap: "2 and 3 are in both sets. Count them once. 1 is not prime." }),
        idea("An endless table", r`\sum_{x=0}^{\infty}(x+1)r^x=\frac{1}{(1-r)^2}`, ["Valid for $\\lvert r\\rvert<1$.", "So $k=(1-r)^2$.", "Then $P(X=0)=k$."], pmf([["0", 64, "k"], ["1", 25.6, "2k/5"], ["2", 7.68, "3k/25"], ["3", 2.05, "…"]])),
        q("8447d620-f337-45e5-af76-0360cda260d6", after(pmf([["0", 64, "16/25"], ["1", 25.6, "32/125"], ["2", 7.68, "48/625"], ["3", 2.05, "…"]], (i) => i === 0)), { faster: "P(0) = k = (1 − 1/5)² = 16/25." }),
        q("095784f2-42c7-40f5-a15a-e872d97b647e", after(stairs([["−3", 0.1, "0.1"], ["−1", 0.3, "0.3"], ["0", 0.5, "0.5"], ["1", 0.65, "0.65"], ["3", 0.75, "0.75"], ["5", 0.85, "0.85"], ["7", 0.9, "0.9"], ["9", 1, "1"]], 0)), { trap: "X < 0 stops at −1, so use F(−1) = 0.3, not F(0)." }),
        challenge("6acb632c-25c6-4a6f-b81c-70db70eee162", after(pmf([["1", 4, "1/2"], ["2", 2, "1/4"], ["3", 1, "1/8"], ["4", 1, "1/8"]], (i) => i === 3)), { trap: "X = 4 covers TTTH and TTTT: 1/16 + 1/16 = 1/8.", faster: "P(X = 1) is a head at once, 1/2. Only one table starts with 1/2." }),
      ],
      close: [
        wrong("A negative k", r`$6k^2+5k-1=0$, so $k=-1$`, r`$k=-1$ makes $2k$ negative. Take $k=\frac16$.`, pmf([["1", 1, "k²"], ["2", 12, "2k"], ["3", 6, "k"], ["4", 12, "2k"], ["5", 5, "5k²"]])),
        recap("Total of all chances is 1.", "Reject a negative k.", "Check < against ≤.", "c.d.f.: P(X = x) is a difference of F."),
        ...homework("65b7de9a-01d2-450f-9bd6-82154ac74670", "cd02a98b-7f9a-49f3-ae49-797d27e409f2", "101c9e5d-ccf0-421a-80d1-0b8512793c34", "c0177d0f-f736-4c73-8dfc-2b3d5b6cc00a", "ea437d50-b75d-48a5-89f5-73fb8c03370f", "26cfbd93-03b9-4e0c-93c4-cc8f6c387001"),
      ],
    },
    {
      title: "Mean, variance and games",
      goal: "Find the average of X, its spread, and what a game pays on average.",
      recall: [
        ask("Average of a die", "What is the average score of a fair die?", "3.5.", r`$\frac{1+2+3+4+5+6}{6}$.`, after(pmf([["1", 1, "1/6"], ["2", 1, ""], ["3", 1, ""], ["4", 1, ""], ["5", 1, ""], ["6", 1, ""]], undefined, [3.5, "3.5"]))),
        ask("Squares", r`What is $1^2+2^2+3^2$?`, "14.", undefined, after(columns(["1", [[1, "1"]]], ["2", [[4, "4"]]], ["3", [[9, "9"]]]))),
      ],
      basic: [
        ask("Fair share", "A game pays ₹10 with chance 0.2 and nothing otherwise. Average pay per game?", "₹2.", "10 × 0.2.", after(columns(["win ₹10", [[1, "0.2"]]], ["nothing", [[4, "0.8"]]]))),
        idea("Mean and variance", r`E(X)=\sum x_ip_i,\quad \operatorname{Var}=E(X^2)-[E(X)]^2`, ["The mean is the balance point.", "Square the value, not the chance, for $E(X^2)$.", "S.D. is the root of variance."], pmf([["1", 1, "0.1"], ["2", 3, "0.3"], ["3", 4, "0.4"], ["4", 2, "0.2"]], undefined, [2.7, "2.7"])),
        q("1217c75e-dbd9-45c1-a2e6-089bc45e30c5", after(pmf([["1", 2, "0.2"], ["2", 4, "0.4"], ["3", 3, "0.3"], ["4", 1, "0.1"]], undefined, [2.3, "2.3"])), { trap: "6.1 is E(X²). Take away 2.3² = 5.29." }),
        q("32522f3b-ca09-4767-80bf-fb20c2c13e67", after(pmf([["2", 2, "0.2"], ["3", 5, "0.5"], ["4", 3, "0.3"]], undefined, [3.1, "3.1"])), { trap: "0.49 is the variance. The S.D. is its root.", faster: "Take 3 from X: −1, 0, 1. The spread stays the same." }),
        q("1600abc1-f6a2-4c57-ad52-73c7e6164078", after(pmf([["0", 1, "k"], ["1", 3, "3k"], ["2", 3, "3k"], ["3", 1, "k"]], undefined, [1.5, "1.5"])), { faster: "1, 3, 3, 1 over 8 is three coins: variance 3 × 1/2 × 1/2." }),
      ],
      build: [
        idea("A game", r`E=\sum(\text{money})\times(\text{chance})`, ["A loss is a negative value.", "A fair game has $E=0$.", "Variance uses the money values."], columns(["win ₹5", [[1, "1/6"]]], ["lose ₹1", [[5, "5/6"]]])),
        q("d3d5e7c5-f757-4146-ada2-d3714e5f5f66", after(numbers(["HHH", "HHT", "HTH", "THH", "HTT", "THT", "TTH", "TTT"], (v) => v === "HHH" || v === "TTT", 4)), { trap: "All heads or all tails is 2 of 8, not 1 of 8.", faster: "Out of 4 games: one wins 7, three lose 3. Net −2." }),
        q("0fb6b6ca-8d78-4944-b941-eff4939387fe", after(stakes()), { trap: "The losses are k², so 1, 4, 9, 16, 25.", faster: "36 − 55 = −19, then divide by 6." }),
        q("4e438274-2964-4ac1-9842-fbc69e258419", after(pmf([["1", 1, "1/4"], ["2", 2, "1/2"], ["3", 0, ""], ["4", 0, ""], ["5", 1, "1/4"]], undefined, [2.5, "2.5"])), { trap: "5/2 is the mean, and it is an option. Variance is E(X²) − mean²." }),
        q("5950209d-3321-4f04-bfc0-e154a40516ed", after(pmf([["0", 4, "a"], ["1", 1, "b"], ["2", 3, "0.3"], ["3", 2, "2b"]], undefined, [1.3, "1.3"])), { faster: "Mean: b + 0.6 + 6b = 1.3, so b = 0.1. Then a = 1 − 0.3 − 0.3." }),
      ],
      exam: [
        idea("Values 1 to n", r`E=\frac{n+1}{2},\quad \operatorname{Var}=\frac{n^2-1}{12}`, ["Each value has chance $\\frac1n$.", "$\\frac{\\operatorname{Var}}{E}=\\frac{n-1}{6}$."], pmf([["1", 1, "1/n"], ["2", 1, ""], ["3", 1, ""], ["4", 1, ""], ["5", 1, "1/n"]], undefined, [3, "3"])),
        q("9276f0e8-fdc5-499b-bbe2-15be64034bb3", after(pmf([["1", 1, ""], ["2", 1, ""], ["3", 1, ""], ["4", 1, ""], ["5", 1, ""], ["6", 1, ""], ["7", 1, ""]], undefined, [4, "mean 4 = Var"])), { faster: "Var/E = (n − 1)/6 = 1, so n = 7." }),
        q("4132921e-94d2-4022-bbc5-ad0a85be5589", after(pmf([["0", 188, "188/221"], ["1", 32, "32/221"], ["2", 1, "1/221"]])), { trap: "E(X²) is 36/221, not (E(X))²." }),
        challenge("c8b664a7-ba86-4878-a1d0-16e18825dcdb", after(columns(["+40", [[9, "9"]]], ["+20", [[6, "6"]]], ["0", [[4, "4"]]], ["−60", [[8, "8"]]])), { trap: "Money lost on earlier throws counts too.", faster: "A win is twice the loss and half as likely. Every throw is fair, so E = 0." }),
      ],
      close: [
        wrong("Variance or S.D.", r`S.D. $=E(X^2)-[E(X)]^2=0.49$`, r`That is the variance. S.D. $=\sqrt{0.49}=0.7$.`, pmf([["2", 2, "0.2"], ["3", 5, "0.5"], ["4", 3, "0.3"]], undefined, [3.1, "3.1"])),
        recap("E(X) = Σ x p.", "Var = E(X²) − mean².", "Losses are negative.", "1 to n: (n+1)/2 and (n²−1)/12."),
        ...homework("00ec63f0-daf9-43f2-a476-b88732cfe260", "0fa20024-0e9d-4a3d-97cf-042fb6184672", "46ab1c0e-265d-47c3-9118-8bfcb07e3bd7", "4fff47c2-da49-4abd-adae-4a6e7da3403e", "e74c8d6c-2a8d-4c83-b238-5c2652cd939d", "590d214f-839d-4dcd-a76b-9cc7a0b7f589"),
      ],
    },
    {
      title: "Continuous variables",
      goal: "Use the area under the density for probability, and build the c.d.f.",
      recall: [
        ask("Integrate", r`$\int_0^1 x^2\,dx$?`, r`$\frac13$.`, undefined, after(density("The curve y = x squared from 0 to 1 with the area under it.", (x) => x * x, 0, 1, 1.1, 0, 1, "1/3"))),
        ask("A line", r`$\int_0^2 x\,dx$?`, "2.", "A triangle: half of 2 × 2.", after(density("The line y = x from 0 to 2 with the triangle under it.", (x) => x, 0, 2, 2.2, 0, 2, "2"))),
      ],
      basic: [
        ask("A flat graph", "$X$ is spread evenly from 0 to 4. Chance that $1<X<3$?", r`$\frac12$.`, "2 of the 4 units of length.", after(density("A flat line over 0 to 4 with the part from 1 to 3 shaded.", () => 0.25, 0, 4, 0.5, 1, 3, "1/2", [1, 3, 4]))),
        idea("Density", r`\int_{-\infty}^{\infty}f(x)\,dx=1`, ["Probability is an area under $f$.", "$P(a<X<b)=\\int_a^b f$.", "Integrate only where $f\\ne0$."], density("A hump shaped density with a strip between two points shaded.", (x) => 6 * x * (1 - x), 0, 1, 1.6, 0.25, 0.6, "P", [0.25, 0.6])),
        q("29641a05-939d-439d-8a1e-11b71b8498ce", after(density("f = 12x squared times (1 minus x) on 0 to 1, whole area shaded.", (x) => 12 * x * x * (1 - x), 0, 1, 2, 0, 1, "area 1", [0, 1])), { faster: "∫x² − x³ = 1/3 − 1/4 = 1/12, so k = 12." }),
        q("c6cebd84-98e6-4031-8f54-820c6b5d667f", after(density("A trapezium shaped density: rises to k at 1, stays, falls from 2 to 3; the last triangle is shaded.", (x) => (x < 1 ? x / 2 : x < 2 ? 0.5 : (3 - x) / 2), 0, 3, 0.75, 2, 3, "1/4", [1, 2, 3])), { faster: "A trapezium with sides 3 and 1, height k: 2k = 1. The last triangle is k/2." }),
        q("61983c52-d0e3-46d9-8773-86761f0f721d", after(density("f = x squared over 18 from minus 3 to 3, shaded from minus 2 to 2.", (x) => (x * x) / 18, -3, 3, 0.6, -2, 2, "", [-2, 2])), { trap: "|X| < 2 runs from −2 to 2. From 0 to 2 gives half: 4/27." }),
      ],
      build: [
        idea("The c.d.f.", r`F(x)=\int_{-\infty}^{x}f(t)\,dt`, ["$F$ starts at 0 and ends at 1.", "$P(a<X<b)=F(b)-F(a)$.", "$F'(x)=f(x)$."], density("A density with everything to the left of one point shaded.", (x) => 2 * x, 0, 1, 2.2, 0, 0.6, "F(x)", [0.6])),
        q("4d0fa899-7ea8-4bb3-b902-a6061f88afad", after(density("f = 12x squared times (1 minus x) with the area up to 0.5 shaded.", (x) => 12 * x * x * (1 - x), 0, 1, 2, 0, 0.5, "F(0.5)", [0.5])), { faster: "F(1) must be 1: only 4x³ − 3x⁴ gives 1." }),
        q("47821eeb-62a6-419e-8b55-09ea3256dd16", after(density("f = x over 8 from 0 to 4 with the area up to 1.7 shaded.", (x) => x / 8, 0, 4, 0.6, 0, 1.7, "0.18", [0.5, 1.7, 4])), { trap: "F(5) is past the end, so it is 1, not 25/16." }),
        q("c05aa9ea-4e09-4915-ba7e-24bada7364ef", after(graph("f = 1 over x squared from 1 to 6, shaded from 1 to 2 and from 4 to 5.", { from: 1, to: 6, low: 0, high: 1.1, curves: [{ f: (x) => 1 / (x * x) }], areas: [{ f: (x) => 1 / (x * x), from: 1, to: 2 }, { f: (x) => 1 / (x * x), from: 4, to: 5 }], across: [[1, "1"], [2, "2"], [4, "4"], [5, "5"]] })), { trap: "The two intervals do not overlap: add both areas.", faster: "1/2 from 1 to 2, and 0.05 from 4 to 5." }),
      ],
      exam: [
        q("93b89567-5acc-49aa-9c0e-e439b30efdde", after(density("f = k times (9 + 8x minus x squared) from minus 1 to 4.", (x) => (3 * (9 + 8 * x - x * x)) / 250, -1, 4, 0.4, -1, 4, "1", [-1, 4])), { trap: "At x = −1 the lower limit gives a negative value. Take it away with its sign." }),
        q("e42394d3-6280-479b-ab10-2657b9999721", after(density("f = 4x cubed from 0 to 1, shaded from 1/4 to 3/4.", (x) => 4 * x * x * x, 0, 1, 4.2, 0.25, 0.75, "", [0.25, 0.75])), { trap: "Given X > 1/4, divide by P(X > 1/4) = 255/256, not by 1.", faster: "F(x) = x⁴, so (81 − 1)/(256 − 1) = 80/255." }),
        challenge("f6db4d62-6777-4353-93e2-5f6d8d9bd01c", after(density("f = x squared over 9 from 0 to 3, the area up to a equal to the area after a.", (x) => (x * x) / 9, 0, 3, 1.1, 0, Math.cbrt(13.5), "0.5", [Math.cbrt(13.5), 3])), { faster: "F(a) = (a/3)³ = 1/2, so a³ = 27/2." }),
      ],
      close: [
        wrong("Summing a density", r`$k(0^2+1^2+2^2+3^2)=1$`, r`$X$ is continuous: integrate. $\int_0^3 kx^2\,dx=9k=1$.`, density("f = x squared over 9 from 0 to 3 with its area.", (x) => (x * x) / 9, 0, 3, 1.1, 0, 3, "area 1", [1, 2, 3])),
        recap("Area = probability.", "Total area = 1.", "F is the running area.", "Given: divide by the given area."),
        ...homework("524f0f14-9c58-49fe-bd37-b255c2501c76", "62942287-7e16-4d5a-b1cc-19b71cf80ef1", "a9a484a7-280d-4c54-8ded-774c2180eca7", "4030f421-2e23-4083-a173-400e7224c18c", "cb3f8e18-4e55-4611-8f49-859d6ec712e3"),
      ],
    },
  ],
);
