import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_PLASMOLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Plasmolysis",
  title: "Plasmolysis and Deplasmolysis: A Cell in Strong and Weak Solutions",
  oneLineDefinition:
    "What happens to a living plant cell in a hypertonic solution, the gap that forms, and how a hypotonic solution makes it turgid again.",
  whyItMatters:
    "1 question, from 24 April 2026 Shift I: in which solution do plasmolysed cells become turgid again. The answer, a hypotonic solution, was set against hypertonic, isotonic and a 20% sugar solution.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-plasmolysis",
      name: "Plasmolysis and its reversal",
      intuition:
        "Put a cell in water saltier than its sap and water leaks out; the living contents shrink away from the stiff wall like a deflating balloon inside a box. Move it into weaker water and the balloon fills again.",
      definition:
        "- **Plasmolysis:** exosmosis from a living cell placed in a **hypertonic** solution. The **protoplast shrinks** and pulls away from the cell wall, and the cell becomes **flaccid**.\n" +
        "- In a plasmolysed cell a **gap** opens between the cell wall and the protoplast; the **outer solution fills it**, since the wall is freely permeable.\n" +
        "- The **turgor pressure** of a plasmolysed cell is **zero**.\n" +
        "- **Deplasmolysis:** a plasmolysed cell placed in a **hypotonic** solution takes in water by **endosmosis** and becomes **turgid** again.\n" +
        "- In a fully turgid cell TP = OP, so DPD is zero.",
      table: {
        columns: ["Solution outside the cell", "Water movement", "Result"],
        rows: [
          { cells: ["Hypertonic", "Out of the cell (exosmosis)", "Plasmolysis, cell flaccid"] },
          { cells: ["Hypotonic", "Into the cell (endosmosis)", "Deplasmolysis, cell turgid"] },
          { cells: ["Isotonic", "No net movement", "Cell stays as it is"] },
        ],
      },
      pyqExampleId: "aff94419-5146-4e1f-9c53-dfac7599c0da",
      selfCheckExample: {
        prompt: "Onion peel cells are mounted in strong salt solution and looked at under a microscope. What fills the space between the shrunken protoplast and the wall, and what is the turgor pressure?",
        steps: [
          "The cell wall is freely permeable, so the outer salt solution enters the gap.",
          "A plasmolysed cell has no turgor.",
        ],
        answer: "The outer salt solution fills the gap; turgor pressure is zero.",
      },
      practiceSet: [
        { prompt: "Plasmolysis happens when a living cell is placed in which kind of solution?", answer: "Hypertonic" },
        { prompt: "What is the recovery of a plasmolysed cell in a weak solution called?", answer: "Deplasmolysis" },
        { prompt: "Is plasmolysis caused by endosmosis or exosmosis?", answer: "Exosmosis" },
        { prompt: "What is the turgor pressure of a plasmolysed cell?", answer: "Zero" },
      ],
      traps: [
        {
          title: "Isotonic does not refill the cell",
          body: "An isotonic solution causes no net entry of water, so a plasmolysed cell stays flaccid in it. Only a **hypotonic** solution brings it back to turgor.",
        },
        {
          title: "A strong sugar solution is not the weak one",
          body: "An option such as '20% sugar' names a strong solution. The cells need a **weak** (hypotonic) solution to take water back in, so pick hypotonic.",
        },
      ],
    },
  ],
};
