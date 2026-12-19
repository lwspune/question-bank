import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_TG_ANGLEPLANES_NOTE: SubtopicNote = {
  subtopicName: "Angle Between Two Planes",
  title: "Angle Between Two Planes",
  oneLineDefinition:
    "The angle between two planes is the angle between their normals, and the planes are perpendicular when the sum of products of the normals is zero.",
  whyItMatters:
    "5 questions: 1 in 2023, 2 in 2024, 1 in 2025 and 1 in 2026, four MCQs and one 2-mark answer. Three use the perpendicular test; λ = 2 was the answer in 2024 and again in 2026, for different planes. Two find the angle: cos⁻¹(4/21) in a 2024 MCQ, and 90° in the 2025 written answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmtg-angleplanes",
      name: "Angle between two planes",
      intuition:
        "Two planes tilt away from each other exactly as much as the arrows standing out of them do. So use the angle formula on the two normals.",
      definition:
        "- For \\(a_1x + b_1y + c_1z + d_1 = 0\\) and \\(a_2x + b_2y + c_2z + d_2 = 0\\): \\(\\cos\\theta = \\dfrac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}\\).\n" +
        "- The constants \\(d_1, d_2\\) play no part.\n" +
        "- A zero numerator means \\(90^\\circ\\). A cosine that is not a standard value is left as \\(\\cos^{-1}(\\ldots)\\).",
      formula: {
        label: "Angle between two planes",
        latex: "\\cos\\theta = \\frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}",
      },
      authoredExample: {
        prompt: "Find the angle between the planes \\(2x - y + z = 6\\) and \\(x + y + 2z = 7\\).",
        steps: [
          "Normals \\(2, -1, 1\\) and \\(1, 1, 2\\).",
          "Sum of products \\(2 - 1 + 2 = 3\\); lengths \\(\\sqrt{6}\\) and \\(\\sqrt{6}\\).",
          "\\(\\cos\\theta = \\dfrac{3}{6} = \\dfrac{1}{2}\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between the planes \\(x = 0\\) and \\(y = 0\\).",
        steps: ["Normals \\(1, 0, 0\\) and \\(0, 1, 0\\)."],
        answer: "\\(90^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Find the angle between \\(x + y = 3\\) and \\(y + z = 1\\).", answer: "\\(60^\\circ\\)" },
        { prompt: "Find the angle between \\(3x - 4y + 5z = 0\\) and \\(2x - y - 2z = 5\\).", answer: "\\(90^\\circ\\)" },
      ],
      pyqExampleId: "42b33497-ad33-4215-93e5-8a1cfd4186a3",
      traps: [
        {
          title: "Adding the squares wrongly",
          body: "For \\(3x - 6y - 2z = 7\\) the length is \\(\\sqrt{9 + 36 + 4} = 7\\). Squares are always positive, so the minus signs do not reduce it.",
        },
        {
          title: "Using the constants",
          body: "The 5 and 7 in \\(2x + y - 2z = 5\\) and \\(3x - 6y - 2z = 7\\) do not enter the angle. Only the coefficients of x, y and z do.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmtg-perpplanes",
      name: "Perpendicular and parallel planes",
      intuition:
        "Planes at right angles have normals at right angles, so the sum of products is zero. Parallel planes have proportional normals.",
      definition:
        "- **Perpendicular**: \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\).\n" +
        "- **Parallel**: \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\).\n" +
        "- To find an unknown coefficient, write the sum of products with it and set it to 0.",
      formula: {
        label: "Perpendicular planes",
        latex: "a_1a_2 + b_1b_2 + c_1c_2 = 0",
      },
      authoredExample: {
        prompt: "Find \\(k\\) so that \\(kx - 2y + z = 1\\) and \\(3x + ky - 4z = 2\\) are perpendicular.",
        steps: [
          "Normals \\(k, -2, 1\\) and \\(3, k, -4\\).",
          "\\(3k - 2k - 4 = 0\\).",
        ],
        answer: "\\(k = 4\\)",
      },
      selfCheckExample: {
        prompt: "Are \\(6x - 7y + 8z = 9\\) and \\(18x - 21y + 24z = 10\\) parallel?",
        steps: ["Each coefficient of the second is three times the first."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Find \\(\\lambda\\) if \\(2x + \\lambda y - z = 3\\) is perpendicular to \\(x + y + z = 1\\).", answer: "\\(-1\\)" },
        { prompt: "Find \\(k\\) if \\(x - y + 2z = 3\\) and \\(3x - 3y + kz = 1\\) are parallel.", answer: "6" },
      ],
      pyqExampleId: "b80343bf-e2db-46ef-9a84-4af1c52f1f79",
      traps: [
        {
          title: "Proportional means parallel",
          body: "\\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\) is printed as an option for perpendicular planes. It is the parallel condition.",
        },
        {
          title: "A sign slip in the sum",
          body: "For \\(2x - 4y + 3z = 5\\) and \\(x + 2y + \\lambda z = 12\\): \\(2 - 8 + 3\\lambda = 0\\), so \\(3\\lambda = 6\\) and \\(\\lambda = 2\\). Moving the 6 across without changing its sign gives \\(-2\\), a printed wrong option.",
        },
      ],
    },
  ],
};
