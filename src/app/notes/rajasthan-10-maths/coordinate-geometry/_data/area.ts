import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_CG_AREA_NOTE: SubtopicNote = {
  subtopicName: "Area of a Triangle",
  title: "Triangle Area From Coordinates, and the Zero-Area Test",
  oneLineDefinition:
    "Given the corners of a triangle, its area is half the size of x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂), and an area of zero means the three points lie on one line.",
  whyItMatters:
    "1 question, a written question in 2023 asking for the area of a triangle from its vertices. The present NCERT chapter has no section on this formula and no paper since 2023 has asked it, so learn it but give it less time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmcg-vertex-area",
      name: "The area formula, and the zero-area test",
      intuition:
        "Go round the corners in order. Each corner's x-coordinate times the gap between the next two y-coordinates gives one term. Add the three terms, drop any minus sign, and halve.",
      definition:
        "- Area \\(= \\dfrac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|\\).\n" +
        "- The y-differences go round in a cycle: \\(2 - 3\\), \\(3 - 1\\), \\(1 - 2\\).\n" +
        "- The bracket can come out negative; the area is its size.\n" +
        "- **Collinear points:** the area is 0.\n" +
        "- The answer is in square units.",
      formula: {
        label: "Area of a triangle from its vertices",
        latex: "A = \\frac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|",
      },
      authoredExample: {
        prompt: "A triangle has its corners at \\((-2, 1)\\), \\((3, 4)\\) and \\((5, -2)\\). How large is its area?",
        steps: [
          "\\(x_1(y_2 - y_3) = -2(4 + 2) = -12\\).",
          "\\(x_2(y_3 - y_1) = 3(-2 - 1) = -9\\).",
          "\\(x_3(y_1 - y_2) = 5(1 - 4) = -15\\).",
          "Area \\(= \\dfrac{1}{2}|-12 - 9 - 15| = \\dfrac{1}{2} \\times 36\\).",
        ],
        answer: "18 square units",
      },
      selfCheckExample: {
        prompt: "Do the points \\((0, 0)\\), \\((2, 4)\\) and \\((3, 6)\\) lie on one line?",
        steps: ["\\(0(4 - 6) + 2(6 - 0) + 3(0 - 4) = 0 + 12 - 12 = 0\\)."],
        answer: "Yes, the area is 0, so they are collinear.",
      },
      practiceSet: [
        { prompt: "The triangle with vertices \\((0, 0)\\), \\((4, 0)\\) and \\((0, k)\\), where \\(k > 0\\), has an area of 10 square units. Find k.", answer: "\\(\\tfrac{1}{2}|4k| = 10\\), so \\(k = 5\\)" },
        { prompt: "Find k if the points \\((k, 2)\\), \\((3, 4)\\) and \\((5, 6)\\) are collinear.", answer: "\\(-2k + 12 - 10 = 0\\), so \\(k = 1\\)" },
      ],
      pyqExampleId: "2e8bfdf8-82bd-47ed-af1a-487c2e769377",
      traps: [
        {
          title: "Reporting a negative area",
          body: "If the bracket gives \\(-36\\), the area is 18 square units. An area is never negative.",
        },
        {
          title: "Forgetting the half",
          body: "The bracket is twice the area. Leaving out \\(\\tfrac{1}{2}\\) doubles the answer.",
        },
      ],
    },
  ],
};
