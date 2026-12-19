import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_TG_LINE_NOTE: SubtopicNote = {
  subtopicName: "Equation of a Line in Space",
  title: "Equation of a Line in Space",
  oneLineDefinition:
    "A line in space is fixed by one point on it and its direction ratios, and the symmetric form shows both at a glance.",
  whyItMatters:
    "4 MCQs, 2 in 2023 and 2 in 2025, and each year set the same pair. One asks which point the line passes through, such as (11, 12, −13) for (x − 11)/12 = (y − 12)/13 = (z + 13)/14. The other asks for the direction ratios, the denominators, such as 3, 3, 6 or 13, 11, 9.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmtg-linepoint",
      name: "The symmetric form and its point",
      intuition:
        "Each fraction is zero at the point the line is built from. So the point is the set of numbers that make every numerator zero, read with the signs flipped.",
      definition:
        "- The line through \\((x_1, y_1, z_1)\\) with direction ratios \\(a, b, c\\) is \\(\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}\\).\n" +
        "- Read the point by setting each numerator to zero: \\(z + 13 = 0\\) gives \\(z_1 = -13\\).\n" +
        "- In vector form the same line is \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\), with \\(\\vec{a}\\) the position vector of the point and \\(\\vec{b}\\) the direction.\n" +
        "- A point lies on the line when all three fractions give the same value.",
      formula: {
        label: "Line through a point",
        latex: "\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}",
      },
      authoredExample: {
        prompt: "Write the equation of the line through \\((1, -2, 3)\\) with direction ratios \\(2, 1, -4\\).",
        steps: [
          "Put the point in the numerators with the signs flipped: \\(x - 1\\), \\(y + 2\\), \\(z - 3\\).",
          "Put the ratios in the denominators.",
        ],
        answer: "\\(\\dfrac{x - 1}{2} = \\dfrac{y + 2}{1} = \\dfrac{z - 3}{-4}\\)",
      },
      selfCheckExample: {
        prompt: "Through which point does \\(\\dfrac{x + 3}{2} = \\dfrac{y - 1}{5} = \\dfrac{z}{4}\\) pass?",
        steps: ["Set each numerator to zero."],
        answer: "\\((-3, 1, 0)\\)",
      },
      practiceSet: [
        { prompt: "Write \\(\\vec{r} = (\\hat{i} + 2\\hat{j} - \\hat{k}) + \\lambda(3\\hat{i} - \\hat{j} + 2\\hat{k})\\) in Cartesian form.", answer: "\\(\\dfrac{x - 1}{3} = \\dfrac{y - 2}{-1} = \\dfrac{z + 1}{2}\\)" },
        { prompt: "Does \\((3, 1, 1)\\) lie on \\(\\dfrac{x - 1}{2} = \\dfrac{y - 2}{-1} = \\dfrac{z + 1}{2}\\)?", answer: "Yes, each fraction equals 1" },
      ],
      pyqExampleId: "459cc0f7-b319-45f1-bdd4-6be4c5f23ef8",
      traps: [
        {
          title: "Keeping the printed sign",
          body: "\\(z + 13\\) means \\(z_1 = -13\\). The option \\((11, 12, 13)\\) forgot to flip that sign.",
        },
        {
          title: "Taking the denominators as the point",
          body: "\\((101, 102, 103)\\) are the direction ratios of \\(\\dfrac{x - 100}{101} = \\dfrac{y - 99}{102} = \\dfrac{z - 98}{103}\\). The point is \\((100, 99, 98)\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmtg-linedr",
      name: "Direction ratios from the equation",
      intuition:
        "The denominators are the direction ratios, but only once each numerator is written as plain x, y or z minus a number.",
      definition:
        "- In \\(\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}\\), the direction ratios are \\(a, b, c\\).\n" +
        "- If a variable has a coefficient, divide it out first: \\(\\dfrac{2y - 5}{-3} = \\dfrac{y - \\frac{5}{2}}{-\\frac{3}{2}}\\).\n" +
        "- If a numerator reads \\(1 - x\\), write it as \\(-(x - 1)\\) and move the minus into the denominator.\n" +
        "- Divide the ratios by their length to get the direction cosines.",
      formula: {
        label: "Direction ratios of a line",
        latex: "\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c} \\;\\Rightarrow\\; a, b, c",
      },
      authoredExample: {
        prompt: "Find the direction cosines of the line \\(\\dfrac{x - 2}{2} = \\dfrac{2y - 5}{-3} = \\dfrac{z + 1}{6}\\).",
        steps: [
          "Divide out the 2 on y: \\(\\dfrac{y - \\frac{5}{2}}{-\\frac{3}{2}}\\).",
          "Direction ratios \\(2, -\\dfrac{3}{2}, 6\\), or doubled, \\(4, -3, 12\\).",
          "Length \\(\\sqrt{16 + 9 + 144} = 13\\).",
        ],
        answer: "\\(\\dfrac{4}{13}, -\\dfrac{3}{13}, \\dfrac{12}{13}\\)",
      },
      selfCheckExample: {
        prompt: "Write the direction ratios of \\(\\dfrac{x - 4}{1} = \\dfrac{y + 1}{-2} = \\dfrac{z}{3}\\).",
        steps: ["Read the denominators."],
        answer: "\\(1, -2, 3\\)",
      },
      practiceSet: [
        { prompt: "Write the direction ratios of \\(\\dfrac{1 - x}{2} = \\dfrac{y}{3} = \\dfrac{z - 1}{4}\\).", answer: "\\(-2, 3, 4\\)" },
        { prompt: "Write the direction ratios of \\(\\vec{r} = 2\\hat{i} + \\lambda(\\hat{i} - \\hat{j} + 5\\hat{k})\\).", answer: "\\(1, -1, 5\\)" },
      ],
      pyqExampleId: "eb37808e-105c-4cc4-823e-af81aba66949",
      traps: [
        {
          title: "Reading the numerators",
          body: "For \\(\\dfrac{x - 19}{13} = \\dfrac{y - 17}{11} = \\dfrac{z - 15}{9}\\), the numbers 19, 17, 15 locate a point. The direction ratios are 13, 11, 9.",
        },
        {
          title: "Ignoring a coefficient",
          body: "In \\(\\dfrac{2y - 5}{-3}\\) the y-ratio is \\(-\\dfrac{3}{2}\\), not \\(-3\\). Make the coefficient of each variable 1 before reading the denominators.",
        },
      ],
    },
  ],
};
