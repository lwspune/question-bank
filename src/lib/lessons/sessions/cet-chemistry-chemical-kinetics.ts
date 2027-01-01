import { box, columns, figure, line, words } from "../figures";
import { graph } from "../graphFigures";
import { bars, equalParts, withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** A curve only between a and b, so its name has room beside it. */
const span = (f: (x: number) => number, a: number, b: number) => (x: number) => (x >= a && x <= b ? f(x) : NaN);

/** Boxes side by side, one after another: [what is in the box, what is under it]. */
function row(alt: string, ...cells: [string, string][]): FigurePicture {
  const slot = 560 / cells.length;
  const wide = slot - 24;
  return figure(
    alt,
    150,
    cells.flatMap(([top, under], i): Shape[] => [
      box(slot * i + 12, 20, wide, 60, { fill: i % 2, step: i + 1 }),
      words(slot * i + slot / 2, 50, top, { bold: true, step: i + 1 }),
      words(slot * i + slot / 2, 118, under, { step: i + 1 }),
    ])
  );
}

/** Lines of a working or a mechanism, each in its own strip, one after another. */
function strips(alt: string, ...lines: string[]): FigurePicture {
  return figure(
    alt,
    20 + lines.length * 64,
    lines.flatMap((text, i): Shape[] => [box(20, 14 + i * 64, 520, 48, { fill: i % 3, step: i + 1 }), words(280, 38 + i * 64, text, { step: i + 1 })])
  );
}

/** Energy along the way from reactants to products: one line, with a hump at each place given. */
const path = (...humps: [at: number, height: number, wide: number][]) =>
  span((x) => 3 - 2 / (1 + Math.exp(-2.5 * (x - 5))) + humps.reduce((sum, [at, height, wide]) => sum + height * Math.exp(-((x - at) ** 2) / wide), 0), 0, 10);
const ends: [number, string][] = [[1.5, "reactants"], [8.5, "products"]];

/** Two steps, one after the other: the higher hump is the slow one. */
function twoSteps(): FigurePicture {
  const p = graph("Energy path with a high slow hump and then a low fast hump", {
    from: 0,
    to: 10,
    low: -1,
    high: 10,
    curves: [{ f: path([3, 5.5, 0.8], [7, 2.5, 0.8]) }],
    across: ends,
  });
  // The plan puts the height 8.5 at about 50 and the height 3.5 at about 150.
  return { ...p, shapes: [...p.shapes, words(184, 24, "slow", { bold: true, step: 1 }), words(376, 120, "fast", { bold: true, step: 1 })] };
}

/** The same reaction with and without a catalyst. */
function catalysed(): FigurePicture {
  const p = graph("The catalyst path has a lower hump than the plain path", {
    from: 0,
    to: 10,
    low: -1,
    high: 10,
    curves: [{ f: path([5, 6, 2]) }, { f: path([5, 2.5, 2]) }],
    level: [3],
    across: ends,
  });
  return { ...p, shapes: [...p.shapes, words(280, 28, "plain", { bold: true, step: 1 }), words(280, 176, "catalyst", { bold: true, step: 2 })] };
}

/** A first order amount, halving every `half` minutes. */
const halving = (start: number, half: number, unit: string, count = 3) =>
  columns(
    ...Array.from({ length: count + 1 }, (_, i): [string, [number, string][]] => [`${i * half} min`, [[start / 2 ** i, `${+(start / 2 ** i).toFixed(3)} ${unit}`]]])
  );

/** Which particles move together in one step. */
function meet(alt: string, ...balls: [name: string, x: number][]): FigurePicture {
  return figure(
    alt,
    150,
    balls.flatMap(([name, x], i): Shape[] => [
      { type: "circle", x, y: 70, r: 42, fill: i % 3, step: i + 1 },
      words(x, 70, name, { bold: true, step: i + 1 }),
    ]),
    line([40, 130], [520, 130])
  );
}

/** MHT-CET Chemical Kinetics. From /notes and the past questions. */
export const CET_CHEMISTRY_CHEMICAL_KINETICS = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Chemical Kinetics", slug: "cet-chemistry-chemical-kinetics" },
  [
    {
      title: "Rate of a reaction",
      goal: "Write the rate of a reaction and change one species' rate into another's.",
      recall: [
        ask("How fast?", "A concentration falls from 0.5 M to 0.3 M in 10 s. How much is lost each second?", "0.02 M each second.", undefined, after(columns(["0 s", [[0.5, "0.5 M"]]], ["10 s", [[0.3, "0.3 M"]]]))),
        ask("Read the equation", r`$\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$. One mole of $\text{N}_2$ is used. How much $\text{H}_2$ goes, how much $\text{NH}_3$ comes?`, "3 mol used, 2 mol made.", undefined, after(equalParts(["N₂", 1, "1"], ["H₂", 3, "1"], ["NH₃", 2, "1"]))),
      ],
      basic: [
        ask("Three speeds, one reaction", r`In $\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$, $\text{N}_2$ is used at $1 \text{ mol L}^{-1}\text{s}^{-1}$. How fast do the others change?`, r`$\text{H}_2$ goes at 3, $\text{NH}_3$ comes at 2.`, undefined, after(row("Rates of nitrogen, hydrogen and ammonia", ["N₂", "−1 each s"], ["H₂", "−3 each s"], ["NH₃", "+2 each s"]))),
        idea("One rate for the whole reaction", r`\text{rate} = -\frac1a\frac{d[A]}{dt} = -\frac1b\frac{d[B]}{dt} = \frac1c\frac{d[C]}{dt}`, ["Reactants fall: put a minus sign.", "Products rise: plus sign.", "Divide each by its own number in the equation.", "Average rate = change in concentration ÷ time."], graph("A reactant falls and a product rises with time", { from: 0, to: 10, low: -0.2, high: 2.2, curves: [{ f: (x) => 0.25 + 0.9 * Math.exp(-x / 3), says: "A" }, { f: (x) => 2 * (1 - Math.exp(-x / 3)), says: "C" }], across: [[9, "time"]] })),
        q("6645a5e4-5a35-4cf4-b502-990e3bda8ec4", after(columns(["start", [[0.002, "0"]]], ["20 s", [[0.05, "0.05 M"]]])), { trap: "0.05 M is only the change. Divide it by the 20 s to get a rate." }),
        q("95e4b3f3-d0cd-4dbd-88e6-2ffd1bf12b13", after(equalParts(["N₂", 1, "1"], ["H₂", 3, "1"], ["NH₃", 2, "1"])), { faster: "N₂ needs a minus and no fraction, H₂ needs −1/3. Only the first option has both." }),
        q("44c83446-d80e-4287-8d8e-a71661ed1578", after(row("Each rate divided by its number", ["N₂", "÷ 1"], ["H₂", "÷ 3"], ["NH₃", "÷ 2"])), { faster: "N₂ has 1 in front, so its own rate is the rate of reaction." }),
      ],
      build: [
        ask("Bigger or smaller?", r`$2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$. $\text{N}_2\text{O}_5$ goes at 0.06. How fast does $\text{NO}_2$ come?`, "Twice as fast: 0.12.", undefined, after(equalParts(["N₂O₅", 2, "0.03"], ["NO₂", 4, "0.03"], ["O₂", 1, "0.03"]))),
        idea("From one species to another", r`\text{rate of B} = \text{rate of A} \times \frac{b}{a}`, ["a and b are the numbers in the equation.", "The species with the bigger number changes faster.", "Check: is your answer bigger or smaller, as it should be?"], row("Rate divided by coefficient is the same for all", ["rate A ÷ a", "= r"], ["rate B ÷ b", "= r"], ["rate C ÷ c", "= r"])),
        q("6b5972a8-197f-4a35-9625-87ecd58954ce", after(equalParts(["I⁻", 3, "1.1"], ["SO₄²⁻", 2, "1.1"])), { trap: "4.4 comes from doubling. The numbers here are 3 and 2, not 2 and 1." }),
        q("bab62f18-77fc-4370-9821-d7a172316ad3", after(equalParts(["N₂", 1, "0.044"], ["NH₃", 2, "0.044"])), { faster: "N₂ to NH₃ is 1 to 2. Just halve the ammonia rate." }),
        q("c5c567c1-76db-4a99-9831-ac34a8d16d41", after(equalParts(["A", 2, "r"], ["C", 3, "r"])), { faster: "A is slower than C: 2/3 of 1.3 × 10⁻⁴ is a little under 0.9 × 10⁻⁴." }),
      ],
      exam: [
        ask("Which number is asked?", r`In $2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$, is the rate of reaction the same as the rate of formation of $\text{NO}_2$?`, r`No. Rate of reaction = rate of $\text{NO}_2$ ÷ 4.`, undefined, after(strips("From species rate to reaction rate", "rate of NO₂ formation", "divide by 4", "rate of reaction"))),
        q("021c9bd2-7d3d-4771-ae3f-ddc3e2810f1d", after(equalParts(["NO₂", 4, "r"], ["O₂", 1, "r"])), { trap: "The rate of reaction divides by NO₂'s own number, 4, not by the 2 of N₂O₅." }),
        q("1bdd8fbd-b7d8-4ba9-92e9-f087fce9b516", after(strips("Two steps", "NO₂: 5.2 × 10⁻³ M in 100 s", "NO₂ rate: 5.2 × 10⁻⁵", "reaction rate: ÷ 4")), { trap: "5.2 × 10⁻⁵ is an option, but it is only NO₂'s rate. Take a quarter of it." }),
        challenge("8ebd3573-0643-405e-8128-a4734708b157", after(equalParts(["N₂", 1, "r"], ["H₂", 3, "r"], ["NH₃", 2, "r"])), { faster: "NH₃ is made and H₂ is used, so a link between them needs a minus. Only one has it." }),
      ],
      close: [
        wrong("Number on top", r`$\text{rate} = -3\,\dfrac{d[\text{H}_2]}{dt}$`, r`$\text{rate} = -\dfrac13\,\dfrac{d[\text{H}_2]}{dt}$. The number goes underneath.`, equalParts(["H₂", 3, "rate"], ["N₂", 1, "rate"])),
        recap("Minus for reactants, plus for products.", "Divide by the number in the equation.", "Bigger number, faster change.", "Rate of reaction is one number for all species."),
        ...homework("50589aad-c4d8-45fc-9251-f3b7d8429372", "1e85a600-a25a-42cb-8e15-da666105ef00", "236c42a1-b73f-4566-b498-b795ccccf100", "741585b1-c3ac-4ac7-8266-927bd137e0d6", "2b4ef6f3-2536-4ae8-aee8-e332ba60a197", "14be257d-3e86-43f0-a670-f140ccdc0fb8"),
      ],
    },
    {
      title: "Rate law: find k and the rate",
      goal: "Use rate = k[A]ˣ[B]ʸ to find the rate, k, or what a change does.",
      recall: [
        ask("Squares of small numbers", r`What are $(0.2)^2$ and $(0.1)^2$?`, "0.04 and 0.01.", undefined, after(row("Squares", ["0.2²", "0.04"], ["0.1²", "0.01"]))),
        ask("What does the rate measure?", "What kind of unit does a rate have?", r`Concentration per time, such as $\text{mol dm}^{-3}\,\text{s}^{-1}$.`, undefined, after(strips("Unit of rate", "concentration: mol dm⁻³", "divided by time: s"))),
      ],
      basic: [
        ask("Read the experiment", "Doubling [A] makes the rate 4 times. What power of [A] is in the rate?", r`2, because $2^2 = 4$.`, undefined, after(columns(["[A]", [[1, "rate 1"]]], ["2[A]", [[4, "rate 4"]]]))),
        idea("The rate law", r`r = k[A]^x[B]^y, \quad \text{order} = x + y`, ["x and y come from experiment, not from the equation.", "x is the order in A. x + y is the overall order.", "Order may be 0 or a fraction.", "k changes with temperature, not with concentration."], strips("Parts of a rate law", "rate = k [A]ˣ [B]ʸ", "order in A = x", "overall order = x + y")),
        q("f8f5210e-e890-4876-b513-04ea5e9d75d6", after(graph("Rate rises as the square of NO2 concentration", { from: 0, to: 3, low: -0.9, high: 9, curves: [{ f: (x) => x * x, says: "r" }], across: [[2.5, "[NO₂]"]] })), { faster: "Independent of CO means [CO]⁰. Only one option has [NO₂]² with it." }),
        q("2c89e0a5-3a2c-4ae2-9173-b650134d23e6", after(strips("Orders from the rate law", "r = k [NO]² [H₂]¹", "H₂: 1", "overall: 2 + 1")), { trap: "H₂ has 2 in the equation but 1 in the rate law. Read the rate law." }),
        q("5bbafd93-e791-4aac-b1f6-dad414cdcdee", after(columns(["small k", [[1, "slow"]]], ["large k", [[4, "fast"]]])), { trap: "Read for NOT: three of the four statements are true." }),
      ],
      build: [
        ask("Put in the numbers", r`$r = k[A][B]^2$, $k = 10$, $[A] = 1$, $[B] = 0.2$. What is $r$?`, r`$10 \times 1 \times 0.04 = 0.4$.`, undefined, after(strips("Substituting", "10 × 1 × (0.2)²", "10 × 0.04", "= 0.4"))),
        idea("Rate, k or concentration", r`k = \frac{r}{[A]^x[B]^y}`, ["Write the rate law from the words first.", "Put each concentration with its own power.", "Zero order: that concentration drops out.", r`One reactant, first order: $k = r/[A]$ and $t_{1/2} = 0.693/k$.`], row("Any one of the three can be found", ["r", "rate"], ["k", "constant"], ["[A]ˣ[B]ʸ", "concentrations"])),
        q("285ca78a-a430-4e85-9a0c-d314fd9122f4", after(strips("Square only B", "r = 6.25 × 1 × (0.2)²", "6.25 × 0.04", "= 0.25")), { trap: "1.25 comes from 6.25 × 1 × 0.2, with B not squared.", faster: "0.04 is 1/25, and 6.25 ÷ 25 = 0.25." }),
        q("13e71f23-0d35-4b73-b167-faf724308109", after(strips("Find k", "[A][B]² = 0.2 × 0.01 = 0.002", "k = 0.036 ÷ 0.002", "= 18")), { faster: "36 ÷ 2 = 18. The powers of ten cancel." }),
        q("48c63ae4-e3fe-4c25-96eb-2b0525776653", after(strips("Rate to half-life", "k = rate ÷ [A] = 0.352 min⁻¹", "t½ = 0.693 ÷ 0.352", "= 1.97 min")), { trap: "19.69 is what a slip of ten in k gives. 0.00352 ÷ 0.01 is 0.352." }),
      ],
      exam: [
        idea("What a change does", r`\frac{r_2}{r_1} = (\text{factor of }A)^x\,(\text{factor of }B)^y`, ["Raise each factor to its own order, then multiply.", "Doubled is 2. Halved is ½. Not changed is 1.", r`Finding the order: $10^x = 100$ gives $x = 2$.`], columns(["order 0", [[1, "× 1"]]], ["order 1", [[2, "× 2"]]], ["order 2", [[4, "× 4"]]])),
        q("26005c35-4d95-4366-8eca-7f7efe10d334", after(row("Factor of each reactant", ["A: 2¹", "2"], ["B: 2²", "4"], ["C: 2⁰", "1"])), { faster: "C is zero order, so ignore it. 2 × 4 = 8." }),
        q("91119333-103e-4e67-b4b5-9f984b83449d", after(columns(["before", [[1, "1"]]], ["[B] × 2", [[2, "2"]]], ["[A] ÷ 2", [[1, "1"]]])), { trap: "Doubling one and halving the other cancel only because the two orders are equal." }),
        challenge("51b59cac-6216-4001-b437-5c43cece4fc4", after(row("Order of each", ["A: 2ˣ = 2", "x = 1"], ["B: 9ʸ = 3", "y = ½"])), { trap: "B: 9 times gives 3 times. That is a square root, power ½, not ⅓." }),
      ],
      close: [
        wrong("Adding the factors", r`A and B doubled in $k[A][B]^2$: rate $\times (2 + 4)$.`, r`Factors multiply: $2 \times 4 = 8$.`, columns(["added", [[6, "× 6"]]], ["true", [[8, "× 8"]]])),
        recap("Powers come from experiment.", "Square the right concentration.", "k changes only with temperature or a catalyst.", "Change factors multiply."),
        ...homework("0244e300-13a6-460c-acf2-462183a680ad", "4986e44a-d0eb-4cba-a489-eb7fa43ce249", "88194ff7-f3dc-4fce-9568-c51fba6c134b", "502ce02b-20c7-4bdb-a39f-576579202852", "573bf004-09d6-4e0d-a291-29392e223c01", "737ed947-36f8-42f7-a512-b5d1ece1c386"),
      ],
    },
    {
      title: "Order, molecularity and mechanism",
      goal: "Tell order from units and examples, and read a two step mechanism.",
      recall: [
        ask("Overall order", r`What is the overall order of $r = k[\text{NO}]^2[\text{Cl}_2]$?`, "2 + 1 = 3.", undefined, after(row("Adding powers", ["[NO]²", "2"], ["[Cl₂]¹", "1"], ["total", "3"]))),
        ask("Units of k", r`In $r = k[A]$, what is the unit of $k$?`, r`$\text{s}^{-1}$: rate divided by concentration.`, undefined, after(strips("Units cancel", "mol dm⁻³ s⁻¹ ÷ mol dm⁻³", "= s⁻¹"))),
      ],
      basic: [
        ask("Second order unit", r`In $r = k[A]^2$, what is the unit of $k$?`, r`$\text{dm}^3\,\text{mol}^{-1}\,\text{s}^{-1}$.`, undefined, after(strips("Units of a second order k", "mol dm⁻³ s⁻¹ ÷ (mol dm⁻³)²", "= dm³ mol⁻¹ s⁻¹"))),
        idea("The unit gives the order", r`[k] = (\text{mol dm}^{-3})^{1-n}\,\text{s}^{-1}`, ["Zero order: mol dm⁻³ s⁻¹.", "First order: time⁻¹ only.", "Second order: dm³ mol⁻¹ s⁻¹.", r`Known: $\text{H}_2\text{O}_2$, $\text{N}_2\text{O}_5$ and radioactive decay are first order.`], row("Units of k for orders 0, 1 and 2", ["0", "mol dm⁻³ s⁻¹"], ["1", "s⁻¹"], ["2", "dm³/(mol s)"])),
        q("6cff1e53-28fe-4464-84f1-8476dbed991b", after(strips("Only the unit matters", "k = 3.28 × 10⁻⁴ s⁻¹", "unit: time⁻¹", "first order")), { trap: "The number 3.28 × 10⁻⁴ tells nothing about order. Look at the unit." }),
        q("d5f475cb-2420-4e2b-8b9a-c36552b04d80", after(graph("Zero order rate does not change with concentration", { from: 0, to: 5, low: -0.3, high: 3, curves: [{ f: () => 1.5, says: "r" }], across: [[4.5, "[A]"]] })), { faster: "That is the unit of rate itself, so rate = k: zero order." }),
        q("fd3db21c-c4de-44df-b3a6-0078e00e4c77", after(strips("Orders to remember", "H₂O₂ breaking: 1", "H₂ + I₂: 2", "CH₃CHO breaking: 3/2", "2NO + 2H₂: 3")), { trap: "The equation CH₃CHO → CH₄ + CO looks like first order. Experiment gives 3/2." }),
      ],
      build: [
        ask("How many meet?", r`One step: $\text{O}_3 + \text{O} \to 2\text{O}_2$. How many particles take part?`, "Two: it is bimolecular.", undefined, after(meet("An ozone molecule meets an oxygen atom", ["O₃", 200], ["O", 320]))),
        idea("Order is not molecularity", undefined, ["Molecularity: particles meeting in one elementary step.", "It is 1, 2 or 3. Never zero or a fraction.", "Order: sum of powers, found by experiment.", "Order can be 0 or a fraction."], row("One, two or three particles in a step", ["A", "one: uni"], ["A + B", "two: bi"], ["A + B + C", "three: ter"])),
        q("7e9ee2a8-eb44-41d8-9868-a36887057961", after(row("Count and add", ["A + B", "2 particles"], ["1 + ½", "order 3/2"])), { faster: "Two particles, A and B: bimolecular. Powers 1 + ½: order 3/2." }),
        q("e22125ea-8d34-46b7-aaf9-d180abdbc590", after(meet("One molecule breaks alone", ["C₂H₅I", 280]))),
        q("6cccdd13-3f8c-4f32-afc0-7a8faa788345", after(strips("Two different numbers", "molecularity: count in one step", "order: measured")), { trap: "Order is not always equal to molecularity: CH₃CHO breaking has order 3/2." }),
      ],
      exam: [
        idea("A mechanism in steps", r`\text{slow step } aA + bB \ \Rightarrow\ r = k[A]^a[B]^b`, ["The slow step fixes the rate.", "Intermediate: made in one step, used in the next.", "Catalyst: used first, given back later.", "An intermediate must not stay in the final rate law."], twoSteps()),
        q("02a5697c-614a-427b-ab34-7a8cdf015681", after(strips("Take the slow step", "NO₂Cl → NO₂ + Cl  (slow)", "one NO₂Cl in it", "r = k [NO₂Cl]")), { trap: "The overall equation has 2NO₂Cl, which tempts [NO₂Cl]². Use the slow step." }),
        q("f1c92e06-062e-42bd-b599-2093bb2cf571", after(strips("Follow NO and NO₂", "step 1: NO₂ used, NO made", "step 2: NO used, NO₂ made", "NO: made, then used")), { trap: "NO₂ is in both steps too, but it is there at the start: it is the catalyst." }),
        challenge("4e8ee183-178c-49a7-bd50-2eb5e1f77183", after(strips("Replace the intermediate", "slow: r = k [NOBr₂][NO]", "fast: [NOBr₂] ∝ [NO][Br₂]", "r = k′ [NO]² [Br₂]")), { trap: "The slow step alone gives k[NOBr₂][NO], but NOBr₂ is an intermediate." }),
      ],
      close: [
        wrong("Order from the equation", r`$2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$ is second order.`, "It is first order. Order comes from experiment.", strips("N₂O₅ breaking", "coefficient: 2", "measured order: 1")),
        recap("Unit of k tells the order.", "Molecularity is a count: 1, 2 or 3.", "Slow step gives the rate law.", "Intermediate: made, then used."),
        ...homework("6a001ee1-2246-4127-82a8-50a8823fd41d", "233db4b3-aaa0-408e-bcdd-af486f84a6f0", "fe92647d-e0d9-4358-b57d-f698cdc3ccbd", "850a61ec-06e8-4315-91bf-c429fbd9e5c5", "23db2911-b8a9-49ca-be85-c813d3b05476", "d379750b-62bd-4765-a743-d80f57ed9c3a"),
      ],
    },
    {
      title: "First order: finding k",
      goal: "Find k from the half-life, from the percent reacted, or from a graph.",
      recall: [
        ask("Logs you need", r`With $\log 2 = 0.301$ and $\log 5 = 0.699$, what is $\log 2.5$?`, "0.699 − 0.301 = 0.398.", undefined, after(strips("Subtract the logs", "log 2.5 = log 5 − log 2", "0.699 − 0.301 = 0.398"))),
        ask("Half of a half", "80 g halves, then halves again. How much is left?", "20 g.", undefined, after(columns(["start", [[80, "80 g"]]], ["once", [[40, "40 g"]]], ["twice", [[20, "20 g"]]]))),
      ],
      basic: [
        ask("Same time again", "80 g of A becomes 40 g in 10 min. First order. When is it 20 g?", "At 20 min: each half takes 10 min.", undefined, after(halving(80, 10, "g"))),
        idea("Half-life and k", r`k = \frac{0.693}{t_{1/2}}, \qquad t_{1/2} = \frac{0.693}{k}`, ["First order half-life does not depend on the starting amount.", "k has the unit time⁻¹.", "Match the time unit of the answer before dividing."], graph("A first order amount halves in equal times", { from: 0, to: 30, low: -6, high: 88, curves: [{ f: (x) => 80 * 0.5 ** (x / 10) }], dots: [[10, 40, "40"], [20, 20, "20"]], across: [[10, "10"], [20, "20"]], up: [[80, "80"]] })),
        q("c584f71e-4ca4-4971-87bf-4beb16f2fff5", after(strips("Divide", "k = 0.693 ÷ 20", "= 0.0347 min⁻¹")), { faster: "0.7 ÷ 20 = 0.035." }),
        q("22dc4abe-db3c-41b4-9961-0e2fd002e1c3", after(strips("Divide", "t½ = 0.693 ÷ 0.030", "= 23.1 s")), { faster: "693 ÷ 3 = 231, and k is 0.030, so t½ is 23.1 s." }),
        q("e19015ef-b911-41b1-b821-443bf8873950", after(row("Change the unit first", ["2.5 h", "× 3600"], ["9000 s", "then divide"])), { trap: "The answer is per second, so 2.5 h must become 9000 s first." }),
      ],
      build: [
        ask("What is left?", "60 % of A has reacted. If you start with 100, what is left?", "40. This goes in the log.", undefined, after(bars(["A", [[60, "60 gone"], [40, "40 left"]]]))),
        idea("k from a percent", r`k = \frac{2.303}{t}\log_{10}\frac{[A]_0}{[A]_t}`, [r`$[A]_t$ is what is LEFT.`, "Take 100 as the start when only percents are given.", "20 % gone means log(100/80)."], bars(["start", [[100, "100"]]], ["later", [[80, "80 left"], [20, "20"]]])),
        q("55b0ac0e-c303-46ab-b8aa-ee069063ae80", after(bars(["A", [[60, "60 gone"], [40, "40 left"]]])), { trap: "Use what is left: 100/40, not 100/60.", faster: "One half-life removes 50 %, one and a half remove 65 %. So k lies between 0.693/45 = 0.015 and 0.023." }),
        q("766af382-450a-4fa2-a9f7-e629228ba924", after(halving(100, 15, "%", 2)), { faster: "75 % gone is 2 half-lives: t½ = 15 min, so k = 0.693/15 = 0.046." }),
        q("e4facb60-cb2e-479c-9dba-70513c6b7077", after(strips("Quarter left", "0.08 → 0.02: a quarter", "2 half-lives in 23.03 min", "k = 0.693 ÷ 11.5")), { faster: "A quarter left is 2 half-lives: 0.693 ÷ 11.5 = 0.060." }),
      ],
      exam: [
        idea("Three graphs of first order", undefined, ["Rate against [A]: line through origin, slope k.", "log[A]ₜ against t: falls, slope −k/2.303.", "log([A]₀/[A]ₜ) against t: rises, slope +k/2.303."], graph("Two log plots against time, one rising and one falling", { from: 0, to: 10, low: -0.4, high: 3.4, curves: [{ f: span((x) => 0.3 * x, 0, 7.5), says: "rises" }, { f: span((x) => 3 - 0.25 * x, 0, 7.5), says: "falls" }], across: [[9.5, "t"]] })),
        q("026f8e93-de1e-47ae-a4ae-7fbbf240a55a", after(graph("Rate against concentration is a line through the origin", { from: 0, to: 5, low: -0.5, high: 5, curves: [{ f: span((x) => 0.8 * x, 0, 3.8), says: "slope k" }], across: [[2.5, "[A]"]], up: [[4, "r"]] }))),
        q("466fb848-a63b-4379-b358-5b46f0f10be3", after(graph("log A against time is a falling line", { from: -1.5, to: 10, low: -0.5, high: 5, curves: [{ f: span((x) => 4 - 0.3 * x, 0, 10), says: "" }], across: [[9, "t"]], up: [[4, "log"]] })), { faster: "k = 2.303 × slope without the sign: 2.3 × 2.5 = 5.75." }),
        challenge("4781716a-0c06-4eae-8459-0044e201ee83", after(strips("Slope is k ÷ 2.303", "k = 2.303 × slope", "2.303 × 8.5 × 10⁻³", "= 1.958 × 10⁻²")), { trap: "The slope is not k. It is k/2.303, so multiply." }),
      ],
      close: [
        wrong("Reacted put in place of left", r`60 % reacted: $\log\dfrac{100}{60}$`, r`$\log\dfrac{100}{40}$. The log takes what is left.`, bars(["A", [[60, "gone"], [40, "left"]]])),
        recap("k = 0.693 / half-life.", "k = (2.303/t) log(start/left).", "Log plot: slope is k/2.303.", "First order, rate against [A]: slope k."),
        ...homework("707c7bc6-f8dc-4c58-bff4-c88a87301e6d", "5c35f217-85a8-46fc-9b30-9716e99c4018", "eac9de90-71d2-4763-a221-4020aac5c03b", "41e1d874-8484-4644-9251-0a6703931405", "a5269630-70e5-491a-b7b6-1d1d81a57a8b", "52ef4bb3-e4f6-4fd0-ba63-39c4271f84fb"),
      ],
    },
    {
      title: "First order: time and amount left",
      goal: "Find the time for a part to react, or what is left after a time.",
      recall: [
        ask("k from half-life", r`$t_{1/2} = 10$ min. What is $k$?`, r`$0.693/10 = 0.0693 \text{ min}^{-1}$.`, undefined, after(strips("Divide", "k = 0.693 ÷ 10", "= 0.0693 min⁻¹"))),
        ask("Easy logs", r`What are $\log 10$, $\log 100$, $\log 1000$?`, "1, 2, 3.", undefined, after(columns(["10", [[1, "1"]]], ["100", [[2, "2"]]], ["1000", [[3, "3"]]]))),
      ],
      basic: [
        ask("Three halvings", "80 g, half-life 5 min. What is left after 15 min?", "10 g.", undefined, after(halving(80, 5, "g"))),
        idea("Count the half-lives", r`\text{fraction left} = \left(\tfrac12\right)^n, \qquad t = n\,t_{1/2}`, ["n = time ÷ half-life.", "Reacted = 1 − left.", "Only the ratio matters: 0.6 → 0.15 and 0.2 → 0.05 take equal time."], bars(["start", [[8, "1"]]], ["n = 1", [[4, "½"]]], ["n = 2", [[2, "¼"]]], ["n = 3", [[1, "⅛"]]])),
        q("09210604-4315-450b-888f-2743db236ff4", after(halving(1, 10, "g")), { faster: "30 min is 3 half-lives: one eighth of 1 g." }),
        q("58b91a6b-6fab-4faa-81d7-f5b498038844", after(bars(["0 min", [[4, "all"]]], ["32 min", [[3, "reacted"], [1, "left"]]])), { trap: "It asks what REACTS. 1/4 is what is left." }),
        q("bc4af2a9-f5bb-4992-a0c1-9e540668cddf", after(bars(["0.8 → 0.4", [[1, "15 min"]]], ["0.1 → 0.025", [[1, "15"], [1, "15"]]])), { trap: "15 min is the time for one halving. 0.1 → 0.05 → 0.025 is two halvings." }),
      ],
      build: [
        ask("When is 90 % gone?", r`In $t = \dfrac{2.303}{k}\log\dfrac{[A]_0}{[A]_t}$, what is the log for 90 % reaction?`, r`$\log(100/10) = 1$.`, undefined, after(bars(["A", [[90, "90 gone"], [10, "10"]]]))),
        idea("Time from k", r`t = \frac{2.303}{k}\log_{10}\frac{[A]_0}{[A]_t}`, ["90 % gone: t = 2.303/k.", "99 % gone: t = 4.606/k.", "99.9 % gone: t = 6.909/k.", "With a half-life given, find k first."], columns(["90 %", [[1, "2.303/k"]]], ["99 %", [[2, "4.606/k"]]], ["99.9 %", [[3, "6.909/k"]]])),
        q("9aa279ac-3eeb-4ee9-9478-11c864d91f9e", after(strips("99 % gone", "log(100/1) = 2", "t = 4.606 ÷ 23.03", "= 0.2 min")), { faster: "99 % gone is 4.606/k, and 4.606 is a fifth of 23.03." }),
        q("b26ec1f9-11b9-4119-981f-a76d64fb6dde", after(bars(["5 g", [[3, "3 g left"], [2, "2 gone"]]])), { trap: "The log is of 5/3, start over left. Not 5/2." }),
        q("181f9c5e-f85d-4b02-9f5a-9656794fd1e6", after(halving(100, 3, "%")), { faster: "90 % lies between 3 half-lives (9 min) and 4 (12 min), close to 9." }),
      ],
      exam: [
        idea("One time from another", r`\frac{t_2}{t_1} = \frac{\log(\text{start}/\text{left}_2)}{\log(\text{start}/\text{left}_1)}`, ["k cancels: only the logs remain.", "90 % : 99 % : 99.9 % = 1 : 2 : 3.", "If the left part is squared, the time doubles."], bars(["90 %", [[1, "t"]]], ["99 %", [[1, "t"], [1, "t"]]], ["99.9 %", [[1, "t"], [1, "t"], [1, "t"]]])),
        q("2d5ac2eb-53cc-49d5-a4a3-9516b6c41f67", after(bars(["90 %", [[1, "t"]]], ["99.9 %", [[3, "3t"]]])), { faster: "Left: 1/10 then 1/1000. Logs 1 and 3, so three times." }),
        q("e57d3e98-6156-41f4-9501-318161edb3c3", after(bars(["60 %", [[1, "20 min"]]], ["84 %", [[1, "20"], [1, "20"]]])), { faster: "Left 40 %, then 16 % = 0.4 × 0.4. So twice the time." }),
        challenge("4b6bd228-c43f-4c02-9777-82dbfac76c68", after(strips("The log itself", "[A]₀ = 1, so log(1/[A]) = kt ÷ 2.303", "= 2 ÷ 2.303", "= 0.868")), { trap: "kt = 2 is not the answer. Divide by 2.303 for log to base 10." }),
      ],
      close: [
        wrong("Time grows like percent", "99 % takes t, so 99.9 % takes a tiny bit more.", "99 % to 99.9 % adds half as much again: 2 parts to 3 parts.", bars(["99 %", [[2, "2 parts"]]], ["99.9 %", [[3, "3 parts"]]])),
        recap("Count halvings when the numbers are neat.", "Else t = (2.303/k) log(start/left).", "90, 99, 99.9 %: times 1, 2, 3.", "First order half-life ignores the starting amount."),
        ...homework("594ab931-9469-41b7-b7c4-9009adbe9851", "5e1cbccb-d082-4084-b98f-2d43306be79d", "82fd49fe-492e-40d7-801d-d5aa158f491c", "f032a9df-8234-4598-be74-91ce27375822", "c04f60d1-8194-4c85-a26b-d28dd33f32ae", "61654bc8-3c52-43ce-aa56-70ad623c2df3"),
      ],
    },
    {
      title: "Zero order and temperature",
      goal: "Use zero order formulas, and find activation energy from two temperatures.",
      recall: [
        ask("First order half-life", "First order: you double the start. What happens to the half-life?", "Nothing. It stays the same.", undefined, after(columns(["[A]₀", [[1, "t½"]]], ["2[A]₀", [[1, "t½"]]]))),
        ask("Which is faster?", "Food spoils faster outside the fridge. What changed?", "Temperature, so the rate constant k.", undefined, after(columns(["cold", [[1, "small k"]]], ["warm", [[4, "large k"]]]))),
      ],
      basic: [
        ask("Same loss each minute", "1.0 M loses 0.2 M every minute. What is left after 3 min?", "0.4 M.", undefined, after(columns(["0", [[1, "1.0"]]], ["1", [[0.8, "0.8"]]], ["2", [[0.6, "0.6"]]], ["3", [[0.4, "0.4"]]]))),
        idea("Zero order", r`[A]_t = [A]_0 - kt, \qquad t_{1/2} = \frac{[A]_0}{2k}`, ["Rate = k. It does not depend on concentration.", "[A] against t is a straight line, slope −k.", "Half-life grows with the starting concentration.", "k has the unit mol dm⁻³ s⁻¹."], graph("Concentration falls along a straight line", { from: -0.8, to: 5, low: -0.1, high: 1.1, curves: [{ f: span((x) => 1 - 0.2 * x, 0, 5), says: "" }], across: [[4.6, "t"]], up: [[1, "[A]"]] })),
        q("17ec4060-33fe-494b-8c23-87ece19301fe", after(columns(["0 s", [[1.2, "1.2"]]], ["240 s", [[0.4, "0.4"]]])), { trap: "0.8 ÷ 240 is per second. The options are per minute, and 240 s is 4 min." }),
        q("e0076030-5c89-4cf0-bc8a-a17ccdd88da9", after(graph("A straight falling line", { from: -0.8, to: 5, low: -0.5, high: 5, curves: [{ f: span((x) => 4 - 0.7 * x, 0, 3.6), says: "slope −k" }], across: [[2.5, "t"]], up: [[4, "[A]"]] }))),
        q("63f0e005-32c4-4001-82bf-6c1d8ff1f514", after(bars(["2.0 → 1.0", [[4, "1 hour"]]], ["0.5 → 0.25", [[1, "0.25 h"]]])), { trap: "One more half-life, 1 h, is the first order habit. Here the loss per hour is fixed.", faster: "k = 2.0 ÷ (2 × 1) = 1 M per hour, so 0.25 M takes 0.25 h." }),
      ],
      build: [
        ask("Does every hit react?", "Two gas molecules collide. Do they always react?", "No. They need enough energy and the right direction.", undefined, after(meet("Two molecules collide", ["A", 240], ["B", 325]))),
        idea("Arrhenius equation", r`k = A\,e^{-E_a/RT}, \qquad \log_{10}k = \log_{10}A - \frac{E_a}{2.303R}\cdot\frac1T`, [r`$E_a$: least extra energy needed to react.`, "Higher T or lower Eₐ gives a larger k.", "A catalyst gives a path with a lower Eₐ.", "log k against 1/T: slope −Eₐ/2.303R, intercept log A."], graph("log k against 1 over T is a falling line", { from: -1.2, to: 5, low: -0.5, high: 5, curves: [{ f: span((x) => 4 - 0.6 * x, 0, 5), says: "" }], across: [[4.5, "1/T"]], up: [[4, "log A"]] })),
        q("be0c3336-dee4-4ec4-8ee2-7514c092d0e6", after(strips("Compare with y = c + mx", "y = log k,  x = 1/T", "c = log A", "m = −Eₐ / 2.303R")), { trap: "−Eₐ/R is the slope for ln k. With log₁₀ there is a 2.303 below." }),
        q("d738bfa2-5faf-4c41-acf0-4e99ce38696c", after(catalysed())),
        q("3b43d49f-3402-470d-b1c4-5119c19e9199", after(strips("Take logs", "log k = log A − Eₐ/2.303RT", "13.204 − 21 = −7.796", "k = 1.6 × 10⁻⁸")), { faster: "21 just shifts the power: k = 1.6 × 10¹³ × 10⁻²¹ = 1.6 × 10⁻⁸." }),
      ],
      exam: [
        idea("Two temperatures", r`\log_{10}\frac{k_2}{k_1} = \frac{E_a}{2.303R}\cdot\frac{T_2 - T_1}{T_1T_2}`, ["T is always in kelvin.", "2.303 R = 19.15 J K⁻¹ mol⁻¹.", "The formula gives Eₐ in joules: change to kJ.", "Heating makes k larger and half-life shorter."], columns(["300 K", [[1, "k"]]], ["310 K", [[2, "2k"]]])),
        q("72359cc8-facf-492d-96c5-d253476844c2", after(strips("Doubled from 300 K to 310 K", "Eₐ = 19.15 × 0.301 × 300 × 310 / 10", "= 53600 J", "= 53.6 kJ")), { faster: "k doubling from 27 °C to 37 °C always means Eₐ near 53.6 kJ/mol." }),
        q("784300d0-68ef-4c23-a37a-9f4b9a80d681", after(strips("k doubles from 300 K to 330 K", "300 × 330 / 30 = 3300", "19.15 × 0.301 × 3300", "= 19020 J")), { faster: "k doubles, so Eₐ = 5.76 × 3300 J. That is about 19 kJ." }),
        challenge("ad3c970d-b478-4110-88c6-59974b182852", after(strips("Cooling 400 K to 300 K", "log ratio = 1305.6 × 100/120000", "= 1.088, ratio = 12.25", "t½ = 900 × 12.25")), { trap: "Colder means slower, so the half-life gets longer. Multiply, never divide." }),
      ],
      close: [
        wrong("First order formula for zero order", r`Zero order: $t_{1/2} = 0.693/k$`, r`$t_{1/2} = [A]_0/2k$. It grows with the start.`, graph("Zero order half-life grows with the starting concentration", { from: 0, to: 4, low: -0.4, high: 4, curves: [{ f: span((x) => x, 0, 3.6), says: "t½" }], across: [[3.5, "[A]₀"]] })),
        recap("Zero order: rate = k, straight line.", "Zero order half-life = [A]₀/2k.", "Catalyst lowers Eₐ.", "Two temperatures: kelvin, then kJ."),
        ...homework("1c7c82d1-3a7d-46d1-b057-3f22ebb1afe2", "1ea65ab1-7a1d-4d75-8717-f96313bb3e2b", "9729764e-84cf-4d0d-a91e-079c8a039440", "27e05e03-a431-4fbc-ab2c-e9d9e70993a0", "c016a9a4-a43c-45c4-b58a-f2b1c946c237", "338bc8a9-b8e3-4c3e-b001-a1f1360e0ec0"),
      ],
    },
  ]
);
