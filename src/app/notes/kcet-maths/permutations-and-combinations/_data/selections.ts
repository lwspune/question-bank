import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_PC_SELECTIONS_NOTE: SubtopicNote = {
  subtopicName: "Selections and Combination Rules",
  title: "Selections and Combination Rules",
  oneLineDefinition:
    "Counting chords, triangles and diagonals from points, and adding a chain of combinations with one rule.",
  whyItMatters:
    "3 questions, all of them EASY. In a selection the order does not matter, so use nCr.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmpc-geometry",
      name: "Chords, triangles and diagonals",
      intuition:
        "A chord is fixed by two points and a triangle by three. It does not matter which point you name first. So these are selections.",
      definition:
        "- \\(^nC_r=\\dfrac{n!}{r!\\,(n-r)!}\\) and \\(^nC_r={}^nC_{n-r}\\).\n" +
        "- \\(n\\) points on a circle: \\(^nC_2\\) chords and \\(^nC_3\\) triangles, because no three of them are in line.\n" +
        "- Diagonals of a polygon with \\(n\\) sides: \\(^nC_2-n=\\dfrac{n(n-3)}{2}\\).\n" +
        "- If \\(k\\) points lie on one line, take away \\(^kC_3\\) from the triangles.",
      visualizationSlug: "pc-geometric-counting-diagram",
      formula: {
        label: "Diagonals of a polygon",
        latex: "{}^nC_2-n=\\dfrac{n(n-3)}{2}",
      },
      authoredExample: {
        prompt: "7 points lie on a circle. How many chords and how many triangles do they give?",
        steps: [
          "Chords: \\(^7C_2=21\\).",
          "Triangles: \\(^7C_3=35\\).",
        ],
        answer: "21 chords and 35 triangles",
      },
      selfCheckExample: {
        prompt: "A polygon has 35 diagonals. How many sides has it?",
        steps: [
          "\\(n(n-3)=70\\).",
          "\\(10\\times7=70\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "Diagonals of a hexagon?", answer: "9" },
        { prompt: "\\(^9C_7\\)?", answer: "36" },
        { prompt: "Handshakes among 12 people?", answer: "66" },
        { prompt: "5 points, 3 of them in one line. Triangles?", answer: "9" },
      ],
      pyqExampleId: "0717b2c8-c149-4867-b85e-7cf7b2bc60e3",
      traps: [
        {
          title: "Take away the sides",
          body: "\\(^8C_2=28\\) joins every pair of corners, and that number was printed. Eight of these are sides, so an octagon has 20 diagonals.",
        },
        {
          title: "Check both statements",
          body: "One statement gave the number of chords and the other the number of triangles. Work out both, because one right count does not make the other one right.",
        },
        {
          title: "Points on a circle",
          body: "A straight line meets a circle in at most two points. So no triangle has to be removed. This is why the question says \"on a circle\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmpc-pascal",
      name: "Adding a chain of combinations",
      intuition:
        "Choose 4 people from a class of 31. Either one fixed student is in, which leaves 3 from 30, or that student is out, which leaves 4 from 30. The two cases together are all choices.",
      definition:
        "- \\(^nC_{r-1}+{}^nC_r={}^{n+1}C_r\\).\n" +
        "- The two terms must have the same upper number and lower numbers next to each other.\n" +
        "- In a chain, start with the pair that has the same upper number. Each result pairs with the next term.\n" +
        "- \\(^nC_r={}^nC_s\\) means \\(r=s\\) or \\(r+s=n\\).",
      visualizationSlug: "jee-hockey-stick",
      formula: {
        label: "Pascal's rule",
        latex: "{}^nC_{r-1}+{}^nC_r={}^{n+1}C_r",
      },
      authoredExample: {
        prompt: "Simplify \\(^{20}C_5+{}^{20}C_6+{}^{21}C_5\\).",
        steps: [
          "\\(^{20}C_5+{}^{20}C_6={}^{21}C_6\\).",
          "\\(^{21}C_6+{}^{21}C_5={}^{22}C_6\\).",
        ],
        answer: "\\(^{22}C_6\\)",
      },
      selfCheckExample: {
        prompt: "\\(^{15}C_r={}^{15}C_{r+3}\\). Find \\(r\\).",
        steps: [
          "The lower numbers differ, so they add up to 15.",
          "\\(2r+3=15\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "\\(^{10}C_2+{}^{10}C_3\\)?", answer: "\\(^{11}C_3=165\\)" },
        { prompt: "\\(^nC_4={}^nC_6\\). \\(n\\)?", answer: "10" },
        { prompt: "\\(^6C_0+{}^6C_1\\)?", answer: "7" },
        { prompt: "\\(^8C_3+{}^8C_4\\)?", answer: "126" },
      ],
      pyqExampleId: "a6bc696c-8f21-4e3a-ac42-2e2188090db0",
      traps: [
        {
          title: "Start at the end",
          body: "The last two terms, \\(^{45}C_3\\) and \\(^{45}C_4\\), are the pair to join. Starting from \\(^{49}C_3\\) leads nowhere.",
        },
        {
          title: "Which lower number stays",
          body: "The result keeps the larger lower number, and the upper number grows by 1. So the chain ends at \\(^{50}C_4\\), not at \\(^{50}C_3\\).",
        },
        {
          title: "Do not work out the values",
          body: "\\(^{49}C_3\\) alone is 18424. The options are written as combinations, so keep yours in that form.",
        },
      ],
    },
  ],
};
