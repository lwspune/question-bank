import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_CG_AREA_NOTE: SubtopicNote = {
  subtopicName: "Area of a Triangle",
  title: "Area of a Triangle from its Vertices",
  oneLineDefinition:
    "The area of a triangle with known vertices comes from one formula in the six coordinates, and the area of a four-sided figure comes from adding or taking away triangles.",
  whyItMatters:
    "2 questions, both worth three marks: in 2023 an OR asked for the area of a triangle from its three vertices, and in 2024 a question first found a missing vertex from a mid-point and then found the area of a quadrilateral as a triangle minus a smaller triangle. The present NCERT book has dropped the area formula, but these papers still asked it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmcg-area-formula",
      name: "The area formula",
      intuition:
        "Each vertex's x is multiplied by the difference of the other two y's, taken in turn round the triangle. Half the size of the total is the area. If the total is 0, there is no triangle: the points lie on one line.",
      definition:
        "- For vertices \\((x_1, y_1)\\), \\((x_2, y_2)\\), \\((x_3, y_3)\\): \\(\\text{Area} = \\dfrac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|\\).\n" +
        "- The y's go round in order: \\(y_2 - y_3\\), then \\(y_3 - y_1\\), then \\(y_1 - y_2\\).\n" +
        "- If the bracket is negative, take its size: area is never negative.\n" +
        "- An area of 0 means the three points are collinear.\n" +
        "- The 2023 and 2024 Karnataka papers asked this. The present NCERT book no longer has this section, so learn the formula and give it a little time.",
      formula: {
        label: "Area of a triangle from its vertices",
        latex: "\\text{Area} = \\frac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|",
      },
      authoredExample: {
        prompt: "Find the area of the triangle with vertices \\(P(2, 3)\\), \\(Q(-1, 0)\\) and \\(R(2, -4)\\).",
        steps: [
          "\\(x_1(y_2 - y_3) = 2(0 + 4) = 8\\).",
          "\\(x_2(y_3 - y_1) = -1(-4 - 3) = 7\\).",
          "\\(x_3(y_1 - y_2) = 2(3 - 0) = 6\\).",
          "Area \\(= \\dfrac{1}{2}|8 + 7 + 6| = \\dfrac{21}{2}\\) square units.",
        ],
        answer: "10.5 square units",
      },
      selfCheckExample: {
        prompt: "Find the area of the triangle with vertices \\((2, -2)\\), \\((7, -2)\\) and \\((7, 4)\\).",
        steps: [
          "\\(2(-2 - 4) + 7(4 + 2) + 7(-2 + 2) = -12 + 42 + 0 = 30\\).",
          "Area \\(= \\dfrac{30}{2}\\).",
        ],
        answer: "15 square units",
      },
      practiceSet: [
        { prompt: "Find k if \\((k, 0)\\), \\((4, 0)\\) and \\((0, 2)\\) form a triangle of area 4 square units.", answer: "\\(\\dfrac{1}{2}|8 - 2k| = 4\\) gives \\(k = 0\\) or \\(k = 8\\)" },
        { prompt: "Show that \\((1, 3)\\), \\((2, 5)\\) and \\((3, 7)\\) form no triangle.", answer: "\\(1(5 - 7) + 2(7 - 3) + 3(3 - 5) = -2 + 8 - 6 = 0\\), so the area is 0 and the points are collinear" },
      ],
      pyqExampleId: "bf233b83-e6dd-49d3-99d4-c2031277541b",
      traps: [
        {
          title: "A negative area",
          body: "If the bracket comes to −30, the area is half of 30, that is 15 square units. Take the size of the bracket before halving.",
        },
        {
          title: "Dropping a minus inside the bracket",
          body: "For a vertex with y = −4, the bracket y₃ − y₁ may become −4 − 3 = −7. Write each bracket in full before multiplying.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmcg-area-parts",
      name: "Area of a quadrilateral by adding or taking away triangles",
      intuition:
        "A four-sided figure is two triangles. Either cut it along a diagonal and add the two areas, or, if it sits inside a bigger triangle, find the big triangle and take away the piece cut off.",
      definition:
        "- **Split:** draw a diagonal, find the area of each triangle with the formula, and add.\n" +
        "- **Take away:** area of the shape = area of the big triangle minus the area of the small triangle.\n" +
        "- A missing vertex often comes first, from a mid-point given in the question.\n" +
        "- Joining the mid-points of two sides cuts off a triangle with one quarter of the big triangle's area.",
      formula: {
        label: "Area by parts",
        latex: "\\text{Area}(ABCD) = \\text{Area}(\\triangle ABC) + \\text{Area}(\\triangle ACD)",
      },
      authoredExample: {
        prompt: "In △ABC, \\(A(0, 6)\\), \\(B(-4, 0)\\) and \\(C(4, 0)\\). D and E are the mid-points of AB and AC. Find the area of DBCE.",
        steps: [
          "\\(D = (-2, 3)\\) and \\(E = (2, 3)\\).",
          "Area of △ABC \\(= \\dfrac{1}{2}|0(0 - 0) + (-4)(0 - 6) + 4(6 - 0)| = \\dfrac{1}{2}(24 + 24) = 24\\) square units.",
          "Area of △ADE \\(= \\dfrac{1}{2}|0(3 - 3) + (-2)(3 - 6) + 2(6 - 3)| = \\dfrac{1}{2}(6 + 6) = 6\\) square units.",
          "Area of DBCE \\(= 24 - 6 = 18\\) square units.",
        ],
        answer: "18 square units",
      },
      selfCheckExample: {
        prompt: "Find the area of the quadrilateral with vertices \\(A(0, 0)\\), \\(B(4, 0)\\), \\(C(6, 3)\\) and \\(D(0, 5)\\), taken in order, by splitting it along AC.",
        steps: [
          "△ABC: \\(\\dfrac{1}{2}|0(0 - 3) + 4(3 - 0) + 6(0 - 0)| = 6\\).",
          "△ACD: \\(\\dfrac{1}{2}|0(3 - 5) + 6(5 - 0) + 0(0 - 3)| = 15\\).",
          "Add: \\(6 + 15\\).",
        ],
        answer: "21 square units",
      },
      practiceSet: [
        { prompt: "The mid-points of the three sides of a triangle of area 36 square units are joined. Find the area of each of the four small triangles.", answer: "Each is one quarter: 9 square units" },
      ],
      pyqExampleId: "fd2d6003-11fb-46ae-84f4-1eecd95dce34",
      traps: [
        {
          title: "Splitting along a side",
          body: "Cut a quadrilateral ABCD along a diagonal, AC or BD. Joining A to B or B to C makes no new triangle, since those are sides.",
        },
      ],
    },
  ],
};
