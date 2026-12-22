import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_EC_BATTERIES_NOTE: SubtopicNote = {
  subtopicName: "Batteries",
  title: "Batteries: Primary and Secondary Cells and the Lead Storage Battery",
  oneLineDefinition:
    "A primary cell such as the dry cell or mercury cell works once and is thrown away; a secondary cell such as the lead storage battery is recharged by passing current through it in the opposite direction, and on discharge lead and lead dioxide both turn into lead sulphate.",
  whyItMatters:
    "2 questions on the lead storage battery: an MCQ on the correct half-cell reaction during discharge (2024), and a 3-mark answer defining a secondary cell with the anode and cathode reactions on discharge (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacec-secondarycell",
      name: "Primary and secondary cells",
      intuition:
        "Any battery is a galvanic cell in a box. In some the reaction cannot be pushed back once the chemicals are used, so the cell is finished. In others a charger can force the reaction backwards, rebuilding the starting chemicals for another round of use.",
      definition:
        "- **Primary cell:** the reaction occurs only once; after use over a period of time it becomes dead and cannot be reused. Examples: the dry cell (Leclanché cell) and the mercury cell.\n" +
        "- **Dry cell:** zinc container as anode, a carbon (graphite) rod surrounded by MnO₂ and carbon as cathode, a moist paste of NH₄Cl and ZnCl₂ between them; about 1.5 V.\n" +
        "- **Mercury cell:** zinc-mercury amalgam anode, a paste of HgO and carbon as cathode, a paste of KOH and ZnO as electrolyte; about 1.35 V, steady over its life.\n" +
        "- **Secondary cell:** after use it can be recharged by passing current through it in the opposite direction, so it can be used again; a good one takes many charge and discharge cycles.\n" +
        "- **Examples:** the lead storage battery (automobiles, inverters) and the nickel-cadmium cell, which lasts longer than the lead cell but costs more to make.",
      table: {
        columns: ["Point", "Primary cell", "Secondary cell"],
        rows: [
          { cells: ["Recharging", "Not possible", "Possible, by current in the opposite direction"] },
          { cells: ["Life", "Used once, then thrown away", "Many cycles of charge and discharge"] },
          {
            cells: ["Examples", "Dry cell, mercury cell", "Lead storage battery, nickel-cadmium cell"],
            noteAmber: "Board 2025 asked what a secondary cell is, with the lead storage battery's reactions.",
          },
          { cells: ["Common use", "Transistors, clocks, hearing aids, watches", "Automobiles, inverters"] },
        ],
      },
      practiceSet: [
        { prompt: "Is the mercury cell a primary or a secondary cell?", answer: "Primary" },
        { prompt: "What acts as the anode in a dry cell?", answer: "The zinc container" },
        { prompt: "Why does the potential of a mercury cell stay constant during its life?", answer: "Its overall reaction has no ion in solution whose concentration can change" },
        { prompt: "Name a secondary cell other than the lead storage battery.", answer: "The nickel-cadmium cell" },
      ],
      pyqExampleId: "83127f39-6f78-461b-b428-44a7590be908",
      traps: [
        {
          title: "A definition with no \"opposite direction\"",
          body: "\"Can be recharged\" alone is thin. Say it is recharged by passing current through it in the OPPOSITE direction, so that it can be used again.",
        },
        {
          title: "The dry cell as rechargeable",
          body: "The dry (Leclanché) cell and the mercury cell are primary cells. The lead storage battery and the nickel-cadmium cell are the secondary ones.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacec-leadplates",
      name: "Reactions in the lead storage battery",
      intuition:
        "Both plates of a lead battery head for the same compound as it discharges: lead sulphate. The lead plate gets there by losing electrons, the lead dioxide plate by gaining them, and the sulphuric acid between them is used up. Charging runs both changes backwards and puts the acid back.",
      definition:
        "- **Construction:** a lead anode, and a grid of lead packed with lead dioxide (PbO₂) as cathode, in a 38% solution of sulphuric acid.\n" +
        "- **Anode on discharge (oxidation):** \\(\\text{Pb(s)} + \\text{SO}_4^{2-}(aq) \\rightarrow \\text{PbSO}_4(s) + 2e^-\\).\n" +
        "- **Cathode on discharge (reduction):** \\(\\text{PbO}_2(s) + \\text{SO}_4^{2-}(aq) + 4\\text{H}^+(aq) + 2e^- \\rightarrow \\text{PbSO}_4(s) + 2\\text{H}_2\\text{O(l)}\\).\n" +
        "- **Overall on discharge:** \\(\\text{Pb(s)} + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq) \\rightarrow 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O(l)}\\).\n" +
        "- **On charging** the reaction is reversed: PbSO₄ on the anode turns back into Pb, and on the cathode into PbO₂.\n" +
        "- Sulphuric acid is used up on discharge, so the acid gets weaker as the battery runs down.",
      table: {
        columns: ["Plate", "Made of", "Change on discharge"],
        rows: [
          {
            cells: ["Anode (negative)", "Lead", "Pb is oxidised to PbSO₄"],
            noteAmber: "Board 2024 asked the correct half-cell reaction on discharge as an MCQ.",
          },
          { cells: ["Cathode (positive)", "Lead grid packed with PbO₂", "PbO₂ is reduced to PbSO₄"] },
          { cells: ["Electrolyte", "38% sulphuric acid", "Used up; water is formed"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the electrolyte in a lead storage battery?", answer: "A 38% solution of sulphuric acid" },
        { prompt: "What forms on both plates when a lead storage battery discharges?", answer: "Lead sulphate, PbSO₄" },
        { prompt: "On charging, what does the lead sulphate on the cathode change back into?", answer: "Lead dioxide, PbO₂" },
        { prompt: "How many electrons pass in the overall discharge reaction for each Pb atom used?", answer: "Two" },
      ],
      pyqExampleId: "70f9c949-1f29-4105-99d9-0ef5d41d8063",
      traps: [
        {
          title: "PbO₂ at the anode",
          body: "Lead dioxide is the CATHODE material and is reduced. At the anode, lead is oxidised, and it becomes lead sulphate, not lead dioxide.",
        },
        {
          title: "Leaving SO₄²⁻ out of the half-reactions",
          body: "Both half-reactions end in PbSO₄, so each must show SO₄²⁻ on the left. Writing only Pb → Pb²⁺ + 2e⁻ loses the mark for the anode reaction.",
        },
      ],
    },
  ],
};
