import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_CK_INTEGRATED_NOTE: SubtopicNote = {
  subtopicName: "Integrated Rate Equations",
  title: "Zero and First Order Equations, Half-life and Pseudo First Order",
  oneLineDefinition:
    "Zero order: k = ([R]₀ − [R])/t and t½ = [R]₀/2k; first order: k = (2.303/t) log([R]₀/[R]) and t½ = 0.693/k, the same whatever the starting amount; a pseudo first order reaction is a higher order reaction that behaves as first order because one reactant is in large excess.",
  whyItMatters:
    "10 questions, the biggest page of the chapter: two from 2024, three from 2025 and five from 2026. The zero order derivation was set three years running (2024, 2025, 2026 Exam 2) and the first order derivation in 2026 Exam 1, each for 3 marks. Four are 3-mark problems: a first order time from k (2024), k from two concentrations of N₂O₅ (2025), the time for a percentage completion from the half-life (2026 Exam 2) and the half-life from a percentage decomposition (2026 Exam 1). The rest are a 2026 two-mark definition of half-life and a 2025 MCQ on a pseudo first order example.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacck-zero-derive",
      name: "Deriving the zero order equation",
      intuition:
        "In a zero order reaction the reactant disappears at a steady pace, the same amount every second, whether the flask is full or nearly empty. It is like a candle that burns down the same height each hour. So the concentration falls in a straight line with time.",
      definition:
        "Derivation for \\(\\text{R} \\rightarrow \\text{P}\\) (zero order):\n" +
        "- Rate \\(= -\\dfrac{d[\\text{R}]}{dt} = k[\\text{R}]^0 = k\\).\n" +
        "- So \\(d[\\text{R}] = -k\\,dt\\). Integrating both sides: \\([\\text{R}] = -kt + I\\), where I is the constant of integration.\n" +
        "- At \\(t = 0\\), \\([\\text{R}] = [\\text{R}]_0\\), so \\(I = [\\text{R}]_0\\).\n" +
        "- Substituting: \\([\\text{R}] = -kt + [\\text{R}]_0\\).\n" +
        "- Rearranging: \\(k = \\dfrac{[\\text{R}]_0 - [\\text{R}]}{t}\\).\n" +
        "- **Half-life:** put \\([\\text{R}] = \\dfrac{[\\text{R}]_0}{2}\\) at \\(t = t_{1/2}\\) to get \\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k}\\), which grows with the starting concentration.\n" +
        "- A plot of [R] against t is a straight line of slope \\(-k\\) and intercept \\([\\text{R}]_0\\).\n" +
        "- **Examples:** some enzyme catalysed reactions, and reactions on metal surfaces such as the decomposition of gaseous ammonia on a hot platinum surface at high pressure (the surface is saturated with gas, so more gas cannot raise the rate).",
      formula: {
        label: "Zero order",
        latex: "k = \\frac{[\\text{R}]_0 - [\\text{R}]}{t}, \\qquad t_{1/2} = \\frac{[\\text{R}]_0}{2k}",
      },
      authoredExample: {
        prompt:
          "A zero order reaction has \\(k = 2.5 \\times 10^{-4}\\) mol L⁻¹ s⁻¹ and starts with \\([\\text{R}]_0 = 0.060\\) mol L⁻¹. Find [R] after 80 s, and the half-life.",
        steps: [
          "Given: \\(k = 2.5 \\times 10^{-4}\\) mol L⁻¹ s⁻¹, \\([\\text{R}]_0 = 0.060\\) mol L⁻¹, \\(t = 80\\) s.",
          "Formula: \\([\\text{R}] = [\\text{R}]_0 - kt = 0.060 - (2.5 \\times 10^{-4})(80) = 0.060 - 0.020 = 0.040\\) mol L⁻¹.",
          "Half-life: \\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k} = \\dfrac{0.060}{5.0 \\times 10^{-4}} = 120\\) s.",
        ],
        answer: "[R] = 0.040 mol L⁻¹ after 80 s; half-life 120 s",
      },
      selfCheckExample: {
        prompt: "A zero order reaction has a half-life of 50 s when it starts at 0.20 mol L⁻¹. What is its half-life when it starts at 0.50 mol L⁻¹?",
        steps: ["\\(t_{1/2} \\propto [\\text{R}]_0\\), so multiply by \\(\\dfrac{0.50}{0.20} = 2.5\\)."],
        answer: "125 s",
      },
      practiceSet: [
        { prompt: "What is the unit of k for a zero order reaction?", answer: "mol L⁻¹ s⁻¹, the same as the rate" },
        { prompt: "What is the shape of the plot of [R] against t for a zero order reaction?", answer: "A straight line falling with slope \\(-k\\), starting at \\([\\text{R}]_0\\)" },
        { prompt: "Give one example of a zero order reaction.", answer: "Decomposition of gaseous ammonia on a hot platinum surface at high pressure" },
      ],
      pyqExampleId: "84aad25a-abcc-48f1-98ea-96005874d146",
      traps: [
        {
          title: "Skipping the constant of integration",
          body: "The 3 marks go to the steps: the rate expression, the integration with its constant I, the value of I at t = 0, and the final k. Jumping straight to the answer leaves marks behind.",
        },
        {
          title: "Half-life fixed for zero order",
          body: "A fixed half-life belongs to first order. For zero order \\(t_{1/2} = [\\text{R}]_0/2k\\): start with more and it takes longer to use half.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacck-first-derive",
      name: "Deriving and using the first order equation",
      intuition:
        "In a first order reaction the rate is proportional to how much reactant is left, so the reaction slows as it goes, like a crowd leaving a hall where a fixed fraction walks out each minute. The amount never quite reaches zero, and the same fraction disappears in each equal stretch of time.",
      definition:
        "Derivation for \\(\\text{R} \\rightarrow \\text{P}\\) (first order):\n" +
        "- Rate \\(= -\\dfrac{d[\\text{R}]}{dt} = k[\\text{R}]\\).\n" +
        "- Rearranging: \\(\\dfrac{d[\\text{R}]}{[\\text{R}]} = -k\\,dt\\). Integrating: \\(\\ln[\\text{R}] = -kt + I\\).\n" +
        "- At \\(t = 0\\), \\([\\text{R}] = [\\text{R}]_0\\), so \\(I = \\ln[\\text{R}]_0\\).\n" +
        "- Substituting: \\(\\ln[\\text{R}] = -kt + \\ln[\\text{R}]_0\\), so \\(kt = \\ln\\dfrac{[\\text{R}]_0}{[\\text{R}]}\\).\n" +
        "- Changing to common logs: \\(k = \\dfrac{2.303}{t}\\log\\dfrac{[\\text{R}]_0}{[\\text{R}]}\\).\n" +
        "- Only the ratio of concentrations enters, so amounts in grams or moles can be used directly.\n" +
        "- A plot of ln[R] against t is a straight line of slope \\(-k\\).\n" +
        "- **Examples:** hydrogenation of ethene, \\(\\text{C}_2\\text{H}_4 + \\text{H}_2 \\rightarrow \\text{C}_2\\text{H}_6\\); decomposition of N₂O₅ and N₂O; all natural and artificial radioactive decay.",
      formula: {
        label: "First order",
        latex: "k = \\frac{2.303}{t}\\log\\frac{[\\text{R}]_0}{[\\text{R}]}",
        symbols: [
          { symbol: "\\([\\text{R}]_0\\)", meaning: "initial concentration (or amount)" },
          { symbol: "\\([\\text{R}]\\)", meaning: "concentration (or amount) left at time t" },
          { symbol: "\\(k\\)", meaning: "rate constant, unit s⁻¹ or min⁻¹" },
        ],
      },
      authoredExample: {
        prompt: "In a first order reaction the concentration of the reactant falls from 0.80 mol L⁻¹ to 0.25 mol L⁻¹ in 30 min. Calculate the rate constant.",
        steps: [
          "Given: \\([\\text{R}]_0 = 0.80\\) mol L⁻¹, \\([\\text{R}] = 0.25\\) mol L⁻¹, \\(t = 30\\) min.",
          "Formula: \\(k = \\dfrac{2.303}{t}\\log\\dfrac{[\\text{R}]_0}{[\\text{R}]}\\).",
          "Substitution: \\(k = \\dfrac{2.303}{30}\\log\\dfrac{0.80}{0.25} = \\dfrac{2.303}{30}\\log 3.2 = \\dfrac{2.303 \\times 0.5051}{30}\\).",
          "\\(k = 0.0388\\) min⁻¹.",
        ],
        answer: "k ≈ 0.0388 min⁻¹ (3.88 × 10⁻² min⁻¹)",
      },
      selfCheckExample: {
        prompt: "A first order reaction has \\(k = 4.6 \\times 10^{-3}\\) s⁻¹. How long does it take for the concentration to fall to one tenth of its starting value?",
        steps: ["\\(\\log\\dfrac{[\\text{R}]_0}{[\\text{R}]} = \\log 10 = 1\\).", "\\(t = \\dfrac{2.303}{4.6 \\times 10^{-3}} \\times 1\\)."],
        answer: "About 501 s",
      },
      practiceSet: [
        { prompt: "A first order reaction has \\(k = 2.303 \\times 10^{-2}\\) min⁻¹. How long does it take for the concentration to fall to one hundredth of the start?", answer: "\\(t = \\dfrac{2.303}{0.02303}\\log 100 = 100 \\times 2 = 200\\) min" },
        { prompt: "What is the slope of the straight line plot of ln[R] against t for a first order reaction?", answer: "\\(-k\\)" },
        { prompt: "Name one first order reaction.", answer: "Hydrogenation of ethene, the decomposition of N₂O₅, or any radioactive decay" },
      ],
      pyqExampleId: "497ed5f1-2f85-48e1-a99c-18c707b478d0",
      traps: [
        {
          title: "Dropping the 2.303",
          body: "\\(kt = \\ln([\\text{R}]_0/[\\text{R}])\\) uses natural logs. When you switch to log base 10, the factor 2.303 must come in. Leaving it out makes k about 2.3 times too small.",
        },
        {
          title: "Mixed time units",
          body: "If the time is in minutes, k comes out in min⁻¹. Do not then quote it in s⁻¹ without dividing by 60.",
        },
        {
          title: "The ratio upside down",
          body: "It is the initial over the remaining amount, \\([\\text{R}]_0/[\\text{R}]\\), which is more than 1. The other way round gives a negative log and a negative k.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacck-half-life-percent",
      name: "Half-life and percentage completion",
      intuition:
        "Half-life is how long it takes for half of what is there to go. For a first order reaction this time is the same each round: half goes, then half of the rest, then half again. So you can count half-lives like steps, and a percentage question becomes a log of how much is left.",
      definition:
        "- **Half-life** \\((t_{1/2})\\): the time in which the concentration of a reactant falls to half of its initial value.\n" +
        "- First order: put \\([\\text{R}] = [\\text{R}]_0/2\\) in the first order equation: \\(t_{1/2} = \\dfrac{2.303}{k}\\log 2 = \\dfrac{0.693}{k}\\). It does not depend on the initial concentration.\n" +
        "- Zero order: \\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k}\\), proportional to the initial concentration.\n" +
        "- **x% completion** means \\((100 - x)\\)% is left: \\(\\dfrac{[\\text{R}]_0}{[\\text{R}]} = \\dfrac{100}{100 - x}\\).\n" +
        "- After n half-lives the fraction left is \\(\\left(\\dfrac{1}{2}\\right)^n\\).",
      formula: {
        label: "First order half-life and percentage completion",
        latex: "t_{1/2} = \\frac{0.693}{k}, \\qquad t_{x\\%} = \\frac{2.303}{k}\\log\\frac{100}{100 - x}",
      },
      authoredExample: {
        prompt: "A first order reaction has a half-life of 15 min. How long will it take for 80% of the reactant to react?",
        steps: [
          "Given: \\(t_{1/2} = 15\\) min. So \\(k = \\dfrac{0.693}{15} = 0.0462\\) min⁻¹.",
          "80% completion leaves 20%, so \\(\\dfrac{[\\text{R}]_0}{[\\text{R}]} = \\dfrac{100}{20} = 5\\).",
          "\\(t = \\dfrac{2.303}{0.0462}\\log 5 = 49.85 \\times 0.6990\\).",
          "\\(t = 34.8\\) min.",
        ],
        answer: "About 34.8 min",
      },
      selfCheckExample: {
        prompt: "How many half-lives does a first order reaction need for 87.5% completion?",
        steps: ["12.5% is left, which is \\(\\dfrac{1}{8} = \\left(\\dfrac{1}{2}\\right)^3\\)."],
        answer: "Three half-lives",
      },
      practiceSet: [
        { prompt: "A first order reaction has \\(k = 5.5 \\times 10^{-3}\\) s⁻¹. Find its half-life.", answer: "\\(t_{1/2} = \\dfrac{0.693}{5.5 \\times 10^{-3}} = 126\\) s" },
        { prompt: "What fraction of a first order reactant is left after four half-lives?", answer: "\\(\\left(\\tfrac{1}{2}\\right)^4 = \\tfrac{1}{16}\\), that is 6.25%" },
        { prompt: "The initial concentration of a first order reactant is doubled. What happens to its half-life?", answer: "Nothing: the first order half-life does not depend on the initial concentration" },
      ],
      pyqExampleId: "f3492bfd-90d7-41bb-8df7-e2aea490c0b8",
      traps: [
        {
          title: "Putting the reacted share in the log",
          body: "For 20% completion the amount left is 80%, so the ratio is 100/80. Using 100/20 answers a different question, 80% completion.",
        },
        {
          title: "A half-life definition without 'initial'",
          body: "Half-life is the time for the concentration to fall to half of its INITIAL value. In a 2-mark answer also write the symbol \\(t_{1/2}\\) and the first order formula 0.693/k.",
        },
        {
          title: "Rounding k too early",
          body: "Keep three or four figures in k until the last line. Rounding k from 0.0462 to 0.05 min⁻¹ turns 34.8 min into 32.2 min, a wrong answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacck-pseudo-examples",
      name: "Pseudo first order reactions and examples of each order",
      intuition:
        "Some reactions need two reactants but one of them, usually water, is present in such a huge excess that its amount barely moves. The rate then seems to depend on the other reactant alone, so the reaction acts first order even though it is really second order.",
      definition:
        "- **Pseudo first order reaction:** a reaction of higher order that obeys a first order rate law because one reactant is in large excess, so its concentration hardly changes.\n" +
        "- **Hydrolysis of ethyl acetate** in a large excess of water: \\(\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}\\). Rate \\(= k'[\\text{CH}_3\\text{COOC}_2\\text{H}_5]\\), where \\(k' = k[\\text{H}_2\\text{O}]\\).\n" +
        "- **Inversion of cane sugar:** \\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{C}_6\\text{H}_{12}\\text{O}_6\\ (\\text{glucose}) + \\text{C}_6\\text{H}_{12}\\text{O}_6\\ (\\text{fructose})\\). Rate \\(= k[\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}]\\).",
      table: {
        columns: ["Reaction", "Order", "Why"],
        rows: [
          { cells: ["Decomposition of NH₃ on hot platinum at high pressure", "Zero", "The metal surface is saturated, so more gas cannot raise the rate"] },
          { cells: ["Hydrogenation of ethene", "First", "Rate = k[C₂H₄]"] },
          { cells: ["Decomposition of N₂O₅", "First", "Rate depends on [N₂O₅] to the first power"] },
          { cells: ["Radioactive decay", "First", "Rate depends on the amount of the unstable nucleus"] },
          { cells: ["Hydrolysis of ethyl acetate in excess water", "Pseudo first", "Water is in large excess and barely changes"] },
          { cells: ["Inversion of cane sugar", "Pseudo first", "Water is in large excess; rate = k[sucrose]"], noteAmber: "Board 2025 asked for an example of a pseudo first order reaction." },
        ],
      },
      practiceSet: [
        { prompt: "Why is the acid hydrolysis of ethyl acetate called pseudo first order?", answer: "It is really second order, but water is in such excess that its concentration stays nearly constant, so the rate depends on the ester alone" },
        { prompt: "Name the two products of the inversion of cane sugar.", answer: "Glucose and fructose" },
      ],
      pyqExampleId: "c018e4fb-9ff0-4fd5-a11c-392be62a6f10",
      traps: [
        {
          title: "Hydrogenation of ethene as pseudo first order",
          body: "Hydrogenation of ethene is a true first order reaction, not pseudo. A pseudo first order example always has a reactant, usually water, in large excess.",
        },
        {
          title: "Ammonia on platinum as first order",
          body: "Gaseous ammonia decomposing on hot platinum at high pressure is the standard ZERO order example. It is the decoy in a pseudo first order MCQ.",
        },
      ],
    },
  ],
};
