import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CH_MOLES_NOTE: SubtopicNote = {
  subtopicName: "Moles, Solutions and Gases",
  title: "Moles, Solutions and Gases",
  oneLineDefinition:
    "Moles from mass, mole fraction, the most molecules in a sample, diluting to a normality, percentage of carbon, Graham's law, the gas constant and the units of a van der Waals constant.",
  whyItMatters:
    "Nine questions in the bank, six of them sums on moles and percentage composition. Every one starts with mass ÷ molar mass.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscschmo-moles",
      name: "Moles, mole fraction and composition",
      intuition: "A mole is a fixed count of particles, so turning every mass into moles puts substances on the same footing.",
      definition:
        "- Moles \\(n = \\frac{\\text{mass}}{M}\\). More moles means **more molecules**.\n" +
        "- **Mole fraction** of A: \\(x_A = \\frac{n_A}{n_A + n_B}\\).\n" +
        "- **Normality** = molarity × basicity; \\(\\mathrm{H_2SO_4}\\) is dibasic, so 1.5 M = **3 N**. Dilution: \\(N_1V_1 = N_2V_2\\).\n" +
        "- Percentage of carbon = \\(\\frac{\\text{mass of C}}{M} \\times 100\\).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["32 g methane with 192 g oxygen: mole fraction of methane", "0.25"], pyqExampleId: "84aa0cd6-3ab7-4a47-8f15-fb2965fec302" },
          { cells: ["180 g acetic acid with 180 g water: mole fraction of acid", "0.23"], pyqExampleId: "0969438b-b31e-4ccc-8c3b-c19fd662147e" },
          { cells: ["Most molecules: 250 g \\(\\mathrm{I_2}\\), 22 g \\(\\mathrm{CO_2}\\), 45 g water, 10 g \\(\\mathrm{H_2}\\)", "10 g of hydrogen"], pyqExampleId: "39aafb24-58f6-4a16-b2ca-ddb0485234dd" },
          { cells: ["1.0 N \\(\\mathrm{H_2SO_4}\\) from 10 dm³ of 1.5 M", "Add 20 dm³ of water"], pyqExampleId: "605b23aa-73d0-45ca-8e92-542245ecdae4" },
          { cells: ["Percentage of carbon in glucose", "40%"], pyqExampleId: "3aa07cd6-5b3c-4894-a7aa-6236b71d2181" },
          { cells: ["Hydrocarbon with 80% carbon", "Ethane"], pyqExampleId: "a510583e-56c9-4c8a-b723-ec5eb5a479ce" },
        ],
      },
      pyqExampleId: "84aa0cd6-3ab7-4a47-8f15-fb2965fec302",
      selfCheckExample: {
        prompt: "16 g of oxygen gas (M = 32) is mixed with 14 g of nitrogen (M = 28). What is the mole fraction of oxygen?",
        steps: ["Oxygen: \\(\\frac{16}{32} = 0.5\\) mol. Nitrogen: \\(\\frac{14}{28} = 0.5\\) mol.", "\\(x = \\frac{0.5}{0.5 + 0.5} = 0.5\\)."],
        answer: "0.5.",
      },
      practiceSet: [
        { prompt: "What is the normality of 1 M sulphuric acid?", answer: "2 N" },
        { prompt: "What is the percentage of carbon in methane?", answer: "75%" },
      ],
      traps: [
        {
          title: "Sulphuric acid is dibasic",
          body: "1.5 M \\(\\mathrm{H_2SO_4}\\) is **3 N**, so 10 dm³ must become 30 dm³: add **20**. Treating 1.5 M as 1.5 N gives the 5 dm³ option.",
        },
        {
          title: "Grams are not molecules",
          body: "250 g of iodine is under 1 mol; 10 g of hydrogen is **5 mol**. The lightest sample holds the most molecules.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscschmo-gases",
      name: "Gas laws and constants",
      intuition: "Light gas molecules move fastest, and one mole of any ideal gas fills the same volume at the same conditions.",
      definition:
        "- **Graham's law**: rate of effusion \\(\\propto \\frac{1}{\\sqrt{M}}\\), so the **lighter** gas escapes first.\n" +
        "- One mole at STP fills **22.4 L**, giving \\(R = 0.0821\\) L atm mol⁻¹ K⁻¹ (8.314 J K⁻¹ mol⁻¹).\n" +
        "- Van der Waals constant \\(a\\): units of pressure × (volume per mole)², kPa dm⁶ mol⁻².",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Air of \\(\\mathrm{N_2}\\) and \\(\\mathrm{O_2}\\) in a balloon: which effuses first?", "\\(\\mathrm{N_2}\\), the lighter one"], pyqExampleId: "22637800-945c-43ad-8374-fa6f0b03ee36" },
          { cells: ["R from 22.4 L at STP", "0.0821 atm L mol⁻¹ K⁻¹"], pyqExampleId: "f3c259f0-8c6b-42b2-a89b-980526cfa1f6" },
          { cells: ["Unit of van der Waals constant \\(a\\)", "kPa dm⁶ mol⁻²"], pyqExampleId: "9cab6200-43c9-4535-a0e4-140cb065bf79" },
        ],
      },
      pyqExampleId: "22637800-945c-43ad-8374-fa6f0b03ee36",
      selfCheckExample: {
        prompt: "Hydrogen (M = 2) and oxygen (M = 32) leak through the same pinhole. How many times faster does hydrogen escape?",
        steps: ["Rate ratio \\(= \\sqrt{\\frac{32}{2}} = \\sqrt{16}\\).", "\\(\\sqrt{16} = 4\\)."],
        answer: "Four times faster.",
      },
      practiceSet: [{ prompt: "What volume does one mole of an ideal gas fill at STP?", answer: "22.4 L" }],
      traps: [
        {
          title: "Lighter leaks first",
          body: "\\(\\mathrm{N_2}\\) (28) is lighter than \\(\\mathrm{O_2}\\) (32), so nitrogen effuses first. They do not leave together.",
        },
        {
          title: "Match R to its unit",
          body: "0.0821 goes with litre atm; 8.314 with **joules**; \\(8.314 \\times 10^7\\) with **erg**. The options swap the numbers and units.",
        },
      ],
    },
  ],
};
