import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_SO_PRESSURE_NOTE: SubtopicNote = {
  subtopicName: "Vapour Pressure of Liquid Solutions",
  title: "Vapour Pressure of Solutions and Raoult's Law",
  oneLineDefinition:
    "Raoult's law says the vapour pressure of each component of a solution is its pure vapour pressure times its mole fraction, so a non-volatile solute lowers the vapour pressure of the solvent.",
  whyItMatters:
    "1 question, a 3-mark numerical from 2023: the vapour pressure of benzene falls when a solid is dissolved in it, and you find the solid's molar mass. The same law sits behind the true or false on ideal solutions and every colligative property, so learn both of its forms here.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcso-two-volatile-liquids",
      name: "Raoult's law for two volatile liquids",
      intuition:
        "When both liquids can evaporate, each one sends molecules into the vapour in proportion to its share of the liquid. Half the molecules means half its own vapour pressure. The two partial pressures then simply add.",
      definition:
        "- **Raoult's law:** for a solution of volatile liquids, the partial vapour pressure of each component is directly proportional to its mole fraction in the solution.\n" +
        "- \\(p_1 = p_1^{\\circ}x_1\\) and \\(p_2 = p_2^{\\circ}x_2\\), where \\(p^{\\circ}\\) is the vapour pressure of the pure component.\n" +
        "- **Dalton's law** gives the total: \\(p_{\\text{total}} = p_1 + p_2 = p_1^{\\circ} + (p_2^{\\circ} - p_1^{\\circ})x_2\\), a straight line against \\(x_2\\).\n" +
        "- The vapour is richer in the more volatile component: its mole fraction in the vapour is \\(y_1 = \\dfrac{p_1}{p_{\\text{total}}}\\).",
      formula: {
        label: "Raoult's law with Dalton's law",
        latex: "p_{\\text{total}} = p_1^{\\circ}x_1 + p_2^{\\circ}x_2",
        symbols: [
          { symbol: "\\(p_1^{\\circ}, p_2^{\\circ}\\)", meaning: "vapour pressures of the pure liquids" },
          { symbol: "\\(x_1, x_2\\)", meaning: "mole fractions of the two liquids in the solution" },
        ],
      },
      authoredExample: {
        prompt: "Pure liquid A has a vapour pressure of 96 kPa and pure liquid B 36 kPa at the same temperature. Find the total vapour pressure of their ideal solution with \\(x_A = 0.25\\), and the mole fraction of A in the vapour.",
        steps: [
          "Given: \\(p_A^{\\circ} = 96\\) kPa, \\(p_B^{\\circ} = 36\\) kPa, \\(x_A = 0.25\\), so \\(x_B = 0.75\\).",
          "\\(p_A = 96 \\times 0.25 = 24\\) kPa; \\(p_B = 36 \\times 0.75 = 27\\) kPa.",
          "\\(p_{\\text{total}} = 24 + 27 = 51\\) kPa.",
          "\\(y_A = \\dfrac{24}{51} \\approx 0.47\\), more than its 0.25 in the liquid, because A is the more volatile liquid.",
        ],
        answer: "51 kPa; A's mole fraction in the vapour ≈ 0.47",
      },
      selfCheckExample: {
        prompt: "Two liquids with pure vapour pressures of 60 mm Hg and 20 mm Hg form an ideal solution with equal mole fractions. Find the total vapour pressure.",
        steps: ["\\(p = 60 \\times 0.5 + 20 \\times 0.5\\)."],
        answer: "40 mm Hg",
      },
      practiceSet: [
        { prompt: "State Raoult's law for a solution of two volatile liquids.", answer: "The partial vapour pressure of each component is directly proportional to its mole fraction in the solution" },
        { prompt: "Pure toluene has a vapour pressure of 40 kPa. Find its partial vapour pressure in an ideal solution where its mole fraction is 0.6.", answer: "\\(40 \\times 0.6 = 24\\) kPa" },
      ],
      traps: [
        {
          title: "Liquid and vapour mole fractions mixed",
          body: "In \\(p_1 = p_1^{\\circ}x_1\\), \\(x_1\\) is the mole fraction in the LIQUID. The vapour has a different composition, richer in the more volatile liquid.",
        },
        {
          title: "Adding the pure vapour pressures",
          body: "The total is NOT \\(p_1^{\\circ} + p_2^{\\circ}\\). Each pure value is first multiplied by its mole fraction.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcso-nonvolatile-lowering",
      name: "A non-volatile solute lowers the vapour pressure",
      intuition:
        "Molecules of a non-volatile solute take up part of the liquid's surface but never escape. Fewer solvent molecules sit at the surface, fewer leave each second, and the vapour pressure falls. The fall depends only on how many solute particles there are.",
      definition:
        "- With a non-volatile solute, only the solvent makes vapour: \\(p_1 = x_1 p_1^{\\circ}\\).\n" +
        "- Since \\(x_1 = 1 - x_2\\), the **relative lowering of vapour pressure** equals the mole fraction of the solute: \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = x_2\\).\n" +
        "- For a dilute solution \\(x_2 \\approx \\dfrac{n_2}{n_1} = \\dfrac{w_2 M_1}{M_2 w_1}\\), which gives the molar mass of the solute.\n" +
        "- **Board numerical layout:** write the relative-lowering formula, put in the values, cancel, and end with g mol⁻¹.",
      formula: {
        label: "Molar mass from lowering of vapour pressure",
        latex: "\\frac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = \\frac{w_2 \\times M_1}{M_2 \\times w_1}",
        symbols: [
          { symbol: "\\(p_1^{\\circ}, p_1\\)", meaning: "vapour pressure of the pure solvent and of the solution" },
          { symbol: "\\(w_1, M_1\\)", meaning: "mass and molar mass of the solvent" },
          { symbol: "\\(w_2, M_2\\)", meaning: "mass and molar mass of the solute" },
        ],
      },
      authoredExample: {
        prompt: "At a certain temperature the vapour pressure of pure water is 30.00 mm Hg. When 9.0 g of a non-volatile solute is dissolved in 90 g of water, it falls to 29.40 mm Hg. Find the molar mass of the solute.",
        steps: [
          "Given: \\(p_1^{\\circ} = 30.00\\) mm Hg, \\(p_1 = 29.40\\) mm Hg, \\(w_2 = 9.0\\) g, \\(w_1 = 90\\) g, \\(M_1 = 18\\) g mol⁻¹.",
          "Formula: \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = \\dfrac{w_2 M_1}{M_2 w_1}\\).",
          "Relative lowering \\(= \\dfrac{30.00 - 29.40}{30.00} = \\dfrac{0.60}{30.00} = 0.02\\).",
          "\\(0.02 = \\dfrac{9.0 \\times 18}{M_2 \\times 90}\\), so \\(M_2 = \\dfrac{9.0 \\times 18}{0.02 \\times 90} = \\dfrac{162}{1.8}\\).",
          "\\(M_2 = 90\\ \\text{g mol}^{-1}\\).",
        ],
        answer: "90 g mol⁻¹",
      },
      selfCheckExample: {
        prompt: "3.0 g of a non-volatile solute dissolved in 54 g of water gives a relative lowering of vapour pressure of 0.01. Find the molar mass of the solute.",
        steps: ["\\(M_2 = \\dfrac{w_2 M_1}{w_1 \\times 0.01} = \\dfrac{3.0 \\times 18}{54 \\times 0.01}\\)."],
        answer: "100 g mol⁻¹",
      },
      practiceSet: [
        { prompt: "State Raoult's law for a solution of a non-volatile solute.", answer: "The vapour pressure of the solution equals the mole fraction of the solvent times the vapour pressure of the pure solvent" },
        { prompt: "Why does dissolving a non-volatile solute lower the vapour pressure of a solvent?", answer: "Solute particles occupy part of the surface, so fewer solvent molecules escape into the vapour" },
        { prompt: "Pure water has a vapour pressure of 25.0 mm Hg. Find the vapour pressure of a solution in which the mole fraction of a non-volatile solute is 0.04.", answer: "\\(25.0 \\times 0.96 = 24.0\\) mm Hg" },
      ],
      pyqExampleId: "4111f2fd-c11a-4c48-978a-c8691850efdc",
      traps: [
        {
          title: "Solvent and solute masses swapped",
          body: "In \\(\\dfrac{w_2 M_1}{M_2 w_1}\\), subscript 1 is the SOLVENT and 2 the SOLUTE. Put the solvent's molar mass on top with the solute's mass.",
        },
        {
          title: "Relative lowering equal to the solvent's share",
          body: "The relative lowering equals the mole fraction of the SOLUTE, \\(x_2\\), not of the solvent.",
        },
        {
          title: "A bare number for the molar mass",
          body: "End the answer with its unit, g mol⁻¹. A molar mass written without a unit loses the last step's mark.",
        },
      ],
    },
  ],
};
