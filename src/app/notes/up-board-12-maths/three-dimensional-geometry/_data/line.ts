import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_TG_LINE_NOTE: SubtopicNote = {
  subtopicName: "Equation of a Line in Space",
  title: "Equation of a Line in Space",
  oneLineDefinition:
    "A line through the point a parallel to the vector b is r = a + λb; in Cartesian form (x − x₁)/a = (y − y₁)/b = (z − z₁)/c.",
  whyItMatters:
    "10 questions: 1 in 2023, 2 in 2024, 4 in 2025 and 3 in 2026. The line through (5, 2, −4) parallel to the vector (3, 2, −8) came three times (vector form in 2024 and 2025, Cartesian in 2026), and the line through (3, −2, −5) parallel to (3, 2, −2) in Cartesian form in 2024 and 2025. (x + 3)/2 = (y − 5)/4 = (z + 6)/2 was turned into vector form in 2023 and 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmtg-line-point",
      name: "Line through a point, parallel to a vector",
      intuition:
        "Start at the given point and move any amount λ along the given direction. Every point reached is on the line.",
      definition:
        "- **Vector form:** \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\), where \\(\\vec{a}\\) is the position vector of the point and \\(\\vec{b}\\) the direction.\n" +
        "- **Cartesian form:** through \\((x_1, y_1, z_1)\\) with direction ratios a, b, c: \\(\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}\\).\n" +
        "- A line parallel to another line has the same direction ratios: read them from the denominators of that line.",
      formula: {
        label: "Vector and Cartesian forms",
        latex: "\\vec{r} = \\vec{a} + \\lambda\\vec{b}, \\quad \\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}",
      },
      authoredExample: {
        prompt: "Find the vector and Cartesian equations of the line through (2, −1, 3) parallel to \\(4\\hat{i} + \\hat{j} - 2\\hat{k}\\).",
        steps: [
          "\\(\\vec{a} = 2\\hat{i} - \\hat{j} + 3\\hat{k}\\), \\(\\vec{b} = 4\\hat{i} + \\hat{j} - 2\\hat{k}\\).",
          "Cartesian: subtract the point in each numerator, put the ratios below.",
        ],
        answer: "\\(\\vec{r} = 2\\hat{i} - \\hat{j} + 3\\hat{k} + \\lambda(4\\hat{i} + \\hat{j} - 2\\hat{k})\\); \\(\\dfrac{x - 2}{4} = \\dfrac{y + 1}{1} = \\dfrac{z - 3}{-2}\\)",
      },
      selfCheckExample: {
        prompt: "Give the direction ratios of \\(\\dfrac{x - 4}{2} = \\dfrac{y + 1}{-3} = \\dfrac{z}{5}\\).",
        steps: ["Read the denominators."],
        answer: "2, −3, 5",
      },
      practiceSet: [
        { prompt: "Cartesian equation of the line through (0, 1, −1) parallel to \\(\\hat{i} + 2\\hat{j} + 3\\hat{k}\\).", answer: "\\(\\dfrac{x}{1} = \\dfrac{y - 1}{2} = \\dfrac{z + 1}{3}\\)" },
        { prompt: "Line through (1, 1, 1) parallel to \\(\\dfrac{x - 2}{1} = \\dfrac{y + 3}{4} = \\dfrac{z}{-1}\\).", answer: "\\(\\dfrac{x - 1}{1} = \\dfrac{y - 1}{4} = \\dfrac{z - 1}{-1}\\)" },
      ],
      pyqExampleId: "634e4e85-9490-4fb6-b55f-739cef15e380",
      traps: [
        {
          title: "Signs of the point",
          body: "A point with y = −2 gives \\(y + 2\\) in the numerator, not \\(y - 2\\).",
        },
        {
          title: "Using the other line's point",
          body: "For a line parallel to a given line, borrow only its direction ratios. The point comes from your own question.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmtg-convert",
      name: "Cartesian form to vector form",
      intuition:
        "The Cartesian form already holds a point (from the numerators) and a direction (from the denominators). Write the point as a and the direction as b.",
      definition:
        "- From \\(\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}\\): point \\((x_1, y_1, z_1)\\), direction \\(a\\hat{i} + b\\hat{j} + c\\hat{k}\\).\n" +
        "- So \\(\\vec{r} = (x_1\\hat{i} + y_1\\hat{j} + z_1\\hat{k}) + \\lambda(a\\hat{i} + b\\hat{j} + c\\hat{k})\\).\n" +
        "- Each numerator must read (x − number) with coefficient 1. Rewrite \\(\\dfrac{6 - x}{2}\\) as \\(\\dfrac{x - 6}{-2}\\) first.\n" +
        "- Going the other way, write \\(\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}\\), compare components and eliminate λ.",
      formula: {
        label: "Reading a Cartesian line",
        latex: "\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c} \\Rightarrow \\vec{r} = \\vec{a} + \\lambda(a\\hat{i} + b\\hat{j} + c\\hat{k})",
      },
      authoredExample: {
        prompt: "Write \\(\\dfrac{x - 2}{5} = \\dfrac{y + 1}{-2} = \\dfrac{z}{3}\\) in vector form.",
        steps: [
          "Point: (2, −1, 0). Direction: \\(5\\hat{i} - 2\\hat{j} + 3\\hat{k}\\).",
        ],
        answer: "\\(\\vec{r} = 2\\hat{i} - \\hat{j} + \\lambda(5\\hat{i} - 2\\hat{j} + 3\\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Which point lies on \\(\\dfrac{x + 2}{3} = \\dfrac{y - 1}{1} = \\dfrac{z + 5}{4}\\)?",
        steps: ["Each numerator is zero there."],
        answer: "(−2, 1, −5)",
      },
      practiceSet: [
        { prompt: "Write \\(\\dfrac{6 - x}{2} = \\dfrac{y}{3} = \\dfrac{z + 1}{1}\\) in vector form.", answer: "\\(\\vec{r} = 6\\hat{i} - \\hat{k} + \\lambda(-2\\hat{i} + 3\\hat{j} + \\hat{k})\\)" },
        { prompt: "Write \\(\\vec{r} = \\hat{i} + 2\\hat{j} + \\lambda(3\\hat{i} - \\hat{j} + 4\\hat{k})\\) in Cartesian form.", answer: "\\(\\dfrac{x - 1}{3} = \\dfrac{y - 2}{-1} = \\dfrac{z}{4}\\)" },
      ],
      pyqExampleId: "860fd1ea-b5f2-4b6f-ade4-309224713983",
      traps: [
        {
          title: "Copying the signs",
          body: "\\(x + 3\\) means \\(x_1 = -3\\). The point has the opposite sign to the number in the bracket.",
        },
        {
          title: "Coefficient of x not 1",
          body: "In \\(\\dfrac{6 - x}{2}\\) the coefficient of x is −1. Rewrite it as \\(\\dfrac{x - 6}{-2}\\) before reading the direction.",
        },
      ],
    },
  ],
};
