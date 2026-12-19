import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SS_PACKING_NOTE: SubtopicNote = {
  subtopicName: "Packing Efficiency",
  title: "Packing Efficiency of Cubic Cells",
  oneLineDefinition:
    "Packing efficiency is the share of a unit cell's volume filled by its atoms: 52.4% for simple cubic, 68% for bcc and 74% for fcc or hcp; the rest is free space.",
  whyItMatters:
    "2 questions, both MCQs on the bcc cell: a 2025 one asks its free space (32%) and a 2026 one its packing fraction (0.68).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhcss-packing",
      name: "Packing fraction from where atoms touch",
      intuition:
        "Find the line along which atoms touch: that gives the radius in terms of the edge. Then divide the volume of the atoms the cell holds by the volume of the cube.",
      definition:
        "- Packing fraction = (atoms per cell × \\(\\frac{4}{3}\\pi r^3\\)) ÷ \\(a^3\\).\n" +
        "- **Simple cubic:** atoms touch along the edge, \\(a = 2r\\); 1 atom; 52.4%.\n" +
        "- **bcc:** atoms touch along the body diagonal, \\(\\sqrt{3}a = 4r\\); 2 atoms; 68%.\n" +
        "- **fcc (ccp) and hcp:** atoms touch along the face diagonal, \\(\\sqrt{2}a = 4r\\); 4 atoms; 74%.\n" +
        "- Free space = 100% minus the packing efficiency: 47.6%, 32% and 26%.",
      formula: {
        latex: "\\text{Packing fraction} = \\dfrac{Z \\times \\frac{4}{3}\\pi r^3}{a^3}",
        label: "Z = atoms per cell, r = atomic radius, a = edge",
      },
      authoredExample: {
        prompt: "Find the packing efficiency of an fcc unit cell.",
        steps: [
          "Atoms touch along the face diagonal: \\(\\sqrt{2}a = 4r\\), so \\(a = 2\\sqrt{2}\\,r\\) and \\(a^3 = 16\\sqrt{2}\\,r^3\\).",
          "An fcc cell holds \\(Z = 4\\) atoms, of volume \\(4 \\times \\frac{4}{3}\\pi r^3 = \\frac{16}{3}\\pi r^3\\).",
          "Packing fraction \\(= \\dfrac{\\frac{16}{3}\\pi r^3}{16\\sqrt{2}\\,r^3} = \\dfrac{\\pi}{3\\sqrt{2}} \\approx 0.74\\).",
        ],
        answer: "74%, leaving 26% free space",
      },
      selfCheckExample: {
        prompt: "Find the packing efficiency of a simple cubic cell.",
        steps: [
          "Atoms touch along the edge: \\(a = 2r\\), so \\(a^3 = 8r^3\\); the cell holds 1 atom.",
          "Packing fraction \\(= \\dfrac{\\frac{4}{3}\\pi r^3}{8r^3} = \\dfrac{\\pi}{6} \\approx 0.524\\).",
        ],
        answer: "52.4%",
      },
      practiceSet: [
        { prompt: "Which cubic cell packs its atoms most efficiently?", answer: "fcc (74%)" },
        { prompt: "Along which line do atoms touch in an fcc cell?", answer: "The face diagonal" },
        { prompt: "What percentage of an fcc cell is empty?", answer: "26%" },
      ],
      pyqExampleId: "3daabc48-3716-4dba-984a-7d3e54905e1a",
      traps: [
        {
          title: "Giving the packing efficiency when free space is asked",
          body: "For bcc the atoms fill 68%, so the FREE space is 32%. Read whether the question wants filled or empty space.",
        },
        {
          title: "Using the edge for bcc",
          body: "In bcc the corner atoms do not touch each other; they touch the centre atom along the body diagonal, \\(\\sqrt{3}a = 4r\\).",
        },
      ],
    },
  ],
};
