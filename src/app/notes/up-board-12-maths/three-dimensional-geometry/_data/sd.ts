import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_TG_SD_NOTE: SubtopicNote = {
  subtopicName: "Shortest Distance Between Two Lines",
  title: "Shortest Distance Between Two Lines",
  oneLineDefinition:
    "For skew lines r = a₁ + λb₁ and r = a₂ + μb₂ the shortest distance is |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|; parallel lines need a different formula.",
  whyItMatters:
    "19 questions: 5 in 2023, 3 in 2024, 7 in 2025 and 4 in 2026, every one asking for a shortest distance. The parallel lines through (1, 2, −4) and (3, 3, −5) with direction (2, 3, 6) came five times, at least once every year. Among skew lines, the pair through (1, 1, 0) with direction (2, −1, 1) and through (2, 1, −1) with direction (3, −5, 2) came three times (2024 and twice in 2025), with changed numbers in 2025 and 2026, and four other pairs came twice each. One of those pairs is written with a parameter inside each component, such as (1 − t)î + (t − 2)ĵ + …, which must be rewritten first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmtg-skew",
      name: "Skew lines",
      intuition:
        "b₁ × b₂ is perpendicular to both lines, so it points along the shortest gap. Project the vector joining any point of one line to any point of the other onto that direction.",
      definition:
        "- Write both lines as \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b_1}\\) and \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b_2}\\).\n" +
        "- Find \\(\\vec{b_1} \\times \\vec{b_2}\\) and its length, and \\(\\vec{a_2} - \\vec{a_1}\\).\n" +
        "- \\(d = \\left|\\dfrac{(\\vec{a_2} - \\vec{a_1}) \\cdot (\\vec{b_1} \\times \\vec{b_2})}{|\\vec{b_1} \\times \\vec{b_2}|}\\right|\\).\n" +
        "- If d = 0 the lines intersect. If \\(\\vec{b_1} \\times \\vec{b_2} = \\vec{0}\\) they are parallel: use the parallel-lines formula.\n" +
        "- A line given as \\((1 - t)\\hat{i} + (t - 2)\\hat{j} + \\dots\\) splits into the part without t (the point) and the coefficients of t (the direction).",
      formula: {
        label: "Distance between skew lines",
        latex: "d = \\left|\\frac{(\\vec{a_2} - \\vec{a_1}) \\cdot (\\vec{b_1} \\times \\vec{b_2})}{|\\vec{b_1} \\times \\vec{b_2}|}\\right|",
      },
      authoredExample: {
        prompt: "Find the shortest distance between \\(\\vec{r} = \\lambda(\\hat{i} + \\hat{j})\\) and \\(\\vec{r} = \\hat{k} + \\mu(\\hat{i} - \\hat{j})\\).",
        steps: [
          "\\(\\vec{b_1} \\times \\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 1 & 0 \\\\ 1 & -1 & 0 \\end{vmatrix} = -2\\hat{k}\\), length 2.",
          "\\(\\vec{a_2} - \\vec{a_1} = \\hat{k}\\), and \\(\\hat{k} \\cdot (-2\\hat{k}) = -2\\).",
          "\\(d = \\dfrac{|-2|}{2}\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "Write \\(\\vec{r} = (1 + t)\\hat{i} + (2 - t)\\hat{j} + 3t\\hat{k}\\) as \\(\\vec{a} + t\\vec{b}\\).",
        steps: ["Collect the terms without t, then the terms with t."],
        answer: "\\(\\vec{r} = \\hat{i} + 2\\hat{j} + t(\\hat{i} - \\hat{j} + 3\\hat{k})\\)",
      },
      practiceSet: [
        { prompt: "Find the shortest distance between \\(\\vec{r} = 2\\hat{i} + \\lambda\\hat{j}\\) and \\(\\vec{r} = 3\\hat{k} + \\mu\\hat{i}\\).", answer: "3" },
        { prompt: "What does d = 0 tell you about two non-parallel lines?", answer: "They intersect" },
      ],
      pyqExampleId: "fa314690-4884-45ae-99c9-1dd929d38158",
      traps: [
        {
          title: "The middle term of the determinant",
          body: "Most wrong answers here come from the \\(\\hat{j}\\) term of \\(\\vec{b_1} \\times \\vec{b_2}\\). Remember its minus sign.",
        },
        {
          title: "Reading a parameter form",
          body: "In \\((1 - t)\\hat{i}\\) the point part is 1 and the direction part is −1. Split every component this way before using the formula.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmtg-parallel",
      name: "Parallel lines",
      intuition:
        "Parallel lines share one direction b, so b × b is zero and the skew formula breaks. Instead, the gap is the height of the parallelogram on b and the joining vector.",
      definition:
        "- Lines \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b}\\) and \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b}\\) are parallel.\n" +
        "- \\(d = \\dfrac{|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}\\).\n" +
        "- If the two directions are multiples of each other, write both with the same \\(\\vec{b}\\) first.\n" +
        "- Swapping which line is first does not change d.",
      formula: {
        label: "Distance between parallel lines",
        latex: "d = \\frac{|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the distance between \\(\\vec{r} = \\hat{i} + \\lambda(2\\hat{i} - \\hat{j} + 2\\hat{k})\\) and \\(\\vec{r} = 3\\hat{j} + \\mu(2\\hat{i} - \\hat{j} + 2\\hat{k})\\).",
        steps: [
          "\\(\\vec{a_2} - \\vec{a_1} = -\\hat{i} + 3\\hat{j}\\).",
          "\\(\\vec{b} \\times (\\vec{a_2} - \\vec{a_1}) = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 2 & -1 & 2 \\\\ -1 & 3 & 0 \\end{vmatrix} = -6\\hat{i} - 2\\hat{j} + 5\\hat{k}\\), length \\(\\sqrt{65}\\).",
          "\\(|\\vec{b}| = 3\\).",
        ],
        answer: "\\(\\dfrac{\\sqrt{65}}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Are \\(\\vec{r} = \\lambda(\\hat{i} + 2\\hat{j})\\) and \\(\\vec{r} = \\hat{k} + \\mu(2\\hat{i} + 4\\hat{j})\\) parallel?",
        steps: ["\\(2\\hat{i} + 4\\hat{j} = 2(\\hat{i} + 2\\hat{j})\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Distance between \\(\\vec{r} = \\lambda\\hat{i}\\) and \\(\\vec{r} = \\hat{j} + \\mu\\hat{i}\\).", answer: "1" },
        { prompt: "Distance between \\(\\vec{r} = \\lambda(\\hat{i} + \\hat{j} + \\hat{k})\\) and \\(\\vec{r} = 2\\hat{i} + \\mu(\\hat{i} + \\hat{j} + \\hat{k})\\).", answer: "\\(\\dfrac{2\\sqrt{6}}{3}\\)" },
      ],
      pyqExampleId: "0f7c1305-91b2-4248-903d-1968b30c6ce8",
      traps: [
        {
          title: "Using the skew formula",
          body: "For parallel lines \\(\\vec{b_1} \\times \\vec{b_2} = \\vec{0}\\), so the skew formula divides by zero. Check for equal directions first.",
        },
        {
          title: "Dividing by the wrong length",
          body: "Divide by \\(|\\vec{b}|\\), the length of the direction, not of \\(\\vec{a_2} - \\vec{a_1}\\).",
        },
      ],
    },
  ],
};
