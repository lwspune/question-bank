import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_CK_INTEGRATED_NOTE: SubtopicNote = {
  subtopicName: "Integrated Rate Equations",
  title: "Zero and First Order Equations, Half-life and Percent Completion",
  oneLineDefinition:
    "A zero order reactant falls in a straight line, [R] = [R]₀ − kt with t½ = [R]₀/2k; a first order reactant follows k = (2.303/t) log([R]₀/[R]) with t½ = 0.693/k, and the unit of k for order n is (mol L⁻¹)¹⁻ⁿ s⁻¹.",
  whyItMatters:
    "10 questions: one from 2020, two from 2023, four from 2025 and three from 2026. Five are short objective parts: the integrated first order equation and the order of radioactive decay (2023), the unit of k for second order and ammonia on hot platinum (2025), and HI on gold (2026). Five are written: a first order half-life from k (2026), the integrated first order derivation (2026), and the half-life derivations for zero order (2025) and first order (2025, its OR) with a 'show that' on 99.9% and on 75% completion. The 2020 paper asked the rates of forming N₂ and H₂ when ammonia breaks down by zero order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcck-k-unit",
      name: "Unit of the rate constant",
      intuition:
        "The rate always has the unit of concentration per second. The rate constant has to make up whatever the concentration terms take away, so its unit changes with the order. Work it out once from the rate law and you never need to learn a list.",
      definition:
        "- Rate \\(= k[\\text{A}]^n\\), so \\(k = \\dfrac{\\text{rate}}{[\\text{A}]^n}\\).\n" +
        "- Unit of k \\(= \\dfrac{\\text{mol L}^{-1}\\,\\text{s}^{-1}}{(\\text{mol L}^{-1})^n} = (\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}\\).\n" +
        "- n = 0: mol L⁻¹ s⁻¹. n = 1: s⁻¹. n = 2: mol⁻¹ L s⁻¹.\n" +
        "- If time is in minutes, write min⁻¹ in place of s⁻¹; the concentration part stays the same.",
      formula: {
        label: "Unit of k for order n",
        latex: "\\text{unit of } k = (\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "overall order of the reaction" },
        ],
      },
      authoredExample: {
        prompt: "Find the unit of the rate constant of a reaction whose overall order is 3/2.",
        steps: [
          "\\(n = \\dfrac{3}{2}\\), so \\(1 - n = -\\dfrac{1}{2}\\).",
          "Unit \\(= (\\text{mol L}^{-1})^{-1/2}\\,\\text{s}^{-1}\\).",
          "\\(= \\text{mol}^{-1/2}\\,\\text{L}^{1/2}\\,\\text{s}^{-1}\\).",
        ],
        answer: "\\(\\text{mol}^{-1/2}\\,\\text{L}^{1/2}\\,\\text{s}^{-1}\\)",
      },
      selfCheckExample: {
        prompt: "A rate constant is reported as 5.2 × 10⁻² min⁻¹. What is the order of the reaction?",
        steps: ["The unit has no concentration term, so \\(1 - n = 0\\)."],
        answer: "First order",
      },
      practiceSet: [
        { prompt: "Write the unit of k for a zero order reaction when time is measured in minutes.", answer: "mol L⁻¹ min⁻¹" },
        { prompt: "Which order has a rate constant with exactly the same unit as the rate?", answer: "Zero order" },
      ],
      pyqExampleId: "61ef8bdb-abd0-464c-a092-f62bef21673d",
      traps: [
        {
          title: "Putting the litre below the line for second order",
          body: "For second order the litre goes on top: mol⁻¹ L s⁻¹. Writing mol⁻¹ L⁻¹ s⁻¹ is the option a hurried student picks.",
        },
        {
          title: "Leaving out the time unit",
          body: "Every rate constant carries a per-time unit (s⁻¹ or min⁻¹). A unit with no time in it cannot be the unit of k.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcck-zero-order",
      name: "Zero order reactions",
      intuition:
        "In a zero order reaction the same amount reacts every second, no matter how much is left, like a counter that serves one customer a minute however long the queue. So the concentration falls along a straight line, and a bigger start takes longer to halve.",
      definition:
        "Derivation of the integrated equation and the half-life:\n" +
        "- For \\(\\text{R} \\rightarrow \\text{P}\\): rate \\(= -\\dfrac{d[\\text{R}]}{dt} = k[\\text{R}]^0 = k\\).\n" +
        "- So \\(d[\\text{R}] = -k\\,dt\\). Integrating both sides: \\([\\text{R}] = -kt + I\\), where I is the constant of integration.\n" +
        "- At \\(t = 0\\), \\([\\text{R}] = [\\text{R}]_0\\), so \\(I = [\\text{R}]_0\\).\n" +
        "- Hence \\([\\text{R}] = [\\text{R}]_0 - kt\\), or \\(k = \\dfrac{[\\text{R}]_0 - [\\text{R}]}{t}\\). A graph of [R] against t is a straight line of slope −k.\n" +
        "- **Half-life:** put \\(t = t_{1/2}\\) and \\([\\text{R}] = \\dfrac{[\\text{R}]_0}{2}\\): \\(k\\,t_{1/2} = \\dfrac{[\\text{R}]_0}{2}\\), so \\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k}\\). It is directly proportional to the starting concentration.\n" +
        "- **Examples:** some enzyme catalysed reactions and reactions on metal surfaces. Gaseous NH₃ on hot platinum is zero order at high pressure, because the platinum surface is saturated with gas and more ammonia cannot raise the amount on the surface. The thermal decomposition of HI on a gold surface is another.\n" +
        "- **Rates of each species:** for \\(2\\text{NH}_3 \\rightarrow \\text{N}_2 + 3\\text{H}_2\\), rate \\(= -\\dfrac{1}{2}\\dfrac{d[\\text{NH}_3]}{dt} = \\dfrac{d[\\text{N}_2]}{dt} = \\dfrac{1}{3}\\dfrac{d[\\text{H}_2]}{dt} = k\\).",
      formula: {
        label: "Zero order",
        latex: "[\\text{R}] = [\\text{R}]_0 - kt, \\qquad t_{1/2} = \\frac{[\\text{R}]_0}{2k}",
      },
      authoredExample: {
        prompt:
          "A zero order reaction starts with \\([\\text{R}]_0 = 0.25\\) mol L⁻¹ and has \\(k = 5.0 \\times 10^{-4}\\) mol L⁻¹ s⁻¹. Find [R] after 300 s and the half-life.",
        steps: [
          "Formula: \\([\\text{R}] = [\\text{R}]_0 - kt\\).",
          "\\([\\text{R}] = 0.25 - (5.0 \\times 10^{-4} \\times 300) = 0.25 - 0.15 = 0.10\\) mol L⁻¹.",
          "Half-life: \\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k} = \\dfrac{0.25}{2 \\times 5.0 \\times 10^{-4}} = 250\\) s.",
        ],
        answer: "[R] = 0.10 mol L⁻¹ after 300 s; t½ = 250 s",
      },
      selfCheckExample: {
        prompt: "A zero order reaction with \\([\\text{R}]_0 = 0.36\\) mol L⁻¹ has a half-life of 90 s. Find k.",
        steps: ["\\(k = \\dfrac{[\\text{R}]_0}{2t_{1/2}} = \\dfrac{0.36}{180}\\)."],
        answer: "2.0 × 10⁻³ mol L⁻¹ s⁻¹",
      },
      practiceSet: [
        { prompt: "Why is the decomposition of ammonia on hot platinum zero order at high pressure?", answer: "The platinum surface is saturated with ammonia, so a higher concentration cannot change the amount on the surface and the rate stays the same" },
        { prompt: "Two flasks run the same zero order reaction, one starting with twice the reactant of the other. Which takes longer to use half, and by how much?", answer: "The flask with more reactant, twice as long, since \\(t_{1/2} \\propto [\\text{R}]_0\\)" },
        { prompt: "Name a zero order reaction that takes place on a gold surface.", answer: "The thermal decomposition of HI" },
      ],
      pyqExampleId: "16911327-9f6a-4f68-9f9c-515ebc0439f8",
      traps: [
        {
          title: "Using 0.693/k for a zero order half-life",
          body: "0.693/k is the first order result. For zero order \\(t_{1/2} = [\\text{R}]_0/2k\\), and it grows with the starting amount.",
        },
        {
          title: "Calling it zero order at any pressure",
          body: "Ammonia on platinum is zero order at HIGH pressure, when the surface is full. State the condition in a definition or an example.",
        },
        {
          title: "Rates of products equal to k for every species",
          body: "In a zero order breakdown of ammonia the rate of the REACTION is k. Each product's rate is k times its coefficient: H₂ forms three times as fast as N₂.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcck-first-order",
      name: "First order equation and half-life",
      intuition:
        "In a first order reaction the rate is proportional to what is left, so the same fraction reacts in each equal time. It is like a phone battery that always loses half its charge every hour: it never jumps to empty, and halving always takes the same hour.",
      definition:
        "Derivation of the integrated first order equation:\n" +
        "- For \\(\\text{R} \\rightarrow \\text{P}\\): rate \\(= -\\dfrac{d[\\text{R}]}{dt} = k[\\text{R}]\\).\n" +
        "- Separate the variables: \\(\\dfrac{d[\\text{R}]}{[\\text{R}]} = -k\\,dt\\).\n" +
        "- Integrate: \\(\\ln[\\text{R}] = -kt + I\\).\n" +
        "- At \\(t = 0\\), \\([\\text{R}] = [\\text{R}]_0\\), so \\(I = \\ln[\\text{R}]_0\\) and \\(\\ln[\\text{R}] = \\ln[\\text{R}]_0 - kt\\).\n" +
        "- So \\(k = \\dfrac{1}{t}\\ln\\dfrac{[\\text{R}]_0}{[\\text{R}]} = \\dfrac{2.303}{t}\\log\\dfrac{[\\text{R}]_0}{[\\text{R}]}\\).\n" +
        "- **Half-life:** at \\(t = t_{1/2}\\), \\([\\text{R}] = [\\text{R}]_0/2\\): \\(t_{1/2} = \\dfrac{2.303}{k}\\log 2 = \\dfrac{2.303 \\times 0.3010}{k} = \\dfrac{0.693}{k}\\). It does not depend on the starting concentration.\n" +
        "- **Examples:** hydrogenation of ethene, rate \\(= k[\\text{C}_2\\text{H}_4]\\), and all natural and artificial radioactive decay of unstable nuclei.\n" +
        "- A rate constant given only in s⁻¹ (or min⁻¹) belongs to a first order reaction, so use 0.693/k for its half-life.",
      formula: {
        label: "First order",
        latex: "k = \\frac{2.303}{t}\\log\\frac{[\\text{R}]_0}{[\\text{R}]}, \\qquad t_{1/2} = \\frac{0.693}{k}",
      },
      authoredExample: {
        prompt:
          "A first order reactant drops from 0.60 mol L⁻¹ to 0.15 mol L⁻¹ in 50 min. Calculate k and the half-life. (log 4 = 0.602)",
        steps: [
          "Given: \\([\\text{R}]_0 = 0.60\\), \\([\\text{R}] = 0.15\\) mol L⁻¹, t = 50 min.",
          "Formula: \\(k = \\dfrac{2.303}{t}\\log\\dfrac{[\\text{R}]_0}{[\\text{R}]} = \\dfrac{2.303}{50}\\log 4\\).",
          "\\(k = \\dfrac{2.303 \\times 0.602}{50} = 2.77 \\times 10^{-2}\\) min⁻¹.",
          "\\(t_{1/2} = \\dfrac{0.693}{2.77 \\times 10^{-2}} = 25\\) min (so 50 min was two half-lives, as a fall to one quarter should be).",
        ],
        answer: "k = 2.77 × 10⁻² min⁻¹; t½ = 25 min",
      },
      selfCheckExample: {
        prompt: "The half-life of a first order reaction is 46.2 min. Find its rate constant.",
        steps: ["\\(k = \\dfrac{0.693}{46.2}\\)."],
        answer: "1.5 × 10⁻² min⁻¹",
      },
      practiceSet: [
        { prompt: "What is the order of all natural and artificial radioactive decay?", answer: "First order" },
        { prompt: "A first order reaction has \\(k = 1.386 \\times 10^{-2}\\) s⁻¹. Find its half-life.", answer: "\\(\\dfrac{0.693}{1.386 \\times 10^{-2}} = 50\\) s" },
        { prompt: "The starting concentration of a first order reactant is made three times. What happens to the half-life?", answer: "Nothing: it depends only on k" },
      ],
      pyqExampleId: "7b266f9a-b4f7-46b1-b8af-ac1b66c43ea6",
      traps: [
        {
          title: "Mixing ln and log",
          body: "\\(\\ln x = 2.303\\log x\\). Use 2.303 only with log (base 10); with ln there is no 2.303.",
        },
        {
          title: "Skipping the constant of integration",
          body: "A derivation that jumps from the rate law to the answer loses marks. Write the integration, the constant I, and how t = 0 fixes it.",
        },
        {
          title: "Half-life that changes with the start",
          body: "For first order, \\(t_{1/2} = 0.693/k\\) depends only on k. Saying it doubles when the starting amount doubles is the zero order rule, not this one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcck-percent-time",
      name: "Time for a given percent completion",
      intuition:
        "Every 'show that' on percent completion is the same sum. Find what fraction is left, take the log of start over left, and compare with log 2 for the half-life. The k cancels when you divide.",
      definition:
        "- If x% has reacted, \\(\\dfrac{[\\text{R}]_0}{[\\text{R}]} = \\dfrac{100}{100 - x}\\), so \\(t_{x\\%} = \\dfrac{2.303}{k}\\log\\dfrac{100}{100 - x}\\).\n" +
        "- 75%: one quarter is left, \\(\\log 4 = 2\\log 2\\), so \\(t_{75\\%} = 2\\,t_{1/2}\\).\n" +
        "- 87.5%: one eighth is left, \\(\\log 8 = 3\\log 2\\), so \\(t_{87.5\\%} = 3\\,t_{1/2}\\).\n" +
        "- 90%: \\(\\log 10 = 1\\), so \\(t_{90\\%} = \\dfrac{2.303}{k}\\). 99%: \\(\\log 100 = 2\\), twice as long.\n" +
        "- 99.9%: \\(\\log 1000 = 3\\), so \\(t_{99.9\\%} = \\dfrac{6.909}{k}\\), about ten half-lives.\n" +
        "- The 2025 long answer also asked **collision frequency (Z)**: the number of collisions per second per unit volume of the reaction mixture.",
      formula: {
        label: "Time for x% of a first order reaction",
        latex: "t_{x\\%} = \\frac{2.303}{k}\\log\\frac{100}{100 - x}",
      },
      authoredExample: {
        prompt: "Show that for a first order reaction the time for 87.5% completion is three times the half-life. (log 2 = 0.3010)",
        steps: [
          "87.5% reacted leaves 12.5%, so \\(\\dfrac{[\\text{R}]_0}{[\\text{R}]} = \\dfrac{100}{12.5} = 8\\).",
          "\\(t_{87.5\\%} = \\dfrac{2.303}{k}\\log 8 = \\dfrac{2.303 \\times 3 \\times 0.3010}{k} = \\dfrac{2.080}{k}\\).",
          "\\(t_{1/2} = \\dfrac{0.693}{k}\\).",
          "\\(\\dfrac{t_{87.5\\%}}{t_{1/2}} = \\dfrac{2.080}{0.693} = 3\\), so \\(t_{87.5\\%} = 3\\,t_{1/2}\\).",
        ],
        answer: "t₈₇.₅ = 3 t½",
      },
      selfCheckExample: {
        prompt: "A first order reaction is 90% complete in 46 min. Find its rate constant.",
        steps: ["\\(k = \\dfrac{2.303}{46}\\log 10 = \\dfrac{2.303}{46}\\)."],
        answer: "5.0 × 10⁻² min⁻¹",
      },
      practiceSet: [
        { prompt: "A first order reaction has a half-life of 12 min. How long does it take to be 93.75% complete?", answer: "One sixteenth is left, which is four half-lives: 48 min" },
        { prompt: "Show that for a first order reaction \\(t_{99\\%} = 2\\,t_{90\\%}\\).", answer: "\\(t_{99\\%} = \\dfrac{2.303}{k}\\log 100 = \\dfrac{2 \\times 2.303}{k}\\) and \\(t_{90\\%} = \\dfrac{2.303}{k}\\log 10 = \\dfrac{2.303}{k}\\), so the ratio is 2" },
        { prompt: "Define collision frequency.", answer: "The number of collisions per second per unit volume of the reaction mixture, written Z" },
      ],
      pyqExampleId: "461d53f9-6e87-4858-be0c-d5550e6f6b3b",
      traps: [
        {
          title: "Putting the percent reacted in the log",
          body: "The log takes start over what is LEFT. For 90% reacted that is 100/10, not 100/90.",
        },
        {
          title: "A final line with no working",
          body: "In a 'show that', write both times from the formula, then divide them. The ratio alone, with no steps, gets little of the marks.",
        },
      ],
    },
  ],
};
