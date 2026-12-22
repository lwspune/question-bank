import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SO_VAPOUR_NOTE: SubtopicNote = {
  subtopicName: "Vapour Pressure of Liquid Solutions",
  title: "Raoult's Law: the Vapour Pressure of a Liquid Mixture",
  oneLineDefinition:
    "For a solution of volatile liquids, the partial vapour pressure of each component is directly proportional to its mole fraction in the solution; this is Raoult's law.",
  whyItMatters:
    "1 question, a 2025 Section A one-line answer: write the mathematical form of Raoult's law. Write the equation with every symbol explained, and add Dalton's total for two liquids if space allows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcso-raoult-form",
      name: "Raoult's law for two volatile liquids",
      intuition:
        "Only molecules at the surface can escape into the vapour. In a mixture, the surface is shared, so each liquid has fewer of its own molecules there and sends up less vapour than it would alone. The share it gets is its mole fraction.",
      definition:
        "- **Raoult's law (French chemist F. M. Raoult, 1886):** for a solution of volatile liquids, the partial vapour pressure of each component is directly proportional to its mole fraction in the solution.\n" +
        "- So \\(p_1 \\propto x_1\\), and the constant is the vapour pressure of the pure component: \\(p_1 = p_1^0 x_1\\), \\(p_2 = p_2^0 x_2\\).\n" +
        "- **Dalton's law of partial pressures** gives the total: \\(p_{\\text{total}} = p_1 + p_2 = p_1^0 x_1 + p_2^0 x_2\\).\n" +
        "- Because \\(x_1 = 1 - x_2\\), \\(p_{\\text{total}} = p_1^0 + (p_2^0 - p_1^0)x_2\\): a straight line between the two pure vapour pressures.\n" +
        "- In the vapour, the mole fraction of a component is \\(y_1 = \\dfrac{p_1}{p_{\\text{total}}}\\). The vapour is richer in the more volatile liquid.\n" +
        "- For a non-volatile solute only the solvent gives vapour: \\(p_1 = x_1 p_1^0\\), so the vapour pressure is lowered.",
      formula: {
        label: "Raoult's law and the total vapour pressure",
        latex: "p_1 = p_1^0 x_1, \\qquad p_{\\text{total}} = p_1^0 x_1 + p_2^0 x_2",
        symbols: [
          { symbol: "\\(p_1\\)", meaning: "partial vapour pressure of component 1 over the solution" },
          { symbol: "\\(p_1^0\\)", meaning: "vapour pressure of pure component 1 at the same temperature" },
          { symbol: "\\(x_1\\)", meaning: "mole fraction of component 1 in the liquid" },
        ],
      },
      authoredExample: {
        prompt: "Pure liquid P has a vapour pressure of 80 kPa and pure liquid Q 30 kPa at the same temperature. They form an ideal solution with \\(x_P = 0.4\\). Find the total vapour pressure and the mole fraction of P in the vapour.",
        steps: [
          "Given: \\(p_P^0 = 80\\) kPa, \\(p_Q^0 = 30\\) kPa, \\(x_P = 0.4\\), so \\(x_Q = 0.6\\).",
          "\\(p_P = 80 \\times 0.4 = 32\\) kPa; \\(p_Q = 30 \\times 0.6 = 18\\) kPa.",
          "\\(p_{\\text{total}} = 32 + 18 = 50\\) kPa.",
          "\\(y_P = \\dfrac{32}{50} = 0.64\\).",
        ],
        answer: "50 kPa; the vapour has a mole fraction of 0.64 of P",
      },
      selfCheckExample: {
        prompt: "A solvent has a pure vapour pressure of 60 kPa. A non-volatile solute is added so that the mole fraction of the solvent is 0.95. Find the vapour pressure of the solution.",
        steps: ["\\(p_1 = x_1 p_1^0 = 0.95 \\times 60\\)."],
        answer: "57 kPa",
      },
      practiceSet: [
        { prompt: "Two liquids with pure vapour pressures of 200 mm Hg and 600 mm Hg form an ideal solution with equal mole fractions. Find the total vapour pressure.", answer: "\\(0.5 \\times 200 + 0.5 \\times 600 = 400\\) mm Hg" },
        { prompt: "What shape is the graph of total vapour pressure against mole fraction for a solution that obeys Raoult's law?", answer: "A straight line joining the vapour pressures of the two pure liquids" },
        { prompt: "Why is the vapour richer in the more volatile component?", answer: "That component has the larger pure vapour pressure, so it contributes the larger partial pressure, and \\(y = p/p_{\\text{total}}\\)" },
      ],
      pyqExampleId: "3770e53e-3c0a-4863-94c0-574ca1209a7f",
      traps: [
        {
          title: "Mole fraction in the vapour used in Raoult's law",
          body: "In \\(p_1 = p_1^0 x_1\\), \\(x_1\\) is the mole fraction in the LIQUID. The vapour's mole fraction comes afterwards, from \\(y_1 = p_1/p_{\\text{total}}\\).",
        },
        {
          title: "Symbols left unexplained",
          body: "For the mathematical form, an equation alone may not earn the mark. Say what \\(p_1\\), \\(p_1^0\\) and \\(x_1\\) stand for.",
        },
      ],
    },
  ],
};
