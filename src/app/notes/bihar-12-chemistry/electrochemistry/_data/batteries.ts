import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_EC_BATTERIES_NOTE: SubtopicNote = {
  subtopicName: "Batteries",
  title: "Batteries: Primary and Secondary Cells",
  oneLineDefinition:
    "A primary cell such as the dry cell works once and cannot be recharged; a secondary cell such as the lead storage battery can be recharged by passing current through it in the opposite direction.",
  whyItMatters:
    "2 questions, both from 2026: an MCQ on which cell is a secondary cell, and a short answer on primary and secondary cells with one example of each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcec-primary-secondary",
      name: "Primary and secondary cells",
      intuition:
        "In a primary cell the chemicals are used up and the reaction cannot be run backwards, so the cell is thrown away. In a secondary cell the reaction can be pushed backwards by a charger, restoring the chemicals for another use.",
      definition:
        "- **Primary cell:** the reaction occurs only once; when dead it cannot be recharged. Examples: the dry (Leclanché) cell, about 1.5 V; the mercury cell, about 1.35 V.\n" +
        "- **Dry cell:** zinc container as anode, a carbon rod surrounded by MnO₂ and carbon as cathode, a moist paste of NH₄Cl and ZnCl₂ as electrolyte. Anode: \\(\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-\\).\n" +
        "- **Secondary cell:** can be recharged by passing current in the opposite direction, and used again. Examples: the lead storage battery, the nickel-cadmium cell.\n" +
        "- **Lead storage battery:** lead anode, a grid packed with PbO₂ as cathode, about 38% H₂SO₄ as electrolyte. On discharge: \\(\\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 \\rightarrow 2\\text{PbSO}_4 + 2\\text{H}_2\\text{O}\\); charging reverses it.\n" +
        "- **Fuel cell:** a galvanic cell fed continuously with fuel, such as the H₂-O₂ fuel cell used in the Apollo space programme.",
      table: {
        columns: ["Point", "Primary cell", "Secondary cell"],
        rows: [
          { cells: ["Recharging", "Not possible", "Possible"] },
          { cells: ["Reaction", "Not reversible", "Reversed on charging"] },
          { cells: ["Example", "Dry cell, mercury cell", "Lead storage battery, Ni-Cd cell"], noteAmber: "Board 2026 asked both kinds with one example each." },
          { cells: ["Typical use", "Torches, clocks, watches", "Cars, inverters"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the electrolyte in a lead storage battery.", answer: "About 38% sulphuric acid" },
        { prompt: "What is the anode of a dry cell?", answer: "The zinc container" },
        { prompt: "Is the mercury cell primary or secondary?", answer: "Primary" },
      ],
      pyqExampleId: "d50927b3-22f9-4fce-b0ea-f3512a313cc2",
      traps: [
        {
          title: "Dry cell as rechargeable",
          body: "The Leclanché (dry) cell is a PRIMARY cell. The lead storage battery and the Ni-Cd cell are the secondary ones.",
        },
        {
          title: "Lead storage cathode as lead",
          body: "The anode is lead; the cathode is a grid packed with lead DIOXIDE, PbO₂.",
        },
      ],
    },
  ],
};
