import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_CG_DISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Distance Formula",
  title: "The Distance Formula, Unknown Points and Equidistant Points",
  oneLineDefinition:
    "The distance between (x₁, y₁) and (x₂, y₂) is √[(x₂ − x₁)² + (y₂ − y₁)²]. It is Pythagoras theorem applied to the horizontal and vertical steps between the points.",
  whyItMatters:
    "11 questions, and every paper from 2024 to 2026 asked this page. Eight are one-mark MCQs: a plain distance, a distance from the origin, points with trigonometric coordinates (2024 and 2025), a y-axis point equally far from two given points (2024) and a perimeter (2026). The written ones find a distance (2026), an unknown x from a distance of 10 units (2024) and, in 2025, the y-axis point at the same distance from two given points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmcg-pair",
      name: "Distance between two points",
      intuition:
        "From one point, walk across until you are in line with the other, then walk up or down to reach it. The two walks are the legs of a right triangle and the straight join is its hypotenuse, so Pythagoras gives the join.",
      definition:
        "- For \\(A(x_1, y_1)\\) and \\(B(x_2, y_2)\\): \\(AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\).\n" +
        "- Either point can be taken first, because squaring removes the sign of each difference.\n" +
        "- Put a negative coordinate in brackets before you subtract: \\(4 - (-3) = 7\\).\n" +
        "- If the coordinates carry \\(\\sin\\theta\\) and \\(\\cos\\theta\\), take out the common factor and use \\(\\sin^2\\theta + \\cos^2\\theta = 1\\).\n" +
        "- **Perimeter** of a figure: find every side with the formula and add the sides.\n" +
        "- In a written answer, write the formula, put in the values, and end with \"units\".",
      formula: {
        label: "Distance formula",
        latex: "AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
        symbols: [
          { symbol: "\\((x_1, y_1)\\)", meaning: "the first point" },
          { symbol: "\\((x_2, y_2)\\)", meaning: "the second point" },
        ],
      },
      authoredExample: {
        prompt: "Find the distance between \\(A(-6, 1)\\) and \\(B(9, 9)\\).",
        steps: [
          "\\(x_2 - x_1 = 9 - (-6) = 15\\) and \\(y_2 - y_1 = 9 - 1 = 8\\).",
          "\\(AB = \\sqrt{15^2 + 8^2} = \\sqrt{225 + 64} = \\sqrt{289}\\).",
          "\\(AB = 17\\).",
        ],
        answer: "17 units",
      },
      selfCheckExample: {
        prompt: "Find the perimeter of the triangle with vertices \\((0, 0)\\), \\((9, 0)\\) and \\((0, 12)\\).",
        steps: [
          "Two sides lie along the axes, with lengths 9 and 12.",
          "Third side \\(= \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15\\).",
          "Perimeter \\(= 9 + 12 + 15 = 36\\).",
        ],
        answer: "36 units",
      },
      practiceSet: [
        { prompt: "Find the distance between \\((1, -5)\\) and \\((-7, 1)\\).", answer: "10 units" },
        {
          prompt: "Find the distance between \\((3\\sin\\theta, 0)\\) and \\((0, 3\\cos\\theta)\\).",
          answer: "\\(\\sqrt{9\\sin^2\\theta + 9\\cos^2\\theta} = \\sqrt{9} = 3\\) units",
        },
        { prompt: "Find the distance between \\((2, 3)\\) and \\((2, -6)\\).", answer: "9 units" },
        {
          prompt: "True or false: the points \\((-1, 2)\\) and \\((5, 10)\\) are 12 units apart.",
          answer: "False. It is \\(\\sqrt{36 + 64} = 10\\) units.",
        },
      ],
      pyqExampleId: "f25b7aec-f126-4978-8fc9-e2670c42902e",
      traps: [
        {
          title: "Adding the two steps",
          body: "Steps of 5 and 12 give a distance of \\(\\sqrt{25 + 144} = 13\\), not \\(5 + 12 = 17\\). The straight join is shorter than the two walks together.",
        },
        {
          title: "Minus a minus",
          body: "For \\((-4, 1)\\) and \\((2, 9)\\), \\(x_2 - x_1 = 2 - (-4) = 6\\), not \\(-2\\). Bracket the negative coordinate first.",
        },
        {
          title: "Not using sin²θ + cos²θ = 1",
          body: "\\(\\sqrt{16\\cos^2\\theta + 16\\sin^2\\theta} = \\sqrt{16(\\cos^2\\theta + \\sin^2\\theta)} = \\sqrt{16} = 4\\). Take out the common factor; the bracket left over is 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmcg-origin",
      name: "Distance of a point from the origin",
      intuition:
        "With the origin as one end, the horizontal and vertical steps equal the other point's own coordinates. So you square both coordinates, add, and take the root.",
      definition:
        "- For \\(P(x, y)\\) and the origin \\(O(0, 0)\\): \\(OP = \\sqrt{x^2 + y^2}\\).\n" +
        "- This is the distance formula with \\((x_1, y_1) = (0, 0)\\).\n" +
        "- A negative coordinate squares to a positive number.\n" +
        "- MCQs like whole-number answers. Learn these sets: 3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25; 20, 21, 29.",
      formula: {
        label: "Distance from the origin",
        latex: "OP = \\sqrt{x^2 + y^2}",
      },
      authoredExample: {
        prompt: "Find the distance between the origin and the point \\((-20, 21)\\).",
        steps: [
          "\\(OP = \\sqrt{(-20)^2 + 21^2} = \\sqrt{400 + 441}\\).",
          "\\(OP = \\sqrt{841} = 29\\).",
        ],
        answer: "29 units",
      },
      practiceSet: [
        { prompt: "Find the distance of \\((8, -15)\\) from the origin.", answer: "17 units" },
        { prompt: "Find the distance of \\((-2, -2)\\) from the origin.", answer: "\\(2\\sqrt{2}\\) units" },
        { prompt: "Complete: the point \\((p, q)\\) is ________ units from \\(O(0, 0)\\).", answer: "\\(\\sqrt{p^2 + q^2}\\)" },
      ],
      pyqExampleId: "9b275a52-aed0-41cd-89c7-8d23d72b6f14",
      traps: [
        {
          title: "Subtracting the squares",
          body: "The formula adds: \\(\\sqrt{x^2 + y^2}\\). An option \\(\\sqrt{x^2 - y^2}\\) is a trap. The point \\((6, 8)\\) is \\(\\sqrt{36 + 64} = 10\\) units away.",
        },
        {
          title: "Stopping before the root",
          body: "\\(x^2 + y^2\\) gives the distance squared, so one more step is needed. For \\((9, 40)\\) the answer is \\(\\sqrt{1681} = 41\\), not 1681.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmcg-unknownpt",
      name: "An unknown coordinate from a given distance",
      intuition:
        "Squaring both sides gets rid of the root. You are left with a bracket squared equal to a number, and a positive number has two square roots, so most of these questions have two answers.",
      definition:
        "- Build the distance with the unknown inside it, and equate it to the given length \\(d\\).\n" +
        "- Square both sides: \\((x_2 - x_1)^2 + (y_2 - y_1)^2 = d^2\\).\n" +
        "- \\((x - h)^2 = c^2\\) gives \\(x - h = c\\) or \\(x - h = -c\\).\n" +
        "- Give both values, unless the question names a quadrant or a sign.",
      formula: {
        label: "Distance squared",
        latex: "(x_2 - x_1)^2 + (y_2 - y_1)^2 = d^2",
      },
      authoredExample: {
        prompt: "For which values of \\(y\\) is the point \\(P(7, y)\\) exactly 15 units from \\(Q(-5, 2)\\)?",
        steps: [
          "\\((7 - (-5))^2 + (y - 2)^2 = 15^2\\).",
          "\\(144 + (y - 2)^2 = 225\\), so \\((y - 2)^2 = 81\\).",
          "\\(y - 2 = 9\\) or \\(y - 2 = -9\\).",
        ],
        answer: "\\(y = 11\\) or \\(y = -7\\)",
      },
      selfCheckExample: {
        prompt: "The points \\((a, -1)\\) and \\((3, 2)\\) are 5 units apart. Find \\(a\\).",
        steps: [
          "\\((a - 3)^2 + (-1 - 2)^2 = 25\\).",
          "\\((a - 3)^2 + 9 = 25\\), so \\((a - 3)^2 = 16\\) and \\(a - 3 = \\pm 4\\).",
        ],
        answer: "\\(a = 7\\) or \\(a = -1\\)",
      },
      practiceSet: [
        { prompt: "Find the points on the x-axis that are 5 units from \\((1, 4)\\).", answer: "\\((4, 0)\\) and \\((-2, 0)\\)" },
        {
          prompt: "Find \\(k\\), where \\(k > 0\\), if the point \\((k, 2k)\\) is \\(\\sqrt{45}\\) units from the origin.",
          answer: "\\(k = 3\\)",
        },
      ],
      pyqExampleId: "289fe8a4-8c27-48a0-b7c9-949b0a045ba8",
      traps: [
        {
          title: "Dropping one root",
          body: "\\((x + 2)^2 = 36\\) gives \\(x + 2 = 6\\) or \\(x + 2 = -6\\), so \\(x = 4\\) or \\(x = -8\\). Keep both.",
        },
        {
          title: "Leaving the distance unsquared",
          body: "If the distance is 15, the right side is \\(15^2 = 225\\), not 15. Square both sides, not only the left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmcg-samedist",
      name: "A point equidistant from two points",
      intuition:
        "Equidistant means the same distance away. Two distances are equal exactly when their squares are equal, so compare the squares and you never need a root.",
      definition:
        "- If \\(P\\) is equidistant from \\(A\\) and \\(B\\), then \\(PA = PB\\), so \\(PA^2 = PB^2\\).\n" +
        "- A point on the y-axis is \\((0, y)\\); a point on the x-axis is \\((x, 0)\\).\n" +
        "- The \\(y^2\\) terms on the two sides cancel, leaving a simple linear equation.\n" +
        "- In an MCQ you can also test each option: the right one gives equal squared distances.",
      formula: {
        label: "Equidistant from A and B",
        latex: "PA^2 = PB^2",
      },
      authoredExample: {
        prompt: "Which point of the y-axis is at the same distance from \\(A(-1, 8)\\) as from \\(B(7, 2)\\)?",
        steps: [
          "Let the point be \\(P(0, y)\\). Then \\(PA^2 = PB^2\\).",
          "\\(1^2 + (8 - y)^2 = 7^2 + (2 - y)^2\\).",
          "\\(1 + 64 - 16y + y^2 = 49 + 4 - 4y + y^2\\), so \\(65 - 16y = 53 - 4y\\).",
          "\\(12y = 12\\), so \\(y = 1\\). Check: \\(PA^2 = 1 + 49 = 50\\) and \\(PB^2 = 49 + 1 = 50\\).",
        ],
        answer: "\\((0, 1)\\)",
      },
      selfCheckExample: {
        prompt: "Which point of the x-axis is equally far from \\((2, -5)\\) and \\((-2, 9)\\)?",
        steps: [
          "Let the point be \\((x, 0)\\): \\((x - 2)^2 + 25 = (x + 2)^2 + 81\\).",
          "\\(29 - 4x = 85 + 4x\\), so \\(8x = -56\\) and \\(x = -7\\).",
        ],
        answer: "\\((-7, 0)\\)",
      },
      practiceSet: [
        {
          prompt: "Which of \\((0, 12)\\), \\((0, -12)\\) and \\((0, 2)\\) is equidistant from \\((2, 1)\\) and \\((-10, 7)\\)?",
          answer: "\\((0, 12)\\). Both squared distances are 125.",
        },
        { prompt: "Is the origin equidistant from \\((5, -12)\\) and \\((-13, 0)\\)?", answer: "Yes. Both points are 13 units from it." },
      ],
      pyqExampleId: "3c4c8a70-6dc0-4c0a-bb3c-3d4d884517b3",
      traps: [
        {
          title: "Wrong form of the axis point",
          body: "On the y-axis the point is \\((0, y)\\). Starting from \\((y, 0)\\) puts it on the x-axis and gives a wrong point.",
        },
        {
          title: "Losing the middle term",
          body: "\\((7 - y)^2 = 49 - 14y + y^2\\), not \\(49 + y^2\\). Once the \\(y^2\\) terms cancel, the middle terms are all that is left.",
        },
      ],
    },
  ],
};
