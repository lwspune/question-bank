import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CK_INTEGRATED_NOTE: SubtopicNote = {
  subtopicName: "Integrated Rate Equations",
  title: "Zero and First Order Equations, Half-life and Units of k",
  oneLineDefinition:
    "Zero order: [R] = [R]₀ − kt and t½ = [R]₀/2k; first order: k = (2.303/t) log([R]₀/[R]) and t½ = 0.693/k, which does not depend on the starting concentration; the unit of k is (mol L⁻¹)¹⁻ⁿ s⁻¹ for order n.",
  whyItMatters:
    "8 questions: two from 2023, three from 2024, one from 2025 and two from 2026. Five are written: the units of k for first and second order (2023), the zero order half-life derivation (2024), showing that 99% completion takes twice as long as 90% (2024), a first order half-life from k with the effects of a catalyst (2026), and ammonia on hot platinum with 99.9% completion taking ten half-lives (2026). The objective parts ask the unit of k for zero order (2023) and first order (2025) and a 75% then 50% half-life MCQ (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcck-units",
      name: "Unit of the rate constant for any order",
      intuition:
        "The rate always carries mol L⁻¹ s⁻¹. Divide it by concentration raised to the order, and whatever is left is the unit of k. So a higher order leaves more litres on top and more moles below.",
      definition:
        "- From Rate \\(= k[\\text{A}]^n\\): \\(k = \\dfrac{\\text{Rate}}{[\\text{A}]^n}\\), so unit of k \\(= \\dfrac{\\text{mol L}^{-1}\\,\\text{s}^{-1}}{(\\text{mol L}^{-1})^n} = (\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}\\).\n" +
        "- Zero order: mol L⁻¹ s⁻¹ (the same as the rate).\n" +
        "- First order: s⁻¹ (no concentration unit at all).\n" +
        "- Second order: mol⁻¹ L s⁻¹.\n" +
        "- Read the order back from a given unit by solving \\(1 - n\\) from the power of mol L⁻¹.",
      formula: {
        label: "Unit of k for order n",
        latex: "\\text{unit of } k = (\\text{mol L}^{-1})^{1-n}\\ \\text{s}^{-1}",
      },
      authoredExample: {
        prompt: "Find the unit of the rate constant of a reaction of order one half.",
        steps: [
          "\\(n = \\dfrac{1}{2}\\), so \\(1 - n = \\dfrac{1}{2}\\).",
          "Unit \\(= (\\text{mol L}^{-1})^{1/2}\\,\\text{s}^{-1}\\).",
          "\\(= \\text{mol}^{1/2}\\,\\text{L}^{-1/2}\\,\\text{s}^{-1}\\).",
        ],
        answer: "\\(\\text{mol}^{1/2}\\,\\text{L}^{-1/2}\\,\\text{s}^{-1}\\)",
      },
      selfCheckExample: {
        prompt: "A rate constant is \\(3.6 \\times 10^{-2}\\) mol L⁻¹ s⁻¹. What is the order of the reaction?",
        steps: ["The unit is that of a rate, so \\(1 - n = 1\\)."],
        answer: "Zero order",
      },
      practiceSet: [
        { prompt: "What is the unit of k for a third order reaction?", answer: "mol⁻² L² s⁻¹" },
        { prompt: "A gas reaction is followed by pressure in atm. What is the unit of k if it is first order?", answer: "Still s⁻¹: a first order k has no concentration unit" },
      ],
      pyqExampleId: "8543c6d5-3d0e-41e6-91c6-9d025e9d0b6f",
      traps: [
        {
          title: "Litre in the denominator for second order",
          body: "Second order k is mol⁻¹ L s⁻¹: the litre is on top. Writing mol⁻¹ L⁻¹ s⁻¹ is the usual slip in a fill in the blank.",
        },
        {
          title: "Leaving out the time unit",
          body: "Every rate constant carries s⁻¹ (or min⁻¹). A first order answer of 's' alone, without the power −1, is a unit of time, not of k.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcck-zero-order",
      name: "Zero order reactions and their half-life",
      intuition:
        "In a zero order reaction the same amount reacts every second, however much is left, like a tap draining a tank at a fixed rate. So the more you start with, the longer it takes to use half of it.",
      definition:
        "Derivation of the zero order equation and half-life:\n" +
        "- Rate \\(= -\\dfrac{d[\\text{R}]}{dt} = k[\\text{R}]^0 = k\\).\n" +
        "- So \\(d[\\text{R}] = -k\\,dt\\). Integrating: \\([\\text{R}] = -kt + I\\).\n" +
        "- At \\(t = 0\\), \\([\\text{R}] = [\\text{R}]_0\\), so \\(I = [\\text{R}]_0\\) and \\([\\text{R}] = [\\text{R}]_0 - kt\\), or \\(k = \\dfrac{[\\text{R}]_0 - [\\text{R}]}{t}\\).\n" +
        "- At \\(t = t_{1/2}\\), \\([\\text{R}] = \\dfrac{[\\text{R}]_0}{2}\\): \\(k\\,t_{1/2} = [\\text{R}]_0 - \\dfrac{[\\text{R}]_0}{2} = \\dfrac{[\\text{R}]_0}{2}\\).\n" +
        "- Hence \\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k}\\): the half-life is directly proportional to the initial concentration.\n" +
        "- **Examples:** some enzyme catalysed reactions and reactions on metal surfaces: gaseous NH₃ on hot platinum at high pressure, HI on a gold surface. At high pressure the metal surface is fully covered, so adding more gas cannot raise the rate.",
      formula: {
        label: "Zero order",
        latex: "[\\text{R}] = [\\text{R}]_0 - kt, \\qquad t_{1/2} = \\frac{[\\text{R}]_0}{2k}",
      },
      authoredExample: {
        prompt: "A zero order reaction has \\(k = 2.0 \\times 10^{-3}\\) mol L⁻¹ s⁻¹ and starts with \\([\\text{R}]_0 = 0.40\\) mol L⁻¹. Find its half-life and the time for the reactant to be used up completely.",
        steps: [
          "Formula: \\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k}\\).",
          "\\(t_{1/2} = \\dfrac{0.40}{2 \\times 2.0 \\times 10^{-3}} = 100\\) s.",
          "Complete use: \\([\\text{R}] = 0\\), so \\(t = \\dfrac{[\\text{R}]_0}{k} = \\dfrac{0.40}{2.0 \\times 10^{-3}} = 200\\) s.",
        ],
        answer: "Half-life 100 s; used up in 200 s",
      },
      selfCheckExample: {
        prompt: "In a zero order reaction, [R] falls from 0.60 mol L⁻¹ to 0.45 mol L⁻¹ in 50 s. Find k.",
        steps: ["\\(k = \\dfrac{[\\text{R}]_0 - [\\text{R}]}{t} = \\dfrac{0.15}{50}\\)."],
        answer: "3.0 × 10⁻³ mol L⁻¹ s⁻¹",
      },
      practiceSet: [
        { prompt: "The initial concentration of a zero order reactant is doubled. What happens to its half-life?", answer: "It doubles, because \\(t_{1/2} \\propto [\\text{R}]_0\\)" },
        { prompt: "Give one zero order reaction other than the decomposition of ammonia.", answer: "The thermal decomposition of HI on a gold surface" },
      ],
      pyqExampleId: "c43e762a-c669-45d2-bbb7-91e8af2df5fb",
      traps: [
        {
          title: "Zero order half-life copied from first order",
          body: "Only first order has \\(t_{1/2} = 0.693/k\\). For zero order it is \\([\\text{R}]_0/2k\\), and it changes with the starting amount.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcck-first-order",
      name: "First order rate equation and half-life",
      intuition:
        "In a first order reaction a fixed fraction of what is left reacts in each equal stretch of time. So halving always takes the same time: from a full flask to half, or from a quarter to an eighth.",
      definition:
        "- Rate \\(= -\\dfrac{d[\\text{R}]}{dt} = k[\\text{R}]\\). Integrating from \\([\\text{R}]_0\\) at \\(t = 0\\): \\(\\ln\\dfrac{[\\text{R}]_0}{[\\text{R}]} = kt\\).\n" +
        "- In common logs: \\(k = \\dfrac{2.303}{t}\\log\\dfrac{[\\text{R}]_0}{[\\text{R}]}\\).\n" +
        "- **Half-life:** put \\([\\text{R}] = [\\text{R}]_0/2\\): \\(t_{1/2} = \\dfrac{2.303}{k}\\log 2 = \\dfrac{0.693}{k}\\).\n" +
        "- \\(t_{1/2}\\) does not depend on the initial concentration.\n" +
        "- After n half-lives the fraction left is \\(\\left(\\dfrac{1}{2}\\right)^n\\): 50% left after one, 25% after two, 12.5% after three.\n" +
        "- **Pseudo first order:** acid hydrolysis of an ester or the inversion of cane sugar, where water is in such excess that its concentration hardly changes.",
      formula: {
        label: "First order",
        latex: "k = \\frac{2.303}{t}\\log\\frac{[\\text{R}]_0}{[\\text{R}]}, \\qquad t_{1/2} = \\frac{0.693}{k}",
      },
      authoredExample: {
        prompt: "A first order reaction has \\(k = 4.62 \\times 10^{-2}\\) min⁻¹. Find its half-life and the time for 87.5% of the reactant to react.",
        steps: [
          "Given: \\(k = 4.62 \\times 10^{-2}\\) min⁻¹. Formula: \\(t_{1/2} = \\dfrac{0.693}{k}\\).",
          "\\(t_{1/2} = \\dfrac{0.693}{4.62 \\times 10^{-2}} = 15\\) min.",
          "87.5% reacted leaves 12.5% \\(= \\left(\\dfrac{1}{2}\\right)^3\\): three half-lives.",
          "Time \\(= 3 \\times 15 = 45\\) min.",
        ],
        answer: "Half-life 15 min; 45 min for 87.5%",
      },
      selfCheckExample: {
        prompt: "The half-life of a first order reaction is 231 s. Find the rate constant.",
        steps: ["\\(k = \\dfrac{0.693}{231}\\)."],
        answer: "3.0 × 10⁻³ s⁻¹",
      },
      practiceSet: [
        { prompt: "What fraction of a first order reactant is left after four half-lives?", answer: "\\(\\dfrac{1}{16}\\)" },
        { prompt: "A first order reaction has a half-life of 40 min. How long does the reactant take to fall to one eighth?", answer: "Three half-lives: 120 min" },
        { prompt: "Why is the acid hydrolysis of ethyl acetate called pseudo first order?", answer: "Water is in large excess, so only the ester's concentration changes and the reaction behaves as first order" },
      ],
      pyqExampleId: "51707c1c-ede9-439c-a311-392303d33567",
      traps: [
        {
          title: "Half-life depends on the starting amount",
          body: "For FIRST order, \\(t_{1/2} = 0.693/k\\) depends only on k. Doubling the starting concentration leaves it unchanged.",
        },
        {
          title: "All gone after two half-lives",
          body: "Each half-life halves what is LEFT. After two half-lives a quarter remains, so 75% has reacted, not 100%.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcck-completion",
      name: "Time for a given percent completion",
      intuition:
        "Once you know the first order equation, any 'how long for x%' question is the same sum: what fraction is left, take its log, and compare with log 2 for the half-life.",
      definition:
        "- If x% has reacted, \\(\\dfrac{[\\text{R}]_0}{[\\text{R}]} = \\dfrac{100}{100 - x}\\), so \\(t_{x\\%} = \\dfrac{2.303}{k}\\log\\dfrac{100}{100 - x}\\).\n" +
        "- 90%: \\(\\log 10 = 1\\), so \\(t_{90\\%} = \\dfrac{2.303}{k}\\).\n" +
        "- 99%: \\(\\log 100 = 2\\), so \\(t_{99\\%} = \\dfrac{2.303 \\times 2}{k} = 2\\,t_{90\\%}\\).\n" +
        "- 99.9%: \\(\\log 1000 = 3\\), so \\(t_{99.9\\%} = \\dfrac{6.909}{k} \\approx 10\\,t_{1/2}\\).\n" +
        "- To compare two times, divide one expression by the other: k cancels.",
      formula: {
        label: "Time for x% of a first order reaction",
        latex: "t_{x\\%} = \\frac{2.303}{k}\\log\\frac{100}{100 - x}",
      },
      authoredExample: {
        prompt: "Show that for a first order reaction the time for 90% completion is about 3.3 times the half-life.",
        steps: [
          "\\(t_{90\\%} = \\dfrac{2.303}{k}\\log\\dfrac{100}{10} = \\dfrac{2.303}{k}\\).",
          "\\(t_{1/2} = \\dfrac{0.693}{k}\\).",
          "\\(\\dfrac{t_{90\\%}}{t_{1/2}} = \\dfrac{2.303}{0.693} = 3.32\\).",
        ],
        answer: "t₉₀ ≈ 3.32 t½",
      },
      selfCheckExample: {
        prompt: "Show that the time for 75% completion of a first order reaction is twice its half-life. (log 4 = 0.602)",
        steps: [
          "\\(t_{75\\%} = \\dfrac{2.303}{k}\\log 4 = \\dfrac{2.303 \\times 0.602}{k} = \\dfrac{1.386}{k}\\).",
          "\\(\\dfrac{1.386}{0.693} = 2\\).",
        ],
        answer: "t₇₅ = 2 t½",
      },
      practiceSet: [
        { prompt: "A first order reaction is 90% complete in 30 min. How long does it take to be 99% complete?", answer: "60 min, because \\(t_{99\\%} = 2\\,t_{90\\%}\\)" },
        { prompt: "What fraction of the reactant is left at 99% completion?", answer: "One hundredth, \\([\\text{R}] = 0.01[\\text{R}]_0\\)" },
      ],
      pyqExampleId: "b289149b-bf1c-4680-9e43-22215f49ff7d",
      traps: [
        {
          title: "Using the percent reacted in the log",
          body: "The log takes \\([\\text{R}]_0/[\\text{R}]\\), the start over what is LEFT. For 90% reacted that is 100/10, not 100/90.",
        },
        {
          title: "A 'show that' with no steps",
          body: "Write both times with the formula, then divide. A final line alone, without the two expressions, earns little in a 3 or 4 mark answer.",
        },
      ],
    },
  ],
};
