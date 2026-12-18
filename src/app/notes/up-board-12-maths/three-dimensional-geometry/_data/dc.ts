import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_TG_DC_NOTE: SubtopicNote = {
  subtopicName: "Direction Cosines and Direction Ratios",
  title: "Direction Cosines and Direction Ratios",
  oneLineDefinition:
    "A line making angles α, β, γ with the axes has direction cosines cos α, cos β, cos γ, whose squares add to 1; any numbers proportional to them are direction ratios.",
  whyItMatters:
    "9 questions: 1 in 2023, 3 in 2025 and 5 in 2026. Four ask for the direction cosines of the axes (the y-axis and z-axis in 2025; the x-axis as an MCQ and all three axes in 2026). Two turn direction ratios 3, −2, −6 and 2, −1, −2 into direction cosines, and one uses the angles 90°, 60°, 30° with the axes (all 2026). The other two use points: the line through (−2, 4, −5) and (1, 2, 3) (2025), and collinearity of A(2, 3, 4), B(−1, −2, 1), C(5, 8, 7) (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmtg-dc",
      name: "Direction cosines from angles or ratios",
      intuition:
        "Direction cosines are the components of a unit vector along the line. Direction ratios are any multiple of them, so dividing the ratios by their length gives the cosines back.",
      definition:
        "- If a line makes angles α, β, γ with the x, y, z axes: \\(l = \\cos\\alpha\\), \\(m = \\cos\\beta\\), \\(n = \\cos\\gamma\\).\n" +
        "- Always \\(l^2 + m^2 + n^2 = 1\\).\n" +
        "- From direction ratios a, b, c: \\(l = \\dfrac{a}{\\sqrt{a^2 + b^2 + c^2}}\\), and likewise m and n.\n" +
        "- A line has two directions, so its direction cosines can be taken with all signs reversed.\n" +
        "- An axis makes an angle of 0° with itself and 90° with each of the other two axes.",
      formula: {
        label: "From direction ratios",
        latex: "(l, m, n) = \\left(\\frac{a}{\\sqrt{a^2 + b^2 + c^2}}, \\frac{b}{\\sqrt{a^2 + b^2 + c^2}}, \\frac{c}{\\sqrt{a^2 + b^2 + c^2}}\\right)",
      },
      authoredExample: {
        prompt: "A line makes angles 45°, 60° and 120° with the x, y and z axes. Find its direction cosines.",
        steps: [
          "\\(\\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}\\), \\(\\cos 60^\\circ = \\dfrac{1}{2}\\), \\(\\cos 120^\\circ = -\\dfrac{1}{2}\\).",
          "Check: \\(\\dfrac{1}{2} + \\dfrac{1}{4} + \\dfrac{1}{4} = 1\\).",
        ],
        answer: "\\(\\left(\\dfrac{1}{\\sqrt{2}}, \\dfrac{1}{2}, -\\dfrac{1}{2}\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Direction ratios of a line are 2, 3, 6. Find its direction cosines.",
        steps: ["\\(\\sqrt{4 + 9 + 36} = 7\\)."],
        answer: "\\(\\left(\\dfrac{2}{7}, \\dfrac{3}{7}, \\dfrac{6}{7}\\right)\\)",
      },
      practiceSet: [
        { prompt: "Direction ratios are 1, −2, 2. Find the direction cosines.", answer: "\\(\\left(\\dfrac{1}{3}, -\\dfrac{2}{3}, \\dfrac{2}{3}\\right)\\)" },
        { prompt: "A line makes equal angles with the three axes. Find its direction cosines.", answer: "\\(\\pm\\left(\\dfrac{1}{\\sqrt{3}}, \\dfrac{1}{\\sqrt{3}}, \\dfrac{1}{\\sqrt{3}}\\right)\\)" },
      ],
      pyqExampleId: "5be50305-39e0-448e-8769-6a901a3dff32",
      traps: [
        {
          title: "Ratios given as the answer",
          body: "3, −2, −6 are direction ratios. Divide each by \\(\\sqrt{9 + 4 + 36} = 7\\) for direction cosines.",
        },
        {
          title: "Impossible angles",
          body: "Three angles must satisfy \\(\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1\\). Check before using them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmtg-join",
      name: "The line through two points",
      intuition:
        "The step from one point to the other points along the line, so its components are direction ratios. Three points are collinear when the steps from one of them are proportional.",
      definition:
        "- Through \\(P(x_1, y_1, z_1)\\) and \\(Q(x_2, y_2, z_2)\\): direction ratios \\(x_2 - x_1,\\ y_2 - y_1,\\ z_2 - z_1\\).\n" +
        "- Direction cosines: divide each by \\(PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}\\).\n" +
        "- A, B, C are collinear when the direction ratios of AB and AC are proportional.",
      formula: {
        label: "Direction cosines of PQ",
        latex: "\\left(\\frac{x_2 - x_1}{PQ}, \\frac{y_2 - y_1}{PQ}, \\frac{z_2 - z_1}{PQ}\\right)",
      },
      authoredExample: {
        prompt: "Find the direction cosines of the line through P(0, 1, 2) and Q(4, 2, −6).",
        steps: [
          "Direction ratios: 4, 1, −8.",
          "\\(PQ = \\sqrt{16 + 1 + 64} = 9\\).",
        ],
        answer: "\\(\\left(\\dfrac{4}{9}, \\dfrac{1}{9}, -\\dfrac{8}{9}\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Are A(1, 0, 1), B(2, 2, 2) and C(4, 6, 4) collinear?",
        steps: ["AB has ratios 1, 2, 1 and AC has 3, 6, 3 = 3(1, 2, 1)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Find the direction cosines of the line through (1, 1, 1) and (3, 3, 2).", answer: "\\(\\left(\\dfrac{2}{3}, \\dfrac{2}{3}, \\dfrac{1}{3}\\right)\\)" },
        { prompt: "Are (0, 0, 0), (1, 2, 3) and (2, 4, 7) collinear?", answer: "No: 1, 2, 3 and 2, 4, 7 are not proportional" },
      ],
      pyqExampleId: "ff3e82ad-c8f4-45d5-a53e-6026e69777b3",
      traps: [
        {
          title: "Stopping at ratios",
          body: "If the question asks for direction cosines, divide the differences by the distance PQ.",
        },
        {
          title: "Mixing the order",
          body: "Subtract in the same order for x, y and z: all Q minus P, or all P minus Q.",
        },
      ],
    },
  ],
};
