import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SO_CONCENTRATION_NOTE: SubtopicNote = {
  subtopicName: "Expressing Concentration of Solutions",
  title: "Volume Percentage, Molarity and Molality of a Solution",
  oneLineDefinition:
    "Concentration tells how much solute is present in a given amount of solution or solvent: as a percentage by mass or volume, as moles per litre of solution (molarity) or as moles per kilogram of solvent (molality).",
  whyItMatters:
    "4 questions. The molarity of an NaOH solution was a Section B numerical in both 2025 and 2026, the definition of molality was a 2025 one-line answer, and 2023 asked the volume of water in an ethylene glycol coolant given as a volume percentage.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcso-volume-percent",
      name: "Mass percentage and volume percentage",
      intuition:
        "A percentage always answers 'how much solute in every 100 parts of solution'. For a liquid in a liquid it is easier to measure volumes, so the parts are millilitres; for a solid it is grams.",
      definition:
        "- **Mass percentage (w/w):** mass of the component divided by the total mass of the solution, times 100.\n" +
        "- **Volume percentage (V/V):** volume of the component divided by the total volume of the solution, times 100. It is used for solutions of a liquid in a liquid.\n" +
        "- A 35% (V/V) ethylene glycol solution is the antifreeze used in car engines: it lowers the freezing point of water to 255.0 K.\n" +
        "- **Mass by volume percentage (w/V):** grams of solute in 100 mL of solution, common in medicine and pharmacy.\n" +
        "- **Parts per million (ppm):** used when the solute is present in trace amounts, such as dissolved gases or pollutants.\n" +
        "- Mass percentage, ppm, mole fraction and molality do not change with temperature, because masses do not; molarity does.",
      formula: {
        label: "Volume percentage",
        latex: "\\text{Volume \\%} = \\frac{\\text{volume of the component}}{\\text{total volume of the solution}} \\times 100",
      },
      authoredExample: {
        prompt: "25 mL of ethanol is mixed with water and the solution is made up to 125 mL. Find the volume percentage of ethanol.",
        steps: [
          "Given: volume of ethanol = 25 mL, total volume of solution = 125 mL.",
          "Formula: volume % \\(= \\dfrac{\\text{volume of ethanol}}{\\text{volume of solution}} \\times 100\\).",
          "Substitution: \\(\\dfrac{25}{125} \\times 100 = 20\\).",
        ],
        answer: "20% (V/V) ethanol",
      },
      selfCheckExample: {
        prompt: "12 g of urea is dissolved in 88 g of water. Find the mass percentage of urea.",
        steps: ["Mass of solution \\(= 12 + 88 = 100\\) g, so mass % \\(= \\dfrac{12}{100} \\times 100\\)."],
        answer: "12% urea by mass",
      },
      practiceSet: [
        { prompt: "How much acetone is present in 300 mL of a 25% (V/V) solution of acetone in water?", answer: "\\(\\dfrac{25}{100} \\times 300 = 75\\) mL of acetone" },
        { prompt: "Which percentage is used in medicine and pharmacy, and what does it mean?", answer: "Mass by volume percentage: the grams of solute in 100 mL of solution" },
        { prompt: "Name two ways of expressing concentration that do not change with temperature.", answer: "Any two of mass percentage, ppm, mole fraction and molality" },
      ],
      pyqExampleId: "4431f199-cf7a-4726-a590-cb4bd113a890",
      traps: [
        {
          title: "Dividing by the volume of water",
          body: "A volume percentage is taken over the volume of the whole SOLUTION, not over the water alone. 20 mL of ethanol made up to 100 mL of solution is 20%, not 25%.",
        },
        {
          title: "Leaving out (V/V) or (w/w)",
          body: "Write which percentage you mean. '20%' alone does not say whether it is by mass or by volume, and the two are different numbers for the same solution.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcso-molarity-litre",
      name: "Molarity: moles of solute in one litre of solution",
      intuition:
        "Molarity is a count per bottle: how many moles of solute sit in each litre of the finished solution. Because a liquid swells a little when warmed, the same solution has a slightly lower molarity on a hot day.",
      definition:
        "- **Molarity (M):** the number of moles of solute dissolved in one litre (1 dm³) of solution.\n" +
        "- Moles of solute \\(= \\dfrac{\\text{mass in grams}}{\\text{molar mass}}\\); for NaOH the molar mass is 23 + 16 + 1 = 40 g mol⁻¹.\n" +
        "- Volume must be in LITRES: divide millilitres by 1000.\n" +
        "- Unit: mol L⁻¹, written M. A 0.1 M solution holds 0.1 mol of solute in each litre.\n" +
        "- Molarity depends on temperature because the volume of a solution changes with temperature.",
      formula: {
        label: "Molarity",
        latex: "M = \\frac{\\text{moles of solute}}{\\text{volume of solution in L}} = \\frac{w_2}{M_2 \\times V}",
        symbols: [
          { symbol: "\\(w_2\\)", meaning: "mass of solute in grams" },
          { symbol: "\\(M_2\\)", meaning: "molar mass of the solute" },
          { symbol: "\\(V\\)", meaning: "volume of the solution in litres" },
        ],
      },
      authoredExample: {
        prompt: "What mass of KOH (molar mass 56 g mol⁻¹) is needed to make 400 mL of a 0.25 M solution?",
        steps: [
          "Given: \\(M = 0.25\\) mol L⁻¹, \\(V = 400\\) mL \\(= 0.400\\) L, molar mass of KOH = 56 g mol⁻¹.",
          "Moles needed \\(= M \\times V = 0.25 \\times 0.400 = 0.1\\) mol.",
          "Mass \\(= 0.1\\ \\text{mol} \\times 56\\ \\text{g mol}^{-1} = 5.6\\) g.",
        ],
        answer: "5.6 g of KOH",
      },
      selfCheckExample: {
        prompt: "What volume of a 0.25 M HCl solution contains 0.05 mol of HCl?",
        steps: ["\\(V = \\dfrac{\\text{moles}}{M} = \\dfrac{0.05}{0.25} = 0.2\\) L."],
        answer: "0.2 L, that is 200 mL",
      },
      practiceSet: [
        { prompt: "How many moles of NaCl are present in 150 mL of a 0.4 M NaCl solution?", answer: "\\(0.4 \\times 0.150 = 0.06\\) mol" },
        { prompt: "Define molarity and give its unit.", answer: "The number of moles of solute in one litre of solution; unit mol L⁻¹ (M)" },
        { prompt: "Why does the molarity of a solution fall slightly when it is warmed?", answer: "The volume of the solution increases on warming while the moles of solute stay the same" },
      ],
      pyqExampleId: "2f2f8e41-0dd1-4bf9-b14c-8ddf2a67aa7f",
      traps: [
        {
          title: "Millilitres in the formula",
          body: "Molarity is per LITRE. Putting 250 for 250 mL gives an answer a thousand times too small; use 0.250 L.",
        },
        {
          title: "The volume of the solvent",
          body: "Molarity uses the volume of the SOLUTION, the final volume after the solute has dissolved, not the volume of water you started with.",
        },
        {
          title: "No unit at the end",
          body: "End the numerical with mol L⁻¹ or M. A bare number loses the last step mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcso-molality-kilogram",
      name: "Molality and mole fraction",
      intuition:
        "Molality counts the solute against the SOLVENT on a balance, not against the solution in a flask. A kilogram stays a kilogram when it is warmed, so molality does not change with temperature.",
      definition:
        "- **Molality (m):** the number of moles of solute per kilogram (kg) of the solvent.\n" +
        "- Unit: mol kg⁻¹. A 1 molal solution has one mole of solute in 1 kg of solvent.\n" +
        "- With the mass of solvent \\(w_1\\) in grams, \\(m = \\dfrac{1000\\,w_2}{M_2\\,w_1}\\).\n" +
        "- **Mole fraction (x):** moles of a component divided by the total moles of all components; for two components \\(x_1 + x_2 = 1\\). It has no unit.\n" +
        "- **For the one-mark definition:** say 'per kilogram of SOLVENT' and give the unit.",
      formula: {
        label: "Molality",
        latex: "m = \\frac{\\text{moles of solute}}{\\text{mass of solvent in kg}} = \\frac{1000 \\times w_2}{M_2 \\times w_1}",
        symbols: [
          { symbol: "\\(w_1\\)", meaning: "mass of the solvent in grams" },
          { symbol: "\\(w_2, M_2\\)", meaning: "mass and molar mass of the solute" },
        ],
      },
      authoredExample: {
        prompt: "9.0 g of glucose (molar mass 180 g mol⁻¹) is dissolved in 250 g of water. Find the molality of the solution.",
        steps: [
          "Given: \\(w_2 = 9.0\\) g, \\(M_2 = 180\\) g mol⁻¹, \\(w_1 = 250\\) g \\(= 0.250\\) kg.",
          "Moles of glucose \\(= \\dfrac{9.0}{180} = 0.05\\) mol.",
          "\\(m = \\dfrac{0.05\\ \\text{mol}}{0.250\\ \\text{kg}} = 0.2\\) mol kg⁻¹.",
        ],
        answer: "0.2 mol kg⁻¹ (0.2 m)",
      },
      selfCheckExample: {
        prompt: "3.0 g of urea (molar mass 60 g mol⁻¹) is dissolved in 125 g of water. Find the molality.",
        steps: ["Moles \\(= \\dfrac{3.0}{60} = 0.05\\); \\(m = \\dfrac{0.05}{0.125}\\)."],
        answer: "0.4 mol kg⁻¹",
      },
      practiceSet: [
        { prompt: "A solution has 1 mol of solute and 9 mol of solvent. Find the mole fraction of the solute.", answer: "\\(x_2 = \\dfrac{1}{1 + 9} = 0.1\\)" },
        { prompt: "Write the unit of molality.", answer: "mol kg⁻¹" },
        { prompt: "Which of molarity and molality stays the same when a solution is heated, and why?", answer: "Molality, because it is built on the mass of the solvent, and mass does not change with temperature" },
      ],
      pyqExampleId: "f715f665-636a-4876-a70d-f1c3ef32b3f2",
      traps: [
        {
          title: "Per kilogram of solution",
          body: "Molality is per kilogram of SOLVENT. Dividing by the mass of the whole solution gives a wrong value and a definition that loses its mark.",
        },
        {
          title: "Molality and molarity mixed up",
          body: "Small m (molality) is per kg of solvent; capital M (molarity) is per litre of solution. Write the full word in a definition so the examiner cannot misread it.",
        },
      ],
    },
  ],
};
