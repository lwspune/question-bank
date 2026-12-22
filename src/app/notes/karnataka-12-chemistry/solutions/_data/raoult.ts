import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_SO_RAOULT_NOTE: SubtopicNote = {
  subtopicName: "Vapour Pressure of Liquid Solutions",
  title: "Raoult's Law for a Mixture of Two Volatile Liquids",
  oneLineDefinition:
    "Raoult's law says that in a solution of volatile liquids the partial vapour pressure of each component equals its pure vapour pressure times its mole fraction, and Dalton's law adds the parts to give the total.",
  whyItMatters:
    "1 question, a 2025 3-mark problem: from the vapour pressures of two pure liquids and the total vapour pressure of their mixture, find the composition of the liquid. Write Raoult's law with Dalton's law in one line, put x and 1 minus x, and solve.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacso-volatile-pair",
      name: "Partial pressures, total pressure and the vapour's make-up",
      intuition:
        "When both liquids can evaporate, each sends molecules into the vapour in proportion to its share of the liquid. A liquid that is a quarter of the mixture gives a quarter of its own pure vapour pressure. The two contributions simply add.",
      definition:
        "- **Raoult's law:** for a solution of volatile liquids, the partial vapour pressure of each component of the solution is directly proportional to its mole fraction present in the solution.\n" +
        "- \\(p_1 = p_1^{\\circ}x_1\\) and \\(p_2 = p_2^{\\circ}x_2\\), where \\(p^{\\circ}\\) is the vapour pressure of the pure component at the same temperature.\n" +
        "- **Dalton's law of partial pressures:** \\(p_{\\text{total}} = p_1 + p_2 = p_1^{\\circ} + (p_2^{\\circ} - p_1^{\\circ})x_2\\). Plotted against \\(x_2\\) this is a straight line.\n" +
        "- **Vapour composition:** \\(y_1 = \\dfrac{p_1}{p_{\\text{total}}}\\). The vapour is richer in the more volatile component.\n" +
        "- **To find a liquid's composition from the total:** write \\(p_{\\text{total}} = p_A^{\\circ}x_A + p_B^{\\circ}(1 - x_A)\\) and solve the one equation for \\(x_A\\).",
      formula: {
        label: "Raoult's law with Dalton's law",
        latex: "p_{\\text{total}} = p_1^{\\circ}x_1 + p_2^{\\circ}x_2, \\qquad y_1 = \\frac{p_1}{p_{\\text{total}}}",
        symbols: [
          { symbol: "\\(p_1^{\\circ}, p_2^{\\circ}\\)", meaning: "vapour pressures of the pure liquids" },
          { symbol: "\\(x_1, x_2\\)", meaning: "mole fractions in the liquid" },
          { symbol: "\\(y_1\\)", meaning: "mole fraction of component 1 in the vapour" },
        ],
      },
      authoredExample: {
        prompt: "At one temperature, pure liquid P has a vapour pressure of 120 kPa and pure liquid Q 40 kPa. They form an ideal solution in which the mole fraction of P is 0.625. Find the total vapour pressure and the mole fraction of P in the vapour.",
        steps: [
          "Given: \\(p_P^{\\circ} = 120\\) kPa, \\(p_Q^{\\circ} = 40\\) kPa, \\(x_P = 0.625\\), so \\(x_Q = 0.375\\).",
          "Raoult's law: \\(p_P = 120 \\times 0.625 = 75\\) kPa; \\(p_Q = 40 \\times 0.375 = 15\\) kPa.",
          "Dalton's law: \\(p_{\\text{total}} = 75 + 15 = 90\\) kPa.",
          "\\(y_P = \\dfrac{75}{90} = 0.833\\): the vapour is richer in P, the more volatile liquid.",
        ],
        answer: "90 kPa; mole fraction of P in the vapour 0.833",
      },
      selfCheckExample: {
        prompt: "For an ideal solution of A and B, the total vapour pressure in kPa is \\(p_{\\text{total}} = 30 + 50x_B\\). Find the vapour pressures of pure A and pure B.",
        steps: [
          "At \\(x_B = 0\\) (pure A): \\(p = 30\\) kPa.",
          "At \\(x_B = 1\\) (pure B): \\(p = 30 + 50\\).",
        ],
        answer: "Pure A 30 kPa, pure B 80 kPa",
      },
      practiceSet: [
        { prompt: "State Raoult's law for a solution of two volatile liquids.", answer: "The partial vapour pressure of each component is directly proportional to its mole fraction in the solution" },
        { prompt: "Pure benzene has a vapour pressure of 60 kPa at a temperature. Find its partial vapour pressure in an ideal solution where its mole fraction is 0.35.", answer: "\\(60 \\times 0.35 = 21\\) kPa" },
        { prompt: "In the vapour above an ideal solution of two liquids, which component is present in the larger share?", answer: "The more volatile one, the liquid with the higher pure vapour pressure" },
      ],
      pyqExampleId: "49a8aa68-f020-40d9-9c89-b3b1460e724a",
      traps: [
        {
          title: "Adding the two pure vapour pressures",
          body: "The total is NOT \\(p_A^{\\circ} + p_B^{\\circ}\\). Each pure value is multiplied by its own mole fraction first.",
        },
        {
          title: "Liquid and vapour fractions mixed up",
          body: "The x in Raoult's law is the mole fraction in the LIQUID. The vapour's fraction y comes only after, from the partial pressure divided by the total.",
        },
        {
          title: "Leaving out the second component",
          body: "Asked 'the composition of the liquid', give both mole fractions. After solving for one, write the other as 1 minus it.",
        },
      ],
    },
  ],
};
