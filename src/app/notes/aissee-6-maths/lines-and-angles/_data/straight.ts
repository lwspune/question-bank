import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_LI_STRAIGHT_NOTE: SubtopicNote = {
  subtopicName: "Angles on a Straight Line",
  title: "Angles on a Straight Line",
  oneLineDefinition:
    "Angles side by side on a straight line add to 180°, angles all round a point add to 360°, and when two lines cross, the opposite angles are equal.",
  whyItMatters:
    "Five questions, all MODERATE, and every one reads its angles from a figure of lines crossing at a point (one each year from 2023 to 2025, two in 2026). Two use angles on a straight line with a right angle or three rays, and three also need vertically opposite angles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6list-line",
      name: "Angles on a straight line and round a point",
      intuition:
        "A straight line is a straight angle, 180°. If some rays start from a point on the line and fan out on one side, they cut that 180° into pieces, and the pieces must still add up to 180°. A full turn round a point is 360°.",
      definition:
        "- Angles **side by side on one side of a straight line** add to **180°**.\n" +
        "- Angles **all the way round a point** add to **360°**.\n" +
        "- A small **square** drawn in a corner means that angle is **90°**.\n" +
        "- If a ray stands at 90° on a line, the angles on each side of it make up 90° and 90°.\n" +
        "- To find a missing angle: 180° (or 360°) minus the angles you know.",
      formula: {
        label: "On a line and round a point",
        latex: "\\text{angles on a straight line} = 180^\\circ, \\qquad \\text{angles round a point} = 360^\\circ",
        symbols: [{ symbol: "180°", meaning: "a straight angle" }],
      },
      authoredExample: {
        prompt: "Three rays start from a point O on a straight line AB, all on the same side. The angles between them, from A to B, are 38°, x and 72°. Find x.",
        steps: [
          "The three angles sit side by side on the straight line AB, so they add to 180°.",
          "\\(38^\\circ + x + 72^\\circ = 180^\\circ\\), so \\(x = 180^\\circ - 110^\\circ = 70^\\circ\\).",
        ],
        answer: "x = 70°",
      },
      selfCheckExample: {
        prompt: "One angle on a straight line is 115°. What is the angle next to it on the same line?",
        steps: ["The two add to 180°."],
        answer: "65°",
      },
      practiceSet: [
        { prompt: "Angles of 40°, 75° and x lie side by side on a straight line. Find x.", answer: "180° − 115° = 65°" },
        { prompt: "A ray stands on a horizontal line at a right angle. A slanting ray between them makes 30° with the upright ray. What angle does the slanting ray make with the horizontal line?", answer: "90° − 30° = 60°" },
        { prompt: "The angles round a point are 100°, 120° and x. Find x.", answer: "360° − 220° = 140°" },
        { prompt: "Four equal angles fill the space round a point. How big is each one?", answer: "360° ÷ 4 = 90°" },
      ],
      pyqExampleId: "99509058-c6ce-46a5-b0cb-000f7ae1f26c",
      traps: [
        {
          title: "Using 360° for angles on a line",
          body: "Angles on one side of a straight line add to 180°. Only angles all round a point add to 360°.",
        },
        {
          title: "Missing the right-angle mark",
          body: "A small square in a corner tells you that angle is 90°, even when no number is written. Use it.",
        },
        {
          title: "Adding an angle from the other side of the line",
          body: "Only the angles on the same side of the line add to 180°. Check which side each angle sits on before you add.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6list-opposite",
      name: "Vertically opposite angles",
      intuition:
        "Cross two pencils to make an X. The two angles facing each other across the middle are exactly the same size: they are vertically opposite. The two angles next to each other sit on a straight line, so they add to 180°.",
      definition:
        "- When two lines cross, the **opposite** angles are **equal**.\n" +
        "- Two **neighbouring** angles add to **180°** (they lie on a straight line).\n" +
        "- So one angle tells you all four: if one is a, the others are 180° − a, a and 180° − a.\n" +
        "- When **three** lines cross at a point there are six angles: each equals the one opposite it, and the three on one side of any of the lines add to 180°.\n" +
        "- In a figure, find the angle you can get first (often an opposite angle), then use the straight line.",
      formula: {
        label: "Two lines crossing",
        latex: "\\text{opposite angles are equal}; \\quad a + b = 180^\\circ \\text{ for neighbours } a, b",
        symbols: [{ symbol: "a, b", meaning: "two angles next to each other where the lines cross" }],
      },
      authoredExample: {
        prompt: "Two straight lines cross at O. One of the four angles at O is 64°. Find the other three.",
        steps: [
          "The angle opposite 64° is also 64°.",
          "Each angle next to it is \\(180^\\circ - 64^\\circ = 116^\\circ\\).",
          "So the four angles are 64°, 116°, 64° and 116°; they add to 360°.",
        ],
        answer: "116°, 64° and 116°",
      },
      selfCheckExample: {
        prompt: "Two lines cross and one of the angles is 90°. What are the other three?",
        steps: ["The opposite angle is 90°, and each neighbour is 180° − 90°."],
        answer: "All 90°",
      },
      practiceSet: [
        { prompt: "Two lines cross. One angle is 125°. Find the angle vertically opposite to it.", answer: "125°" },
        { prompt: "Two lines cross. One angle is 125°. Find an angle next to it.", answer: "180° − 125° = 55°" },
        { prompt: "Three straight lines cross at one point. Above one of the lines, two of the angles are 50° and 60°. Find the third angle above that line.", answer: "180° − 110° = 70°" },
        { prompt: "Three lines cross at one point. Above the horizontal line the angles are 45°, x and 70°. The angle y below the line is vertically opposite x. Find y.", answer: "x = 65°, so y = 65°" },
      ],
      pyqExampleId: "fb5e3d1b-ce34-49db-b9f6-cf2cc3442038",
      traps: [
        {
          title: "Making opposite angles add to 180°",
          body: "Opposite angles are equal. It is neighbouring angles that add to 180°.",
        },
        {
          title: "Picking the neighbour instead of the opposite angle",
          body: "The vertically opposite angle is across the crossing point, between the other two ends of the same two lines. The angle beside it shares a side with it.",
        },
      ],
    },
  ],
};
