import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_CK_INTEGRATED_NOTE: SubtopicNote = {
  subtopicName: "Integrated Rate Equations, Half-life and Temperature",
  title: "Integrated Rate Equations, Half-life and Temperature",
  oneLineDefinition:
    "How the concentration of a reactant falls with time in zero and first order reactions, the half-life, which reactions are of which order, and how temperature and catalysts change the rate constant.",
  whyItMatters:
    "This page has 8 of the chapter's 17 questions, three of them MODERATE. Three are on first order reactions (the slope of a plot, a half-life from a percentage completed, the order from k's unit), two ask which reactions are first order, two are on the Arrhenius equation, and one on what a catalyst changes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetcck-first-order",
      name: "First order reactions and half-life",
      intuition:
        "In a first order reaction the rate is proportional to how much reactant is left, so it always uses up the same FRACTION in the same time. Half goes in one half-life, half of the rest in the next, and so on, whatever amount you start with.",
      definition:
        "- \\(k = \\dfrac{2.303}{t}\\log\\dfrac{[\\text{R}]_0}{[\\text{R}]}\\), or \\(\\ln\\dfrac{[\\text{R}]_0}{[\\text{R}]} = kt\\).\n" +
        "- Half-life \\(t_{1/2} = \\dfrac{0.693}{k}\\): independent of the starting concentration.\n" +
        "- After n half-lives the fraction left is \\((1/2)^{n}\\): 50% done takes one half-life, 87.5% done takes three.\n" +
        "- Plots: \\(\\ln([\\text{R}]_0/[\\text{R}])\\) against t is a straight line through the origin with slope k; with log the slope is \\(k/2.303\\); \\(\\ln[\\text{R}]\\) against t has slope \\(-k\\).\n" +
        "- Zero order: \\([\\text{R}] = [\\text{R}]_0 - kt\\), \\(t_{1/2} = \\dfrac{[\\text{R}]_0}{2k}\\) (depends on the start).",
      formula: {
        label: "First order",
        latex: "k = \\frac{2.303}{t}\\log\\frac{[\\text{R}]_0}{[\\text{R}]}, \\qquad t_{1/2} = \\frac{0.693}{k}",
      },
      authoredExample: {
        prompt: "A first order reaction is 87.5% complete in 45 minutes. Find its half-life.",
        steps: [
          "12.5% is left, that is \\((1/2)^{3}\\): three half-lives have passed.",
          "\\(t_{1/2} = 45/3 = 15\\) minutes.",
        ],
        answer: "15 minutes",
      },
      selfCheckExample: {
        prompt: "A first order reaction has k = 0.0693 min⁻¹. Find its half-life.",
        steps: ["\\(t_{1/2} = 0.693/0.0693 = 10\\) minutes."],
        answer: "10 minutes",
      },
      practiceSet: [
        { prompt: "Does the half-life of a first order reaction depend on the starting concentration?", answer: "No" },
        { prompt: "What fraction is left after 4 half-lives?", answer: "1/16" },
        { prompt: "What is the slope of log([R]₀/[R]) against t for a first order reaction?", answer: "k/2.303" },
        { prompt: "k = 5 × 10⁻³ s⁻¹. What is the order?", answer: "First order" },
      ],
      pyqExampleId: "1d1bc456-c736-4612-893c-e46d4d423e3e",
      traps: [
        {
          title: "Percentage DONE versus percentage LEFT",
          body: "87.5% complete means 12.5% left. Work from what is left: it is the left-over fraction that halves each half-life.",
        },
        {
          title: "ln gives slope k, log gives k/2.303",
          body: "The same plot made with base-10 logarithms has a slope 2.303 times smaller. Read which logarithm the question uses.",
        },
        {
          title: "Positive slope for ln(R₀/R)",
          body: "ln([R]₀/[R]) grows with time, so its slope is +k. It is ln[R] alone that falls, with slope −k.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcck-examples",
      name: "Which reactions are zero and which first order",
      intuition:
        "The order of a reaction cannot be read from its equation; it has to be measured. A handful of textbook examples come up again and again, and a few are surprising: one with two reactants is first order, and one on a hot metal surface does not depend on the gas pressure at all.",
      definition:
        "- **Zero order**: a gas decomposing on a hot metal surface that is fully covered; the rate stays fixed until the gas runs low.\n" +
        "- **First order**: every radioactive decay; most decompositions of a single gas.\n" +
        "- **Pseudo first order**: one reactant in large excess (water in hydrolysis), so its concentration hardly changes and the rate depends on the other alone.",
      table: {
        columns: ["Reaction", "Order"],
        rows: [
          { cells: ["Decomposition of NH₃ on a hot platinum surface", "Zero"] },
          { cells: ["Decomposition of HI on a gold surface", "Zero"] },
          { cells: ["Radioactive decay, such as radium to radon", "First"] },
          { cells: ["Decomposition of N₂O₅ and of N₂O", "First"] },
          { cells: ["Hydrogenation of ethene, C₂H₄ + H₂ → C₂H₆ (rate = k[C₂H₄])", "First"] },
          { cells: ["Acid hydrolysis of ethyl acetate; inversion of cane sugar", "Pseudo first"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the acid hydrolysis of ethyl acetate called pseudo first order?",
        steps: ["Water is in such excess that its concentration hardly changes, so the rate depends on the ester alone, though both react."],
        answer: "Water is in large excess, so the rate depends only on the ester",
      },
      practiceSet: [
        { prompt: "What is the order of a radioactive decay?", answer: "First" },
        { prompt: "What is the order of HI decomposing on a gold surface?", answer: "Zero" },
        { prompt: "What is the order of the inversion of cane sugar?", answer: "Pseudo first order" },
      ],
      pyqExampleId: "485dc270-c18b-4de9-82f1-d935ad01d070",
      traps: [
        {
          title: "Two reactants, still first order",
          body: "The hydrogenation of ethene has two reactants but its measured rate law is k[C₂H₄]. Counting the molecules on the left gives the wrong order.",
        },
        {
          title: "A surface can make it zero order",
          body: "On a fully covered catalyst surface, more gas cannot react any faster. The decomposition of ammonia on hot platinum is the standard zero order example.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcck-arrhenius",
      name: "Temperature and the Arrhenius equation",
      intuition:
        "Only collisions with at least a threshold energy, the activation energy, lead to reaction. Warm the mixture a little and the share of such energetic collisions grows sharply, so the rate constant rises steeply with temperature: roughly doubling for each 10 °C near room temperature.",
      definition:
        "- \\(k = A\\,e^{-E_a/RT}\\): A is the frequency (pre-exponential) factor, \\(E_a\\) the activation energy.\n" +
        "- k is a constant at a fixed temperature: it does not depend on concentration, but it changes with temperature. Its unit depends on the order, so it is not dimensionless.\n" +
        "- Two temperatures: \\(\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left(\\dfrac{T_2 - T_1}{T_1T_2}\\right)\\), R = 8.314 J K\\(^{-1}\\) mol\\(^{-1}\\).\n" +
        "- A plot of ln k against 1/T is a straight line of slope \\(-E_a/R\\).",
      formula: {
        label: "Arrhenius equation",
        latex: "k = A e^{-E_a/RT}, \\qquad \\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)",
      },
      authoredExample: {
        prompt: "A rate constant doubles from 300 K to 310 K. Find Ea (log 2 = 0.301, R = 8.314 J K⁻¹ mol⁻¹).",
        steps: [
          "\\(0.301 = \\dfrac{E_a}{2.303 \\times 8.314} \\times \\dfrac{10}{300 \\times 310}\\).",
          "\\(E_a = \\dfrac{0.301 \\times 19.15 \\times 93000}{10} \\approx 53{,}600\\ \\text{J mol}^{-1}\\).",
        ],
        answer: "About 53.6 kJ mol⁻¹",
      },
      selfCheckExample: {
        prompt: "What is the slope of a plot of ln k against 1/T?",
        steps: ["\\(\\ln k = \\ln A - \\dfrac{E_a}{R}\\cdot\\dfrac{1}{T}\\): a line of slope \\(-E_a/R\\)."],
        answer: "−Ea/R",
      },
      practiceSet: [
        { prompt: "Does k change if the reactant concentration is doubled at a fixed temperature?", answer: "No" },
        { prompt: "What is A in the Arrhenius equation called?", answer: "The frequency (pre-exponential) factor" },
        { prompt: "Which has the larger rise in k on warming: a reaction of high or low Ea?", answer: "High Ea" },
      ],
      pyqExampleId: "19a4d0b2-707e-4fb2-8ee9-bd91daa8ff32",
      traps: [
        {
          title: "R in joules gives Ea in joules",
          body: "With R = 8.314 J K⁻¹ mol⁻¹ the answer comes out in J mol⁻¹. Divide by 1000 before matching options in kJ.",
        },
        {
          title: "k depends on temperature, not concentration",
          body: "Changing a concentration changes the rate, not k. Only temperature (or a catalyst) changes k.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcck-catalyst",
      name: "What a catalyst does and does not change",
      intuition:
        "A catalyst opens a new route over a lower hill between reactants and products. More collisions now have enough energy, so the reaction is faster, but the start and the end are where they were, so nothing about the overall energy change or the equilibrium moves.",
      definition:
        "- A catalyst lowers the activation energy by giving an alternative path.\n" +
        "- It speeds the forward and the backward reaction equally, so equilibrium is reached sooner but the equilibrium constant is unchanged.\n" +
        "- It does not change ΔH or ΔG of the reaction, and it cannot make a non-spontaneous reaction go.\n" +
        "- It is given back unchanged at the end; a small amount is enough.",
      table: {
        columns: ["Quantity", "Changed by a catalyst?"],
        rows: [
          { cells: ["Activation energy", "Yes, lowered"] },
          { cells: ["Rate and rate constant", "Yes, increased"] },
          { cells: ["Time to reach equilibrium", "Yes, shortened"] },
          { cells: ["Equilibrium constant", "No"] },
          { cells: ["Enthalpy change ΔH", "No"] },
          { cells: ["Gibbs energy change ΔG", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "A catalyst is added to a reaction at equilibrium. Does the yield of product change?",
        steps: ["Both directions speed up equally, so the equilibrium position, and the yield, stay the same."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Does a catalyst change the enthalpy of a reaction?", answer: "No" },
        { prompt: "Can a catalyst make a reaction with positive ΔG go?", answer: "No" },
        { prompt: "Does a catalyst speed up only the forward reaction?", answer: "No, both equally" },
      ],
      pyqExampleId: "341553d1-4e08-4acc-86fb-4d1bbdff292f",
      traps: [
        {
          title: "Faster, but not further",
          body: "A catalyst gets to equilibrium sooner; it does not shift the equilibrium or raise the yield.",
        },
        {
          title: "It changes k, not K",
          body: "The rate constant goes up; the equilibrium constant does not. Options often swap the two.",
        },
      ],
    },
  ],
};
