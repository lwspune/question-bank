import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_TG_LINEEQ_NOTE: SubtopicNote = {
  subtopicName: "Equation of a Line in Space",
  title: "Equation of a Line in Space",
  oneLineDefinition:
    "A line in space is fixed by one point on it and a vector along it: the vector form is r = a + λb, and the Cartesian form shows the same point and direction in three equal fractions.",
  whyItMatters:
    "5 questions, at least one every year from 2023 to 2026. Four are 2-mark answers asking for the line through a point parallel to a vector: the point (1, 2, 3) with direction 3, 2, −2 came in 2023 and again in 2026, the point (2, −1, 4) in 2024 and (5, 2, −4) in 2025. The fifth, a one-mark part in 2026, asks for the Cartesian form of the line through (x₁, y₁, z₁) with direction cosines l, m, n.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmtg-vecform",
      name: "Vector equation of a line through a point",
      intuition:
        "Stand at the given point A and walk along the given vector \\(\\vec{b}\\). Any point P you can reach is A plus some multiple of \\(\\vec{b}\\), so its position vector is \\(\\vec{a} + \\lambda\\vec{b}\\). Each real value of \\(\\lambda\\) gives one point of the line.",
      definition:
        "- The line through the point with position vector \\(\\vec{a}\\) and parallel to \\(\\vec{b}\\) is \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\), where \\(\\lambda\\) is any real number.\n" +
        "- A point given as coordinates \\((x_1, y_1, z_1)\\) has position vector \\(\\vec{a} = x_1\\hat{i} + y_1\\hat{j} + z_1\\hat{k}\\). A zero coordinate simply drops out.\n" +
        "- The components of \\(\\vec{b} = a\\hat{i} + b\\hat{j} + c\\hat{k}\\) are direction ratios of the line.\n" +
        "- A line parallel to another line has the same \\(\\vec{b}\\) (or any multiple of it).\n" +
        "- A point lies on the line when one value of \\(\\lambda\\) gives all three of its coordinates.",
      formula: {
        label: "Vector equation of a line",
        latex: "\\vec{r} = \\vec{a} + \\lambda\\vec{b}",
        symbols: [
          { symbol: "\\(\\vec{a}\\)", meaning: "position vector of the given point" },
          { symbol: "\\(\\vec{b}\\)", meaning: "a vector along the line" },
          { symbol: "\\(\\lambda\\)", meaning: "a real number, one for each point of the line" },
        ],
      },
      authoredExample: {
        prompt: "Find the vector equation of the line through \\((-2, 4, 1)\\) that is parallel to the line \\(\\vec{r} = \\hat{i} + \\mu(\\hat{i} - 3\\hat{j} + 5\\hat{k})\\).",
        steps: [
          "The point: \\(\\vec{a} = -2\\hat{i} + 4\\hat{j} + \\hat{k}\\).",
          "A parallel line has the same direction: \\(\\vec{b} = \\hat{i} - 3\\hat{j} + 5\\hat{k}\\).",
          "Put them in \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\).",
        ],
        answer: "\\(\\vec{r} = (-2\\hat{i} + 4\\hat{j} + \\hat{k}) + \\lambda(\\hat{i} - 3\\hat{j} + 5\\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Find the point of the line \\(\\vec{r} = (\\hat{i} - 2\\hat{j}) + \\lambda(3\\hat{i} + \\hat{j} + 2\\hat{k})\\) given by \\(\\lambda = 2\\).",
        steps: ["\\((\\hat{i} - 2\\hat{j}) + 2(3\\hat{i} + \\hat{j} + 2\\hat{k}) = 7\\hat{i} + 0\\hat{j} + 4\\hat{k}\\)."],
        answer: "\\((7, 0, 4)\\)",
      },
      practiceSet: [
        { prompt: "Write the position vector of the point \\((-3, 0, 7)\\).", answer: "\\(-3\\hat{i} + 7\\hat{k}\\)" },
        { prompt: "Does the point \\((4, 1, 2)\\) lie on the line \\(\\vec{r} = (\\hat{i} - \\hat{j}) + \\lambda(3\\hat{i} + 2\\hat{j} + 2\\hat{k})\\)?", answer: "Yes, \\(\\lambda = 1\\) gives all three coordinates" },
      ],
      pyqExampleId: "be674dc4-6ba8-4c92-98c6-f5cbbd475443",
      traps: [
        {
          title: "Swapping the point and the direction",
          body: "\\(\\vec{r} = \\vec{b} + \\lambda\\vec{a}\\) is a different line. The fixed point goes first, alone; the direction is the one multiplied by \\(\\lambda\\).",
        },
        {
          title: "Leaving out the brackets",
          body: "Write \\(\\lambda(\\hat{i} - 3\\hat{j} + 5\\hat{k})\\), not \\(\\lambda\\hat{i} - 3\\hat{j} + 5\\hat{k}\\). Without the bracket only the first component is multiplied by \\(\\lambda\\).",
        },
        {
          title: "Writing the answer without r",
          body: "The equation is \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\). Writing only \\(\\vec{a} + \\lambda\\vec{b}\\) is not an equation; start the answer with \\(\\vec{r} =\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmtg-cartform",
      name: "Cartesian form of the line",
      intuition:
        "Write \\(\\vec{r}\\) as \\(x\\hat{i} + y\\hat{j} + z\\hat{k}\\) and compare the three components of \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\). Each gives \\(\\lambda\\) in terms of one coordinate, and setting the three values of \\(\\lambda\\) equal gives the Cartesian form.",
      definition:
        "Deriving it from the vector form:\n" +
        "- Let \\(\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}\\), \\(\\vec{a} = x_1\\hat{i} + y_1\\hat{j} + z_1\\hat{k}\\) and \\(\\vec{b} = a\\hat{i} + b\\hat{j} + c\\hat{k}\\).\n" +
        "- Comparing components of \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\): \\(x = x_1 + \\lambda a\\), \\(y = y_1 + \\lambda b\\), \\(z = z_1 + \\lambda c\\).\n" +
        "- Remove \\(\\lambda\\): \\(\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}\\).\n" +
        "- With direction cosines \\(l, m, n\\) in place of \\(a, b, c\\): \\(\\dfrac{x - x_1}{l} = \\dfrac{y - y_1}{m} = \\dfrac{z - z_1}{n}\\).\n" +
        "- When a question says \"find the equation of the line\", give both forms.",
      formula: {
        label: "Cartesian equation of a line",
        latex: "\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}",
        symbols: [
          { symbol: "\\((x_1, y_1, z_1)\\)", meaning: "a point on the line" },
          { symbol: "\\(a, b, c\\)", meaning: "direction ratios of the line" },
        ],
      },
      authoredExample: {
        prompt: "Write the line \\(\\dfrac{x + 2}{3} = \\dfrac{y - 5}{-4} = \\dfrac{z}{6}\\) in vector form.",
        steps: [
          "Each numerator is zero at the point: \\(x = -2\\), \\(y = 5\\), \\(z = 0\\). So \\(\\vec{a} = -2\\hat{i} + 5\\hat{j}\\).",
          "The denominators are the direction ratios: \\(\\vec{b} = 3\\hat{i} - 4\\hat{j} + 6\\hat{k}\\).",
          "Write \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\).",
        ],
        answer: "\\(\\vec{r} = (-2\\hat{i} + 5\\hat{j}) + \\lambda(3\\hat{i} - 4\\hat{j} + 6\\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Through which point does \\(\\dfrac{x - 4}{2} = \\dfrac{y + 1}{5} = \\dfrac{z + 3}{-1}\\) pass, and what are its direction ratios?",
        steps: ["Set each numerator to zero, then read the denominators."],
        answer: "The point \\((4, -1, -3)\\); direction ratios \\(2, 5, -1\\)",
      },
      practiceSet: [
        { prompt: "Write \\(\\vec{r} = (2\\hat{i} - \\hat{k}) + \\lambda(\\hat{i} + 4\\hat{j} - 2\\hat{k})\\) in Cartesian form.", answer: "\\(\\dfrac{x - 2}{1} = \\dfrac{y}{4} = \\dfrac{z + 1}{-2}\\)" },
        { prompt: "Write the Cartesian equation of the line through \\((0, -1, 4)\\) whose direction cosines are \\(\\dfrac{2}{3}, -\\dfrac{1}{3}, \\dfrac{2}{3}\\).", answer: "\\(\\dfrac{x}{2/3} = \\dfrac{y + 1}{-1/3} = \\dfrac{z - 4}{2/3}\\)" },
      ],
      pyqExampleId: "46b9f319-3908-47be-a0d8-2586fc6f33f9",
      traps: [
        {
          title: "Keeping the printed sign of the point",
          body: "\\(x + 2\\) is \\(x - (-2)\\), so the point has \\(x_1 = -2\\). Reading it as 2 puts the line through the wrong point.",
        },
        {
          title: "A coefficient on x, y or z",
          body: "In \\(\\dfrac{2x - 1}{3}\\) the x-ratio is not 3. Write it as \\(\\dfrac{x - \\frac{1}{2}}{3/2}\\) first: the point has \\(x_1 = \\dfrac{1}{2}\\) and the ratio is \\(\\dfrac{3}{2}\\).",
        },
        {
          title: "Giving one form when the equation is asked",
          body: "\"Find the equation of the line\" without a named form is safest answered in both forms: the vector form and then the Cartesian form from it.",
        },
      ],
    },
  ],
};
