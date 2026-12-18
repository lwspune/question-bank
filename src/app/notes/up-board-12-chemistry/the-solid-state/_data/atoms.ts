import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SS_ATOMS_NOTE: SubtopicNote = {
  subtopicName: "Number of Atoms in a Unit Cell",
  title: "Number of Atoms in a Cubic Unit Cell",
  oneLineDefinition:
    "How much of an atom at a corner, a face centre, an edge centre or the body centre belongs to one cubic unit cell, and the number of atoms in simple, body centred and face centred cubic cells.",
  whyItMatters:
    "2 questions, both from the 2023 UP Board paper: an MCQ on the number of atoms in a bcc unit cell, and a 2-mark question on the total number of atoms in an fcc unit cell. The same counting (Z = 1, 2 or 4) is the first step of every density and packing-efficiency calculation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcss-atoms-per-cell",
      name: "Counting the atoms that belong to one unit cell",
      intuition:
        "Unit cells are stacked with no gaps, so an atom sitting where cells meet is shared among them. A corner is shared by eight cells, so only an eighth of the corner atom is yours. A face is shared by two cells, giving you half. An atom at the body centre belongs to you alone.",
      definition:
        "- **Corner** atom: shared by 8 unit cells, contributes \\(\\tfrac{1}{8}\\).\n" +
        "- **Face-centre** atom: shared by 2 unit cells, contributes \\(\\tfrac{1}{2}\\).\n" +
        "- **Edge-centre** atom: shared by 4 unit cells, contributes \\(\\tfrac{1}{4}\\).\n" +
        "- **Body-centre** atom: belongs wholly to the cell, contributes 1.\n" +
        "- **Simple cubic:** \\(8 \\times \\tfrac{1}{8} = 1\\). **Body centred cubic (bcc):** \\(8 \\times \\tfrac{1}{8} + 1 = 2\\). **Face centred cubic (fcc or ccp):** \\(8 \\times \\tfrac{1}{8} + 6 \\times \\tfrac{1}{2} = 4\\).",
      formula: {
        label: "Atoms per unit cell",
        latex: "Z = \\tfrac{1}{8}N_{corner} + \\tfrac{1}{2}N_{face} + \\tfrac{1}{4}N_{edge} + N_{body}",
      },
      authoredExample: {
        prompt: "A cubic unit cell has atoms at all 8 corners and at the centres of all 12 edges. How many atoms belong to one unit cell?",
        steps: [
          "Corners: \\(8 \\times \\tfrac{1}{8} = 1\\).",
          "Edge centres: \\(12 \\times \\tfrac{1}{4} = 3\\).",
          "Total \\(Z = 1 + 3 = 4\\).",
        ],
        answer: "4 atoms",
      },
      selfCheckExample: {
        prompt: "A compound has A atoms at the corners of a cube and B atoms at the face centres. What is its formula?",
        steps: [
          "A: \\(8 \\times \\tfrac{1}{8} = 1\\) per cell.",
          "B: \\(6 \\times \\tfrac{1}{2} = 3\\) per cell.",
        ],
        answer: "AB₃",
      },
      practiceSet: [
        { prompt: "How many atoms are there in a simple cubic unit cell?", answer: "1" },
        { prompt: "A cell has atoms at the corners and one at the body centre. How many atoms does it hold?", answer: "2 (body centred cubic)" },
        { prompt: "What fraction of an edge-centre atom belongs to one cubic unit cell?", answer: "One quarter" },
      ],
      pyqExampleId: "f8d91f02-2f7a-499a-8350-bbb95b3b13d6",
      traps: [
        {
          title: "Counting every corner as a whole atom",
          body: "An fcc cell does not hold 14 atoms. Its 8 corners give 1 and its 6 faces give 3, so it holds 4.",
        },
        {
          title: "Face shared by four",
          body: "A face is shared by 2 cells and an edge by 4. Mixing them up gives 1.5 or 7 for fcc.",
        },
      ],
    },
  ],
};
