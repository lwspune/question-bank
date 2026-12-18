import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_CG_DISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Distance Formula",
  title: "The Distance Formula",
  oneLineDefinition:
    "The distance between (x₁, y₁) and (x₂, y₂) is the square root of (x₂ − x₁)² + (y₂ − y₁)², which is Pythagoras on the grid.",
  whyItMatters:
    "24 questions, the larger page of the chapter. Many ask for a plain distance, including from the origin or from an axis. The written ones find an unknown coordinate from a given distance, or a point on an axis equidistant from two points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmcg-distance",
      name: "Finding a distance",
      intuition:
        "Join the two points and draw a horizontal and a vertical line to make a right triangle. Its legs are the change in x and the change in y, so the distance is the hypotenuse.",
      definition:
        "- \\(PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\).\n" +
        "- From the **origin**: \\(\\sqrt{x^2 + y^2}\\).\n" +
        "- From the **x-axis**: \\(|y|\\); from the **y-axis**: \\(|x|\\).\n" +
        "- **Quadrants:** I \\((+, +)\\), II \\((-, +)\\), III \\((-, -)\\), IV \\((+, -)\\).\n" +
        "- **Type of triangle:** find all three sides; two equal means isosceles, and if the squares of two sides add to the square of the third it is right-angled.",
      formula: {
        label: "Distance formula",
        latex: "PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
      },
      authoredExample: {
        prompt: "Find the distance between \\((-3, 2)\\) and \\((3, 10)\\).",
        steps: [
          "\\(x_2 - x_1 = 3 - (-3) = 6\\), \\(y_2 - y_1 = 10 - 2 = 8\\).",
          "\\(\\sqrt{36 + 64} = \\sqrt{100}\\).",
        ],
        answer: "10 units",
      },
      practiceSet: [
        { prompt: "Find the distance of \\((5, 12)\\) from the origin.", answer: "13 units" },
        { prompt: "Find the distance of \\((-6, 7)\\) from the y-axis.", answer: "6 units" },
        { prompt: "Find the distance between \\((1, 1)\\) and \\((4, 5)\\).", answer: "5 units" },
        { prompt: "In which quadrant is \\((4, -9)\\)?", answer: "The fourth" },
      ],
      pyqExampleId: "4932d379-1bc5-4551-ba96-e2948c84c160",
      traps: [
        {
          title: "Subtracting a negative",
          body: "For (−4, 5) and (2, −3), x₂ − x₁ = 2 − (−4) = 6. Write the bracket so the two minus signs become a plus.",
        },
        {
          title: "Axis mix-up",
          body: "The distance from the x-axis is the y-coordinate (in size), and from the y-axis it is the x-coordinate. (3, 4) is 4 units from the x-axis.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmcg-unknown",
      name: "An unknown coordinate, and equidistant points",
      intuition:
        "Squaring both sides gets rid of the root. An equation like (6 − x)² = 16 then gives two values, because the point can lie on either side.",
      definition:
        "- **Given distance:** write the distance formula equal to the distance, square both sides, and solve. A square equal to a number gives **two** answers.\n" +
        "- **Equidistant:** P is equidistant from A and B when \\(PA = PB\\); use \\(PA^2 = PB^2\\) so no roots appear.\n" +
        "- A point on the **x-axis** is \\((x, 0)\\); on the **y-axis** it is \\((0, y)\\).\n" +
        "- In an equidistant equation the \\(x^2\\) (or \\(y^2\\)) terms cancel, leaving a linear equation.",
      formula: {
        label: "Equidistant from A and B",
        latex: "PA^2 = PB^2",
      },
      authoredExample: {
        prompt: "Find the point on the x-axis equidistant from \\((1, 4)\\) and \\((5, 2)\\).",
        steps: [
          "Let the point be \\((x, 0)\\).",
          "\\((x - 1)^2 + 16 = (x - 5)^2 + 4\\).",
          "\\(x^2 - 2x + 17 = x^2 - 10x + 29\\), so \\(8x = 12\\) and \\(x = \\dfrac{3}{2}\\).",
        ],
        answer: "\\(\\left(\\dfrac{3}{2}, 0\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Find y if the distance between \\((1, y)\\) and \\((4, 2)\\) is 5.",
        steps: [
          "\\(9 + (2 - y)^2 = 25\\), so \\((2 - y)^2 = 16\\).",
          "\\(2 - y = \\pm 4\\).",
        ],
        answer: "\\(y = -2\\) or \\(y = 6\\)",
      },
      practiceSet: [
        { prompt: "Find x if \\((x, 3)\\) is 5 units from \\((1, -1)\\).", answer: "\\(x = 4\\) or \\(x = -2\\)" },
        { prompt: "Find the point on the y-axis equidistant from \\((3, 0)\\) and \\((-1, 4)\\).", answer: "\\((0, 1)\\)" },
      ],
      pyqExampleId: "ef5bed78-c5d0-4e99-9803-1c7bfedaec91",
      traps: [
        {
          title: "Only one value",
          body: "(3 − y)² = 36 gives 3 − y = 6 or 3 − y = −6. Keep both unless the question restricts the point.",
        },
        {
          title: "Wrong form for an axis point",
          body: "A point on the y-axis has x = 0, so it is (0, y), not (y, 0). Picking the wrong one makes the whole answer wrong.",
        },
      ],
    },
  ],
};
