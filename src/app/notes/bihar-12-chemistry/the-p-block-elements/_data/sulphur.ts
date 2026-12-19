import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_SULPHUR_NOTE: SubtopicNote = {
  subtopicName: "Sulphur",
  title: "Sulphur: Allotropes and the S₈ Ring",
  oneLineDefinition:
    "Sulphur's two main allotropes, rhombic (α, stable below 369 K) and monoclinic (β, above 369 K), are both built of puckered S₈ rings, so the sulphur molecule is octatomic.",
  whyItMatters:
    "1 question, a 2026 MCQ: how many atoms make up a sulphur molecule.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-sulphur",
      name: "Rhombic and monoclinic sulphur",
      intuition:
        "Both common forms of sulphur are the same crown-shaped S₈ rings; they differ only in how the rings stack in the crystal, and which stacking is stable depends on the temperature.",
      definition:
        "- **Rhombic (α):** yellow; stable below **369 K**; insoluble in water, soluble in CS₂.\n" +
        "- **Monoclinic (β):** needle-shaped; stable above 369 K.\n" +
        "- 369 K is the **transition temperature**, where the two are in equilibrium.\n" +
        "- Both are **S₈** puckered rings (crown shape): **octatomic**. S₆ rings exist in a less common form.\n" +
        "- At high temperature, about 1000 K, S₂ is the main species; like O₂ it is paramagnetic.",
      table: {
        columns: ["Allotrope", "Stable range", "Unit"],
        rows: [
          { cells: ["Rhombic (α)", "Below 369 K", "S₈ ring"] },
          { cells: ["Monoclinic (β)", "Above 369 K", "S₈ ring"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the transition temperature between rhombic and monoclinic sulphur?", answer: "369 K" },
        { prompt: "In which solvent does rhombic sulphur dissolve?", answer: "CS₂" },
        { prompt: "What is the shape of the S₈ ring?", answer: "Puckered (crown)" },
      ],
      pyqExampleId: "fa4ace6c-8502-4c98-8e92-726eb8de0e57",
      traps: [
        {
          title: "Sulphur as diatomic like oxygen",
          body: "Oxygen is O₂, but ordinary sulphur is S₈: octatomic. S₂ appears only as a hot vapour.",
        },
      ],
    },
  ],
};
