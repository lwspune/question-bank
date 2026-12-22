import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_SO_CONCENTRATION_NOTE: SubtopicNote = {
  subtopicName: "Expressing Concentration of Solutions",
  title: "Concentration Units: Percentages, Molarity, Molality and Mole Fraction",
  oneLineDefinition:
    "Concentration says how much solute a solution holds; it can be a percentage by mass or volume, parts per million, molarity (per litre of solution), molality (per kilogram of solvent) or mole fraction.",
  whyItMatters:
    "5 questions, in every year from 2024 to 2026. The fill in the blanks asked the name for moles of solute per kilogram of solvent (2024) and the unit used in medicine and pharmacy (2026); a 2026 MCQ asked what a mole fraction of 0.5 says about the moles. The 2025 2-mark question asked which of molarity, molality and mole fraction depends on temperature, and a 2024 problem worked out a mole fraction from a mass percent.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacso-percent-ppm",
      name: "Mass percent, volume percent, mass by volume percent and ppm",
      intuition:
        "A nurse reads a drip bag in grams per 100 mL, a chemist weighs both parts, and a water inspector counts tiny traces in parts per million. Each is the same idea, a part out of a whole, measured with the yardstick that suits the job.",
      definition:
        "- **Mass percentage (w/w):** mass of the component ÷ total mass of the solution × 100.\n" +
        "- **Volume percentage (V/V):** volume of the component ÷ total volume of the solution × 100. Used for liquids in liquids.\n" +
        "- **Mass by volume percentage (w/V):** the mass of solute in grams dissolved in 100 mL of the solution. **This is the unit commonly used in medicine and pharmacy.**\n" +
        "- **Parts per million (ppm):** number of parts of the component ÷ total parts of all components × 10⁶. Used when the solute is present only in trace amounts, such as fluoride in water or pollutants in air.",
      formula: {
        label: "Mass by volume percentage",
        latex: "\\text{w/V \\%} = \\frac{\\text{mass of solute (g)}}{\\text{volume of solution (mL)}} \\times 100",
      },
      authoredExample: {
        prompt: "4.5 g of sodium chloride is dissolved in water and the solution is made up to 500 mL. Find its mass by volume percentage.",
        steps: [
          "Given: mass of NaCl = 4.5 g, volume of solution = 500 mL.",
          "Formula: \\(\\text{w/V \\%} = \\dfrac{\\text{mass of solute}}{\\text{volume of solution}} \\times 100\\).",
          "\\(\\text{w/V \\%} = \\dfrac{4.5}{500} \\times 100 = 0.9\\).",
          "This 0.9% (w/V) salt solution is the normal saline that is safe to inject into a vein.",
        ],
        answer: "0.9% (w/V)",
      },
      selfCheckExample: {
        prompt: "A 500 g sample of water holds 0.002 g of a dissolved pollutant. Express its concentration in ppm.",
        steps: ["\\(\\text{ppm} = \\dfrac{0.002}{500} \\times 10^{6}\\)."],
        answer: "4 ppm",
      },
      practiceSet: [
        { prompt: "15 g of glucose is dissolved to make 250 mL of solution. Find its mass by volume percentage.", answer: "\\(\\dfrac{15}{250} \\times 100 = 6\\%\\) (w/V)" },
        { prompt: "Which way of expressing concentration suits a trace of fluoride ions in drinking water?", answer: "Parts per million (ppm)" },
        { prompt: "Define volume percentage.", answer: "The volume of a component divided by the total volume of the solution, multiplied by 100" },
      ],
      pyqExampleId: "57e77263-f5a1-4a70-a265-fc4977f8e146",
      traps: [
        {
          title: "Mass percent in the pharmacy blank",
          body: "Mass percent and mass by volume percent look alike in a list of words. The one the book names for medicine and pharmacy is MASS BY VOLUME percentage, grams per 100 mL of solution.",
        },
        {
          title: "Grams per 100 mL of solvent",
          body: "w/V is measured against 100 mL of the SOLUTION, not 100 mL of water added. Make the solution up to the volume, then divide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacso-molar-molal",
      name: "Molarity, molality and which one changes with temperature",
      intuition:
        "Warm a flask of solution and it swells a little: the same moles now sit in a bigger volume, so the molarity drops. The mass of solvent does not swell, so molality, mole fraction and mass percent stay exactly where they were.",
      definition:
        "- **Molarity (M):** number of moles of solute dissolved in one litre of SOLUTION. Unit mol L⁻¹.\n" +
        "- **Molality (m):** number of moles of solute per kilogram of SOLVENT. Unit mol kg⁻¹.\n" +
        "- Moles = mass ÷ molar mass. Turn mL into L and g of solvent into kg before dividing.\n" +
        "- **Temperature:** mass %, ppm, mole fraction and molality do not depend on temperature. Molarity does, because volume depends on temperature and mass does not.\n" +
        "- **A 2-mark 'which one and why' answer:** name molarity, then give the reason in one line: it uses the volume of the solution, which expands or contracts with temperature.",
      formula: {
        label: "Molarity and molality",
        latex: "M = \\frac{\\text{moles of solute}}{\\text{volume of solution in L}}, \\qquad m = \\frac{\\text{moles of solute}}{\\text{mass of solvent in kg}}",
      },
      authoredExample: {
        prompt: "4.0 g of sodium hydroxide (molar mass 40 g mol⁻¹) is dissolved in water to make 250 mL of solution. Find the molarity.",
        steps: [
          "Given: mass of NaOH = 4.0 g, molar mass = 40 g mol⁻¹, volume = 250 mL = 0.250 L.",
          "Formula: \\(M = \\dfrac{\\text{moles of solute}}{V\\ (\\text{L})}\\).",
          "Moles of NaOH \\(= \\dfrac{4.0}{40} = 0.1\\) mol.",
          "\\(M = \\dfrac{0.1\\ \\text{mol}}{0.250\\ \\text{L}} = 0.4\\ \\text{mol L}^{-1}\\).",
        ],
        answer: "0.4 M",
      },
      selfCheckExample: {
        prompt: "9.0 g of glucose (molar mass 180 g mol⁻¹) is dissolved in 250 g of water. Find the molality.",
        steps: [
          "Moles of glucose \\(= \\dfrac{9.0}{180} = 0.05\\) mol; mass of water = 0.250 kg.",
          "\\(m = \\dfrac{0.05}{0.250}\\).",
        ],
        answer: "0.2 mol kg⁻¹",
      },
      practiceSet: [
        { prompt: "Write the unit of molality.", answer: "mol kg⁻¹" },
        { prompt: "A solution is heated from 20 °C to 40 °C. Does its mole fraction of solute change?", answer: "No. Mole fraction depends only on moles, which heating does not change" },
        { prompt: "Name the concentration term defined per litre of solution.", answer: "Molarity" },
      ],
      pyqExampleId: "f88c92c1-cda4-4d33-bd24-526b5c2aa278",
      traps: [
        {
          title: "Molality and molarity in the blank",
          body: "'Per kilogram of solvent' is MOLALITY; 'per litre of solution' is MOLARITY. The two words differ by one letter, so read the denominator before you choose.",
        },
        {
          title: "A reason that leaves out volume",
          body: "Writing 'molarity changes with temperature' alone earns half the marks. The reason is that volume expands with heat while mass does not; say it.",
        },
        {
          title: "Dividing by millilitres",
          body: "250 mL must be written as 0.250 L. Dividing moles by 250 gives an answer a thousand times too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacso-mole-share",
      name: "Mole fraction of each component",
      intuition:
        "Mole fraction is a share of a head count. Count the moles of everything present, then ask what part of that total one component owns. The shares of all the components fill the whole, so they add up to 1.",
      definition:
        "- **Mole fraction** of a component = its number of moles ÷ total number of moles of all the components.\n" +
        "- For A and B: \\(x_A = \\dfrac{n_A}{n_A + n_B}\\), \\(x_B = \\dfrac{n_B}{n_A + n_B}\\), and \\(x_A + x_B = 1\\). It has no unit.\n" +
        "- A mole fraction of 0.5 in a binary solution means the two components have equal numbers of moles.\n" +
        "- **From a mass percent:** take 100 g of solution. The solute's grams equal its percent; the rest is the other component. Change both to moles, add, divide.",
      formula: {
        label: "Mole fraction in a binary solution",
        latex: "x_A = \\frac{n_A}{n_A + n_B}, \\qquad x_A + x_B = 1",
      },
      authoredExample: {
        prompt: "A solution of acetone (molar mass 58 g mol⁻¹) in toluene (molar mass 92 g mol⁻¹) is 29% acetone by mass. Find the mole fraction of acetone.",
        steps: [
          "Take 100 g of solution: acetone = 29 g, toluene = 71 g.",
          "Moles of acetone \\(= \\dfrac{29}{58} = 0.500\\) mol; moles of toluene \\(= \\dfrac{71}{92} = 0.772\\) mol.",
          "Total moles \\(= 0.500 + 0.772 = 1.272\\) mol.",
          "\\(x_{\\text{acetone}} = \\dfrac{0.500}{1.272} = 0.393\\); \\(x_{\\text{toluene}} = 1 - 0.393 = 0.607\\).",
        ],
        answer: "0.393 (toluene 0.607)",
      },
      selfCheckExample: {
        prompt: "A liquid mixture contains 0.75 mol of methanol and 1.75 mol of water. Find the mole fraction of methanol.",
        steps: ["\\(x = \\dfrac{0.75}{0.75 + 1.75} = \\dfrac{0.75}{2.5}\\)."],
        answer: "0.3",
      },
      practiceSet: [
        { prompt: "The mole fraction of the solvent in a binary solution is 0.82. Find the mole fraction of the solute.", answer: "\\(1 - 0.82 = 0.18\\)" },
        { prompt: "Why does a mole fraction carry no unit?", answer: "It is moles divided by moles, a pure ratio" },
        { prompt: "In a binary solution of P and Q, the mole fraction of P is 0.25. Are there more moles of P or of Q?", answer: "Of Q: its mole fraction is 0.75, three times that of P" },
      ],
      pyqExampleId: "201dd7cd-81d4-4daf-8819-0b64d3a22804",
      traps: [
        {
          title: "Taking 100 g of the other liquid",
          body: "A 29% by mass solution has 29 g of solute in 100 g of SOLUTION, so the other component is 71 g, not 100 g.",
        },
        {
          title: "Dividing by one component's moles",
          body: "The denominator is the TOTAL moles of every component. Dividing by the other component's moles alone gives a ratio, not a mole fraction.",
        },
        {
          title: "Stopping at the first fraction",
          body: "When a problem asks the composition, give both mole fractions; the second is 1 minus the first, a quick line that carries a mark.",
        },
      ],
    },
  ],
};
