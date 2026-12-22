import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_CK_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors Influencing Rate of a Reaction",
  title: "Rate Law, Order of a Reaction and Molecularity",
  oneLineDefinition:
    "Rate depends on concentration (pressure for gases), temperature and a catalyst; the rate law Rate = k[A]^x[B]^y is found by experiment, its powers add up to the order, and molecularity counts the species that collide in one elementary step.",
  whyItMatters:
    "3 questions: two differences between order and molecularity (a 2026 Exam 2 two-mark answer), a 2026 Exam 1 MCQ asking which statements about order and molecularity are wrong, and a 2024 MCQ on what a catalyst lowers, which is taught with the Arrhenius equation on the temperature page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacck-order-rules",
      name: "The rate law and the order of a reaction",
      intuition:
        "Each reactant has a 'sensitivity number' in the rate law. A power of 1 means the rate follows that reactant one for one; a power of 2 means the rate reacts to the square of any change; a power of 0 means the rate ignores that reactant altogether. The order is the total of these numbers, and only an experiment can tell you what they are.",
      definition:
        "- **Factors that change the rate:** the concentration of the reactants (pressure for gases), the temperature, and a catalyst.\n" +
        "- **Rate law (rate equation):** Rate \\(= k[\\text{A}]^x[\\text{B}]^y\\), where the powers x and y are found by experiment and need not equal the coefficients of the balanced equation.\n" +
        "- **Order of reaction:** the sum of the powers of the concentration terms in the rate law, \\(x + y\\). x alone is the order with respect to A.\n" +
        "- Order can be 0, 1, 2, 3 or a fraction such as ½ or 3/2. Zero order means the rate does not depend on the concentration of the reactants.\n" +
        "- Order applies to elementary and complex reactions alike. For a complex reaction it is set by the slowest step, the **rate determining step**.\n" +
        "- If [A] is multiplied by n, the rate is multiplied by \\(n^x\\).",
      formula: {
        label: "Rate law and order",
        latex: "\\text{Rate} = k[\\text{A}]^x[\\text{B}]^y, \\qquad \\text{order} = x + y, \\qquad \\frac{r_2}{r_1} = \\left(\\frac{[\\text{A}]_2}{[\\text{A}]_1}\\right)^x\\left(\\frac{[\\text{B}]_2}{[\\text{B}]_1}\\right)^y",
      },
      authoredExample: {
        prompt:
          "The rate law of a reaction is Rate \\(= k[\\text{P}]^{1/2}[\\text{Q}]\\). Give the overall order, and find how the rate changes when [P] is made four times larger and [Q] is halved at the same time.",
        steps: [
          "Overall order \\(= \\dfrac{1}{2} + 1 = \\dfrac{3}{2}\\).",
          "New rate \\(= k(4[\\text{P}])^{1/2}\\left(\\dfrac{[\\text{Q}]}{2}\\right) = k \\times 2 \\times \\dfrac{1}{2} \\times [\\text{P}]^{1/2}[\\text{Q}]\\).",
          "\\(2 \\times \\dfrac{1}{2} = 1\\), so the new rate equals the old rate.",
        ],
        answer: "Order 3/2; the rate does not change",
      },
      selfCheckExample: {
        prompt: "For Rate \\(= k[\\text{A}]^0[\\text{B}]^2\\), what is the overall order, and what happens to the rate if [A] is tripled?",
        steps: ["Add the powers: \\(0 + 2\\).", "A carries power zero, so changing [A] has no effect."],
        answer: "Second order; the rate stays the same",
      },
      practiceSet: [
        { prompt: "Can the order of a reaction be read from its balanced equation?", answer: "No. Order is found by experiment, from the rate law" },
        { prompt: "A reaction is second order in M. By what factor does the rate change when [M] is made 1.5 times?", answer: "\\(1.5^2 = 2.25\\) times" },
        { prompt: "Name the three factors that change the rate of a reaction.", answer: "Concentration of reactants (pressure for gases), temperature and a catalyst" },
      ],
      pyqExampleId: "a8c21054-ffaf-47bc-ae76-ced14ff4f1cc",
      traps: [
        {
          title: "Order is only zero, one or two",
          body: "Order can be any value the experiment gives, a whole number or a fraction. A statement that limits order to zero, first and second is the wrong one in a 'which is incorrect' MCQ.",
        },
        {
          title: "Taking the powers from the coefficients",
          body: "For \\(2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2\\) the experimental powers happen to match, but that is luck. Always take the powers from the rate law given in the question.",
        },
        {
          title: "Multiplying instead of raising to the power",
          body: "When [A] is doubled and its power is 3, the rate becomes \\(2^3 = 8\\) times, not \\(2 \\times 3 = 6\\) times.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacck-molecularity-table",
      name: "Molecularity, and how it differs from order",
      intuition:
        "Molecularity is a head count at the moment of collision: how many atoms, ions or molecules must meet at once in one simple step. Two people bumping into each other is easy; three arriving at the same spot in the same instant is rare; four almost never happens. That is why molecularity stops at three.",
      definition:
        "- **Molecularity:** the number of reacting species (atoms, ions or molecules) that must collide at the same time in an **elementary reaction** to bring about the change.\n" +
        "- Unimolecular: \\(\\text{NH}_4\\text{NO}_2 \\rightarrow \\text{N}_2 + 2\\text{H}_2\\text{O}\\). Bimolecular: \\(2\\text{HI} \\rightarrow \\text{H}_2 + \\text{I}_2\\). Termolecular: \\(2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2\\).\n" +
        "- More than three molecules colliding at once is very unlikely, so termolecular steps are rare and slow, and complex reactions go in several steps.\n" +
        "- For a complex reaction, molecularity has no meaning; the order is given by the slowest step, and the molecularity of that slowest step equals the order of the overall reaction.",
      table: {
        columns: ["Point", "Order", "Molecularity"],
        rows: [
          { cells: ["Meaning", "Sum of the powers of concentration terms in the rate law", "Number of species colliding at once in an elementary step"] },
          { cells: ["How it is found", "By experiment", "From the mechanism, a theoretical idea"] },
          { cells: ["Possible values", "0, whole numbers or fractions", "Only 1, 2 or 3, never zero or a fraction"], noteAmber: "Board 2026 Exam 2 asked two differences between order and molecularity." },
          { cells: ["Applies to", "Elementary and complex reactions", "Elementary reactions only"] },
          { cells: ["For a complex reaction", "Given by the slowest step", "Has no meaning for the overall reaction"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the molecularity of the elementary reaction \\(2\\text{HI} \\rightarrow \\text{H}_2 + \\text{I}_2\\)?", answer: "Two (bimolecular)" },
        { prompt: "Can the molecularity of a reaction be one half?", answer: "No. Molecularity counts colliding species, so it is always a whole number" },
        { prompt: "Why are reactions of molecularity three rare?", answer: "Three species are very unlikely to collide at the same instant" },
      ],
      pyqExampleId: "35025d10-6705-4ff5-b8e9-9500de57d238",
      traps: [
        {
          title: "Both points about one side",
          body: "A 'write two differences' answer must say what order is AND what molecularity is for each point. Two facts about order alone earn little; a two-column table is the safe layout.",
        },
        {
          title: "Molecularity of a complex reaction",
          body: "Molecularity belongs to one elementary step. Do not give a molecularity for a many-step reaction; give the order, which comes from its slowest step.",
        },
        {
          title: "Zero molecularity",
          body: "Order can be zero, molecularity cannot: at least one species must take part in a step.",
        },
      ],
    },
  ],
};
