import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_SULPHUR_NOTE: SubtopicNote = {
  subtopicName: "Sulphur",
  title: "Sulphur: Allotropes and the S₈ Ring",
  oneLineDefinition:
    "The allotropes of sulphur, rhombic and monoclinic, and the S₈ ring both are built from.",
  whyItMatters:
    "1 question, an MCQ from the 2023 UP Board paper: the molecular formula of sulphur at ordinary temperature, S₈.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcpb-sulphur-allotropes",
      name: "Rhombic and monoclinic sulphur",
      intuition:
        "Sulphur atoms join in rings of eight, shaped like a puckered crown. The two common forms of solid sulphur differ only in how these S₈ rings are packed, and each is stable on one side of 369 K.",
      definition:
        "- At ordinary temperature sulphur exists as **S₈** molecules: puckered, crown-shaped rings of eight atoms.\n" +
        "- **Rhombic sulphur (α):** yellow, stable below 369 K, m.p. 385.8 K, insoluble in water but soluble in CS₂.\n" +
        "- **Monoclinic sulphur (β):** stable above 369 K, m.p. 393 K, needle-shaped crystals.\n" +
        "- **369 K** is the transition temperature, at which both forms are stable.\n" +
        "- At high temperature (about 1000 K) sulphur vapour contains S₂, which, like O₂, is paramagnetic.",
      table: {
        columns: ["Form", "Stable", "Molecule", "Melting point"],
        rows: [
          { cells: ["Rhombic (α)", "Below 369 K", "S₈ rings", "385.8 K"], pyqExampleId: "c1af91e4-c00b-4538-a3e0-d77cfac7e7e7", noteAmber: "UP Board 2023 MCQ: sulphur at ordinary temperature is S₈." },
          { cells: ["Monoclinic (β)", "Above 369 K", "S₈ rings", "393 K"] },
          { cells: ["Vapour at about 1000 K", "High temperature", "S₂, paramagnetic", "Not applicable"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the transition temperature between rhombic and monoclinic sulphur?", answer: "369 K" },
        { prompt: "In which solvent does rhombic sulphur dissolve?", answer: "Carbon disulphide, CS₂" },
        { prompt: "Which form of sulphur is paramagnetic?", answer: "S₂, present in the vapour at high temperature" },
      ],
      pyqExampleId: "c1af91e4-c00b-4538-a3e0-d77cfac7e7e7",
      traps: [
        {
          title: "S₂ as ordinary sulphur",
          body: "S₂ exists only in the vapour at high temperature. Solid sulphur at room temperature is S₈.",
        },
        {
          title: "Different molecules in the two forms",
          body: "Rhombic and monoclinic sulphur are both made of S₈ rings; only the packing of the rings differs.",
        },
      ],
    },
  ],
};
