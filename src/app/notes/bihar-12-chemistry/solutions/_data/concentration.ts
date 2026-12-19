import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SO_CONCENTRATION_NOTE: SubtopicNote = {
  subtopicName: "Expressing Concentration of Solutions",
  title: "Concentration: Molality, Molarity and Mole Fraction",
  oneLineDefinition:
    "Concentration says how much solute is in a given amount of solution or solvent: molality is moles per kilogram of solvent, molarity is moles per litre of solution, and mole fraction is a share of the total moles.",
  whyItMatters:
    "4 questions: one from 2023, two from 2024 and one from 2026. The MCQs ask the molality of 18 g of glucose in 1000 g of solvent (2023), which unit does not depend on temperature (2024) and the molality of a sugar solution given its total mass (2026). A 2024 short answer asks what mole fraction is.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhcso-molality",
      name: "Molality and molarity",
      intuition:
        "Molarity counts solute per litre of the whole solution, and a litre swells when it is warmed. Molality counts solute per kilogram of the solvent alone, and a kilogram stays a kilogram at any temperature. That is why molality is the unit the colligative formulas use.",
      definition:
        "- **Molarity (M)** = moles of solute ÷ volume of solution in litres. Unit mol L⁻¹.\n" +
        "- **Molality (m)** = moles of solute ÷ mass of SOLVENT in kilograms. Unit mol kg⁻¹.\n" +
        "- Molarity, normality and formality all use a volume, so they change with temperature. **Molality and mole fraction use masses or moles, so they do not.**\n" +
        "- When the mass of the SOLUTION is given, subtract the solute's mass to get the solvent's mass first.",
      formula: {
        label: "Molality",
        latex: "m = \\frac{n_{\\text{solute}}}{\\text{mass of solvent in kg}} = \\frac{w_2 \\times 1000}{M_2 \\times w_1}",
        symbols: [
          { symbol: "\\(w_2, M_2\\)", meaning: "mass and molar mass of the solute" },
          { symbol: "\\(w_1\\)", meaning: "mass of the solvent in grams" },
        ],
      },
      authoredExample: {
        prompt: "9.0 g of glucose (molar mass 180 g mol⁻¹) is present in 259 g of an aqueous solution. Find the molality.",
        steps: [
          "Given: \\(w_2 = 9.0\\) g, \\(M_2 = 180\\) g mol⁻¹, mass of solution = 259 g.",
          "Mass of water = 259 − 9 = 250 g = 0.250 kg.",
          "Moles of glucose = \\(\\dfrac{9.0}{180} = 0.05\\) mol.",
          "\\(m = \\dfrac{0.05}{0.250} = 0.2\\) mol kg⁻¹.",
        ],
        answer: "0.2 mol kg⁻¹",
      },
      selfCheckExample: {
        prompt: "6.0 g of urea (molar mass 60 g mol⁻¹) is dissolved in water to make 500 mL of solution. Find the molarity.",
        steps: ["Moles of urea = \\(\\dfrac{6.0}{60} = 0.1\\) mol.", "\\(M = \\dfrac{0.1}{0.500}\\)."],
        answer: "0.2 mol L⁻¹",
      },
      practiceSet: [
        { prompt: "Name two units of concentration that do not change with temperature.", answer: "Molality and mole fraction" },
        { prompt: "4 g of NaOH (molar mass 40 g mol⁻¹) is dissolved in 500 g of water. Find the molality.", answer: "\\(\\dfrac{0.1}{0.5} = 0.2\\) mol kg⁻¹" },
        { prompt: "Can the molarity be found if only the masses of solute and solvent are given?", answer: "No: molarity needs the volume of the solution (or its density)" },
      ],
      pyqExampleId: "1fcb7e12-cbb4-4fc8-9d17-501ad2a1e30d",
      traps: [
        {
          title: "Dividing by the solution's mass",
          body: "Molality is per kilogram of SOLVENT. If the paper gives the solution's mass, subtract the solute first.",
        },
        {
          title: "Molar and molal mixed up",
          body: "Grams of solute in 1000 g of solvent gives a MOLAL value. Without a volume, a molar value cannot be found, so the 'molar' options are traps.",
        },
        {
          title: "Molarity as temperature-proof",
          body: "Volume expands on warming, so molarity, normality and formality all fall slightly. Only molality and mole fraction stay fixed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcso-mole-fraction",
      name: "Mole fraction",
      intuition:
        "Mole fraction is the share of all the molecules in the mixture that belong to one component. Shares must add up to one whole, and a share has no unit.",
      definition:
        "- **Mole fraction** of a component = its moles ÷ total moles of all components.\n" +
        "- For a binary solution of A and B: \\(x_A = \\dfrac{n_A}{n_A + n_B}\\), \\(x_B = \\dfrac{n_B}{n_A + n_B}\\), and \\(x_A + x_B = 1\\).\n" +
        "- It has **no unit** and does not depend on temperature.",
      formula: {
        label: "Mole fraction",
        latex: "x_A = \\frac{n_A}{n_A + n_B}, \\qquad x_A + x_B = 1",
      },
      authoredExample: {
        prompt: "A solution contains 23 g of ethanol (molar mass 46 g mol⁻¹) and 81 g of water (molar mass 18 g mol⁻¹). Find the mole fraction of each.",
        steps: [
          "Moles of ethanol = \\(\\dfrac{23}{46} = 0.5\\) mol; moles of water = \\(\\dfrac{81}{18} = 4.5\\) mol.",
          "Total = 5.0 mol.",
          "\\(x_{\\text{ethanol}} = \\dfrac{0.5}{5.0} = 0.1\\); \\(x_{\\text{water}} = 1 - 0.1 = 0.9\\).",
        ],
        answer: "0.1 for ethanol, 0.9 for water",
      },
      selfCheckExample: {
        prompt: "In a binary solution the mole fraction of the solute is 0.15. What is the mole fraction of the solvent?",
        steps: ["\\(x_A + x_B = 1\\), so \\(x_A = 1 - 0.15\\)."],
        answer: "0.85",
      },
      practiceSet: [
        { prompt: "What is the unit of mole fraction?", answer: "It has no unit" },
        { prompt: "2 mol of methanol is mixed with 8 mol of water. Find the mole fraction of methanol.", answer: "\\(\\dfrac{2}{10} = 0.2\\)" },
      ],
      pyqExampleId: "2cd0c0e4-ff3d-4c8d-829a-66e37672d6a4",
      traps: [
        {
          title: "Using grams in place of moles",
          body: "Mole fraction is a ratio of MOLES. Convert every mass to moles before dividing.",
        },
        {
          title: "Mole fractions that do not add to 1",
          body: "Check your answer: the mole fractions of all the components of a solution add up to exactly 1.",
        },
      ],
    },
  ],
};
