import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SS_CLOSE_PACKING_NOTE: SubtopicNote = {
  subtopicName: "Close Packed Structures",
  title: "Close Packed Structures and Voids",
  oneLineDefinition:
    "How spheres pack in layers to give hcp and ccp structures, the tetrahedral and octahedral voids left between them, and how many of each there are.",
  whyItMatters:
    "1 question, from the 2023 UP Board paper: what tetrahedral voids are. Learn the shape of each void, the number of spheres around it, and the rule of N octahedral and 2N tetrahedral voids.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcss-voids",
      name: "Close packing, tetrahedral and octahedral voids",
      intuition:
        "Pack marbles in a tray: each marble touches six others, and small hollows are left between them. Put a second layer in some of those hollows and two kinds of gap appear. Where a marble sits over a hollow, the gap below it is closed by four marbles: a tetrahedral void. Where a hollow in the upper layer sits over a hollow in the lower layer, the gap is closed by six: an octahedral void.",
      definition:
        "- In one close-packed layer each sphere touches six others. The second layer sits in the hollows of the first.\n" +
        "- **ABAB…** stacking (third layer directly over the first) gives **hexagonal close packing (hcp)**, as in Mg and Zn. **ABCABC…** stacking gives **cubic close packing (ccp)**, the same as fcc, as in Cu and Ag. Each sphere has 12 nearest neighbours (coordination number 12) in both.\n" +
        "- **Tetrahedral void:** a void surrounded by four spheres whose centres lie at the corners of a regular tetrahedron; it forms where a sphere of one layer sits over a hollow of the layer below.\n" +
        "- **Octahedral void:** a void surrounded by six spheres at the corners of an octahedron; it forms where hollows of two layers lie one over the other.\n" +
        "- For **N** spheres in close packing there are **N octahedral** and **2N tetrahedral** voids. A tetrahedral void is smaller than an octahedral void.",
      formula: {
        label: "Number of voids for N close-packed spheres",
        latex: "\\text{octahedral voids} = N, \\qquad \\text{tetrahedral voids} = 2N",
      },
      authoredExample: {
        prompt: "0.5 mol of atoms form a close-packed structure. How many octahedral and tetrahedral voids are there?",
        steps: [
          "Number of atoms \\(N = 0.5 \\times 6.022 \\times 10^{23} = 3.011 \\times 10^{23}\\).",
          "Octahedral voids = N = \\(3.011 \\times 10^{23}\\).",
          "Tetrahedral voids = 2N = \\(6.022 \\times 10^{23}\\).",
        ],
        answer: "3.011 × 10²³ octahedral and 6.022 × 10²³ tetrahedral voids",
      },
      selfCheckExample: {
        prompt: "Atoms Y form ccp and atoms X fill two thirds of the octahedral voids. What is the formula?",
        steps: [
          "If there are N atoms of Y, there are N octahedral voids.",
          "X fills \\(\\tfrac{2}{3}N\\), so X : Y = 2 : 3.",
        ],
        answer: "X₂Y₃",
      },
      practiceSet: [
        { prompt: "How many spheres surround a tetrahedral void?", answer: "Four" },
        { prompt: "What is the coordination number of a sphere in hcp or ccp?", answer: "12" },
        { prompt: "Which stacking, ABAB or ABCABC, gives cubic close packing?", answer: "ABCABC" },
      ],
      pyqExampleId: "22b46745-a223-4e5b-a939-09ef505ce8b3",
      traps: [
        {
          title: "The void named after its neighbours",
          body: "A tetrahedral void has four neighbours and an octahedral void six. The name tells the shape made by the centres of the surrounding spheres, not the shape of the hole.",
        },
        {
          title: "Swapping N and 2N",
          body: "There are twice as many tetrahedral voids as spheres, and as many octahedral voids as spheres.",
        },
      ],
    },
  ],
};
