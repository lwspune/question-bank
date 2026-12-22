import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_TG_LINEFORM_NOTE: SubtopicNote = {
  subtopicName: "Equation of a Line in Space",
  title: "Equation of a Line in Space",
  oneLineDefinition:
    "A line in space is fixed by one point on it and one vector along it: r = a + λb in vector form, and three equal fractions in Cartesian form.",
  whyItMatters:
    "4 questions, and the derivation of this equation came in every year from 2024 to 2026. The 2024 paper asked it for 5 marks in both vector and Cartesian form (question 50); 2025 and 2026 Exam 1 asked the vector form alone for 3 marks (question 37 both times). The fourth is a 2025 MCQ asking for the equations of the y-axis.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamtg-vecline",
      name: "Vector equation of a line: the derivation",
      intuition:
        "Start at the given point A and move along the given vector \\(\\vec{b}\\), forwards or backwards, by any amount. Every point P you can reach this way is on the line, and its position vector is \\(\\vec{a}\\) plus a multiple of \\(\\vec{b}\\). The multiple, \\(\\lambda\\), is different for each point.",
      definition:
        "The derivation, one step a line (a 3-mark answer):\n" +
        "- Let A be the given point with position vector \\(\\vec{a}\\) with respect to the origin O, and let the line be parallel to the given vector \\(\\vec{b}\\).\n" +
        "- Let P be any point on the line, with position vector \\(\\vec{r}\\).\n" +
        "- \\(\\vec{AP}\\) is parallel to \\(\\vec{b}\\), so \\(\\vec{AP} = \\lambda\\vec{b}\\) for some real number \\(\\lambda\\).\n" +
        "- But \\(\\vec{AP} = \\vec{OP} - \\vec{OA} = \\vec{r} - \\vec{a}\\).\n" +
        "- So \\(\\vec{r} - \\vec{a} = \\lambda\\vec{b}\\), that is \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\).\n" +
        "- Conversely, each value of \\(\\lambda\\) gives the position vector of a point on the line, so this is the vector equation of the line.",
      formula: {
        label: "Vector equation of the line through a point parallel to a vector",
        latex: "\\vec{r} = \\vec{a} + \\lambda\\vec{b},\\quad \\lambda \\in \\mathbb{R}",
        symbols: [
          { symbol: "\\(\\vec{a}\\)", meaning: "position vector of the given point A" },
          { symbol: "\\(\\vec{b}\\)", meaning: "the given vector the line is parallel to" },
          { symbol: "\\(\\vec{r}\\)", meaning: "position vector of any point P of the line" },
          { symbol: "\\(\\lambda\\)", meaning: "a real number (the parameter)" },
        ],
      },
      authoredExample: {
        prompt: "Find the vector equation of the line through the point \\((3, -1, 4)\\) parallel to the vector \\(2\\hat{i} + 5\\hat{j} - \\hat{k}\\).",
        steps: [
          "The point gives \\(\\vec{a} = 3\\hat{i} - \\hat{j} + 4\\hat{k}\\).",
          "The given vector is \\(\\vec{b} = 2\\hat{i} + 5\\hat{j} - \\hat{k}\\).",
          "Put both in \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\).",
        ],
        answer: "\\(\\vec{r} = (3\\hat{i} - \\hat{j} + 4\\hat{k}) + \\lambda(2\\hat{i} + 5\\hat{j} - \\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Which point of the line \\(\\vec{r} = (2\\hat{i} + \\hat{j} - 3\\hat{k}) + \\lambda(\\hat{i} - 2\\hat{j} + 4\\hat{k})\\) has \\(\\lambda = -1\\)?",
        steps: ["\\((2\\hat{i} + \\hat{j} - 3\\hat{k}) - (\\hat{i} - 2\\hat{j} + 4\\hat{k}) = \\hat{i} + 3\\hat{j} - 7\\hat{k}\\)."],
        answer: "\\((1, 3, -7)\\)",
      },
      practiceSet: [
        { prompt: "Find the vector equation of the line through \\(A(1, 0, -2)\\) and \\(B(4, 2, 3)\\).", answer: "\\(\\vec{AB} = 3\\hat{i} + 2\\hat{j} + 5\\hat{k}\\), so \\(\\vec{r} = (\\hat{i} - 2\\hat{k}) + \\lambda(3\\hat{i} + 2\\hat{j} + 5\\hat{k})\\)" },
        { prompt: "Does the point \\((7, -3, 5)\\) lie on the line \\(\\vec{r} = (\\hat{i} + \\hat{j} - \\hat{k}) + \\lambda(3\\hat{i} - 2\\hat{j} + 3\\hat{k})\\)?", answer: "Yes: \\(\\lambda = 2\\) gives \\(1 + 6 = 7\\), \\(1 - 4 = -3\\) and \\(-1 + 6 = 5\\)" },
      ],
      pyqExampleId: "01810654-b638-4d4e-85f0-9bc31d3c2413",
      traps: [
        {
          title: "Subtracting the wrong way round",
          body: "\\(\\vec{AP}\\) is \"end minus start\": \\(\\vec{OP} - \\vec{OA} = \\vec{r} - \\vec{a}\\). Writing \\(\\vec{a} - \\vec{r}\\) turns the final line into \\(\\vec{r} = \\vec{a} - \\lambda\\vec{b}\\) by a wrong step, and the step mark goes.",
        },
        {
          title: "Not saying what λ is",
          body: "The derivation needs the sentence \"for some real number \\(\\lambda\\)\" and the closing line that each \\(\\lambda\\) gives one point of the line. A bare formula with no reasons earns the formula mark only.",
        },
        {
          title: "Confusing b with its length",
          body: "\\(\\vec{b}\\) is a vector along the line; \\(|\\vec{b}|\\) is just a number. The equation multiplies \\(\\lambda\\) by the vector, so keep the arrow on \\(\\vec{b}\\) in every line.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamtg-cartline",
      name: "Cartesian form of the line, and the axes",
      intuition:
        "Write the vector equation component by component. Each coordinate is the point's coordinate plus \\(\\lambda\\) times a direction ratio. Solve each of the three for \\(\\lambda\\) and set them equal: that is the Cartesian form. An axis is the simplest line of all: two of the coordinates stay zero.",
      definition:
        "Deriving the Cartesian form from \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\) (with the vector form above, a 5-mark answer):\n" +
        "- Let A be \\((x_1, y_1, z_1)\\), let P be \\((x, y, z)\\) and let the direction ratios be \\(a, b, c\\).\n" +
        "- Then \\(\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}\\), \\(\\vec{a} = x_1\\hat{i} + y_1\\hat{j} + z_1\\hat{k}\\), \\(\\vec{b} = a\\hat{i} + b\\hat{j} + c\\hat{k}\\).\n" +
        "- Equating the coefficients of \\(\\hat{i}, \\hat{j}, \\hat{k}\\): \\(x = x_1 + \\lambda a\\), \\(y = y_1 + \\lambda b\\), \\(z = z_1 + \\lambda c\\). These are the parametric equations.\n" +
        "- Eliminating \\(\\lambda\\): \\(\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}\\).\n" +
        "- With direction cosines \\(l, m, n\\): \\(\\dfrac{x - x_1}{l} = \\dfrac{y - y_1}{m} = \\dfrac{z - z_1}{n}\\).\n" +
        "- The axes: every point of the x-axis is \\((x, 0, 0)\\), so the x-axis is \\(y = 0, z = 0\\). The y-axis is \\(x = 0, z = 0\\) and the z-axis is \\(x = 0, y = 0\\).",
      formula: {
        label: "Cartesian equation of the line through (x₁, y₁, z₁) with direction ratios a, b, c",
        latex: "\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}",
        symbols: [
          { symbol: "\\((x_1, y_1, z_1)\\)", meaning: "the given point on the line" },
          { symbol: "\\(a, b, c\\)", meaning: "direction ratios of the line" },
        ],
      },
      authoredExample: {
        prompt: "Write the Cartesian and parametric equations of the line through \\((-2, 3, 0)\\) with direction ratios \\(4, -1, 5\\).",
        steps: [
          "Here \\(x_1 = -2\\), \\(y_1 = 3\\), \\(z_1 = 0\\) and \\(a, b, c = 4, -1, 5\\).",
          "Cartesian: \\(\\dfrac{x + 2}{4} = \\dfrac{y - 3}{-1} = \\dfrac{z}{5}\\).",
          "Parametric: \\(x = -2 + 4\\lambda\\), \\(y = 3 - \\lambda\\), \\(z = 5\\lambda\\).",
        ],
        answer: "\\(\\dfrac{x + 2}{4} = \\dfrac{y - 3}{-1} = \\dfrac{z}{5}\\); \\(x = -2 + 4\\lambda,\\ y = 3 - \\lambda,\\ z = 5\\lambda\\)",
      },
      selfCheckExample: {
        prompt: "Write the parametric equations of the line \\(\\dfrac{x - 1}{2} = \\dfrac{y + 4}{3} = \\dfrac{z - 6}{-2}\\).",
        steps: ["Put each fraction equal to \\(\\lambda\\) and solve for the coordinate."],
        answer: "\\(x = 1 + 2\\lambda\\), \\(y = -4 + 3\\lambda\\), \\(z = 6 - 2\\lambda\\)",
      },
      practiceSet: [
        { prompt: "Write the line \\(\\dfrac{x - 5}{3} = \\dfrac{y + 2}{7} = \\dfrac{z - 1}{-4}\\) in vector form.", answer: "\\(\\vec{r} = (5\\hat{i} - 2\\hat{j} + \\hat{k}) + \\lambda(3\\hat{i} + 7\\hat{j} - 4\\hat{k})\\)" },
        { prompt: "Write the equations of the x-axis.", answer: "\\(y = 0,\\ z = 0\\), since every point of it is \\((x, 0, 0)\\)" },
      ],
      pyqExampleId: "05bf1148-7d73-4df4-952a-3b61d097bc64",
      traps: [
        {
          title: "Naming the axis by its zeros",
          body: "The y-axis is the line where \\(x\\) and \\(z\\) are zero, so its equations are \\(x = 0, z = 0\\). The pair \\(x = 0, y = 0\\) leaves only \\(z\\) free, which is the z-axis: the option a hurried student picks.",
        },
        {
          title: "A numerator with no number",
          body: "\\(\\dfrac{z}{5}\\) means \\(\\dfrac{z - 0}{5}\\): the point has \\(z_1 = 0\\) and the direction ratio is 5. Do not take 5 as the coordinate.",
        },
        {
          title: "Skipping the parametric step",
          body: "In a 5-mark derivation the line \"equating the coefficients of \\(\\hat{i}, \\hat{j}, \\hat{k}\\)\" and the three parametric equations each carry marks. Jumping from the vector form straight to the fractions loses them.",
        },
      ],
    },
  ],
};
