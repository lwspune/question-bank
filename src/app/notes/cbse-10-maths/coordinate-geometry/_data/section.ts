import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_CG_SECTION_NOTE: SubtopicNote = {
  subtopicName: "Section Formula and Ratio of Division",
  title: "The Section Formula, Ratios and Mid-points",
  oneLineDefinition:
    "The point dividing the join of (x₁, y₁) and (x₂, y₂) internally in the ratio m : n is ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)); with m = n it is the mid-point.",
  whyItMatters:
    "117 questions, one hundred and two of them from the board papers. Every year from 2023 to 2026 the board asked for a point dividing a segment in a given ratio, for the ratio in which an axis or a line divides a segment, and for a mid-point: the fourth vertex of a parallelogram, a median's length or an unknown in a mid-point.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmcg-section",
      name: "The section formula",
      intuition:
        "The dividing point is a weighted average of the two ends. The end that gets the bigger share of the ratio pulls the point towards the other end, which is why m multiplies x₂.",
      definition:
        "- \\(P\\) divides AB internally with \\(AP : PB = m : n\\): \\(P = \\left(\\dfrac{mx_2 + nx_1}{m + n}, \\dfrac{my_2 + ny_1}{m + n}\\right)\\).\n" +
        "- **Mid-point** \\((m = n)\\): \\(\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)\\).\n" +
        "- **Points of trisection:** ratios \\(1 : 2\\) and \\(2 : 1\\). **Four equal parts:** \\(1 : 3\\), the mid-point, and \\(3 : 1\\).\n" +
        "- Turn other wording into \\(AP : PB\\) first: \\(AP : AB = 2 : 5\\) means \\(AP : PB = 2 : 3\\); \\(PR = 2QR\\) means \\(PR : RQ = 2 : 1\\).\n" +
        "- If C is on AB **produced** with \\(AC = 2BC\\), then B is the mid-point of AC.",
      formula: {
        label: "Section formula",
        latex: "P = \\left(\\frac{mx_2 + nx_1}{m + n},\\ \\frac{my_2 + ny_1}{m + n}\\right)",
      },
      authoredExample: {
        prompt: "Find the point dividing the join of \\(A(-3, 4)\\) and \\(B(7, -6)\\) in the ratio \\(3 : 2\\).",
        steps: [
          "\\(x = \\dfrac{3 \\times 7 + 2 \\times (-3)}{5} = \\dfrac{15}{5} = 3\\).",
          "\\(y = \\dfrac{3 \\times (-6) + 2 \\times 4}{5} = \\dfrac{-10}{5} = -2\\).",
        ],
        answer: "(3, −2)",
      },
      selfCheckExample: {
        prompt: "Find the points of trisection of the join of \\((0, 0)\\) and \\((6, 9)\\).",
        steps: [
          "Ratio \\(1 : 2\\) gives \\((2, 3)\\); ratio \\(2 : 1\\) gives \\((4, 6)\\).",
        ],
        answer: "(2, 3) and (4, 6)",
      },
      practiceSet: [
        { prompt: "P is on AB with \\(AP : AB = 1 : 4\\), \\(A(2, 1)\\), \\(B(10, 5)\\). Find P.", answer: "AP : PB = 1 : 3: (4, 2)" },
        { prompt: "Divide the join of \\((1, -2)\\) and \\((9, 6)\\) into four equal parts.", answer: "(3, 0), (5, 2), (7, 4)" },
        { prompt: "C lies on AB produced with AC = 2BC; A(0, 1), B(3, 4). Find C.", answer: "B is the mid-point of AC: C(6, 7)" },
      ],
      pyqExampleId: "05d1beb4-54d0-46b7-b1a1-22a539fb0a69",
      traps: [
        {
          title: "Using AP : AB as the ratio",
          body: "AP : AB = 2 : 5 leaves PB = 3 parts, so the ratio in the formula is 2 : 3, not 2 : 5 (board 2023).",
        },
        {
          title: "Measuring from the wrong end",
          body: "BP = 4/7 AB puts P nearer B: AP : PB = 3 : 4, not 4 : 3 (board 2025).",
        },
        {
          title: "m and n swapped",
          body: "m goes with the far end B: for A(1, 2), B(−1, 1) in the ratio 1 : 2 the point is (1/3, 5/3), not (−1/3, 5/3) (board 2024 assertion-reason).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmcg-ratio",
      name: "Finding the ratio of division",
      intuition:
        "Call the unknown ratio k : 1, write the section formula, and use what you know about the point: it lies on an axis, on a line, or is given outright.",
      definition:
        "- Take the ratio as \\(k : 1\\); the point is \\(\\left(\\dfrac{kx_2 + x_1}{k + 1}, \\dfrac{ky_2 + y_1}{k + 1}\\right)\\).\n" +
        "- Cut by the **x-axis**: the point's \\(y = 0\\), so \\(ky_2 + y_1 = 0\\).\n" +
        "- Cut by the **y-axis**: \\(x = 0\\), so \\(kx_2 + x_1 = 0\\).\n" +
        "- Cut by a **line** (such as \\(y = x\\) or \\(3x + y = 9\\)): put both coordinates into the line's equation.\n" +
        "- A given point: use one coordinate to find \\(k\\), the other to check (or to find a second unknown).\n" +
        "- Then write \\(k : 1\\) as whole numbers and find the point if asked.",
      formula: {
        label: "x-axis cut",
        latex: "\\frac{ky_2 + y_1}{k + 1} = 0 \\Rightarrow k = -\\frac{y_1}{y_2}",
      },
      authoredExample: {
        prompt: "In what ratio does the x-axis divide the join of \\((2, -6)\\) and \\((5, 3)\\)? Find the point.",
        steps: [
          "\\(\\dfrac{3k - 6}{k + 1} = 0\\), so \\(k = 2\\): ratio \\(2 : 1\\).",
          "\\(x = \\dfrac{2 \\times 5 + 2}{3} = 4\\). The point is \\((4, 0)\\).",
        ],
        answer: "2 : 1, at (4, 0)",
      },
      selfCheckExample: {
        prompt: "In what ratio does \\((2, 1)\\) divide the join of \\(A(-4, 7)\\) and \\(B(5, -2)\\)?",
        steps: [
          "\\(\\dfrac{5k - 4}{k + 1} = 2\\), so \\(3k = 6\\) and \\(k = 2\\).",
          "Check \\(y\\): \\(\\dfrac{-4 + 7}{3} = 1\\).",
        ],
        answer: "2 : 1",
      },
      practiceSet: [
        { prompt: "In what ratio does the y-axis divide the join of \\((-3, 2)\\) and \\((6, 5)\\)?", answer: "6k − 3 = 0: 1 : 2" },
        { prompt: "In what ratio does \\(y = x\\) divide the join of \\((4, -2)\\) and \\((1, 7)\\)?", answer: "(k + 4) = (7k − 2): k = 1, so 1 : 1" },
        { prompt: "P(x, 3) divides the join of A(1, 1) and B(7, 9). Find the ratio and x.", answer: "9k + 1 = 3k + 3: 1 : 3, x = 2.5" },
      ],
      pyqExampleId: "086b3c95-de03-4966-a976-8168ce0107c8",
      traps: [
        {
          title: "Setting the wrong coordinate to zero",
          body: "On the x-axis it is y that is 0: for (−2, 3) and (6, −7), −7k + 3 = 0 gives 3 : 7 (board 2023 MCQ). On the y-axis it is x: for P(−4, −2) and Q(10, 4), 10k − 4 = 0 gives 2 : 5 (board 2026 MCQ).",
        },
        {
          title: "Using only one coordinate for a line",
          body: "For y = x, the x- and y-coordinates of the point must be set equal: both enter the equation (board 2023 and 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmcg-midpoint",
      name: "Mid-points: parallelograms, medians, diameters",
      intuition:
        "Many figures hide a mid-point. The diagonals of a parallelogram bisect each other, a median ends at the mid-point of a side, and the centre of a circle is the mid-point of any diameter.",
      definition:
        "- **Parallelogram ABCD** (vertices in order): mid-point of AC = mid-point of BD, so \\(A + C = B + D\\) coordinate by coordinate.\n" +
        "- So the fourth vertex is \\(D = A + C - B\\).\n" +
        "- **Median** from A: find the mid-point D of BC, then the distance AD.\n" +
        "- **Diameter:** the centre is the mid-point; one end \\(= 2 \\times \\text{centre} - \\text{other end}\\).\n" +
        "- A mid-point lies on the **y-axis** when its x is 0, on the **x-axis** when its y is 0.\n" +
        "- Given the mid-point with unknowns, equate coordinates one at a time.",
      formula: {
        label: "Parallelogram",
        latex: "x_A + x_C = x_B + x_D, \\qquad y_A + y_C = y_B + y_D",
      },
      authoredExample: {
        prompt: "\\(A(1, 2)\\), \\(B(5, 3)\\), \\(C(7, 7)\\) are three vertices of parallelogram ABCD. Find D.",
        steps: [
          "\\(D = A + C - B = (1 + 7 - 5,\\ 2 + 7 - 3)\\).",
          "\\(D = (3, 6)\\). Check: mid-points of AC and BD are both \\((4, 4.5)\\).",
        ],
        answer: "(3, 6)",
      },
      selfCheckExample: {
        prompt: "Find the length of the median AD of \\(\\Delta ABC\\) with \\(A(2, 5)\\), \\(B(0, -1)\\), \\(C(4, 3)\\).",
        steps: [
          "\\(D = (2, 1)\\). \\(AD = \\sqrt{0 + 16}\\).",
        ],
        answer: "4 units",
      },
      practiceSet: [
        { prompt: "The centre of a circle is \\((1, -2)\\) and one end of a diameter is \\((4, 2)\\). Find the other end.", answer: "(−2, −6)" },
        { prompt: "The mid-point of \\((a, 3)\\) and \\((5, 2b)\\) is \\((4, 5)\\). Find a + b.", answer: "a = 3, b = 3.5: 6.5" },
        { prompt: "Does the mid-point of \\((-3, 2)\\) and \\((3, 8)\\) lie on an axis?", answer: "Yes: (0, 5), on the y-axis" },
      ],
      pyqExampleId: "51b235ce-ac4f-4bf4-91a0-400886b1e5a4",
      traps: [
        {
          title: "Vertices taken out of order",
          body: "In parallelogram ABCD the diagonals are AC and BD, so D = A + C − B: for A(−2, 3), B(6, 7), C(8, 3) this gives (0, −1) (board 2024 MCQ).",
        },
        {
          title: "Which axis a mid-point is on",
          body: "(−4, 5) and (4, 6) have mid-point (0, 5.5), which is on the y-axis because x = 0 (board 2025 MCQ); (5, −4) and (6, 4) give (5.5, 0), on the x-axis (board 2026 MCQ).",
        },
      ],
    },
  ],
};
