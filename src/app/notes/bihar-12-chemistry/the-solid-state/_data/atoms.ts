import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SS_ATOMS_NOTE: SubtopicNote = {
  subtopicName: "Number of Atoms in a Unit Cell",
  title: "Counting Atoms in a Cubic Unit Cell",
  oneLineDefinition:
    "A corner atom is shared by 8 cells (counts 1/8), a face atom by 2 (1/2), an edge atom by 4 (1/4), a body-centre atom by none (1); so a simple cube holds 1 atom, bcc 2 and fcc 4.",
  whyItMatters:
    "2 questions, both MCQs: a 2025 one asks the atoms in a bcc cell and a 2026 one the atoms in an fcc cell.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcss-atoms",
      name: "Shares of corner, face and body atoms",
      intuition:
        "Picture eight cubes meeting at one corner: a corner atom is split eight ways, so each cube owns only an eighth of it. A face atom sits between two cubes, and an atom at the very centre belongs to one cube alone.",
      definition:
        "- Corner: shared by 8 cells, counts **1/8**. Eight corners give 8 × 1/8 = 1.\n" +
        "- Face centre: shared by 2, counts **1/2**. Six faces give 6 × 1/2 = 3.\n" +
        "- Edge centre: shared by 4, counts **1/4**.\n" +
        "- Body centre: not shared, counts **1**.\n" +
        "- **Simple cubic** = 1, **bcc** = 1 + 1 = 2, **fcc** = 1 + 3 = 4.",
      table: {
        columns: ["Cell", "Corners", "Faces", "Body", "Atoms per cell"],
        rows: [
          { cells: ["Simple cubic", "8 × 1/8", "None", "None", "1"] },
          { cells: ["Body centred", "8 × 1/8", "None", "1", "2"] },
          { cells: ["Face centred", "8 × 1/8", "6 × 1/2", "None", "4"] },
        ],
      },
      practiceSet: [
        { prompt: "How many atoms does a simple cubic cell hold?", answer: "1" },
        { prompt: "What share of an edge-centre atom belongs to one cell?", answer: "One quarter" },
        { prompt: "How many formula units of NaCl are in one unit cell?", answer: "4" },
      ],
      pyqExampleId: "a30fd35b-8fe2-4a6e-8d14-97574c3c91c8",
      traps: [
        {
          title: "Counting every corner as a whole atom",
          body: "A corner atom counts only 1/8. Adding 8 corners and 6 faces as whole atoms gives 14, a common wrong answer for fcc.",
        },
        {
          title: "Coordination number for atoms per cell",
          body: "An fcc cell HOLDS 4 atoms but each atom has 12 neighbours. Do not swap the two numbers.",
        },
      ],
    },
  ],
};
