import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_VA_COMPONENTS_NOTE: SubtopicNote = {
  subtopicName: "Components and Direction Cosines",
  title: "Components and Direction Cosines",
  oneLineDefinition:
    "A vector with components x, y, z has magnitude √(x² + y² + z²), and its direction cosines are its components divided by that magnitude.",
  whyItMatters:
    "5 questions: 1 in 2024 and 4 in 2025. The direction cosines of the vector with components (1, 1, −2) came in 2024 and again as a 2025 MCQ; another 2025 question first adds two vectors and asks for the direction cosines of the sum. The other two: the vector PQ for P(2, 3, 0), Q(−1, −2, −4) (an MCQ) and the unit vector along the vector with components (2, 3, 1) (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmva-unit",
      name: "Magnitude and unit vector",
      intuition:
        "Dividing a vector by its own length keeps the direction and shrinks the length to 1.",
      definition:
        "- \\(\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}\\) has **scalar components** x, y, z and **vector components** \\(x\\hat{i}\\), \\(y\\hat{j}\\), \\(z\\hat{k}\\).\n" +
        "- \\(|\\vec{r}| = \\sqrt{x^2 + y^2 + z^2}\\).\n" +
        "- Unit vector along \\(\\vec{r}\\): \\(\\hat{r} = \\dfrac{\\vec{r}}{|\\vec{r}|}\\).\n" +
        "- A vector of length k along \\(\\vec{r}\\) is \\(k\\hat{r}\\).\n" +
        "- For points P and Q, \\(\\overrightarrow{PQ}\\) = (coordinates of Q) − (coordinates of P).",
      formula: {
        label: "Unit vector",
        latex: "\\hat{r} = \\frac{x\\hat{i} + y\\hat{j} + z\\hat{k}}{\\sqrt{x^2 + y^2 + z^2}}",
      },
      authoredExample: {
        prompt: "Find the unit vector along \\(2\\hat{i} - \\hat{j} + 2\\hat{k}\\).",
        steps: [
          "\\(|\\vec{r}| = \\sqrt{4 + 1 + 4} = 3\\).",
          "Divide each component by 3.",
        ],
        answer: "\\(\\dfrac{1}{3}(2\\hat{i} - \\hat{j} + 2\\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\overrightarrow{PQ}\\) for P(1, 2, 3) and Q(4, 0, 1).",
        steps: ["Q minus P, component by component."],
        answer: "\\(3\\hat{i} - 2\\hat{j} - 2\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find a vector of magnitude 10 along \\(3\\hat{i} + 4\\hat{k}\\).", answer: "\\(6\\hat{i} + 8\\hat{k}\\)" },
        { prompt: "Find the unit vector along \\(\\hat{i} + \\hat{j} + \\hat{k}\\).", answer: "\\(\\dfrac{1}{\\sqrt{3}}(\\hat{i} + \\hat{j} + \\hat{k})\\)" },
      ],
      pyqExampleId: "e19a0024-037c-478f-af6b-acf578a6228a",
      traps: [
        {
          title: "Forgetting the square root",
          body: "The magnitude is \\(\\sqrt{x^2 + y^2 + z^2}\\), not \\(x^2 + y^2 + z^2\\).",
        },
        {
          title: "Signs inside the square",
          body: "A negative component squares to a positive number: \\((-2)^2 = 4\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmva-dc",
      name: "Direction cosines of a vector",
      intuition:
        "The direction cosines are the cosines of the angles the vector makes with the three axes. They are just the components of the unit vector.",
      definition:
        "- If \\(\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}\\) makes angles α, β, γ with the x, y, z axes, its direction cosines are \\(l = \\cos\\alpha\\), \\(m = \\cos\\beta\\), \\(n = \\cos\\gamma\\).\n" +
        "- \\(l = \\dfrac{x}{|\\vec{r}|}\\), \\(m = \\dfrac{y}{|\\vec{r}|}\\), \\(n = \\dfrac{z}{|\\vec{r}|}\\).\n" +
        "- \\(l^2 + m^2 + n^2 = 1\\).\n" +
        "- x, y, z themselves are **direction ratios**: any multiple of them is also a set of direction ratios.",
      formula: {
        label: "Direction cosines",
        latex: "(l, m, n) = \\left(\\frac{x}{|\\vec{r}|}, \\frac{y}{|\\vec{r}|}, \\frac{z}{|\\vec{r}|}\\right)",
      },
      authoredExample: {
        prompt: "Find the direction cosines of \\(2\\hat{i} + 3\\hat{j} - 6\\hat{k}\\).",
        steps: [
          "\\(|\\vec{r}| = \\sqrt{4 + 9 + 36} = 7\\).",
          "Divide each component by 7.",
        ],
        answer: "\\(\\left(\\dfrac{2}{7}, \\dfrac{3}{7}, -\\dfrac{6}{7}\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Can \\(\\left(\\dfrac{1}{2}, \\dfrac{1}{2}, \\dfrac{1}{2}\\right)\\) be direction cosines?",
        steps: ["\\(l^2 + m^2 + n^2 = \\dfrac{3}{4} \\ne 1\\)."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Find the direction cosines of \\(\\hat{i} - \\hat{j} + \\hat{k}\\).", answer: "\\(\\left(\\dfrac{1}{\\sqrt{3}}, -\\dfrac{1}{\\sqrt{3}}, \\dfrac{1}{\\sqrt{3}}\\right)\\)" },
        { prompt: "Find the direction cosines of the sum of \\(\\hat{i} + 2\\hat{j}\\) and \\(\\hat{i} + 2\\hat{k}\\).", answer: "\\(\\left(\\dfrac{1}{\\sqrt{3}}, \\dfrac{1}{\\sqrt{3}}, \\dfrac{1}{\\sqrt{3}}\\right)\\)" },
      ],
      pyqExampleId: "ef4b0b28-7d4d-4169-b2cf-ed2583638dd5",
      traps: [
        {
          title: "Ratios are not cosines",
          body: "The components x, y, z are direction ratios. Divide by the magnitude to get direction cosines.",
        },
        {
          title: "Keep the signs",
          body: "A negative component gives a negative direction cosine: the angle with that axis is obtuse.",
        },
      ],
    },
  ],
};
