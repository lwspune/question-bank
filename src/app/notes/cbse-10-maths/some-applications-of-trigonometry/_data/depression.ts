import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_AT_DEPRESSION_NOTE: SubtopicNote = {
  subtopicName: "Angle of Depression Problems",
  title: "Angles of Depression: Looking Down",
  oneLineDefinition:
    "The angle of depression is the angle between the horizontal and the line of sight to an object below the eye; it equals the angle of elevation of the eye seen from the object.",
  whyItMatters:
    "34 questions, twenty-nine of them from the board papers. Every year from 2022 to 2026 the board set an object moving towards the foot of a tower, a cliff or a building, seen at two angles of depression; 2025 added drone and lighthouse case studies.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmat-depression",
      name: "The angle of depression",
      intuition:
        "The horizontal through the eye is parallel to the ground, so the angle of depression at the top equals the angle of elevation at the bottom (alternate angles). Put the angle at the ground and solve the usual right triangle.",
      definition:
        "- The angle of depression is measured **down from the horizontal** through the eye, not from the vertical.\n" +
        "- By alternate angles, it equals the angle of elevation of the observer from the object.\n" +
        "- So with height \\(h\\) and depression \\(\\theta\\): distance \\(= \\dfrac{h}{\\tan\\theta}\\).\n" +
        "- The angle between the line of sight and the vertical is \\(90^\\circ - \\theta\\).\n" +
        "- Speed and time: convert km/h to m/s by multiplying by \\(\\dfrac{5}{18}\\).",
      formula: {
        label: "Distance from depression",
        latex: "d = \\frac{h}{\\tan\\theta}",
      },
      authoredExample: {
        prompt: "From the top of a 60 m cliff, a boat is seen at an angle of depression of \\(30^\\circ\\). How far is it from the foot of the cliff? (Use \\(\\sqrt{3} = 1.73\\).)",
        steps: [
          "At the boat the angle of elevation is \\(30^\\circ\\): \\(\\tan 30^\\circ = \\dfrac{60}{d}\\).",
          "\\(d = 60\\sqrt{3} \\approx 103.8\\) m.",
        ],
        answer: "60√3 m, about 103.8 m",
      },
      selfCheckExample: {
        prompt: "A bird on a 12 m tree sees a worm at an angle of depression of \\(60^\\circ\\). How far is the worm from the foot of the tree?",
        steps: [
          "\\(d = \\dfrac{12}{\\sqrt{3}}\\).",
        ],
        answer: "4√3 m",
      },
      practiceSet: [
        { prompt: "A drone 80 m above a point P sees a car at a depression of \\(45^\\circ\\). How far is the car from P?", answer: "80 m" },
        { prompt: "How long does a car at 60 km/h take to cover 100 m?", answer: "60 km/h = 50/3 m/s: 6 s" },
        { prompt: "The depression of a ship from a lighthouse top is \\(30^\\circ\\). What angle does the line of sight make with the lighthouse?", answer: "60°" },
      ],
      pyqExampleId: "06b85c14-67b8-4f88-a20c-c7417eb9412d",
      traps: [
        {
          title: "Measuring the depression from the vertical",
          body: "Depressions of 30° and 45° from a lighthouse top make 60° and 45° with the lighthouse itself: ∠PBA = 90° − 30° (board 2025 case study).",
        },
        {
          title: "Putting the angle at the wrong corner",
          body: "A peacock 10 m up sees a snake 10√3 m away: tan θ = 10/(10√3), so the depression is 30°, not 60° (board 2025 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmat-dep-moving",
      name: "An object moving towards the foot",
      intuition:
        "A car, boat or friend approaches the foot, so the angle of depression grows. The height is the same in both triangles: find both distances in terms of it and subtract.",
      definition:
        "- Distances from the foot: \\(\\dfrac{h}{\\tan\\alpha}\\) and \\(\\dfrac{h}{\\tan\\beta}\\); the distance covered is their difference.\n" +
        "- From \\(30^\\circ\\) to \\(60^\\circ\\): the distances are \\(h\\sqrt{3}\\) and \\(\\dfrac{h}{\\sqrt{3}}\\), so the part already covered is **twice** the part left.\n" +
        "- At a uniform speed, the time left is therefore **half** the time taken so far.\n" +
        "- Two objects one behind the other on the same side: subtract their distances from the foot.",
      formula: {
        label: "30° to 60°",
        latex: "h\\sqrt{3} - \\frac{h}{\\sqrt{3}} = \\frac{2h}{\\sqrt{3}} = 2 \\times \\frac{h}{\\sqrt{3}}",
      },
      authoredExample: {
        prompt: "From the top of a 40 m tower, the angle of depression of a car changes from \\(30^\\circ\\) to \\(45^\\circ\\) as it drives towards the tower. How far did it go? (Use \\(\\sqrt{3} = 1.73\\).)",
        steps: [
          "First distance \\(40\\sqrt{3}\\) m, second distance 40 m.",
          "Covered \\(= 40(\\sqrt{3} - 1) = 40 \\times 0.73 = 29.2\\) m.",
        ],
        answer: "40(√3 − 1) m, about 29.2 m",
      },
      selfCheckExample: {
        prompt: "The angle of depression of a boat changes from \\(30^\\circ\\) to \\(60^\\circ\\) in 10 minutes as it heads to the foot of a cliff. How much longer to reach the foot?",
        steps: [
          "The part left is half the part covered.",
        ],
        answer: "5 minutes",
      },
      practiceSet: [
        { prompt: "From a 100 m lighthouse, a ship's depression changes from \\(30^\\circ\\) to \\(60^\\circ\\). How far did it sail?", answer: "100√3 − 100/√3 = 200/√3 ≈ 115.5 m" },
        { prompt: "Two ships on one side of a 90 m lighthouse are at depressions \\(30^\\circ\\) and \\(45^\\circ\\). How far apart are they?", answer: "90(√3 − 1) ≈ 65.9 m" },
        { prompt: "An ambulance at 60 km/h covers 73 m. How long does it take?", answer: "73 ÷ (50/3) ≈ 4.4 s" },
      ],
      pyqExampleId: "895a309f-207b-4b0b-8944-a8d5b243797b",
      traps: [
        {
          title: "Giving the time already taken",
          body: "From 30° to 60° the remaining time is half: 6 minutes so far means 3 more (board 2024), and 30 seconds means 15 more (board 2026).",
        },
        {
          title: "Mixing km/h and metres",
          body: "In the 2025 drone case study the ambulance's 60 km/h is 50/3 m/s; distances in metres must be divided by that, not by 60.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmat-opposite",
      name: "Two objects on opposite sides",
      intuition:
        "Ships on both sides of a lighthouse, cars on both sides of a tower, banks on both sides of a bridge: the two distances lie in opposite directions from the foot, so they add.",
      definition:
        "- Each object gives its own right triangle with the same height \\(h\\).\n" +
        "- Distance between them \\(= \\dfrac{h}{\\tan\\alpha} + \\dfrac{h}{\\tan\\beta}\\).\n" +
        "- Same side: subtract. Opposite sides: add. Read the question for which.\n" +
        "- If the distance apart is given, solve the same equation for \\(h\\).",
      formula: {
        label: "Opposite sides",
        latex: "d = h\\left(\\cot\\alpha + \\cot\\beta\\right)",
      },
      authoredExample: {
        prompt: "From the top of a 50 m tower, the depressions of two cars on opposite sides are \\(30^\\circ\\) and \\(45^\\circ\\). Find the distance between them. (Use \\(\\sqrt{3} = 1.732\\).)",
        steps: [
          "Distances: \\(50\\sqrt{3}\\) m and 50 m.",
          "Total \\(= 50(\\sqrt{3} + 1) = 50 \\times 2.732 = 136.6\\) m.",
        ],
        answer: "50(√3 + 1) m, about 136.6 m",
      },
      selfCheckExample: {
        prompt: "From a bridge 12 m above a river, the depressions of the two banks are \\(45^\\circ\\) and \\(60^\\circ\\). How wide is the river?",
        steps: [
          "\\(12 + \\dfrac{12}{\\sqrt{3}}\\).",
        ],
        answer: "(12 + 4√3) m, about 18.9 m",
      },
      practiceSet: [
        { prompt: "Two ships on opposite sides of a lighthouse are at depressions \\(30^\\circ\\) and \\(45^\\circ\\) and are \\(30(\\sqrt{3} + 1)\\) m apart. Find its height.", answer: "h(√3 + 1) = 30(√3 + 1): 30 m" },
        { prompt: "In the worked example, how far apart would the cars be if both were on the same side?", answer: "50(√3 − 1) ≈ 36.6 m" },
        { prompt: "Write the width of a river below a bridge of height h if both banks are at \\(30^\\circ\\).", answer: "2h√3" },
      ],
      pyqExampleId: "42cc58ac-fd9b-4050-a74e-e73c388c75c6",
      traps: [
        {
          title: "Subtracting distances on opposite sides",
          body: "Ships on opposite sides of a 45 m lighthouse at 30° and 60° are 45√3 + 15√3 = 60√3 ≈ 103.8 m apart, not 30√3 (board 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmat-top-bottom",
      name: "The top and the bottom of a shorter building",
      intuition:
        "From the top of a tall building, the shorter building's foot and top are both seen below the eye. The foot's triangle uses the full height; the top's triangle uses only the difference in heights.",
      definition:
        "- Let the tall building be \\(H\\), the short one \\(h\\), the distance between them \\(d\\).\n" +
        "- Depression \\(\\beta\\) of the **bottom**: \\(\\tan\\beta = \\dfrac{H}{d}\\).\n" +
        "- Depression \\(\\alpha\\) of the **top**: \\(\\tan\\alpha = \\dfrac{H - h}{d}\\).\n" +
        "- Eliminate \\(d\\) and solve for the unknown height.",
      formula: {
        label: "Top and bottom",
        latex: "\\tan\\beta = \\frac{H}{d}, \\qquad \\tan\\alpha = \\frac{H - h}{d}",
      },
      authoredExample: {
        prompt: "From the top of a tower, the depressions of the top and the bottom of a 12 m building are \\(30^\\circ\\) and \\(60^\\circ\\). Find the tower's height.",
        steps: [
          "Bottom: \\(H = d\\sqrt{3}\\). Top: \\(H - 12 = \\dfrac{d}{\\sqrt{3}}\\).",
          "\\(d\\sqrt{3} - \\dfrac{d}{\\sqrt{3}} = 12\\), so \\(\\dfrac{2d}{\\sqrt{3}} = 12\\) and \\(d = 6\\sqrt{3}\\).",
          "\\(H = 6\\sqrt{3} \\times \\sqrt{3} = 18\\) m.",
        ],
        answer: "18 m",
      },
      selfCheckExample: {
        prompt: "From the top of a 60 m tower, the depressions of the top and the bottom of a pole are \\(45^\\circ\\) and \\(60^\\circ\\). Find the pole's height.",
        steps: [
          "\\(d = 20\\sqrt{3}\\); drop to the pole's top \\(= 20\\sqrt{3}\\).",
        ],
        answer: "60 − 20√3 ≈ 25.4 m",
      },
      practiceSet: [
        { prompt: "In the worked example, how far apart are the tower and the building?", answer: "6√3 ≈ 10.4 m" },
        { prompt: "From a 30 m tower, the top and bottom of a building are at depressions \\(30^\\circ\\) and \\(60^\\circ\\). Find the building's height.", answer: "d = 10√3, drop 10: building 20 m" },
        { prompt: "From a 45 m building, the depressions of the top and the bottom of a lamp post are \\(30^\\circ\\) and \\(60^\\circ\\). Find the lamp post's height.", answer: "d = 15√3, drop 15: lamp post 30 m" },
      ],
      pyqExampleId: "9d0df283-dc2e-4871-ab1c-b44ee890b2f0",
      traps: [
        {
          title: "Using the full height for the top",
          body: "The depression of the short building's top uses H − 8, not H: with 30° and 45°, √3(H − 8) = H gives H = 12 + 4√3 m (board 2024 and 2025).",
        },
      ],
    },
  ],
};
