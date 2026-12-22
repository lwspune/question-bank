import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_CG_AREA_NOTE: SubtopicNote = {
  subtopicName: "Area of a Triangle",
  title: "Collinear Points and the Area of a Triangle",
  oneLineDefinition:
    "Three points lie on one line when the two shorter distances between them add up to the longest one, which is the same as saying the triangle they form has zero area.",
  whyItMatters:
    "1 question, an OR question of 2024 asking whether three points are collinear. The present NCERT chapter answers this with the distance formula; the area formula below comes from the older book, so give it less time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmcg-collinear",
      name: "Are three points collinear?",
      intuition:
        "If three points lie on one line, walking from A to B and then on to C covers exactly the distance from A to C. No triangle forms, so there is no area inside it.",
      definition:
        "- **By distances (the present NCERT method):** find \\(AB\\), \\(BC\\) and \\(AC\\). If the two smaller ones add up to the largest, the points are **collinear**. If not, they form a triangle.\n" +
        "- **By area (from the older book):** \\(\\text{Area} = \\dfrac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|\\). An area of 0 means collinear.\n" +
        "- The present NCERT book has no section on this area formula. MP Board asked collinearity in 2024, and either method answers it.\n" +
        "- End with a sentence: \"so the points are collinear\" or \"so the points are not collinear\".",
      formula: {
        label: "Area of a triangle from its vertices",
        latex: "\\text{Area} = \\frac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|",
      },
      authoredExample: {
        prompt: "Check whether \\(A(-1, -1)\\), \\(B(1, 3)\\) and \\(C(3, 7)\\) are collinear.",
        steps: [
          "\\(AB = \\sqrt{2^2 + 4^2} = \\sqrt{20} = 2\\sqrt{5}\\).",
          "\\(BC = \\sqrt{2^2 + 4^2} = 2\\sqrt{5}\\) and \\(AC = \\sqrt{4^2 + 8^2} = \\sqrt{80} = 4\\sqrt{5}\\).",
          "\\(AB + BC = 4\\sqrt{5} = AC\\).",
          "Area check: \\(-1(3 - 7) + 1(7 + 1) + 3(-1 - 3) = 4 + 8 - 12 = 0\\).",
        ],
        answer: "The points are collinear.",
      },
      selfCheckExample: {
        prompt: "Find the area of the triangle with vertices \\((0, 0)\\), \\((4, 0)\\) and \\((0, 6)\\).",
        steps: [
          "\\(\\dfrac{1}{2}\\left|0(0 - 6) + 4(6 - 0) + 0(0 - 0)\\right| = \\dfrac{1}{2} \\times 24\\).",
        ],
        answer: "12 square units",
      },
      practiceSet: [
        { prompt: "Are the points \\((2, 1)\\), \\((4, 5)\\) and \\((5, 7)\\) collinear?", answer: "Yes. \\(2\\sqrt{5} + \\sqrt{5} = 3\\sqrt{5}\\), and the area is 0." },
        { prompt: "Are the points \\((0, 2)\\), \\((3, 0)\\) and \\((1, 4)\\) collinear?", answer: "No. The triangle they form has area 4 square units." },
        { prompt: "Find \\(k\\) if the points \\((1, 2)\\), \\((3, 6)\\) and \\((k, 10)\\) are collinear.", answer: "\\(k = 5\\)" },
      ],
      pyqExampleId: "98254c1c-d775-4168-9137-b676dd808cdb",
      traps: [
        {
          title: "A negative area",
          body: "The bracket in the area formula can come out negative. If it gives \\(-18\\), the area is \\(\\dfrac{1}{2} \\times 18 = 9\\) square units; take the size.",
        },
        {
          title: "Adding the wrong pair",
          body: "Add the two SMALLER distances and compare the sum with the largest. Adding the largest to another one can never match.",
        },
        {
          title: "No conclusion",
          body: "Numbers alone do not answer the question. Finish with \"so the points are collinear\" or \"not collinear\" and the reason.",
        },
      ],
    },
  ],
};
