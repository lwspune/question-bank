import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_AT_DEPRESSION_NOTE: SubtopicNote = {
  subtopicName: "Angle of Depression Problems",
  title: "Angle of Depression: Looking Down From a Height",
  oneLineDefinition:
    "The angle of depression is the angle between the horizontal and the line of sight when you look down at a point below your eye; it equals the angle of elevation of your eye seen from that point.",
  whyItMatters:
    "2 questions. A 2023 one-mark item gave a tower's height and the angle of depression of a point on the ground and asked how far the point was from the base. The 2026 paper set the OR of its 4-mark Q18: the width of a river, from the angles of depression of both banks seen from a bridge.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmat-depression-one",
      name: "Turning the angle of depression into a triangle",
      intuition:
        "The horizontal line at your eye and the ground are parallel. The line of sight cuts both, so the angle of depression at the top equals the angle at the bottom between the ground and the line of sight. That moves the angle down into the right triangle, where tan can use it.",
      definition:
        "- **Angle of depression:** the angle between the **horizontal** through the eye and the line of sight to a point **below** the eye.\n" +
        "- It equals the **angle of elevation** of the observer seen from that point (alternate angles, because the horizontal and the ground are parallel).\n" +
        "- Draw the vertical height, the ground and the line of sight. Mark the angle **at the ground point**.\n" +
        "- Use \\(\\tan\\theta = \\dfrac{\\text{height}}{\\text{distance}}\\) when the height and the ground distance are involved; use \\(\\sin\\theta\\) when the length of the line of sight is asked.",
      formula: {
        label: "Height and ground distance",
        latex: "\\tan\\theta = \\frac{\\text{height}}{\\text{horizontal distance}}",
      },
      authoredExample: {
        prompt: "From the top of a lighthouse, the angle of depression of a boat 300 m from its foot is 30°. Find the height of the lighthouse.",
        steps: [
          "The angle at the boat between the sea and the line of sight is also 30°.",
          "\\(\\tan 30^\\circ = \\dfrac{h}{300}\\), so \\(h = \\dfrac{300}{\\sqrt{3}}\\).",
          "Rationalise: \\(h = \\dfrac{300\\sqrt{3}}{3} = 100\\sqrt{3} \\approx 173.2\\) m.",
        ],
        answer: "\\(100\\sqrt{3}\\) m, about 173.2 m",
      },
      selfCheckExample: {
        prompt: "A girl on a balcony 8 m above the ground sees a ball lying \\(8\\sqrt{3}\\) m from the foot of the building. Find the angle of depression of the ball.",
        steps: [
          "\\(\\tan\\theta = \\dfrac{8}{8\\sqrt{3}} = \\dfrac{1}{\\sqrt{3}}\\).",
          "\\(\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}}\\), so \\(\\theta = 30^\\circ\\).",
        ],
        answer: "30°",
      },
      practiceSet: [
        { prompt: "From the top of a 20 m building, the angle of depression of a car is 60°. How long is the line of sight from the top to the car?", answer: "\\(\\sin 60^\\circ = \\dfrac{20}{l}\\), so \\(l = \\dfrac{40}{\\sqrt{3}} = \\dfrac{40\\sqrt{3}}{3} \\approx 23.09\\) m" },
        { prompt: "Why is the angle of depression of a point B seen from A equal to the angle of elevation of A seen from B?", answer: "The horizontal at A and the ground at B are parallel, and the line AB cuts both, so the two are alternate angles." },
      ],
      pyqExampleId: "237925d5-a9e9-409d-9a93-e3e648244557",
      traps: [
        {
          title: "The angle marked at the top, inside the triangle",
          body: "The angle of depression lies between the horizontal and the line of sight, outside the triangle. Inside the triangle at the top sits \\(90^\\circ - \\theta\\). Move \\(\\theta\\) to the ground point and work there.",
        },
        {
          title: "Depression measured from the vertical",
          body: "Like elevation, depression is measured from the horizontal. An angle measured from the tower is the other acute angle of the triangle.",
        },
        {
          title: "Surd left in the denominator",
          body: "\\(\\dfrac{300}{\\sqrt{3}}\\) is finished only when rationalised: \\(100\\sqrt{3}\\). Give the decimal too when the question asks, using \\(\\sqrt{3} \\approx 1.732\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmat-depression-two",
      name: "Two points seen from one height",
      intuition:
        "When you look down at two points, you get two right triangles that share the same height. Find each ground distance from its own triangle, then add them if the points are on opposite sides, or subtract if they are on the same side.",
      definition:
        "- Draw **one** vertical height \\(h\\) and the ground line, with both points on it.\n" +
        "- Mark each angle of depression at its own ground point.\n" +
        "- From each triangle: \\(\\text{distance} = \\dfrac{h}{\\tan\\theta}\\).\n" +
        "- Points on **opposite sides** of the foot: the gap between them is the **sum** of the distances.\n" +
        "- Points on the **same side**: the gap is the **difference** of the distances.\n" +
        "- Keep \\(\\sqrt{3}\\) exact, then take out a common factor, such as \\(h(\\sqrt{3} - 1)\\).",
      formula: {
        label: "Opposite sides of the foot",
        latex: "d = \\frac{h}{\\tan\\alpha} + \\frac{h}{\\tan\\beta}",
      },
      authoredExample: {
        prompt: "From the top of a 40 m tower, the angles of depression of two cars on the same side of it, in line with its foot, are 45° and 30°. Find the distance between the cars.",
        steps: [
          "Nearer car (45°): \\(\\tan 45^\\circ = \\dfrac{40}{x}\\), so \\(x = 40\\) m.",
          "Farther car (30°): \\(\\tan 30^\\circ = \\dfrac{40}{y}\\), so \\(y = 40\\sqrt{3}\\) m.",
          "Same side, so subtract: \\(y - x = 40\\sqrt{3} - 40 = 40(\\sqrt{3} - 1)\\).",
          "\\(40 \\times 0.732 = 29.28\\) m.",
        ],
        answer: "\\(40(\\sqrt{3} - 1)\\) m, about 29.28 m",
      },
      selfCheckExample: {
        prompt: "From a window 6 m above the road, the angle of depression of the foot of a tree across the road is 30° and the angle of elevation of its top is 45°. Find the width of the road and the height of the tree.",
        steps: [
          "Foot of the tree: \\(\\tan 30^\\circ = \\dfrac{6}{w}\\), so the width \\(w = 6\\sqrt{3}\\) m.",
          "Top of the tree: \\(\\tan 45^\\circ = \\dfrac{t}{w}\\), so the part above the window is \\(t = 6\\sqrt{3}\\) m.",
          "Height of the tree \\(= 6 + 6\\sqrt{3} = 6(1 + \\sqrt{3}) \\approx 16.39\\) m.",
        ],
        answer: "Width \\(6\\sqrt{3} \\approx 10.39\\) m; tree \\(6(1 + \\sqrt{3}) \\approx 16.39\\) m",
      },
      practiceSet: [
        { prompt: "From the top of a 10 m post, the angles of depression of two points A and B on the same side of it are 45° and 60°. Find AB.", answer: "\\(10 - \\dfrac{10}{\\sqrt{3}} = \\dfrac{10(3 - \\sqrt{3})}{3} \\approx 4.23\\) m" },
        { prompt: "Two stones lie on opposite sides of a 15 m pole, in line with its foot. Their angles of depression from the top are both 45°. How far apart are they?", answer: "Each is 15 m from the foot, so they are 30 m apart" },
      ],
      pyqExampleId: "a0d0e002-4f01-4c20-b104-21ae0300de7e",
      traps: [
        {
          title: "Adding when the points are on the same side",
          body: "Two cars on the same side of a tower are separated by the difference of their distances. Add only when the foot of the height lies between the two points.",
        },
        {
          title: "Each triangle given its own height",
          body: "Both triangles share the one vertical height. Use the same \\(h\\) in both ratios.",
        },
        {
          title: "Rounded too early",
          body: "Write \\(40\\sqrt{3} - 40 = 40(\\sqrt{3} - 1)\\) first and turn it into a decimal at the end. Rounding each part first can move the last digit.",
        },
      ],
    },
  ],
};
