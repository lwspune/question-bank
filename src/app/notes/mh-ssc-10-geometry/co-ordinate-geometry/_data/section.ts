import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CG_SECTION_NOTE: SubtopicNote = {
  subtopicName: "Section Formula",
  title: "Section Formula, Midpoint Formula and Centroid",
  oneLineDefinition:
    "The point dividing the segment from A(x₁, y₁) to B(x₂, y₂) in the ratio m : n is ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)); the midpoint and the centroid are special cases.",
  whyItMatters:
    "39 questions, eleven of them from board papers. The board asked a midpoint in 2020 and every year from 2023 to 2026, the point dividing a segment in a given ratio in 2022, 2025 and 2026 (2022 as a 'complete the activity' item), and the centroid twice in 2022.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgcg-midpoint",
      name: "The midpoint formula",
      intuition:
        "The midpoint is the average point: add the two x co-ordinates and halve, then do the same for y.",
      definition:
        "- Putting \\(m = n\\) in the section formula gives the **midpoint formula**: \\(\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)\\).\n" +
        "- On a number line, \\(\\dfrac{a + b}{2}\\) is the midpoint of a and b: a special case of the same formula.\n" +
        "- **Other end of a segment:** if P is the midpoint of AB, then \\(x_2 = 2x - x_1\\) and \\(y_2 = 2y - y_1\\) (the centre of a circle is the midpoint of every diameter).\n" +
        "- **Fourth vertex of a parallelogram:** its diagonals bisect each other, so the midpoints of the two diagonals are the same point.\n" +
        "- 'A line bisects seg AB' means the line passes through the midpoint of seg AB.",
      formula: {
        label: "Midpoint formula",
        latex: "P = \\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)",
      },
      authoredExample: {
        prompt: "Find the co-ordinates of the midpoint of the segment joining A(−3, 8) and B(7, −2).",
        steps: [
          "\\(x = \\dfrac{x_1 + x_2}{2} = \\dfrac{-3 + 7}{2} = \\dfrac{4}{2} = 2\\)",
          "\\(y = \\dfrac{y_1 + y_2}{2} = \\dfrac{8 + (-2)}{2} = \\dfrac{6}{2} = 3\\)",
          "\\(\\therefore\\) the midpoint is \\((2, 3)\\).",
        ],
        answer: "(2, 3)",
      },
      selfCheckExample: {
        prompt: "P(1, −2) is the centre of a circle and A(4, 3) is one end of a diameter AB. Find B.",
        steps: [
          "P is the midpoint of AB.",
          "\\(x_2 = 2 \\times 1 - 4 = -2\\)",
          "\\(y_2 = 2 \\times (-2) - 3 = -7\\)",
        ],
        answer: "B(−2, −7)",
      },
      practiceSet: [
        { prompt: "Find the midpoint of the segment joining \\((-6, 4)\\) and \\((10, 0)\\).", answer: "\\((2, 2)\\)" },
        { prompt: "The line \\(x + y = 7\\) bisects the segment joining \\((2, 1)\\) and \\((6, k)\\). Find \\(k\\).", answer: "Midpoint \\(\\left(4, \\dfrac{1 + k}{2}\\right)\\); \\(4 + \\dfrac{1 + k}{2} = 7\\), so \\(k = 5\\)" },
        { prompt: "A(1, 2), B(4, 3) and C(6, 6) are three vertices of parallelogram ABCD. Find D.", answer: "Midpoint of AC = midpoint of BD = \\((3.5, 4)\\), so D is \\((3, 5)\\)" },
      ],
      pyqExampleId: "f51e5272-948b-4c77-8b36-9ba343b45071",
      traps: [
        {
          title: "Subtracting instead of adding",
          body: "The midpoint adds the co-ordinates: \\(\\dfrac{x_1 + x_2}{2}\\). Subtracting gives half the gap, which is a length, not a point.",
        },
        {
          title: "Only one co-ordinate in an activity",
          body: "A 'complete the activity' midpoint item has boxes for both x and y. Fill every box and write the final point as an ordered pair.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgcg-section-formula",
      name: "Dividing a segment in a given ratio",
      intuition:
        "The point is pulled towards the end with the bigger share. In the formula, m multiplies the far end B and n multiplies the near end A.",
      definition:
        "- If P on seg AB divides it in the ratio \\(m : n\\) (that is, \\(\\dfrac{AP}{PB} = \\dfrac{m}{n}\\)), then by the property of intercepts of three parallel lines, \\(\\dfrac{x - x_1}{x_2 - x} = \\dfrac{m}{n}\\).\n" +
        "- Solving gives \\(x = \\dfrac{mx_2 + nx_1}{m + n}\\); in the same way \\(y = \\dfrac{my_2 + ny_1}{m + n}\\).\n" +
        "- The ratio is counted from the **first named point**: A is \\((x_1, y_1)\\), B is \\((x_2, y_2)\\).\n" +
        "- **End point from the dividing point:** put the known P and ratio into the formula and solve for the unknown end (book Ex. 2: P(−4, 6) divides A(−6, 10) and B(r, s) in 2 : 1, so B is (−3, 4)).",
      formula: {
        label: "Section formula",
        latex: "P = \\left(\\frac{mx_2 + nx_1}{m + n}, \\frac{my_2 + ny_1}{m + n}\\right)",
      },
      authoredExample: {
        prompt: "Find the co-ordinates of the point P which divides the segment joining A(2, −4) and B(7, 6) in the ratio 2 : 3.",
        steps: [
          "\\((x_1, y_1) = (2, -4)\\), \\((x_2, y_2) = (7, 6)\\), \\(m = 2\\), \\(n = 3\\)",
          "\\(x = \\dfrac{2 \\times 7 + 3 \\times 2}{2 + 3} = \\dfrac{14 + 6}{5} = 4\\)",
          "\\(y = \\dfrac{2 \\times 6 + 3 \\times (-4)}{2 + 3} = \\dfrac{12 - 12}{5} = 0\\)",
          "\\(\\therefore P(4, 0)\\)",
        ],
        answer: "P(4, 0)",
      },
      selfCheckExample: {
        prompt: "Find the point dividing the segment joining A(1, 5) and B(9, −3) in the ratio 1 : 3.",
        steps: [
          "\\(x = \\dfrac{1 \\times 9 + 3 \\times 1}{1 + 3} = \\dfrac{12}{4} = 3\\)",
          "\\(y = \\dfrac{1 \\times (-3) + 3 \\times 5}{1 + 3} = \\dfrac{12}{4} = 3\\)",
        ],
        answer: "(3, 3)",
      },
      practiceSet: [
        { prompt: "Find the point dividing the segment joining A(−2, 6) and B(8, 1) in the ratio 3 : 2.", answer: "\\((4, 3)\\)" },
        { prompt: "P(2, 1) divides the segment joining A(0, −1) and B(\\(r\\), \\(s\\)) in the ratio 2 : 1. Find B.", answer: "\\(2 = \\dfrac{2r}{3}\\) and \\(1 = \\dfrac{2s - 1}{3}\\), so B is \\((3, 2)\\)" },
        { prompt: "In \\(x = \\dfrac{mx_2 + nx_1}{m + n}\\), which end point's co-ordinate is multiplied by \\(m\\)?", answer: "The second point B, the end away from which the ratio is counted" },
      ],
      pyqExampleId: "25318250-1f05-4483-a439-8c2dedcd2ccd",
      traps: [
        {
          title: "Pairing m with the wrong point",
          body: "In \\(\\dfrac{mx_2 + nx_1}{m + n}\\), m goes with \\(x_2\\) (point B). Pairing m with \\(x_1\\) gives the point dividing the segment in n : m instead.",
        },
        {
          title: "Forgetting the brackets on negatives",
          body: "\\(3 \\times (-4) = -12\\). Writing \\(3 \\times -4\\) without care, or dropping the sign, moves the point to the wrong side.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgcg-ratio-parts",
      name: "Finding the ratio, and points that cut a segment into equal parts",
      intuition:
        "When the ratio is unknown, use the co-ordinate you do know: it gives one equation in m and n. Equal parts are just ratios 1 : 2 and 2 : 1, or steps of equal size.",
      definition:
        "- **Unknown ratio:** let it be \\(m : n\\). Put the known co-ordinate of P into the section formula and solve for \\(\\dfrac{m}{n}\\).\n" +
        "- **Divided by the Y-axis:** the point has \\(x = 0\\). **By the X-axis:** \\(y = 0\\).\n" +
        "- **Points of trisection** (the two points that divide a segment into three equal parts): P divides AB in \\(1 : 2\\) and Q divides AB in \\(2 : 1\\).\n" +
        "- Into \\(n\\) equal parts: each step adds \\(\\dfrac{x_2 - x_1}{n}\\) to x and \\(\\dfrac{y_2 - y_1}{n}\\) to y.\n" +
        "- **For more information (book):** if P divides AB externally in \\(3 : 1\\), then A-B-P and B divides seg AP in \\(2 : 1\\).",
      formula: {
        label: "Points of trisection",
        latex: "P \\text{ in } 1 : 2, \\qquad Q \\text{ in } 2 : 1",
      },
      authoredExample: {
        prompt: "In what ratio does the X-axis divide the segment joining A(3, −6) and B(−1, 2)? Find the point of division.",
        steps: [
          "On the X-axis \\(y = 0\\): \\(0 = \\dfrac{m \\times 2 + n \\times (-6)}{m + n}\\).",
          "\\(2m - 6n = 0\\), so \\(\\dfrac{m}{n} = \\dfrac{3}{1}\\).",
          "\\(x = \\dfrac{3 \\times (-1) + 1 \\times 3}{3 + 1} = 0\\)",
        ],
        answer: "Ratio 3 : 1; the point is (0, 0)",
      },
      selfCheckExample: {
        prompt: "Find the points of trisection of the segment joining A(0, 3) and B(9, −3).",
        steps: [
          "P divides AB in \\(1 : 2\\): \\(x = \\dfrac{9 + 0}{3} = 3\\), \\(y = \\dfrac{-3 + 6}{3} = 1\\).",
          "Q divides AB in \\(2 : 1\\): \\(x = \\dfrac{18 + 0}{3} = 6\\), \\(y = \\dfrac{-6 + 3}{3} = -1\\).",
        ],
        answer: "(3, 1) and (6, −1)",
      },
      practiceSet: [
        { prompt: "In what ratio does P(1, 4) divide the segment joining A(−1, 2) and B(5, 8)?", answer: "\\(1 = \\dfrac{5m - n}{m + n}\\) gives \\(4m = 2n\\): ratio \\(1 : 2\\)" },
        { prompt: "Find the points which divide the segment joining A(0, 0) and B(8, 4) into four equal parts.", answer: "\\((2, 1)\\), \\((4, 2)\\), \\((6, 3)\\)" },
        { prompt: "In what ratio does the Y-axis divide the segment joining A(4, 1) and B(−2, 7)?", answer: "\\(-2m + 4n = 0\\): ratio \\(2 : 1\\)" },
      ],
      pyqExampleId: "b8ad1dfb-c4a9-4426-93da-bceb4dfd7a58",
      traps: [
        {
          title: "Using the unknown co-ordinate to find the ratio",
          body: "When P has an unknown x co-ordinate k, use its known y co-ordinate to find m : n first, then put the ratio back into the x formula to find k.",
        },
        {
          title: "Writing the ratio upside down",
          body: "The Y-axis is 3 units from A(3, 8) and 9 units from B(−9, 3), so it divides AB in 3 : 9 = 1 : 3, counted from A.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgcg-centroid",
      name: "The centroid of a triangle",
      intuition:
        "The centroid is the average of the three vertices: add the three x co-ordinates and divide by 3, and the same for y.",
      definition:
        "- In \\(\\triangle ABC\\), seg AD is a median (D the midpoint of BC) and G is the centroid, with \\(AG : GD = 2 : 1\\).\n" +
        "- The section formula with ratio \\(2 : 1\\) on A and D gives \\(G = \\left(\\dfrac{x_1 + x_2 + x_3}{3}, \\dfrac{y_1 + y_2 + y_3}{3}\\right)\\).\n" +
        "- **Missing vertex:** \\(x_3 = 3x - x_1 - x_2\\) and \\(y_3 = 3y - y_1 - y_2\\).\n" +
        "- **From the midpoints of the sides:** adding \\(x_1 + x_2 = 2x_D\\) and the other two such equations gives \\(x_1 + x_2 + x_3 = x_D + x_E + x_F\\), so the triangle and the triangle of its midpoints have the same centroid.",
      formula: {
        label: "Centroid formula",
        latex: "G = \\left(\\frac{x_1 + x_2 + x_3}{3}, \\frac{y_1 + y_2 + y_3}{3}\\right)",
      },
      authoredExample: {
        prompt: "Find the centroid of the triangle with vertices (2, −5), (6, 3) and (−5, 8).",
        steps: [
          "\\(x = \\dfrac{2 + 6 + (-5)}{3} = \\dfrac{3}{3} = 1\\)",
          "\\(y = \\dfrac{-5 + 3 + 8}{3} = \\dfrac{6}{3} = 2\\)",
        ],
        answer: "G(1, 2)",
      },
      selfCheckExample: {
        prompt: "G(2, 1) is the centroid of \\(\\triangle ABC\\), with A(5, −3) and B(−1, 4). Find C.",
        steps: [
          "\\(x_3 = 3 \\times 2 - 5 - (-1) = 2\\)",
          "\\(y_3 = 3 \\times 1 - (-3) - 4 = 2\\)",
        ],
        answer: "C(2, 2)",
      },
      practiceSet: [
        { prompt: "Find the x co-ordinate of the centroid of the triangle with vertices \\((0, 4)\\), \\((9, 1)\\) and \\((3, -2)\\).", answer: "\\(\\dfrac{0 + 9 + 3}{3} = 4\\)" },
        { prompt: "G(3, 4) is the centroid of the triangle with vertices A(\\(a\\), 1), B(5, \\(b\\)) and C(2, 6). Find \\(a\\) and \\(b\\).", answer: "\\(a = 9 - 7 = 2\\), \\(b = 12 - 7 = 5\\)" },
        { prompt: "The midpoints of the sides of a triangle are \\((1, 2)\\), \\((4, 0)\\) and \\((-2, 1)\\). Find its centroid.", answer: "\\(\\left(\\dfrac{3}{3}, \\dfrac{3}{3}\\right) = (1, 1)\\)" },
      ],
      pyqExampleId: "be562f85-0db9-4475-a911-f306fa62145d",
      traps: [
        {
          title: "Dividing by 2 instead of 3",
          body: "The centroid averages three vertices, so the sum is divided by 3. Dividing by 2 is the midpoint formula.",
        },
        {
          title: "Treating the midpoints as vertices without a reason",
          body: "When the midpoints of the sides are given, write why their centroid is the same as the triangle's (the sums of co-ordinates are equal) before using them.",
        },
      ],
    },
  ],
};
