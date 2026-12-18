import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_VA_TRIPLE_NOTE: SubtopicNote = {
  subtopicName: "Scalar Triple Product",
  title: "Scalar Triple Product",
  oneLineDefinition:
    "[a b c] = a · (b × c) is the determinant of the three vectors' components; it is zero exactly when the vectors are coplanar.",
  whyItMatters:
    "1 question, in 2023: four points A, B, C, D given by position vectors, to be proved \"collinear\". The four points are not collinear but coplanar, and the scalar triple product of AB, AC and AD is the test for that. The same four points came again in 2026 on the dot product page, asking for the angle between AB and CD.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmva-triple",
      name: "Scalar triple product and coplanarity",
      intuition:
        "|a · (b × c)| is the volume of the box built on a, b and c. If the three vectors lie in one plane the box is flat, so the volume is zero.",
      definition:
        "- \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a} \\cdot (\\vec{b} \\times \\vec{c})\\), a scalar.\n" +
        "- In components it is the determinant of the rows \\((a_1, a_2, a_3)\\), \\((b_1, b_2, b_3)\\), \\((c_1, c_2, c_3)\\).\n" +
        "- Three vectors are coplanar \\(\\iff [\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0\\).\n" +
        "- Four points A, B, C, D are coplanar \\(\\iff [\\overrightarrow{AB}\\;\\overrightarrow{AC}\\;\\overrightarrow{AD}] = 0\\).\n" +
        "- Collinear points are a stronger condition: all the vectors from A are multiples of one vector.",
      formula: {
        label: "As a determinant",
        latex: "[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Find \\([\\hat{i} + \\hat{j}\\;\\;\\hat{j} + \\hat{k}\\;\\;\\hat{i} + \\hat{k}]\\). Are the vectors coplanar?",
        steps: [
          "\\(\\begin{vmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{vmatrix} = 1(1 - 0) - 1(0 - 1) + 0 = 2\\).",
          "It is not zero.",
        ],
        answer: "2; not coplanar",
      },
      selfCheckExample: {
        prompt: "Find \\([\\hat{i}\\;\\hat{j}\\;\\hat{k}]\\).",
        steps: ["\\(\\hat{i} \\cdot (\\hat{j} \\times \\hat{k}) = \\hat{i} \\cdot \\hat{i}\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "For what λ are \\(\\hat{i} + 2\\hat{j} + 3\\hat{k}\\), \\(2\\hat{i} + \\lambda\\hat{j} + \\hat{k}\\) and \\(\\hat{i} + \\hat{j} + \\hat{k}\\) coplanar?", answer: "\\(\\lambda = \\dfrac{3}{2}\\)" },
        { prompt: "Find \\([\\vec{a}\\;\\vec{a}\\;\\vec{b}]\\) for any \\(\\vec{a}, \\vec{b}\\).", answer: "0, since two rows are equal" },
      ],
      pyqExampleId: "9c9e1924-e5f1-415a-8540-ac0097e759d9",
      traps: [
        {
          title: "Coplanar is not collinear",
          body: "Four points can lie in one plane without lying on one line. A zero triple product proves coplanarity only.",
        },
        {
          title: "Vectors from one point",
          body: "For four points, take all three vectors from the same point: \\(\\overrightarrow{AB}\\), \\(\\overrightarrow{AC}\\), \\(\\overrightarrow{AD}\\).",
        },
      ],
    },
  ],
};
