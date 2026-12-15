import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_EC_BATTERIES_NOTE: SubtopicNote = {
  subtopicName: "Batteries and Fuel Cells",
  title: "Batteries and Fuel Cells",
  oneLineDefinition:
    "The cells in daily use, primary and secondary, with their reactions and uses, and the hydrogen-oxygen fuel cell with the mole and charge sums built on it.",
  whyItMatters:
    "This page has 6 of the chapter's 18 questions, all EASY. Three are on batteries and their uses (the cell in cars, the mercury cell, the Apollo fuel cell) and three are mole and charge sums from a 2024 fuel-cell passage.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcec-batteries",
      name: "Primary and secondary batteries",
      intuition:
        "A battery is a galvanic cell made practical. In a primary cell the reaction runs once and the cell is thrown away; in a secondary cell a current pushed back through it reverses the reaction, so it can be recharged many times.",
      definition:
        "- **Primary** (not rechargeable): dry cell (Leclanché), mercury cell.\n" +
        "- **Secondary** (rechargeable): lead storage battery, nickel-cadmium cell.\n" +
        "- The mercury cell gives a steady voltage of about 1.35 V over its life, because no ion whose concentration changes appears in its overall reaction.\n" +
        "- A **fuel cell** is a galvanic cell fed continuously with fuel (hydrogen, methanol) and oxygen; it turns the energy of combustion straight into electricity. Fuel cells powered the Apollo space programme.",
      table: {
        columns: ["Cell", "Type", "Overall reaction or electrodes", "Used in"],
        rows: [
          { cells: ["Dry cell", "Primary", "Zinc can (anode), carbon rod with MnO₂ (cathode), NH₄Cl paste", "Torches, clocks, remotes"] },
          { cells: ["Mercury cell", "Primary", "Zn(Hg) + HgO → ZnO + Hg", "Hearing aids, watches (low current)"] },
          { cells: ["Lead storage battery", "Secondary", "Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O", "Cars, inverters"] },
          { cells: ["Nickel-cadmium", "Secondary", "Cd + 2Ni(OH)₃ → CdO + 2Ni(OH)₂ + H₂O", "Longer-life rechargeable devices"] },
          { cells: ["Hydrogen-oxygen fuel cell", "Fuel cell", "2H₂ + O₂ → 2H₂O", "Spacecraft"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which secondary cell has a longer life than the lead storage battery but costs more?",
        steps: ["The nickel-cadmium cell is rechargeable and lasts longer, at a higher price."],
        answer: "The nickel-cadmium cell",
      },
      practiceSet: [
        { prompt: "Is a dry cell primary or secondary?", answer: "Primary" },
        { prompt: "What acid is the electrolyte in a lead storage battery?", answer: "Sulphuric acid (about 38%)" },
        { prompt: "What is the anode of a dry cell?", answer: "The zinc container" },
        { prompt: "Which cell turns the energy of burning a fuel directly into electricity?", answer: "A fuel cell" },
      ],
      pyqExampleId: "a43ac698-a305-4f80-9f80-ce2d720272ee",
      traps: [
        {
          title: "The lead battery recharges, the dry cell does not",
          body: "Of the two common cells, only the lead storage battery is secondary. A dry cell is used once and thrown away.",
        },
        {
          title: "A fuel cell is still a galvanic cell",
          body: "It makes electricity from a spontaneous reaction, like any galvanic cell; it differs only in being fed fuel all the time instead of being sealed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcec-fuel-cell",
      name: "The hydrogen-oxygen fuel cell and its sums",
      intuition:
        "Hydrogen is oxidised at one electrode and oxygen reduced at the other, in hot concentrated alkali. Each hydrogen molecule gives two electrons, so a volume of hydrogen gives moles, moles give electrons, and electrons give coulombs.",
      definition:
        "- Anode: \\(\\text{H}_2 + 2\\text{OH}^- \\rightarrow 2\\text{H}_2\\text{O} + 2e^-\\). Cathode: \\(\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- \\rightarrow 4\\text{OH}^-\\). Overall: \\(2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}\\).\n" +
        "- Moles of gas at STP \\(= \\dfrac{V\\ (\\text{L})}{22.4}\\).\n" +
        "- Each mole of hydrogen gives 2 moles of electrons; each mole of oxygen takes 4.\n" +
        "- Charge \\(= \\text{moles of electrons} \\times 96{,}500\\ \\text{C}\\). That charge can then deposit metal by Faraday's law.\n" +
        "- About 70% efficient, pollution free, and the water it makes was drunk by astronauts.",
      formula: {
        label: "Fuel cell sums",
        latex: "n_{\\text{H}_2} = \\frac{V}{22.4}, \\qquad n_{e^-} = 2\\,n_{\\text{H}_2}, \\qquad Q = n_{e^-}F",
      },
      authoredExample: {
        prompt: "11.2 L of hydrogen at STP is oxidised in a fuel cell. Find the charge produced.",
        steps: [
          "Moles of hydrogen \\(= 11.2/22.4 = 0.5\\).",
          "Moles of electrons \\(= 2 \\times 0.5 = 1\\).",
          "Charge \\(= 1 \\times 96{,}500 = 96{,}500\\ \\text{C}\\).",
        ],
        answer: "96,500 C",
      },
      selfCheckExample: {
        prompt: "How many moles of electrons does 1 mol of oxygen take up at the cathode?",
        steps: ["\\(\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- \\rightarrow 4\\text{OH}^-\\): four."],
        answer: "4 mol",
      },
      practiceSet: [
        { prompt: "How many moles is 44.8 L of a gas at STP?", answer: "2 mol" },
        { prompt: "At which electrode is hydrogen oxidised?", answer: "The anode" },
        { prompt: "What is the only product of a hydrogen-oxygen fuel cell?", answer: "Water" },
        { prompt: "4 mol of electrons pass. How much charge is that?", answer: "386,000 C" },
      ],
      pyqExampleId: "ebb41854-aa1b-4797-840b-c13929ff97e2",
      traps: [
        {
          title: "Two electrons per hydrogen molecule",
          body: "Moles of electrons are twice the moles of hydrogen. Stopping at the moles of hydrogen gives an option half the right one.",
        },
        {
          title: "22.4 L only at STP",
          body: "One mole of gas fills 22.4 L at STP. Divide the volume by 22.4 before anything else.",
        },
      ],
    },
  ],
};
