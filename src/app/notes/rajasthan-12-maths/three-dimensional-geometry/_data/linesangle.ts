import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_TG_LINESANGLE_NOTE: SubtopicNote = {
  subtopicName: "Angle Between Two Lines",
  title: "Angle Between Two Lines",
  oneLineDefinition:
    "The angle between two lines comes from their direction ratios: the cosine is the sum of products over the product of lengths, and a zero sum of products means the lines are perpendicular.",
  whyItMatters:
    "7 questions: 2 in 2023, 1 in 2025 and 4 in 2026, the busiest page of the chapter. Four ask for the right-angle test: two lines through given points are perpendicular (2023 and 2025), three lines given by direction cosines are mutually perpendicular (2026), and an MCQ on the λ that makes two lines perpendicular (2026). The 2026 paper's question 19 asked an angle, and its OR the value of P that makes two lines meet at right angles. A 2023 blank asked the angle between two lines that turn out to be parallel.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmtg-cosangle",
      name: "The cosine of the angle between two lines",
      intuition:
        "Only the directions of the two lines matter, not where the lines sit. So take the two sets of direction ratios and use them as two vectors: the dot product over the two lengths is the cosine of the angle. The modulus on top keeps the angle acute, which is the angle the board wants.",
      definition:
        "- For lines with direction ratios \\(a_1, b_1, c_1\\) and \\(a_2, b_2, c_2\\): \\(\\cos\\theta = \\dfrac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}\\).\n" +
        "- With direction cosines the lengths are 1, so \\(\\cos\\theta = |l_1l_2 + m_1m_2 + n_1n_2|\\).\n" +
        "- For \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b_1}\\) and \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b_2}\\): \\(\\cos\\theta = \\dfrac{|\\vec{b_1} \\cdot \\vec{b_2}|}{|\\vec{b_1}|\\,|\\vec{b_2}|}\\).\n" +
        "- If the two sets of ratios are proportional, the lines are parallel and the angle is \\(0^\\circ\\).\n" +
        "- A cosine that is not a standard value is left as \\(\\theta = \\cos^{-1}(\\ldots)\\).",
      formula: {
        label: "Angle between two lines",
        latex: "\\cos\\theta = \\frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}",
        symbols: [
          { symbol: "\\(a_1, b_1, c_1\\)", meaning: "direction ratios of the first line" },
          { symbol: "\\(a_2, b_2, c_2\\)", meaning: "direction ratios of the second line" },
        ],
      },
      authoredExample: {
        prompt: "Find the angle between the lines \\(\\vec{r} = (\\hat{i} + \\hat{j}) + \\lambda(2\\hat{i} + \\hat{j} + 2\\hat{k})\\) and \\(\\vec{r} = 3\\hat{k} + \\mu(\\hat{i} + \\hat{k})\\).",
        steps: [
          "\\(\\vec{b_1} = 2\\hat{i} + \\hat{j} + 2\\hat{k}\\) and \\(\\vec{b_2} = \\hat{i} + \\hat{k}\\).",
          "\\(\\vec{b_1} \\cdot \\vec{b_2} = 2 + 0 + 2 = 4\\).",
          "\\(|\\vec{b_1}| = \\sqrt{4 + 1 + 4} = 3\\) and \\(|\\vec{b_2}| = \\sqrt{2}\\).",
          "\\(\\cos\\theta = \\dfrac{4}{3\\sqrt{2}} = \\dfrac{2\\sqrt{2}}{3}\\).",
        ],
        answer: "\\(\\theta = \\cos^{-1}\\left(\\dfrac{2\\sqrt{2}}{3}\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between lines with direction ratios \\(1, -2, 3\\) and \\(-2, 4, -6\\).",
        steps: ["The second set is \\(-2\\) times the first, so the lines are parallel."],
        answer: "\\(0^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Find the angle between lines with direction ratios \\(1, 1, 0\\) and \\(0, 1, 1\\).", answer: "\\(\\cos\\theta = \\dfrac{1}{\\sqrt{2}\\,\\sqrt{2}} = \\dfrac{1}{2}\\), so \\(\\theta = 60^\\circ\\)" },
        { prompt: "Find the angle between lines with direction cosines \\(\\dfrac{1}{2}, \\dfrac{1}{2}, \\dfrac{1}{\\sqrt{2}}\\) and \\(\\dfrac{1}{2}, \\dfrac{1}{2}, -\\dfrac{1}{\\sqrt{2}}\\).", answer: "\\(\\cos\\theta = \\dfrac{1}{4} + \\dfrac{1}{4} - \\dfrac{1}{2} = 0\\), so \\(\\theta = 90^\\circ\\)" },
      ],
      pyqExampleId: "7ecb9818-32ec-41dc-a23e-b2a4b9c4beb5",
      traps: [
        {
          title: "Using the point instead of the direction",
          body: "In \\(\\dfrac{x - 6}{1} = \\dfrac{y + 2}{3} = \\dfrac{z}{-4}\\) the direction is \\(1, 3, -4\\), from the denominators. The numbers in the numerators fix a point and play no part in the angle.",
        },
        {
          title: "One root over all six squares",
          body: "The bottom is two separate roots multiplied, \\(\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}\\). A single root of all six squares added gives a wrong cosine.",
        },
        {
          title: "Missing a parallel pair",
          body: "Before the formula, look at the two sets of ratios. If one is a multiple of the other, as \\(2, -1, 5\\) and \\(4, -2, 10\\) are, the angle is \\(0^\\circ\\) and no working is needed for a blank.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmtg-rightangle",
      name: "The test for perpendicular lines",
      intuition:
        "Two lines are at right angles when the cosine is 0, and the cosine is 0 exactly when its top, the sum of products, is 0. So the whole test is one line of arithmetic. For three lines to be mutually perpendicular, every pair must pass.",
      definition:
        "- Lines with direction ratios \\(a_1, b_1, c_1\\) and \\(a_2, b_2, c_2\\) are perpendicular when \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\).\n" +
        "- With direction cosines the test is \\(l_1l_2 + m_1m_2 + n_1n_2 = 0\\).\n" +
        "- For a line through two points, first find its ratios from the two points, then test.\n" +
        "- **Mutually perpendicular** means each pair is at right angles: check lines 1 and 2, lines 2 and 3, and lines 1 and 3, three sums in all.\n" +
        "- End with the sentence \"so the lines are perpendicular\": it is what the question asks you to show.",
      formula: {
        label: "Perpendicular lines",
        latex: "a_1a_2 + b_1b_2 + c_1c_2 = 0",
      },
      authoredExample: {
        prompt: "Show that the line through \\((2, 0, -1)\\) and \\((3, 2, 1)\\) is perpendicular to the line through \\((1, 4, 0)\\) and \\((3, 3, 0)\\).",
        steps: [
          "Ratios of the first line: \\(3 - 2, 2 - 0, 1 + 1\\), that is \\(1, 2, 2\\).",
          "Ratios of the second line: \\(3 - 1, 3 - 4, 0 - 0\\), that is \\(2, -1, 0\\).",
          "\\(a_1a_2 + b_1b_2 + c_1c_2 = 1(2) + 2(-1) + 2(0) = 0\\).",
        ],
        answer: "The sum of products is 0, so the lines are perpendicular",
      },
      selfCheckExample: {
        prompt: "Are the lines with direction cosines \\(\\dfrac{3}{5}, 0, \\dfrac{4}{5}\\) and \\(-\\dfrac{4}{5}, 0, \\dfrac{3}{5}\\) perpendicular?",
        steps: ["\\(-\\dfrac{12}{25} + 0 + \\dfrac{12}{25} = 0\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Show that lines with direction ratios \\(1, -1, 2\\) and \\(3, 1, -1\\) are perpendicular.", answer: "\\(3 - 1 - 2 = 0\\)" },
        { prompt: "Show that lines with direction ratios \\(1, 1, 0\\); \\(1, -1, 1\\); and \\(1, -1, -2\\) are mutually perpendicular.", answer: "The three sums are \\(1 - 1 + 0 = 0\\), \\(1 + 1 - 2 = 0\\) and \\(1 - 1 + 0 = 0\\)" },
      ],
      pyqExampleId: "53a1c302-5023-4914-a8bf-5451eb3c9fbf",
      traps: [
        {
          title: "Checking two pairs of three",
          body: "Mutually perpendicular needs all three pairs. Lines 1 and 2 and lines 2 and 3 can both pass while lines 1 and 3 fail, so write out the third sum as well.",
        },
        {
          title: "Reading a zero sum as parallel",
          body: "A sum of products equal to 0 means a right angle. Parallel lines show proportional ratios instead; the two tests answer different questions.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmtg-unknownratio",
      name: "An unknown that makes two lines perpendicular",
      intuition:
        "When a line's equation carries a letter, the perpendicular test turns into an equation for that letter. The catch is that the board often prints the line in an untidy form, with (4 − x) or 5y in a numerator, so the first job is to tidy each fraction until x, y and z each have coefficient +1.",
      definition:
        "- Write each fraction as \\(\\dfrac{x - x_1}{a}\\): the coefficient of the variable must be \\(+1\\).\n" +
        "- \\(\\dfrac{6 - x}{4}\\) becomes \\(\\dfrac{x - 6}{-4}\\): the direction ratio is \\(-4\\).\n" +
        "- \\(\\dfrac{ky - m}{n}\\) becomes \\(\\dfrac{y - m/k}{n/k}\\): divide the top and the bottom by \\(k\\).\n" +
        "- Read the two sets of ratios, set \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\) and solve for the letter.\n" +
        "- In an MCQ, putting each option into the sum of products is a quick check.",
      formula: {
        label: "Tidying a numerator",
        latex: "\\frac{p - qx}{r} = \\frac{x - \\frac{p}{q}}{-\\frac{r}{q}}",
      },
      authoredExample: {
        prompt: "Find k so that the lines \\(\\dfrac{2 - x}{1} = \\dfrac{3y - 6}{k} = \\dfrac{z + 1}{2}\\) and \\(\\dfrac{x - 1}{2} = \\dfrac{y + 3}{1} = \\dfrac{4 - z}{3}\\) are perpendicular.",
        steps: [
          "First line: \\(\\dfrac{x - 2}{-1} = \\dfrac{y - 2}{k/3} = \\dfrac{z + 1}{2}\\), ratios \\(-1, \\dfrac{k}{3}, 2\\).",
          "Second line: \\(\\dfrac{x - 1}{2} = \\dfrac{y + 3}{1} = \\dfrac{z - 4}{-3}\\), ratios \\(2, 1, -3\\).",
          "Perpendicular: \\((-1)(2) + \\dfrac{k}{3}(1) + 2(-3) = 0\\).",
          "\\(\\dfrac{k}{3} = 8\\).",
        ],
        answer: "\\(k = 24\\)",
      },
      selfCheckExample: {
        prompt: "Write the direction ratios of \\(\\dfrac{5 - x}{2} = \\dfrac{2y + 1}{4} = \\dfrac{z}{3}\\).",
        steps: ["\\(\\dfrac{x - 5}{-2} = \\dfrac{y + \\frac{1}{2}}{2} = \\dfrac{z}{3}\\)."],
        answer: "\\(-2, 2, 3\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\lambda\\) if lines with direction ratios \\(2, \\lambda, 1\\) and \\(1, -2, 4\\) are perpendicular.", answer: "\\(2 - 2\\lambda + 4 = 0\\), so \\(\\lambda = 3\\)" },
        { prompt: "Find p if lines with direction ratios \\(p, 1, -2\\) and \\(3, p, 1\\) are perpendicular.", answer: "\\(3p + p - 2 = 0\\), so \\(p = \\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "35f42695-2792-471c-99ad-470c7bfd3573",
      traps: [
        {
          title: "Taking the ratio of (4 − x) as positive",
          body: "\\(\\dfrac{4 - x}{5}\\) has direction ratio \\(-5\\), because \\(4 - x = -(x - 4)\\). Using \\(+5\\) changes one product's sign and gives a wrong value of the letter.",
        },
        {
          title: "Ignoring the number in front of y",
          body: "In \\(\\dfrac{5y - 10}{3}\\) the ratio is \\(\\dfrac{3}{5}\\), not 3. Divide the top and the bottom by 5 before you read it.",
        },
      ],
    },
  ],
};
