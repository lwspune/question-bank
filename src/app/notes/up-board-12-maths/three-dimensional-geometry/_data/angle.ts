import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_TG_ANGLE_NOTE: SubtopicNote = {
  subtopicName: "Angle Between Two Lines",
  title: "Angle Between Two Lines",
  oneLineDefinition:
    "The angle between two lines is the angle between their direction vectors: cos θ = |b₁ · b₂| / (|b₁||b₂|); the lines are perpendicular when b₁ · b₂ = 0.",
  whyItMatters:
    "11 questions: 6 in 2024, 2 in 2025 and 3 in 2026. Seven ask for an angle: the lines (x + 3)/3 = (y − 1)/5 = (z + 3)/4 and (x + 1)/1 = (y − 4)/1 = (z − 5)/2 came in 2024 and 2025, and two give four points A, B, C, D and ask for the angle between AB and CD (2024). Four are about perpendicular lines: the value of k for (x − 1)/(−3) = (y − 2)/(2k) = (z − 3)/2 and (x − 1)/(3k) = (y − 1)/1 = (z − 6)/(−5) came in 2024 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmtg-angle",
      name: "Angle from direction ratios",
      intuition:
        "Only the directions matter, not where the lines are. Take the dot product of the two direction vectors; the absolute value gives the acute angle between the lines.",
      definition:
        "- For lines with direction ratios \\(a_1, b_1, c_1\\) and \\(a_2, b_2, c_2\\): \\(\\cos\\theta = \\dfrac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}\\).\n" +
        "- In vector form, with \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b_1}\\) and \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b_2}\\): \\(\\cos\\theta = \\dfrac{|\\vec{b_1} \\cdot \\vec{b_2}|}{|\\vec{b_1}|\\,|\\vec{b_2}|}\\).\n" +
        "- For lines AB and CD through given points, use \\(\\overrightarrow{AB}\\) and \\(\\overrightarrow{CD}\\) as the directions.\n" +
        "- Parallel lines: direction ratios proportional.",
      formula: {
        label: "Angle between two lines",
        latex: "\\cos\\theta = \\frac{|\\vec{b_1} \\cdot \\vec{b_2}|}{|\\vec{b_1}|\\,|\\vec{b_2}|}",
      },
      authoredExample: {
        prompt: "Find the angle between lines with direction ratios 1, 2, 2 and 0, 3, 4.",
        steps: [
          "\\(1(0) + 2(3) + 2(4) = 14\\).",
          "\\(\\sqrt{1 + 4 + 4} = 3\\), \\(\\sqrt{0 + 9 + 16} = 5\\), so \\(\\cos\\theta = \\dfrac{14}{15}\\).",
        ],
        answer: "\\(\\theta = \\cos^{-1}\\dfrac{14}{15}\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between lines with direction ratios 1, 1, 0 and 0, 1, 1.",
        steps: ["\\(\\cos\\theta = \\dfrac{1}{\\sqrt{2}\\cdot\\sqrt{2}}\\)."],
        answer: "60°",
      },
      practiceSet: [
        { prompt: "Find the angle between lines with direction ratios 2, 2, 1 and 1, 2, 2.", answer: "\\(\\cos^{-1}\\dfrac{8}{9}\\)" },
        { prompt: "A(0, 0, 0), B(1, 1, 1), C(1, 0, 0), D(2, 1, 1). Find the angle between AB and CD.", answer: "0: the lines are parallel" },
      ],
      pyqExampleId: "94d6ce71-3407-45e5-b59a-ad09c64e35b4",
      traps: [
        {
          title: "Using the points",
          body: "In \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\), only \\(\\vec{b}\\) gives the direction. The point \\(\\vec{a}\\) plays no part in the angle.",
        },
        {
          title: "Dropping the absolute value",
          body: "The angle between lines is taken acute, so use \\(|\\vec{b_1} \\cdot \\vec{b_2}|\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmtg-perp-lines",
      name: "Perpendicular lines",
      intuition:
        "Perpendicular means cos θ = 0, which only needs the top of the fraction: the products of matching direction ratios add to zero.",
      definition:
        "- Lines with direction ratios \\(a_1, b_1, c_1\\) and \\(a_2, b_2, c_2\\) are perpendicular when \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\).\n" +
        "- Put each line in standard form first: every numerator \\((x - x_1)\\), \\((y - y_1)\\), \\((z - z_1)\\) with coefficient 1.\n" +
        "- For example, \\(\\dfrac{1 - x}{3}\\) becomes \\(\\dfrac{x - 1}{-3}\\), and \\(\\dfrac{7y - 14}{2p}\\) becomes \\(\\dfrac{y - 2}{2p/7}\\).",
      formula: {
        label: "Perpendicularity",
        latex: "a_1a_2 + b_1b_2 + c_1c_2 = 0",
      },
      authoredExample: {
        prompt: "Find k if \\(\\dfrac{x - 1}{2} = \\dfrac{y + 1}{k} = \\dfrac{z}{3}\\) and \\(\\dfrac{x + 2}{1} = \\dfrac{y}{-4} = \\dfrac{z - 1}{2}\\) are perpendicular.",
        steps: [
          "\\(2(1) + k(-4) + 3(2) = 0\\).",
          "\\(8 - 4k = 0\\).",
        ],
        answer: "k = 2",
      },
      selfCheckExample: {
        prompt: "Is the line through (0, 0, 0) and (1, 2, 3) perpendicular to the line through (1, 1, 1) and (4, 1, 0)?",
        steps: ["Ratios 1, 2, 3 and 3, 0, −1: \\(3 + 0 - 3 = 0\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Find k if lines with direction ratios k, 2, −1 and 2, k, 4 are perpendicular.", answer: "k = 1" },
        { prompt: "Give the direction ratios of \\(\\dfrac{1 - x}{2} = \\dfrac{y}{3} = \\dfrac{2z - 4}{6}\\).", answer: "−2, 3, 3" },
      ],
      pyqExampleId: "52554c18-0171-41ad-b632-f94da0009f3f",
      traps: [
        {
          title: "Reading a non-standard line",
          body: "In \\(\\dfrac{1 - x}{3}\\) the direction ratio is −3, not 3. In \\(\\dfrac{2z - 4}{6}\\) it is 3, not 6.",
        },
        {
          title: "Testing the points",
          body: "Perpendicularity uses only the direction ratios, never the points in the numerators.",
        },
      ],
    },
  ],
};
