import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_CK_INTEGRATED_NOTE: SubtopicNote = {
  subtopicName: "Integrated Rate Equations",
  title: "Zero and First Order Reactions: Integrated Laws and Half-Life",
  oneLineDefinition:
    "The integrated rate equations of zero and first order reactions, their derivations and straight-line plots, the first order rate constant from concentrations or pressures, half-life, the time for any fraction to react, and the units of the rate constant.",
  whyItMatters:
    "39 questions, half of the chapter, with fourteen in 2026 alone. The UP paper's favourite numerical is the book's N₂O₅ example: k from 1.24 × 10⁻² falling to 0.20 × 10⁻² mol L⁻¹ (2023 twice, 2026 twice, and with other numbers in 2025). The half-life for k = 5.5 × 10⁻¹⁴ s⁻¹ came in 2024 and twice in 2026. The time for a first order reaction to reach a given stage was asked in 2024 (three times), 2025 and 2026, and the time to fall to one-sixteenth in 2025 and 2026. Proofs came every year: the first order derivation (2024, 2026 twice), half-life independent of the initial concentration (2023, 2026), three-fourth life equal to two half-lives (2024 twice) and 99.9% in ten half-lives (2025). Seven MCQs and one short answer asked the unit of k.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcck-zero-order",
      name: "Zero order reactions",
      intuition:
        "In a zero order reaction the reactant disappears at a steady pace, like water leaving a tank through a tap that lets out the same amount every minute however full the tank is. The concentration falls by the same amount in each equal interval, so its graph against time is a straight line.",
      definition:
        "- **Zero order reaction:** the rate is proportional to the zero power of the reactant's concentration, so it does not depend on the concentration at all: rate \\(= k[\\text{R}]^0 = k\\).\n" +
        "- **Derivation** for \\(\\text{R} \\rightarrow \\text{P}\\):\n" +
        "- \\(-\\dfrac{d[\\text{R}]}{dt} = k\\), so \\(d[\\text{R}] = -k\\,dt\\).\n" +
        "- Integrating: \\([\\text{R}] = -kt + I\\), where \\(I\\) is the constant of integration.\n" +
        "- At \\(t = 0\\), \\([\\text{R}] = [\\text{R}]_0\\), so \\(I = [\\text{R}]_0\\). Hence \\([\\text{R}] = [\\text{R}]_0 - kt\\) and \\(k = \\dfrac{[\\text{R}]_0 - [\\text{R}]}{t}\\).\n" +
        "- **Plot:** [R] against t is a straight line with slope \\(-k\\) and intercept \\([\\text{R}]_0\\).\n" +
        "- **Half-life:** \\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k}\\), directly proportional to the initial concentration.\n" +
        "- **Unit of k:** mol L⁻¹ s⁻¹, the same as the unit of rate.\n" +
        "- **Examples:** decomposition of gaseous ammonia on a hot platinum surface at high pressure, \\(2\\text{NH}_3(\\text{g}) \\xrightarrow{1130\\ \\text{K},\\ \\text{Pt catalyst}} \\text{N}_2(\\text{g}) + 3\\text{H}_2(\\text{g})\\); thermal decomposition of HI on a gold surface; some enzyme catalysed reactions. At high pressure the metal surface is fully covered with gas molecules, so adding more gas does not change the rate.\n" +
        "- Zero order reactions are uncommon and happen only under special conditions.",
      formula: {
        label: "Zero order integrated rate law and half-life",
        latex: "[\\text{R}] = [\\text{R}]_0 - kt, \\qquad k = \\frac{[\\text{R}]_0 - [\\text{R}]}{t}, \\qquad t_{1/2} = \\frac{[\\text{R}]_0}{2k}",
      },
      authoredExample: {
        prompt:
          "A zero order reaction starts with \\([\\text{R}]_0 = 0.50\\) mol L⁻¹ and has \\(k = 0.010\\) mol L⁻¹ min⁻¹. Find the concentration of R after 20 minutes and the half-life of the reaction.",
        steps: [
          "Given: \\([\\text{R}]_0 = 0.50\\) mol L⁻¹, \\(k = 0.010\\) mol L⁻¹ min⁻¹, \\(t = 20\\) min.",
          "Formula: \\([\\text{R}] = [\\text{R}]_0 - kt\\) and \\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k}\\).",
          "Substitution: \\([\\text{R}] = 0.50 - 0.010 \\times 20 = 0.50 - 0.20 = 0.30\\) mol L⁻¹.",
          "\\(t_{1/2} = \\dfrac{0.50}{2 \\times 0.010} = 25\\) min.",
        ],
        answer: "[R] = 0.30 mol L⁻¹; t½ = 25 min",
      },
      selfCheckExample: {
        prompt: "In a zero order reaction the concentration of the reactant falls from 0.80 mol L⁻¹ to 0.56 mol L⁻¹ in 30 s. Calculate k.",
        steps: ["\\(k = \\dfrac{[\\text{R}]_0 - [\\text{R}]}{t} = \\dfrac{0.80 - 0.56}{30}\\).", "\\(k = \\dfrac{0.24}{30} = 8.0 \\times 10^{-3}\\) mol L⁻¹ s⁻¹."],
        answer: "8.0 × 10⁻³ mol L⁻¹ s⁻¹",
      },
      practiceSet: [
        { prompt: "Describe the plot of [R] against time for a zero order reaction.", answer: "A straight line falling with slope −k and intercept [R]₀ on the concentration axis" },
        { prompt: "The initial concentration of a zero order reactant is doubled. What happens to its half-life?", answer: "It doubles, since t½ = [R]₀/2k" },
        { prompt: "Why is the decomposition of ammonia on hot platinum zero order at high pressure?", answer: "The platinum surface is already covered with ammonia molecules, so more ammonia cannot raise the rate" },
      ],
      pyqExampleId: "5e39978c-bf5c-4e17-a368-c71603656716",
      traps: [
        {
          title: "Bringing a logarithm into a zero order sum",
          body: "A zero order calculation has no log term. Use \\(k = ([\\text{R}]_0 - [\\text{R}])/t\\); the first order formula gives a wrong value and a wrong unit here.",
        },
        {
          title: "Zero order half-life is not constant",
          body: "For zero order, \\(t_{1/2}\\) grows with the starting concentration; for first order it does not. A comparison of the two orders must state both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcck-first-law",
      name: "First order reactions: the integrated rate equation",
      intuition:
        "In a first order reaction the rate is proportional to how much reactant is left, so the reaction slows as it goes on. Integrating this gives a logarithm: the same fraction of the reactant disappears in each equal interval of time, just as radioactive atoms decay.",
      definition:
        "- **First order reaction:** the rate is proportional to the first power of the concentration of the reactant R: rate \\(= -\\dfrac{d[\\text{R}]}{dt} = k[\\text{R}]\\).\n" +
        "- **Derivation** (learn it line by line, with the constant of integration):\n" +
        "- \\(\\dfrac{d[\\text{R}]}{[\\text{R}]} = -k\\,dt\\).\n" +
        "- Integrating: \\(\\ln[\\text{R}] = -kt + I\\).\n" +
        "- At \\(t = 0\\), \\([\\text{R}] = [\\text{R}]_0\\), so \\(I = \\ln[\\text{R}]_0\\). Then \\(\\ln[\\text{R}] = -kt + \\ln[\\text{R}]_0\\).\n" +
        "- Rearranging: \\(k = \\dfrac{1}{t}\\ln\\dfrac{[\\text{R}]_0}{[\\text{R}]} = \\dfrac{2.303}{t}\\log\\dfrac{[\\text{R}]_0}{[\\text{R}]}\\).\n" +
        "- **Other forms:** \\([\\text{R}] = [\\text{R}]_0 e^{-kt}\\); between two times, \\(k = \\dfrac{2.303}{t_2 - t_1}\\log\\dfrac{[\\text{R}]_1}{[\\text{R}]_2}\\).\n" +
        "- **Plots:** \\(\\ln[\\text{R}]\\) against \\(t\\) is a straight line with slope \\(-k\\) and intercept \\(\\ln[\\text{R}]_0\\); \\(\\log([\\text{R}]_0/[\\text{R}])\\) against \\(t\\) is a straight line through the origin with slope \\(k/2.303\\).\n" +
        "- **Examples:** hydrogenation of ethene, \\(\\text{C}_2\\text{H}_4 + \\text{H}_2 \\rightarrow \\text{C}_2\\text{H}_6\\), rate \\(= k[\\text{C}_2\\text{H}_4]\\); decomposition of N₂O₅ and of N₂O; all natural and artificial radioactive decay.",
      formula: {
        label: "First order integrated rate equation",
        latex: "k = \\frac{2.303}{t}\\log\\frac{[\\text{R}]_0}{[\\text{R}]}, \\qquad [\\text{R}] = [\\text{R}]_0\\,e^{-kt}",
        symbols: [
          { symbol: "\\([\\text{R}]_0\\)", meaning: "initial concentration of the reactant" },
          { symbol: "\\([\\text{R}]\\)", meaning: "concentration left after time t" },
          { symbol: "\\(k\\)", meaning: "rate constant, unit time⁻¹" },
        ],
      },
      authoredExample: {
        prompt:
          "In a first order reaction the concentration of the reactant is 0.080 mol L⁻¹ at 10 min and 0.020 mol L⁻¹ at 30 min. Calculate the rate constant. (log 4 = 0.6021)",
        steps: [
          "Given: \\([\\text{R}]_1 = 0.080\\) mol L⁻¹ at \\(t_1 = 10\\) min, \\([\\text{R}]_2 = 0.020\\) mol L⁻¹ at \\(t_2 = 30\\) min.",
          "Formula: \\(k = \\dfrac{2.303}{t_2 - t_1}\\log\\dfrac{[\\text{R}]_1}{[\\text{R}]_2}\\).",
          "Substitution: \\(k = \\dfrac{2.303}{20\\ \\text{min}}\\log\\dfrac{0.080}{0.020} = \\dfrac{2.303 \\times 0.6021}{20}\\).",
          "\\(k = 0.0693\\) min⁻¹ \\(= 6.93 \\times 10^{-2}\\) min⁻¹.",
        ],
        answer: "k = 6.93 × 10⁻² min⁻¹",
      },
      selfCheckExample: {
        prompt: "A first order reaction has \\(k = 0.10\\) min⁻¹. What fraction of the reactant is left after 10 minutes? (\\(e^{-1} = 0.368\\))",
        steps: ["\\([\\text{R}] = [\\text{R}]_0 e^{-kt}\\), and \\(kt = 0.10 \\times 10 = 1\\).", "\\(\\dfrac{[\\text{R}]}{[\\text{R}]_0} = e^{-1} = 0.368\\)."],
        answer: "0.368 (about 36.8% is left)",
      },
      practiceSet: [
        { prompt: "What is the slope of the plot of ln[R] against t for a first order reaction?", answer: "−k" },
        { prompt: "Where does the plot of log([R]₀/[R]) against t cut the axes, and what is its slope?", answer: "It passes through the origin; slope = k/2.303" },
        { prompt: "Give two examples of first order reactions from the book.", answer: "Hydrogenation of ethene; radioactive decay (also decomposition of N₂O₅ or N₂O)" },
      ],
      pyqExampleId: "6a6e7e99-0aae-45df-8f70-f68759aeec34",
      traps: [
        {
          title: "Skipping the constant of integration",
          body: "In the derivation, the line \"at t = 0, [R] = [R]₀, so I = ln[R]₀\" carries a mark. Going straight from the integral to the final formula loses it.",
        },
        {
          title: "Losing 2.303",
          body: "2.303 appears only when ln is changed to log (ln x = 2.303 log x). Write k = (1/t) ln or k = (2.303/t) log, never (1/t) log.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcck-first-k",
      name: "First order rate constant from concentrations or pressures",
      intuition:
        "Most first order numericals in the UP paper give two concentrations and a time and ask for k. Put the starting concentration on top, the one left on the bottom, take the log and multiply by 2.303 over the time. For a gas, the same works with partial pressures once you have worked out the reactant's own pressure.",
      definition:
        "- **Formula:** \\(k = \\dfrac{2.303}{t}\\log\\dfrac{[\\text{R}]_0}{[\\text{R}]}\\). Only the ratio matters, so any concentration unit (or a percentage) can be used, as long as both are in the same unit.\n" +
        "- \"x% reacted\" means \\((100 - x)\\)% is left: \\(\\dfrac{[\\text{R}]_0}{[\\text{R}]} = \\dfrac{100}{100 - x}\\).\n" +
        "- **Unit:** k takes the reciprocal of the time unit used (min⁻¹ or s⁻¹). Change min⁻¹ to s⁻¹ by dividing by 60.\n" +
        "- **Gas phase, \\(\\text{A(g)} \\rightarrow \\text{B(g)} + \\text{C(g)}\\):** if \\(p_i\\) is the initial pressure and \\(p_t\\) the total pressure at time t, the pressure of A is \\(p_A = 2p_i - p_t\\), and \\(k = \\dfrac{2.303}{t}\\log\\dfrac{p_i}{2p_i - p_t}\\).\n" +
        "- **Book example, \\(2\\text{N}_2\\text{O}_5(\\text{g}) \\rightarrow 2\\text{N}_2\\text{O}_4(\\text{g}) + \\text{O}_2(\\text{g})\\):** if N₂O₅ falls by 2x, N₂O₄ rises by 2x and O₂ by x, so the total pressure rises by x. Find x from the total pressure, then \\(p(\\text{N}_2\\text{O}_5) = p_i - 2x\\).\n" +
        "- Use the log values printed in the question; they are given so that the arithmetic is short.",
      formula: {
        label: "First order k from concentrations and from pressures",
        latex: "k = \\frac{2.303}{t}\\log\\frac{[\\text{R}]_0}{[\\text{R}]}, \\qquad k = \\frac{2.303}{t}\\log\\frac{p_i}{2p_i - p_t}",
      },
      authoredExample: {
        prompt:
          "The first order decomposition of N₂O lowers its concentration from 0.080 mol L⁻¹ to 0.010 mol L⁻¹ in 45 minutes. Calculate the rate constant. (log 8 = 0.9031)",
        steps: [
          "Given: \\([\\text{R}]_0 = 0.080\\) mol L⁻¹, \\([\\text{R}] = 0.010\\) mol L⁻¹, \\(t = 45\\) min.",
          "Formula: \\(k = \\dfrac{2.303}{t}\\log\\dfrac{[\\text{R}]_0}{[\\text{R}]}\\).",
          "Substitution: \\(k = \\dfrac{2.303}{45\\ \\text{min}}\\log\\dfrac{0.080}{0.010} = \\dfrac{2.303 \\times 0.9031}{45}\\).",
          "\\(k = 0.0462\\) min⁻¹, that is \\(4.62 \\times 10^{-2}\\) min⁻¹ (\\(7.70 \\times 10^{-4}\\) s⁻¹).",
        ],
        answer: "k = 4.62 × 10⁻² min⁻¹ (7.70 × 10⁻⁴ s⁻¹)",
      },
      selfCheckExample: {
        prompt: "In a first order reaction, 90% of the reactant decomposes in 30 minutes. Find k.",
        steps: ["90% reacted, so 10% is left: \\(\\dfrac{[\\text{R}]_0}{[\\text{R}]} = \\dfrac{100}{10} = 10\\).", "\\(k = \\dfrac{2.303}{30}\\log 10 = \\dfrac{2.303}{30} = 7.68 \\times 10^{-2}\\) min⁻¹."],
        answer: "7.68 × 10⁻² min⁻¹",
      },
      practiceSet: [
        { prompt: "For the first order gas reaction \\(\\text{A(g)} \\rightarrow \\text{B(g)} + \\text{C(g)}\\), the initial pressure is 0.50 atm and the total pressure after 300 s is 0.75 atm. Find k. (log 2 = 0.3010)", answer: "\\(p_A = 1.00 - 0.75 = 0.25\\) atm; \\(k = \\dfrac{2.303}{300}\\log 2 = 2.31 \\times 10^{-3}\\) s⁻¹" },
        { prompt: "For a first order reaction, \\([\\text{R}]_0/[\\text{R}] = 10\\) after 23.03 s. Find k.", answer: "0.1 s⁻¹" },
        { prompt: "Express a first order rate constant of 0.30 min⁻¹ in s⁻¹.", answer: "5.0 × 10⁻³ s⁻¹" },
      ],
      pyqExampleId: "7479b671-2538-496a-90cf-98d74c10e733",
      traps: [
        {
          title: "Using the amount reacted instead of the amount left",
          body: "The bottom of the ratio is what is LEFT. If a reaction is 75% over, 25% is left, so the ratio is 100/25 = 4, not 100/75.",
        },
        {
          title: "The ratio upside down",
          body: "\\(\\log([\\text{R}]/[\\text{R}]_0)\\) is negative and gives a negative k. The starting concentration always goes on top.",
        },
        {
          title: "Total pressure taken as the reactant's pressure",
          body: "In a gas decomposition the total pressure rises while the reactant's pressure falls. Work out the reactant's own pressure from the equation before using the formula.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcck-half-life",
      name: "Half-life of a first order reaction",
      intuition:
        "For a first order reaction the same fraction reacts in equal times. So it always takes the same time to lose half of what is there, whether you start with a lot or a little. After one half-life half is left, after two a quarter, after three an eighth.",
      definition:
        "- **Half-life (\\(t_{1/2}\\)):** the time in which the concentration of a reactant falls to half of its initial value.\n" +
        "- **Derivation for first order:** at \\(t = t_{1/2}\\), \\([\\text{R}] = \\dfrac{[\\text{R}]_0}{2}\\). So \\(t_{1/2} = \\dfrac{2.303}{k}\\log\\dfrac{[\\text{R}]_0}{[\\text{R}]_0/2} = \\dfrac{2.303}{k}\\log 2 = \\dfrac{2.303 \\times 0.3010}{k} = \\dfrac{0.693}{k}\\).\n" +
        "- The result has no \\([\\text{R}]_0\\) in it, so the half-life of a first order reaction is **independent of the initial concentration**. This is the line the \"show that\" question wants written out.\n" +
        "- After \\(n\\) half-lives the concentration left is \\(\\dfrac{[\\text{R}]_0}{2^n}\\).\n" +
        "- Compare: for zero order, \\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k}\\), which does depend on \\([\\text{R}]_0\\).",
      formula: {
        label: "Half-life of a first order reaction",
        latex: "t_{1/2} = \\frac{0.693}{k}",
      },
      authoredExample: {
        prompt:
          "A first order reaction has \\(k = 2.31 \\times 10^{-2}\\) min⁻¹. Calculate its half-life, and the mass of reactant left after 90 minutes if 8.0 g was taken at the start.",
        steps: [
          "Given: \\(k = 2.31 \\times 10^{-2}\\) min⁻¹, initial mass 8.0 g, \\(t = 90\\) min.",
          "Formula: \\(t_{1/2} = \\dfrac{0.693}{k}\\).",
          "Substitution: \\(t_{1/2} = \\dfrac{0.693}{2.31 \\times 10^{-2}\\ \\text{min}^{-1}} = 30\\) min.",
          "90 min is \\(90/30 = 3\\) half-lives, so the mass left is \\(\\dfrac{8.0}{2^3} = 1.0\\) g.",
        ],
        answer: "t½ = 30 min; 1.0 g is left after 90 min",
      },
      selfCheckExample: {
        prompt: "The half-life of a first order reaction is 40 minutes. Find its rate constant.",
        steps: ["\\(k = \\dfrac{0.693}{t_{1/2}} = \\dfrac{0.693}{40\\ \\text{min}}\\).", "\\(k = 1.73 \\times 10^{-2}\\) min⁻¹."],
        answer: "1.73 × 10⁻² min⁻¹",
      },
      practiceSet: [
        { prompt: "The half-life of a first order reaction is 20 s. How long does it take for the concentration to fall to one-eighth of its initial value?", answer: "60 s (three half-lives)" },
        { prompt: "The initial concentration of a first order reactant is doubled. What happens to the half-life?", answer: "Nothing; it stays the same" },
        { prompt: "Write the half-life of a zero order reaction in terms of [R]₀ and k.", answer: "\\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k}\\)" },
      ],
      pyqExampleId: "3757ea82-90ef-4e1a-b030-90d20881feda",
      traps: [
        {
          title: "Time units that do not match",
          body: "The half-life comes out in the reciprocal of k's unit: seconds if k is in s⁻¹, minutes if k is in min⁻¹. Write the unit with the answer.",
        },
        {
          title: "Stopping before the conclusion",
          body: "In \"show that the half-life is independent of the initial concentration\", reaching 0.693/k is not the end. Add the sentence that [R]₀ does not appear in it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcck-completion",
      name: "Time for a given fraction of a first order reaction",
      intuition:
        "Once k is known from one piece of data, the same equation gives the time for any other stage of the reaction. Since k is the same at every stage, you can even skip k: the two times are in the same ratio as their two log terms.",
      definition:
        "- **Time for x% completion:** \\(t = \\dfrac{2.303}{k}\\log\\dfrac{100}{100 - x}\\).\n" +
        "- **Two stages of one reaction:** \\(\\dfrac{t_2}{t_1} = \\dfrac{\\log\\dfrac{100}{100 - x_2}}{\\log\\dfrac{100}{100 - x_1}}\\), because \\(2.303/k\\) is the same in both.\n" +
        "- **Three-fourth life:** 75% complete means \\([\\text{R}] = [\\text{R}]_0/4\\), so \\(t_{3/4} = \\dfrac{2.303}{k}\\log 4 = \\dfrac{2.303}{k} \\times 2\\log 2 = 2\\,t_{1/2}\\).\n" +
        "- **99.9% life:** \\([\\text{R}] = 0.001[\\text{R}]_0\\), so \\(t = \\dfrac{2.303}{k}\\log 1000 = \\dfrac{6.909}{k}\\), which is about \\(10\\,t_{1/2}\\).\n" +
        "- Logs you will need: \\(\\log 2 = 0.3010\\), \\(\\log 3 = 0.4771\\), \\(\\log 5 = 1 - \\log 2 = 0.6990\\), \\(\\log 1.25 = 1 - 3\\log 2\\).",
      formula: {
        label: "Time for x per cent of a first order reaction",
        latex: "t = \\frac{2.303}{k}\\log\\frac{100}{100 - x}, \\qquad t_{3/4} = 2\\,t_{1/2}, \\qquad t_{99.9\\%} \\approx 10\\,t_{1/2}",
      },
      authoredExample: {
        prompt:
          "A first order reaction is 25% complete in 30 minutes. How long will it take to be 90% complete? (log 3 = 0.4771, log 4 = 0.6021)",
        steps: [
          "Given: 25% complete in \\(t_1 = 30\\) min, so 75% is left; for 90% complete, 10% is left.",
          "Formula: \\(\\dfrac{t_2}{t_1} = \\dfrac{\\log(100/10)}{\\log(100/75)}\\).",
          "\\(\\log\\dfrac{100}{75} = \\log\\dfrac{4}{3} = 0.6021 - 0.4771 = 0.1250\\); \\(\\log\\dfrac{100}{10} = 1\\).",
          "Substitution: \\(t_2 = 30 \\times \\dfrac{1}{0.1250} = 240\\) min.",
        ],
        answer: "240 minutes",
      },
      selfCheckExample: {
        prompt: "Show that for a first order reaction the time for seven-eighths of the reactant to react is three times the half-life.",
        steps: [
          "Seven-eighths reacted, so \\([\\text{R}] = [\\text{R}]_0/8\\): \\(t_{7/8} = \\dfrac{2.303}{k}\\log 8 = \\dfrac{2.303}{k} \\times 3\\log 2\\).",
          "\\(t_{1/2} = \\dfrac{2.303}{k}\\log 2\\), so \\(t_{7/8} = 3\\,t_{1/2}\\).",
        ],
        answer: "t for seven-eighths = 3 × t½",
      },
      practiceSet: [
        { prompt: "The half-life of a first order reaction is 15 min. How long will it take to be 75% complete?", answer: "30 min (two half-lives)" },
        { prompt: "A first order reaction is 50% complete in 25 min. About how long will it take to be 99.9% complete?", answer: "About 250 min (ten half-lives)" },
        { prompt: "Write the ratio [R]₀/[R] for a first order reaction that is 40% complete.", answer: "100/60" },
      ],
      pyqExampleId: "b1adf8ef-51e5-4f8d-b703-5ab4aade868e",
      traps: [
        {
          title: "Dividing percentages instead of logs",
          body: "Times are NOT in the ratio of the percentages. A reaction that is 10% done in some time is not 90% done in nine times that time. Use the ratio of the two log terms.",
        },
        {
          title: "Rounding k too early",
          body: "If you work out k first, keep three or four figures. Rounding k to one figure can shift the final time by several minutes. The ratio method avoids k altogether.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcck-k-units",
      name: "Units of the rate constant and the order",
      intuition:
        "Rate always has the unit of concentration per time. The rate constant has to make the rate law balance, so its unit changes with the number of concentration terms it multiplies. Reading the unit backwards tells you the order.",
      definition:
        "- From rate \\(= k[\\text{A}]^n\\): \\(k = \\dfrac{\\text{rate}}{[\\text{A}]^n}\\), so the unit of k is \\(\\dfrac{\\text{mol L}^{-1}\\,\\text{s}^{-1}}{(\\text{mol L}^{-1})^n} = (\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}\\).\n" +
        "- **Zero order:** mol L⁻¹ s⁻¹, the same as the unit of rate.\n" +
        "- **First order:** s⁻¹ (or min⁻¹). It has no concentration unit, which is why any concentration unit can be used in the first order formula.\n" +
        "- **Second order:** mol⁻¹ L s⁻¹ (L mol⁻¹ s⁻¹).\n" +
        "- For a gas reaction followed by pressure, replace mol L⁻¹ by atm: a second order k is in atm⁻¹ s⁻¹.",
      formula: {
        label: "Unit of k for a reaction of order n",
        latex: "\\text{unit of } k = (\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}",
      },
      authoredExample: {
        prompt: "The rate law for \\(\\text{CHCl}_3 + \\text{Cl}_2 \\rightarrow \\text{CCl}_4 + \\text{HCl}\\) is rate \\(= k[\\text{CHCl}_3][\\text{Cl}_2]^{1/2}\\). Find the unit of k, with time in seconds.",
        steps: [
          "Order \\(n = 1 + \\tfrac{1}{2} = \\tfrac{3}{2}\\).",
          "Formula: unit of \\(k = (\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}\\).",
          "Substitution: \\(1 - n = -\\tfrac{1}{2}\\), so the unit is \\((\\text{mol L}^{-1})^{-1/2}\\,\\text{s}^{-1}\\).",
          "That is \\(\\text{mol}^{-1/2}\\,\\text{L}^{1/2}\\,\\text{s}^{-1}\\).",
        ],
        answer: "\\(\\text{mol}^{-1/2}\\,\\text{L}^{1/2}\\,\\text{s}^{-1}\\)",
      },
      selfCheckExample: {
        prompt: "A rate constant has the unit mol⁻² L² s⁻¹. What is the order of the reaction?",
        steps: ["mol⁻² L² s⁻¹ \\(= (\\text{mol L}^{-1})^{-2}\\,\\text{s}^{-1}\\), so \\(1 - n = -2\\).", "\\(n = 3\\)."],
        answer: "Third order",
      },
      practiceSet: [
        { prompt: "Write the unit of a first order rate constant when time is measured in minutes.", answer: "min⁻¹" },
        { prompt: "What is the unit of a second order rate constant when concentration is in atm and time in seconds?", answer: "atm⁻¹ s⁻¹" },
        { prompt: "Does the unit of a first order rate constant depend on the unit of concentration?", answer: "No; it is time⁻¹ only" },
      ],
      pyqExampleId: "ee11187d-54b8-4c75-91c0-1049a5d0967b",
      traps: [
        {
          title: "Second order unit written backwards",
          body: "Second order is mol⁻¹ L s⁻¹ (litre per mole per second). mol L⁻¹ s⁻¹ is zero order. The two options always sit side by side in the MCQ, so check the signs of both powers.",
        },
        {
          title: "Zero order k mistaken for time⁻¹",
          body: "Only a first order k is pure time⁻¹. A zero order k keeps the concentration unit, exactly like a rate.",
        },
      ],
    },
  ],
};
