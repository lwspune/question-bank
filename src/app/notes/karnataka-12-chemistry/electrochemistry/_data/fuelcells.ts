import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_EC_FUELCELLS_NOTE: SubtopicNote = {
  subtopicName: "Fuel Cells",
  title: "Fuel Cells: How the Hydrogen and Oxygen Cell Works",
  oneLineDefinition:
    "Fuel cells are galvanic cells that convert the energy of combustion of fuels like hydrogen, methane and methanol directly into electricity, running as long as the reactants are fed in; the H₂ and O₂ cell uses porous carbon electrodes in concentrated NaOH and makes only water.",
  whyItMatters:
    "2 questions, both from the 2026 papers: a 3-mark answer on what fuel cells are, with a labelled diagram and the overall reaction of the H₂ and O₂ cell, and an MCQ naming the cell that powered the Apollo space programme.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacec-fuelcell",
      name: "The hydrogen and oxygen fuel cell",
      intuition:
        "Burning hydrogen in air gives heat, and turning heat into electricity in a power station wastes most of it. In a fuel cell the same reaction is split in two: hydrogen gives up its electrons at one electrode and oxygen takes them at the other. The electrons go round the outer circuit as current, so the energy comes out as electricity directly.",
      definition:
        "- **Fuel cell:** a galvanic cell designed to convert the energy of combustion of fuels like hydrogen, methane and methanol directly into electrical energy. It runs continuously as long as the reactants are supplied.\n" +
        "- **Set-up of the H₂ and O₂ cell:** hydrogen and oxygen are bubbled through porous carbon electrodes into concentrated aqueous NaOH. Finely divided platinum or palladium in the electrodes acts as a catalyst to speed up the electrode reactions.\n" +
        "- **Labels for the diagram:** H₂ inlet at the anode, O₂ inlet at the cathode, porous carbon electrodes, aqueous NaOH, water out, and the outer circuit joining the electrodes.\n" +
        "- **Cathode:** \\(\\text{O}_2(g) + 2\\text{H}_2\\text{O(l)} + 4e^- \\rightarrow 4\\text{OH}^-(aq)\\).\n" +
        "- **Anode:** \\(2\\text{H}_2(g) + 4\\text{OH}^-(aq) \\rightarrow 4\\text{H}_2\\text{O(l)} + 4e^-\\).\n" +
        "- **Overall:** \\(2\\text{H}_2(g) + \\text{O}_2(g) \\rightarrow 2\\text{H}_2\\text{O(l)}\\).\n" +
        "- Efficiency about 70%, against about 40% for a thermal power plant.",
      table: {
        columns: ["Feature", "Hydrogen and oxygen fuel cell"],
        rows: [
          { cells: ["Fuel at the anode", "Hydrogen gas"] },
          { cells: ["Oxidant at the cathode", "Oxygen gas"] },
          { cells: ["Electrodes", "Porous carbon, with finely divided Pt or Pd as catalyst"] },
          { cells: ["Electrolyte", "Concentrated aqueous sodium hydroxide"] },
          { cells: ["Product", "Water, which the Apollo astronauts drank"] },
          {
            cells: ["Famous use", "Electrical power in the Apollo space programme"],
            noteAmber: "Board 2026 asked this as an MCQ, against the SHE, the Daniell cell and the mercury cell.",
            pyqExampleId: "e72f1563-4f64-4565-9b7f-39ec5e56fa11",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name two fuels other than hydrogen that are used in fuel cells.", answer: "Methane and methanol" },
        { prompt: "Why are platinum or palladium put into the electrodes of the H₂ and O₂ fuel cell?", answer: "As a catalyst, to speed up the electrode reactions" },
        { prompt: "How many electrons are taken up for each O₂ molecule reduced at the cathode?", answer: "Four" },
        { prompt: "About how efficient is a fuel cell compared with a thermal power plant?", answer: "About 70%, against about 40%" },
      ],
      pyqExampleId: "7830baa6-057b-4508-9e81-fbc80d42c5f9",
      traps: [
        {
          title: "Oxygen at the anode",
          body: "Hydrogen is oxidised, so hydrogen enters at the ANODE; oxygen is reduced at the cathode. Swapping the inlets on the diagram costs the label marks.",
        },
        {
          title: "An acid as the electrolyte",
          body: "The book's H₂ and O₂ cell uses concentrated aqueous NaOH, which is why OH⁻ appears in both electrode reactions. Write OH⁻, not H⁺, in the half-reactions.",
        },
      ],
    },
  ],
};
