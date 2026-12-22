import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_CG_DISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Distance Formula",
  title: "The Distance Formula and Equidistant Points",
  oneLineDefinition:
    "The distance between (x₁, y₁) and (x₂, y₂) is the square root of (x₂ − x₁)² + (y₂ − y₁)², which is Pythagoras theorem drawn on the grid.",
  whyItMatters:
    "11 questions, the biggest page of the chapter, and every MP paper from 2023 to 2026 asked it. Five are objective parts: a distance, a distance from the origin, or a true or false on a distance. The written ones find a distance, the values of y that make a distance 10 units (set in 2024 and again in 2026), and in 2025 a point on the y-axis equidistant from two points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmcg-twopoints",
      name: "Distance between two points",
      intuition:
        "Join the two points. A horizontal step and a vertical step take you from one to the other, and with the join they make a right triangle. The steps are the legs, so the join is the hypotenuse.",
      definition:
        "- For \\(A(x_1, y_1)\\) and \\(B(x_2, y_2)\\): \\(AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\).\n" +
        "- The order of the points does not matter, because \\((x_1 - x_2)^2 = (x_2 - x_1)^2\\).\n" +
        "- Simplify the root: \\(\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}\\).\n" +
        "- An MCQ may print a decimal: with \\(\\sqrt{2} \\approx 1.414\\), \\(6\\sqrt{2} \\approx 8.49\\).\n" +
        "- Write \"units\" after the length in a written answer.",
      formula: {
        label: "Distance formula",
        latex: "AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
        symbols: [
          { symbol: "\\((x_1, y_1)\\)", meaning: "the first point" },
          { symbol: "\\((x_2, y_2)\\)", meaning: "the second point" },
        ],
      },
      authoredExample: {
        prompt: "Find the distance between \\(A(-3, 5)\\) and \\(B(2, -7)\\).",
        steps: [
          "\\(x_2 - x_1 = 2 - (-3) = 5\\) and \\(y_2 - y_1 = -7 - 5 = -12\\).",
          "\\(AB = \\sqrt{5^2 + (-12)^2} = \\sqrt{25 + 144}\\).",
          "\\(AB = \\sqrt{169} = 13\\).",
        ],
        answer: "13 units",
      },
      selfCheckExample: {
        prompt: "Find the distance between \\(P(1, -2)\\) and \\(Q(7, 4)\\) in simplest surd form.",
        steps: [
          "\\(x_2 - x_1 = 6\\) and \\(y_2 - y_1 = 4 - (-2) = 6\\).",
          "\\(PQ = \\sqrt{36 + 36} = \\sqrt{72}\\).",
        ],
        answer: "\\(6\\sqrt{2}\\) units",
      },
      practiceSet: [
        { prompt: "Find the distance between \\((0, 8)\\) and \\((6, 0)\\).", answer: "10 units" },
        { prompt: "Find the distance between \\((3, -1)\\) and \\((-1, 2)\\).", answer: "5 units" },
        { prompt: "Find the distance between \\((p, q)\\) and \\((p, -q)\\).", answer: "\\(2|q|\\)" },
        {
          prompt: "Write True or False: the distance between \\((-4, 1)\\) and \\((4, 7)\\) is 14 units.",
          answer: "False. It is \\(\\sqrt{64 + 36} = 10\\) units.",
        },
      ],
      pyqExampleId: "04f1d8f9-b93e-4ffb-87cd-b018f65aab94",
      traps: [
        {
          title: "Subtracting a negative",
          body: "For \\((-6, 2)\\) and \\((3, 5)\\), \\(x_2 - x_1 = 3 - (-6) = 9\\), not \\(-3\\). Bracket a negative coordinate before subtracting; minus a minus is plus.",
        },
        {
          title: "Adding the steps",
          body: "The distance is not the horizontal step plus the vertical step. Steps of 6 and 8 give \\(\\sqrt{36 + 64} = 10\\), not 14.",
        },
        {
          title: "A root left as it is",
          body: "\\(\\sqrt{48}\\) is \\(4\\sqrt{3}\\). An MCQ may print only the simplified surd or a decimal, so simplify before you match an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmcg-fromorigin",
      name: "Distance from the origin",
      intuition:
        "When one point is the origin, the steps are just the coordinates of the other point. So you square the two coordinates, add, and take the root.",
      definition:
        "- The distance of \\(P(x, y)\\) from \\(O(0, 0)\\) is \\(OP = \\sqrt{x^2 + y^2}\\).\n" +
        "- A minus sign goes away on squaring: \\((-8)^2 = 64\\).\n" +
        "- A one-word question may ask for the formula itself, in the letters it gives.",
      formula: {
        label: "Distance from the origin",
        latex: "OP = \\sqrt{x^2 + y^2}",
      },
      authoredExample: {
        prompt: "How far is the point \\((-8, 6)\\) from the origin?",
        steps: [
          "\\(OP = \\sqrt{(-8)^2 + 6^2} = \\sqrt{64 + 36}\\).",
          "\\(OP = \\sqrt{100} = 10\\).",
        ],
        answer: "10 units",
      },
      practiceSet: [
        { prompt: "Find the distance of \\((5, -12)\\) from the origin.", answer: "13 units" },
        { prompt: "Find the distance of \\((-7, 24)\\) from the origin.", answer: "25 units" },
        { prompt: "Fill in the blank: the distance of \\((a, b)\\) from the origin is ________.", answer: "\\(\\sqrt{a^2 + b^2}\\)" },
      ],
      pyqExampleId: "d4f07530-42ac-40cf-936f-d187bf1a3a74",
      traps: [
        {
          title: "Squaring a negative wrongly",
          body: "\\((-9)^2 = 81\\), not \\(-81\\). A negative square inside the root gives a wrong or impossible answer.",
        },
        {
          title: "Stopping before the root",
          body: "\\(x^2 + y^2\\) is the SQUARE of the distance. For \\((12, 5)\\) the distance is \\(\\sqrt{169} = 13\\), not 169.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmcg-findcoord",
      name: "An unknown coordinate from a given distance",
      intuition:
        "Squaring both sides clears the root. What is left is a square equal to a number, and a square has two roots, so there are usually two points at that distance.",
      definition:
        "- Write the distance formula with the unknown in it and set it equal to the given distance.\n" +
        "- Square both sides: the given distance \\(d\\) becomes \\(d^2\\).\n" +
        "- \\((y - k)^2 = c^2\\) gives \\(y - k = c\\) or \\(y - k = -c\\), so two values.\n" +
        "- Put each value back to check the distance.",
      formula: {
        label: "Distance squared",
        latex: "(x_2 - x_1)^2 + (y_2 - y_1)^2 = d^2",
      },
      authoredExample: {
        prompt: "Find the values of \\(x\\) for which the distance between \\(A(x, 4)\\) and \\(B(1, -2)\\) is 10 units.",
        steps: [
          "\\((x - 1)^2 + (4 - (-2))^2 = 10^2\\).",
          "\\((x - 1)^2 + 36 = 100\\), so \\((x - 1)^2 = 64\\).",
          "\\(x - 1 = 8\\) or \\(x - 1 = -8\\).",
        ],
        answer: "\\(x = 9\\) or \\(x = -7\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(k\\) if the point \\((4, k)\\) is 13 units from \\((-1, 3)\\).",
        steps: [
          "\\((4 + 1)^2 + (k - 3)^2 = 169\\).",
          "\\(25 + (k - 3)^2 = 169\\), so \\((k - 3)^2 = 144\\) and \\(k - 3 = \\pm 12\\).",
        ],
        answer: "\\(k = 15\\) or \\(k = -9\\)",
      },
      practiceSet: [
        { prompt: "Find \\(a\\) if the distance between \\((a, 0)\\) and \\((0, 6)\\) is 10 units.", answer: "\\(a = 8\\) or \\(a = -8\\)" },
        { prompt: "Find \\(y\\) if the point \\((3, y)\\) is 5 units from the origin.", answer: "\\(y = 4\\) or \\(y = -4\\)" },
      ],
      pyqExampleId: "0dfc7d0e-a48f-4464-a7de-0be69125aaa0",
      traps: [
        {
          title: "Keeping only one value",
          body: "\\((y + 1)^2 = 49\\) gives \\(y + 1 = 7\\) or \\(y + 1 = -7\\), so \\(y = 6\\) or \\(y = -8\\). Give both unless the question names a quadrant.",
        },
        {
          title: "Not squaring the distance",
          body: "If the distance is 13, the right side is \\(13^2 = 169\\), not 13. Square both sides, not only the left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmcg-equidist",
      name: "A point equidistant from two points",
      intuition:
        "Equidistant means equally far. Squared distances are equal exactly when the distances are, so compare the squares and no root ever appears.",
      definition:
        "- \\(P\\) is equidistant from \\(A\\) and \\(B\\) when \\(PA = PB\\). Work with \\(PA^2 = PB^2\\).\n" +
        "- A point on the x-axis is \\((x, 0)\\); a point on the y-axis is \\((0, y)\\).\n" +
        "- The squared unknown appears on both sides and cancels, leaving a simple linear equation.\n" +
        "- Check the answer: \\(PA^2\\) and \\(PB^2\\) must come out equal.",
      formula: {
        label: "Equidistant from A and B",
        latex: "PA^2 = PB^2",
      },
      authoredExample: {
        prompt: "Find the point on the y-axis which is equidistant from \\(A(2, 7)\\) and \\(B(-4, 1)\\).",
        steps: [
          "Let the point be \\(P(0, y)\\). Then \\(PA^2 = PB^2\\).",
          "\\(2^2 + (7 - y)^2 = (-4)^2 + (1 - y)^2\\).",
          "\\(4 + 49 - 14y + y^2 = 16 + 1 - 2y + y^2\\), so \\(53 - 14y = 17 - 2y\\).",
          "\\(12y = 36\\), so \\(y = 3\\). Check: \\(PA^2 = 4 + 16 = 20\\) and \\(PB^2 = 16 + 4 = 20\\).",
        ],
        answer: "\\((0, 3)\\)",
      },
      selfCheckExample: {
        prompt: "Find the point on the x-axis which is equidistant from \\((1, 3)\\) and \\((5, 1)\\).",
        steps: [
          "Let the point be \\((x, 0)\\): \\((x - 1)^2 + 9 = (x - 5)^2 + 1\\).",
          "\\(-2x + 10 = -10x + 26\\), so \\(8x = 16\\) and \\(x = 2\\).",
        ],
        answer: "\\((2, 0)\\)",
      },
      practiceSet: [
        { prompt: "Find the point on the x-axis which is equidistant from \\((-2, 4)\\) and \\((6, 0)\\).", answer: "\\((1, 0)\\)" },
        { prompt: "Is the origin equidistant from \\((6, 8)\\) and \\((-10, 0)\\)?", answer: "Yes. Both are 10 units from it." },
      ],
      pyqExampleId: "bb62c7ea-bd1d-4089-ba85-21ec2bc7b13e",
      traps: [
        {
          title: "Wrong form for an axis point",
          body: "A point on the y-axis has x = 0, so it is \\((0, y)\\), not \\((y, 0)\\). Starting with the wrong form makes the whole answer wrong.",
        },
        {
          title: "Expanding a bracket wrongly",
          body: "\\((8 - y)^2 = 64 - 16y + y^2\\), not \\(64 + y^2\\). The middle term is the one that survives once the \\(y^2\\) terms cancel.",
        },
      ],
    },
  ],
};
