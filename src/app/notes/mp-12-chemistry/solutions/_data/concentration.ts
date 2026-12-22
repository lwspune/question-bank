import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_SO_CONCENTRATION_NOTE: SubtopicNote = {
  subtopicName: "Expressing Concentration of Solutions",
  title: "Molarity, Molality and Mole Fraction of a Solution",
  oneLineDefinition:
    "Concentration tells how much solute a solution holds: molarity counts moles per litre of solution, molality moles per kilogram of solvent, and mole fraction one component's share of all the moles.",
  whyItMatters:
    "6 questions, one or two in every paper from 2023 to 2026. The one-mark parts ask the molarity of pure water (2023), the molarity of a NaOH solution and the definition of molality (2024), and the name of moles per litre (2025). Written questions define mole fraction (2023) and, in 2026, work out a mole fraction from a mass percent and a molality from two masses.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcso-per-litre-per-kg",
      name: "Molarity and molality",
      intuition:
        "Molarity is measured against the volume of the whole solution, and volume grows a little when the solution is warmed. Molality is measured against the mass of the solvent, and mass does not change with temperature. So the two units answer the same question, how much solute, against different yardsticks.",
      definition:
        "- **Molarity (M):** the number of moles of solute dissolved in one litre (one cubic decimetre) of solution. Unit mol L⁻¹, written M.\n" +
        "- **Molality (m):** the number of moles of solute dissolved in one kilogram of SOLVENT. Unit mol kg⁻¹, written m.\n" +
        "- Moles of solute = mass ÷ molar mass. Change mL to L (divide by 1000) and g of solvent to kg before dividing.\n" +
        "- Mass percent, ppm, mole fraction and molality do not depend on temperature. **Molarity does**, because volume changes with temperature.\n" +
        "- Pure water: 1 L weighs 1000 g, which is \\(\\dfrac{1000}{18} = 55.5\\) mol, so the molarity of water is 55.5 M.",
      formula: {
        label: "Molarity and molality",
        latex: "M = \\frac{n_{\\text{solute}}}{V_{\\text{solution}}\\,(\\text{L})}, \\qquad m = \\frac{n_{\\text{solute}}}{\\text{mass of solvent}\\,(\\text{kg})}",
        symbols: [
          { symbol: "\\(n_{\\text{solute}}\\)", meaning: "moles of solute, its mass divided by its molar mass" },
          { symbol: "\\(V_{\\text{solution}}\\)", meaning: "volume of the whole solution in litres" },
        ],
      },
      authoredExample: {
        prompt: "27 g of glucose (molar mass 180 g mol⁻¹) is dissolved in water and the solution is made up to 750 mL. Find its molarity.",
        steps: [
          "Given: mass of glucose = 27 g, molar mass = 180 g mol⁻¹, volume of solution = 750 mL = 0.750 L.",
          "Formula: \\(M = \\dfrac{n_{\\text{solute}}}{V\\,(\\text{L})}\\).",
          "Moles of glucose \\(= \\dfrac{27}{180} = 0.15\\) mol.",
          "\\(M = \\dfrac{0.15\\ \\text{mol}}{0.750\\ \\text{L}} = 0.2\\ \\text{mol L}^{-1}\\).",
        ],
        answer: "0.2 M",
      },
      selfCheckExample: {
        prompt: "14.9 g of KCl (molar mass 74.5 g mol⁻¹) is dissolved in 160 g of water. Find the molality of the solution.",
        steps: [
          "Moles of KCl \\(= \\dfrac{14.9}{74.5} = 0.2\\) mol; mass of water = 0.160 kg.",
          "\\(m = \\dfrac{0.2}{0.160}\\).",
        ],
        answer: "1.25 mol kg⁻¹",
      },
      practiceSet: [
        { prompt: "6.4 g of methanol (molar mass 32 g mol⁻¹) is dissolved in 100 g of water. Find the molality.", answer: "\\(\\dfrac{0.2\\ \\text{mol}}{0.100\\ \\text{kg}} = 2\\ \\text{mol kg}^{-1}\\)" },
        { prompt: "Why does the molarity of a solution change with temperature while its molality does not?", answer: "Molarity uses the volume of the solution, which changes with temperature; molality uses the mass of the solvent, which does not" },
        { prompt: "Write the unit of molality.", answer: "mol kg⁻¹ (written m)" },
      ],
      pyqExampleId: "3403e27e-6045-4bbd-9b04-8a87beabcdb1",
      traps: [
        {
          title: "Dividing by millilitres",
          body: "Molarity is per LITRE. A volume given in mL must be turned into litres first: 300 mL is 0.300 L. Dividing by 300 gives an answer a thousand times too small.",
        },
        {
          title: "Solution in place of solvent",
          body: "Molality is per kilogram of SOLVENT, molarity per litre of SOLUTION. When a definition blank asks 'moles per litre of solution', the word is molarity.",
        },
        {
          title: "Calling pure water 1 M",
          body: "One litre of water is 1000 g, that is 55.5 mol. So the molarity of pure water is 55.5 M, not 1 M.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcso-share-of-moles",
      name: "Mole fraction from moles or from a mass percent",
      intuition:
        "Mole fraction is a head count. Count the moles of every component, then ask what share of the total belongs to one of them. Shares of one whole always add up to 1 and carry no unit.",
      definition:
        "- **Mole fraction** of a component = number of moles of that component ÷ total number of moles of all the components.\n" +
        "- Binary solution of A and B: \\(x_A = \\dfrac{n_A}{n_A + n_B}\\), \\(x_B = \\dfrac{n_B}{n_A + n_B}\\), and \\(x_A + x_B = 1\\). It has no unit.\n" +
        "- **Mass percent** of a component = \\(\\dfrac{\\text{mass of component}}{\\text{total mass of solution}} \\times 100\\). For a mass percent, take 100 g of SOLUTION: the solute's grams equal its percent, the rest is solvent.\n" +
        "- **Steps for full marks:** masses, then moles of each, then the total, then the fraction. Give the second fraction as 1 minus the first.",
      formula: {
        label: "Mole fraction",
        latex: "x_A = \\frac{n_A}{n_A + n_B}, \\qquad x_A + x_B = 1",
      },
      authoredExample: {
        prompt: "A solution of methanol (CH₃OH, molar mass 32 g mol⁻¹) in water is 16% methanol by mass. Find the mole fraction of methanol.",
        steps: [
          "Take 100 g of solution: methanol = 16 g, water = 84 g.",
          "Moles of methanol \\(= \\dfrac{16}{32} = 0.5\\) mol; moles of water \\(= \\dfrac{84}{18} = 4.667\\) mol.",
          "Total moles \\(= 0.5 + 4.667 = 5.167\\) mol.",
          "\\(x_{\\text{methanol}} = \\dfrac{0.5}{5.167} \\approx 0.097\\), and \\(x_{\\text{water}} = 1 - 0.097 = 0.903\\).",
        ],
        answer: "0.097 (water 0.903)",
      },
      selfCheckExample: {
        prompt: "A liquid mixture holds 0.4 mol of acetone and 1.6 mol of chloroform. Find the mole fraction of acetone.",
        steps: ["\\(x_{\\text{acetone}} = \\dfrac{0.4}{0.4 + 1.6}\\)."],
        answer: "0.2",
      },
      practiceSet: [
        { prompt: "In a binary solution the mole fraction of the solvent is 0.65. Find the mole fraction of the solute.", answer: "\\(1 - 0.65 = 0.35\\)" },
        { prompt: "Why does mole fraction have no unit?", answer: "It is moles divided by moles, a pure ratio" },
        { prompt: "Define mass percentage of a component of a solution.", answer: "Mass of the component divided by the total mass of the solution, multiplied by 100" },
      ],
      pyqExampleId: "6772c12a-0ab8-4428-82dc-39937c51dff5",
      traps: [
        {
          title: "Reading the percent against the solvent",
          body: "A 16% by mass solution has 16 g of solute in 100 g of SOLUTION, so the solvent is 84 g, not 100 g.",
        },
        {
          title: "Leaving the solute out of the total",
          body: "The denominator is the moles of ALL the components. Dividing by the solvent's moles alone gives a fraction that is too big.",
        },
        {
          title: "Mole fractions that add to more than 1",
          body: "Check before you move on: the mole fractions of all the components must add up to exactly 1.",
        },
      ],
    },
  ],
};
