import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_TG_ANGLEPAIR_NOTE: SubtopicNote = {
  subtopicName: "Angle Between Two Lines",
  title: "Angle Between Two Lines",
  oneLineDefinition:
    "The acute angle between two lines comes from the sum of products of their direction ratios; when that sum is zero the lines are perpendicular.",
  whyItMatters:
    "5 questions: 3 in 2024, 1 in 2025 and 1 in 2026. The 4-mark OR question asked for the value of p that makes two given lines perpendicular in 2024, and the same pair of lines came again in 2026 (p = 70/11). Two 2-mark answers (2024 and 2025) ask you to show that two lines are perpendicular, and a 2024 true or false part put sin θ where the formula has cos θ.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmtg-cosformula",
      name: "The cosine of the angle between two lines",
      intuition:
        "Treat the direction ratios of each line as a vector. The dot product of the two vectors, divided by their lengths, is the cosine of the angle between them. Direction cosines already have length 1, so with them there is nothing to divide.",
      definition:
        "- For direction ratios \\(a_1, b_1, c_1\\) and \\(a_2, b_2, c_2\\), the acute angle \\(\\theta\\) satisfies \\(\\cos\\theta = \\dfrac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}\\).\n" +
        "- For direction cosines \\(l_1, m_1, n_1\\) and \\(l_2, m_2, n_2\\): \\(\\cos\\theta = |l_1l_2 + m_1m_2 + n_1n_2|\\).\n" +
        "- For lines \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b_1}\\) and \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b_2}\\): \\(\\cos\\theta = \\dfrac{|\\vec{b_1} \\cdot \\vec{b_2}|}{|\\vec{b_1}|\\,|\\vec{b_2}|}\\).\n" +
        "- The modulus makes the cosine positive, so \\(\\theta\\) is the acute angle.\n" +
        "- The book also gives \\(\\sin\\theta\\), but that formula uses cross terms such as \\(l_1m_2 - l_2m_1\\), never the sum of products.",
      formula: {
        label: "Angle between two lines",
        latex: "\\cos\\theta = \\frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}",
      },
      authoredExample: {
        prompt: "Find the angle between the lines whose direction ratios are \\(2, 2, 1\\) and \\(4, 1, 8\\).",
        steps: [
          "Sum of products: \\(2(4) + 2(1) + 1(8) = 18\\).",
          "Lengths: \\(\\sqrt{4 + 4 + 1} = 3\\) and \\(\\sqrt{16 + 1 + 64} = 9\\).",
          "\\(\\cos\\theta = \\dfrac{18}{3 \\times 9} = \\dfrac{2}{3}\\).",
        ],
        answer: "\\(\\theta = \\cos^{-1}\\dfrac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the cosine of the angle between the z-axis and the line with direction ratios \\(3, 4, 12\\).",
        steps: ["The z-axis has direction cosines \\(0, 0, 1\\); the line's length is \\(\\sqrt{9 + 16 + 144} = 13\\)."],
        answer: "\\(\\dfrac{12}{13}\\)",
      },
      practiceSet: [
        { prompt: "Find the cosine of the angle between \\(\\vec{r} = 3\\hat{i} + \\lambda(\\hat{i} + 2\\hat{j} + 2\\hat{k})\\) and \\(\\vec{r} = \\hat{j} + \\mu(2\\hat{i} + 2\\hat{j} + \\hat{k})\\).", answer: "\\(\\dfrac{8}{9}\\)" },
        { prompt: "True or false: the angle between two lines found with the modulus formula is never more than \\(90^\\circ\\).", answer: "True" },
      ],
      pyqExampleId: "bb2f9df8-086e-427b-8eb1-6aa89a37cc49",
      traps: [
        {
          title: "Sine in place of cosine",
          body: "The sum of products \\(|l_1l_2 + m_1m_2 + n_1n_2|\\) gives \\(\\cos\\theta\\). A statement that it equals \\(\\sin\\theta\\) is false; say so and write the correct formula.",
        },
        {
          title: "Dropping the modulus",
          body: "Ratios \\(1, -2, 2\\) and \\(2, 1, -2\\) give a sum of products of \\(-4\\). Without the modulus you get the obtuse angle \\(\\cos^{-1}\\left(-\\dfrac{4}{9}\\right)\\); the angle between the lines is \\(\\cos^{-1}\\dfrac{4}{9}\\).",
        },
        {
          title: "Forgetting the lengths",
          body: "With direction ratios, divide the sum of products by both lengths. Only direction cosines skip this step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmtg-perpshow",
      name: "Showing two lines are perpendicular",
      intuition:
        "A right angle has cosine 0, so the top of the angle formula must be 0. To show two lines are perpendicular, read both sets of direction ratios and show that the sum of products is 0.",
      definition:
        "- Lines with direction ratios \\(a_1, b_1, c_1\\) and \\(a_2, b_2, c_2\\) are perpendicular exactly when \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\).\n" +
        "- They are parallel exactly when \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\).\n" +
        "- In a Cartesian equation the denominators are the direction ratios, once each numerator reads \\(x - x_1\\), \\(y - y_1\\), \\(z - z_1\\).\n" +
        "- Two lines can be perpendicular without meeting: the angle between skew lines is measured between parallel lines drawn through one point.\n" +
        "- A 2-mark answer shows: both sets of ratios, the sum worked out to 0, and the closing sentence \"so the lines are perpendicular\".",
      formula: {
        label: "Perpendicular lines",
        latex: "a_1a_2 + b_1b_2 + c_1c_2 = 0",
      },
      authoredExample: {
        prompt: "Show that the line through \\((2, 0, 1)\\) and \\((3, 2, 3)\\) is perpendicular to the line through \\((1, 1, 0)\\) and \\((3, 0, 0)\\).",
        steps: [
          "First line: \\(3 - 2, 2 - 0, 3 - 1\\), that is \\(1, 2, 2\\).",
          "Second line: \\(3 - 1, 0 - 1, 0 - 0\\), that is \\(2, -1, 0\\).",
          "\\(a_1a_2 + b_1b_2 + c_1c_2 = 1(2) + 2(-1) + 2(0) = 0\\).",
        ],
        answer: "The sum of products is 0, so the lines are perpendicular",
      },
      selfCheckExample: {
        prompt: "Are the lines with direction ratios \\(2, -3, 4\\) and \\(1, 2, 1\\) perpendicular?",
        steps: ["\\(2 - 6 + 4\\)."],
        answer: "Yes, the sum is 0",
      },
      practiceSet: [
        { prompt: "Are the lines \\(\\vec{r} = \\lambda(3\\hat{i} - \\hat{j} + \\hat{k})\\) and \\(\\vec{r} = \\hat{k} + \\mu(\\hat{i} + 2\\hat{j} - \\hat{k})\\) perpendicular?", answer: "Yes, \\(3 - 2 - 1 = 0\\)" },
        { prompt: "Lines have direction ratios \\(1, 2, -2\\) and \\(2, 4, -4\\). Are they perpendicular or parallel?", answer: "Parallel: each ratio of the second is twice the first (the sum of products is 18, not 0)" },
      ],
      pyqExampleId: "095cf662-b896-48ff-a7e5-6658ea2c2887",
      traps: [
        {
          title: "Using the parallel test",
          body: "Perpendicular means a zero sum of products. Proportional ratios mean parallel lines. Check which one the question asks for before you start.",
        },
        {
          title: "Reading the point as the direction",
          body: "In \\(\\dfrac{x - 4}{3} = \\dfrac{y + 8}{-1} = \\dfrac{z}{2}\\) the direction ratios are \\(3, -1, 2\\). The numbers 4 and \\(-8\\) belong to the point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmtg-findp",
      name: "Finding an unknown: standard form first",
      intuition:
        "The denominators are the direction ratios only when each numerator is x, y or z with coefficient 1, minus a number. Most find-the-value questions hide the ratios behind a numerator like 1 − x or 3y − 6, so rewrite first, then use the perpendicular test.",
      definition:
        "Steps for a 4-mark answer:\n" +
        "- Rewrite every fraction so its numerator is \\(x - x_1\\), \\(y - y_1\\) or \\(z - z_1\\).\n" +
        "- A numerator \\(c - x\\) is \\(-(x - c)\\): move the minus into the denominator.\n" +
        "- A numerator \\(ky - m\\) is \\(k\\left(y - \\dfrac{m}{k}\\right)\\): divide the denominator by \\(k\\).\n" +
        "- Read both sets of direction ratios, put them in \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\) and solve for the unknown.\n" +
        "- Write the two lines in standard form in your answer: that rewriting carries marks.",
      formula: {
        label: "Rewriting a numerator",
        latex: "\\frac{c - x}{a} = \\frac{x - c}{-a},\\qquad \\frac{ky - m}{b} = \\frac{y - \\frac{m}{k}}{b/k}",
      },
      authoredExample: {
        prompt: "Find \\(k\\) so that the lines \\(\\dfrac{2 - x}{4} = \\dfrac{y + 1}{k} = \\dfrac{3z - 6}{3}\\) and \\(\\dfrac{x + 1}{2} = \\dfrac{2y - 3}{4} = \\dfrac{z}{-2}\\) are perpendicular.",
        steps: [
          "First line: \\(\\dfrac{x - 2}{-4} = \\dfrac{y + 1}{k} = \\dfrac{z - 2}{1}\\), direction ratios \\(-4, k, 1\\).",
          "Second line: \\(\\dfrac{x + 1}{2} = \\dfrac{y - \\frac{3}{2}}{2} = \\dfrac{z}{-2}\\), direction ratios \\(2, 2, -2\\).",
          "Perpendicular: \\((-4)(2) + k(2) + 1(-2) = 0\\).",
          "\\(2k - 10 = 0\\).",
        ],
        answer: "\\(k = 5\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\dfrac{4 - 2y}{6}\\) in the form \\(\\dfrac{y - y_1}{b}\\).",
        steps: ["\\(4 - 2y = -2(y - 2)\\), so divide 6 by \\(-2\\)."],
        answer: "\\(\\dfrac{y - 2}{-3}\\)",
      },
      practiceSet: [
        { prompt: "Lines with direction ratios \\(k, 3, -2\\) and \\(2, -k, 1\\) are perpendicular. Find \\(k\\).", answer: "\\(k = -2\\)" },
        { prompt: "Find \\(a\\) so that \\(\\dfrac{x - 1}{a} = \\dfrac{y}{2} = \\dfrac{z + 3}{1}\\) and \\(\\dfrac{1 - x}{2} = \\dfrac{y - 4}{3} = \\dfrac{z}{-4}\\) are perpendicular.", answer: "\\(a = 1\\)" },
      ],
      pyqExampleId: "70e1d6f3-a32b-434d-841b-dea2247b239a",
      traps: [
        {
          title: "Reading the denominator under c − x",
          body: "\\(\\dfrac{5 - x}{2}\\) has x-ratio \\(-2\\), not 2. The minus sign of \\(-x\\) moves into the denominator.",
        },
        {
          title: "Leaving a coefficient on y",
          body: "\\(\\dfrac{3y - 9}{k}\\) is \\(\\dfrac{y - 3}{k/3}\\), so the y-ratio is \\(\\dfrac{k}{3}\\). Using \\(k\\) gives a wrong value of \\(k\\).",
        },
        {
          title: "Changing the point but not the ratio",
          body: "\\(\\dfrac{8 - z}{3}\\) becomes \\(\\dfrac{z - 8}{-3}\\): the point has \\(z_1 = 8\\) and the ratio is \\(-3\\). Both change together.",
        },
      ],
    },
  ],
};
