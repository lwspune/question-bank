import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_PLASMOLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Plasmolysis",
  title: "Plasmolysis and Deplasmolysis",
  oneLineDefinition:
    "Shrinking of the protoplast away from the cell wall in a hypertonic solution, and its recovery in a hypotonic solution.",
  whyItMatters:
    "Two exercise questions: the name of the condition in which the protoplast shrinks, and which solution brings about deplasmolysis.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-plasmolysis",
      name: "Plasmolysis and deplasmolysis",
      intuition:
        "Put a cell in strong salt water and water leaves it. The living contents shrink and pull away from the rigid wall, like a balloon shrinking inside a box.",
      definition:
        "**Plasmolysis** is **exosmosis** from a living cell placed in a **hypertonic** solution. The protoplast shrinks and recedes from the cell wall, and the cell becomes **flaccid**. The gap between wall and protoplast fills with the outer solution. In a plasmolysed cell **TP is zero**.\n\n" +
        "**Deplasmolysis:** when a plasmolysed cell is placed in a **hypotonic** solution, **endosmosis** makes it turgid again. In a fully turgid cell TP = OP, so **DPD is zero**.",
      table: {
        columns: ["Solution outside", "Water movement", "Result"],
        rows: [
          { cells: ["Hypertonic", "Out of the cell (exosmosis)", "Plasmolysis"], pyqExampleId: "ae357155-4d48-49f1-bbcb-32d0097e9399" },
          { cells: ["Hypotonic", "Into the cell (endosmosis)", "Deplasmolysis, turgid cell"] },
          { cells: ["Isotonic", "No net movement", "No change"] },
        ],
      },
      pyqExampleId: "ddc66b40-fde5-4ef2-845f-c0916bbf8e3b",
      selfCheckExample: {
        prompt: "What fills the space between the cell wall and the shrunken protoplast in a plasmolysed cell, and why?",
        steps: ["The cell wall is freely permeable.", "The outer solution passes through it into the gap."],
        answer: "The outer (hypertonic) solution.",
      },
      practiceSet: [
        { prompt: "Which solution causes deplasmolysis?", answer: "Hypotonic" },
        { prompt: "What is the turgor pressure of a plasmolysed cell?", answer: "Zero" },
      ],
      traps: [
        {
          title: "The wall does not shrink",
          body: "In plasmolysis only the **protoplast** shrinks. The rigid **cell wall** keeps its shape.",
        },
      ],
    },
  ],
};
