import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SS_EFFICIENCY_NOTE: SubtopicNote = {
  subtopicName: "Packing Efficiency",
  title: "Packing Efficiency of Cubic Lattices",
  oneLineDefinition:
    "What packing efficiency is, and how to derive it for simple cubic (52.4%), body centred cubic (68%) and face centred cubic or hcp (74%) structures from where the atoms touch.",
  whyItMatters:
    "4 questions, all from the 2023 UP Board paper: define packing efficiency, and derive it for a simple cubic lattice and twice for the bcc lattice (once named, once described as an atom at the centre touching the atoms on the diagonal). Each derivation is worth 2 to 3 marks and follows the same four steps.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcss-efficiency",
      name: "Deriving packing efficiency",
      intuition:
        "Spheres can never fill a box completely. Packing efficiency is the share of the box the spheres do fill. To find it, you need only two facts about the unit cell: how many atoms it holds, and along which line the atoms touch, because that line ties the edge a to the radius r.",
      definition:
        "- **Packing efficiency:** the percentage of the total volume of the unit cell that is occupied by the particles.\n" +
        "- \\(\\text{Packing efficiency} = \\dfrac{Z \\times \\tfrac{4}{3}\\pi r^3}{a^3} \\times 100\\%\\).\n" +
        "- **Simple cubic:** atoms touch along the edge, \\(a = 2r\\); Z = 1; efficiency \\(\\tfrac{\\pi}{6} \\times 100 = 52.4\\%\\).\n" +
        "- **Body centred cubic:** atoms touch along the body diagonal, \\(\\sqrt{3}a = 4r\\); Z = 2; efficiency 68%.\n" +
        "- **Face centred cubic (ccp) and hcp:** atoms touch along the face diagonal, \\(\\sqrt{2}a = 4r\\); Z = 4; efficiency 74%, the highest possible.",
      formula: {
        label: "Packing efficiency",
        latex: "\\text{P.E.} = \\frac{Z \\times \\frac{4}{3}\\pi r^3}{a^3} \\times 100\\%",
      },
      authoredExample: {
        prompt: "Derive the packing efficiency of a face centred cubic (ccp) unit cell.",
        steps: [
          "In fcc the atoms touch along the face diagonal: \\(\\sqrt{2}a = 4r\\), so \\(a = 2\\sqrt{2}\\,r\\) and \\(a^3 = 16\\sqrt{2}\\,r^3\\).",
          "Atoms per cell: \\(8 \\times \\tfrac{1}{8} + 6 \\times \\tfrac{1}{2} = 4\\). Their volume is \\(4 \\times \\tfrac{4}{3}\\pi r^3 = \\tfrac{16}{3}\\pi r^3\\).",
          "\\(\\text{P.E.} = \\dfrac{\\tfrac{16}{3}\\pi r^3}{16\\sqrt{2}\\,r^3} \\times 100 = \\dfrac{\\pi}{3\\sqrt{2}} \\times 100 \\approx 74\\%\\).",
        ],
        answer: "74%",
      },
      selfCheckExample: {
        prompt: "In a bcc cell the edge is a. What is the radius of the atom in terms of a?",
        steps: [
          "The atoms touch along the body diagonal, whose length is \\(\\sqrt{3}a\\).",
          "The diagonal holds 4 radii: \\(\\sqrt{3}a = 4r\\).",
        ],
        answer: "r = √3 a / 4 ≈ 0.433a",
      },
      practiceSet: [
        { prompt: "What percentage of a simple cubic unit cell is empty?", answer: "About 47.6%" },
        { prompt: "Along which line do the atoms touch in an fcc unit cell?", answer: "Along the face diagonal" },
        { prompt: "Arrange simple cubic, bcc and fcc in increasing order of packing efficiency.", answer: "Simple cubic (52.4%) < bcc (68%) < fcc (74%)" },
      ],
      pyqExampleId: "0f0d2623-1adb-428f-825d-aad377c6c57e",
      traps: [
        {
          title: "The wrong touching line",
          body: "Simple cubic touches along the edge, bcc along the body diagonal (√3a), fcc along the face diagonal (√2a). Using the wrong diagonal gives a wrong radius and a wrong answer.",
        },
        {
          title: "Forgetting Z",
          body: "Multiply the volume of one sphere by the number of atoms in the cell: 2 for bcc, 4 for fcc. Without it bcc comes out as 34%.",
        },
      ],
    },
  ],
};
