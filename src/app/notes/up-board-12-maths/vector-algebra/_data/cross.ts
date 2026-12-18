import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_VA_CROSS_NOTE: SubtopicNote = {
  subtopicName: "Vector (Cross) Product",
  title: "Vector (Cross) Product",
  oneLineDefinition:
    "a × b is a vector of length |a||b| sin θ, perpendicular to both a and b; its length is the area of the parallelogram on a and b.",
  whyItMatters:
    "20 questions: 2 in 2023, 7 in 2024, 8 in 2025 and 3 in 2026. 11 are areas: the parallelogram on (3, 2, 2) and (1, 2, −2) came in 2024 and 2025, the one on (3, 1, 4) and (1, −1, 1) in 2024 and 2026, and the proof that the area of triangle ABC is ½|a × b + b × c + c × a| in 2024 and 2026. a × (b + c) + b × (c + a) + c × (a + b) was asked in 2023 and 2024, and a unit vector perpendicular to two given vectors in 2024 and 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmva-cross-basic",
      name: "The cross product and its rules",
      intuition:
        "Unlike the dot product, the cross product is a vector. Its direction is set by the right-hand rule, so swapping the order flips it.",
      definition:
        "- \\(\\vec{a} \\times \\vec{b} = |\\vec{a}|\\,|\\vec{b}|\\sin\\theta\\,\\hat{n}\\), with \\(\\hat{n}\\) perpendicular to both by the right-hand rule.\n" +
        "- \\(\\hat{i} \\times \\hat{j} = \\hat{k}\\), \\(\\hat{j} \\times \\hat{k} = \\hat{i}\\), \\(\\hat{k} \\times \\hat{i} = \\hat{j}\\); reversing the order changes the sign.\n" +
        "- \\(\\hat{i} \\times \\hat{i} = \\hat{j} \\times \\hat{j} = \\hat{k} \\times \\hat{k} = \\vec{0}\\), and \\(\\vec{a} \\times \\vec{a} = \\vec{0}\\).\n" +
        "- \\(\\vec{b} \\times \\vec{a} = -\\,\\vec{a} \\times \\vec{b}\\), and \\(\\vec{a} \\times (\\vec{b} + \\vec{c}) = \\vec{a} \\times \\vec{b} + \\vec{a} \\times \\vec{c}\\).\n" +
        "- \\(\\vec{a} \\times \\vec{b} = \\vec{0}\\) for non-zero vectors means they are parallel.",
      formula: {
        label: "In components",
        latex: "\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Find \\(\\vec{a} \\times \\vec{b}\\) and its length for \\(\\vec{a} = \\hat{i} + 2\\hat{j}\\), \\(\\vec{b} = 3\\hat{j} - \\hat{k}\\).",
        steps: [
          "\\(\\hat{i}(2 \\cdot (-1) - 0 \\cdot 3) - \\hat{j}(1 \\cdot (-1) - 0) + \\hat{k}(1 \\cdot 3 - 0)\\).",
          "\\(= -2\\hat{i} + \\hat{j} + 3\\hat{k}\\), length \\(\\sqrt{4 + 1 + 9}\\).",
        ],
        answer: "\\(-2\\hat{i} + \\hat{j} + 3\\hat{k}\\), length \\(\\sqrt{14}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\hat{j} \\times \\hat{i} + \\hat{k} \\times \\hat{k}\\).",
        steps: ["\\(\\hat{j} \\times \\hat{i} = -\\hat{k}\\) and \\(\\hat{k} \\times \\hat{k} = \\vec{0}\\)."],
        answer: "\\(-\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Write \\((\\vec{a} + \\vec{b}) \\times (\\vec{a} - \\vec{b})\\) in terms of \\(\\vec{a} \\times \\vec{b}\\).", answer: "\\(-2(\\vec{a} \\times \\vec{b})\\)" },
        { prompt: "If \\(|\\vec{a}| = 2\\), \\(|\\vec{b}| = 5\\) and \\(|\\vec{a} \\times \\vec{b}| = 5\\), find θ.", answer: "\\(\\dfrac{\\pi}{6}\\) or \\(\\dfrac{5\\pi}{6}\\)" },
      ],
      pyqExampleId: "d7f2eb85-f79d-446e-905c-70da92f3cd72",
      traps: [
        {
          title: "The middle sign",
          body: "The \\(\\hat{j}\\) term of the determinant carries a minus: \\(-\\hat{j}(a_1b_3 - a_3b_1)\\).",
        },
        {
          title: "Order matters",
          body: "\\(\\hat{i} \\times \\hat{k} = -\\hat{j}\\), not \\(\\hat{j}\\). Follow the cycle i → j → k → i; going backwards adds a minus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmva-perp-unit",
      name: "Unit vector perpendicular to two vectors",
      intuition:
        "a × b is already perpendicular to both. Divide it by its length to get a unit vector; its negative works too.",
      definition:
        "- Unit vectors perpendicular to both \\(\\vec{a}\\) and \\(\\vec{b}\\): \\(\\pm\\dfrac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}\\).\n" +
        "- Sine of the angle between them: \\(\\sin\\theta = \\dfrac{|\\vec{a} \\times \\vec{b}|}{|\\vec{a}|\\,|\\vec{b}|}\\).\n" +
        "- For \\(\\vec{a} + \\vec{b}\\) and \\(\\vec{a} - \\vec{b}\\): their cross product is \\(-2(\\vec{a} \\times \\vec{b})\\), so it points along \\(\\vec{a} \\times \\vec{b}\\).",
      formula: {
        label: "Perpendicular unit vector",
        latex: "\\hat{n} = \\pm\\frac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find a unit vector perpendicular to \\(\\hat{i} + \\hat{j}\\) and \\(\\hat{j} + \\hat{k}\\).",
        steps: [
          "\\(\\vec{a} \\times \\vec{b} = \\hat{i}(1 - 0) - \\hat{j}(1 - 0) + \\hat{k}(1 - 0) = \\hat{i} - \\hat{j} + \\hat{k}\\).",
          "Its length is \\(\\sqrt{3}\\).",
        ],
        answer: "\\(\\pm\\dfrac{1}{\\sqrt{3}}(\\hat{i} - \\hat{j} + \\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Find sin θ for \\(\\hat{i} + \\hat{j}\\) and \\(\\hat{j} + \\hat{k}\\).",
        steps: ["\\(\\dfrac{\\sqrt{3}}{\\sqrt{2}\\cdot\\sqrt{2}}\\)."],
        answer: "\\(\\dfrac{\\sqrt{3}}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the unit vectors perpendicular to \\(\\hat{i}\\) and \\(\\hat{j}\\).", answer: "\\(\\pm\\hat{k}\\)" },
        { prompt: "Find a unit vector perpendicular to \\(\\hat{i} + \\hat{k}\\) and \\(\\hat{i} - \\hat{k}\\).", answer: "\\(\\pm\\hat{j}\\)" },
      ],
      pyqExampleId: "0422ecce-88cb-467c-93d6-1f6cc6a8fc51",
      traps: [
        {
          title: "Not normalising",
          body: "\\(\\vec{a} \\times \\vec{b}\\) is perpendicular but rarely of length 1. Divide by its magnitude.",
        },
        {
          title: "Only one sign",
          body: "Both \\(\\hat{n}\\) and \\(-\\hat{n}\\) are perpendicular unit vectors. Give the ± form.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmva-area",
      name: "Areas of parallelograms and triangles",
      intuition:
        "|a × b| = |a||b| sin θ is base times height for the parallelogram on a and b. A triangle is half of that parallelogram.",
      definition:
        "- Parallelogram with adjacent sides \\(\\vec{a}, \\vec{b}\\): area \\(|\\vec{a} \\times \\vec{b}|\\).\n" +
        "- Parallelogram with diagonals \\(\\vec{d_1}, \\vec{d_2}\\): area \\(\\dfrac{1}{2}|\\vec{d_1} \\times \\vec{d_2}|\\).\n" +
        "- Triangle with two sides \\(\\vec{a}, \\vec{b}\\): area \\(\\dfrac{1}{2}|\\vec{a} \\times \\vec{b}|\\).\n" +
        "- Triangle with vertices A, B, C: area \\(\\dfrac{1}{2}|\\overrightarrow{AB} \\times \\overrightarrow{AC}|\\).\n" +
        "- With position vectors \\(\\vec{a}, \\vec{b}, \\vec{c}\\), expand \\((\\vec{b} - \\vec{a}) \\times (\\vec{c} - \\vec{a})\\) using \\(\\vec{a} \\times \\vec{a} = \\vec{0}\\) and \\(\\vec{b} \\times \\vec{a} = -\\,\\vec{a} \\times \\vec{b}\\).",
      formula: {
        label: "Area of a triangle",
        latex: "\\Delta = \\frac{1}{2}\\left|\\overrightarrow{AB} \\times \\overrightarrow{AC}\\right|",
      },
      authoredExample: {
        prompt: "Find the area of the triangle with vertices A(1, 0, 0), B(0, 2, 0), C(0, 0, 3).",
        steps: [
          "\\(\\overrightarrow{AB} = -\\hat{i} + 2\\hat{j}\\), \\(\\overrightarrow{AC} = -\\hat{i} + 3\\hat{k}\\).",
          "\\(\\overrightarrow{AB} \\times \\overrightarrow{AC} = 6\\hat{i} + 3\\hat{j} + 2\\hat{k}\\), length \\(\\sqrt{36 + 9 + 4} = 7\\).",
        ],
        answer: "\\(\\dfrac{7}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the area of the parallelogram with adjacent sides \\(2\\hat{i}\\) and \\(3\\hat{j}\\).",
        steps: ["\\(2\\hat{i} \\times 3\\hat{j} = 6\\hat{k}\\)."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Find the area of the parallelogram whose diagonals are \\(\\hat{i} + \\hat{j}\\) and \\(\\hat{i} - \\hat{j}\\).", answer: "1" },
        { prompt: "Find the area of the parallelogram with adjacent sides \\(\\hat{i} + \\hat{j} + \\hat{k}\\) and \\(\\hat{i} - \\hat{j}\\).", answer: "\\(\\sqrt{6}\\)" },
      ],
      pyqExampleId: "ac64d25b-252d-403c-90da-bcbb46efb86b",
      traps: [
        {
          title: "Sides or diagonals",
          body: "With adjacent sides the area is \\(|\\vec{a} \\times \\vec{b}|\\); with diagonals it is half of \\(|\\vec{d_1} \\times \\vec{d_2}|\\). Read which one is given.",
        },
        {
          title: "Forgetting the half for a triangle",
          body: "A triangle is half the parallelogram on the same two sides.",
        },
      ],
    },
  ],
};
