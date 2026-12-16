import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_PF_TRIANGLES_NOTE: SubtopicNote = {
  subtopicName: "Triangles and Quadrilaterals",
  title: "Triangles and Quadrilaterals",
  oneLineDefinition:
    "A triangle is named by its sides and by its angles, its three angles always add up to 180°, and each quadrilateral has its own rules for sides, angles and diagonals.",
  whyItMatters:
    "Nine of the 22 questions are on this page, five EASY and four MODERATE. Three name a triangle from its sides and angles, three find angles from the 180° rule, two ask about the diagonals of a square, a rectangle and a rhombus, and one asks why a right-angled triangle is not a regular polygon.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6pftr-types",
      name: "Naming a triangle by sides and angles",
      intuition:
        "Every triangle has two names, one from its sides and one from its angles. A set square has one square corner and three sides of different lengths, so it is a scalene right-angled triangle.",
      definition:
        "- **By sides**: equilateral (all 3 sides equal), isosceles (2 sides equal), scalene (no sides equal).\n" +
        "- **By angles**: acute-angled (all angles less than 90°), right-angled (one angle of 90°), obtuse-angled (one angle more than 90°).\n" +
        "- **Equal sides face equal angles.** So 3 equal angles means equilateral, 2 equal angles means isosceles, and all angles different means scalene.\n" +
        "- In a figure, a **small square in a corner** marks a right angle, and sides with the **same number of tick marks** are equal.\n" +
        "- When a question says \"based on sides and angles\", give **both** names.",
      table: {
        columns: ["Name", "What it means"],
        rows: [
          { cells: ["Equilateral", "All 3 sides equal; all 3 angles are 60°"] },
          { cells: ["Isosceles", "2 sides equal; the 2 angles facing them are equal"] },
          { cells: ["Scalene", "No two sides equal; all 3 angles different"] },
          { cells: ["Acute-angled", "Every angle is less than 90°"] },
          { cells: ["Right-angled", "One angle is exactly 90°"] },
          { cells: ["Obtuse-angled", "One angle is more than 90°"] },
          { cells: ["Isosceles right-angled", "Angles 90°, 45° and 45°; the two shorter sides are equal"] },
        ],
        caption: "A triangle can have at most one right angle or one obtuse angle.",
      },
      selfCheckExample: {
        prompt: "A triangle has angles of 70°, 70° and 40°. Name it by its sides and by its angles.",
        steps: ["Two equal angles means two equal sides; every angle is under 90°."],
        answer: "Isosceles and acute-angled",
      },
      practiceSet: [
        { prompt: "A triangle has all three sides 6 cm long. What is the size of each of its angles?", answer: "60°" },
        { prompt: "A triangle has angles of 30°, 60° and 90°. Name it by its sides.", answer: "Scalene (all three angles are different)" },
        { prompt: "What is a triangle with one angle of 120° called, by its angles?", answer: "Obtuse-angled" },
        { prompt: "A triangle has two equal angles. What can you say about its sides?", answer: "Two sides are equal: it is isosceles" },
      ],
      pyqExampleId: "e958db98-8522-4d41-897b-aad58998f210",
      traps: [
        {
          title: "Giving only one name",
          body: "\"Based on sides and angles\" needs two names, such as scalene and right-angled. Right-angled alone answers only half the question.",
        },
        {
          title: "Thinking a right-angled triangle cannot be isosceles",
          body: "Angles of 90°, 45° and 45° make a triangle that is both isosceles and right-angled.",
        },
        {
          title: "Reading tick marks as lengths",
          body: "Tick marks only show which sides are equal. One, two and three ticks on the three sides mean all three sides are different, so the triangle is scalene.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6pftr-anglesum",
      name: "The angle sum of a triangle",
      intuition:
        "Tear the three corners off a paper triangle and place them side by side: they always fit together into a straight line. A straight angle is 180°, so the three angles of any triangle add up to 180°.",
      definition:
        "- **The three angles of a triangle add up to 180°.**\n" +
        "- **Third angle = 180° − (sum of the two angles you know).**\n" +
        "- A **right angle is 90°**, so half of a right angle is 45° and one third of a right angle is 30°.\n" +
        "- When the angles are written with \\(x\\), add them, set the sum equal to 180 and solve. Then **work out every angle**: the answer is the angles, not \\(x\\).\n" +
        "- Once you know all three angles, you can name the triangle by its angles and, from equal angles, by its sides.",
      formula: {
        label: "Angle sum",
        latex: "\\angle A + \\angle B + \\angle C = 180^\\circ",
        symbols: [
          { symbol: "∠A, ∠B, ∠C", meaning: "the three angles of the triangle" },
        ],
      },
      authoredExample: {
        prompt: "The angles of a triangle are \\(x^\\circ\\), \\(3x^\\circ\\) and \\((2x + 12)^\\circ\\). Find the three angles.",
        steps: [
          "Add them: \\(x + 3x + 2x + 12 = 6x + 12\\).",
          "Set equal to 180: \\(6x + 12 = 180\\), so \\(6x = 168\\) and \\(x = 28\\).",
          "The angles are \\(28^\\circ\\), \\(3 \\times 28 = 84^\\circ\\) and \\(2 \\times 28 + 12 = 68^\\circ\\). Check: \\(28 + 84 + 68 = 180\\).",
        ],
        answer: "\\(28^\\circ, 84^\\circ, 68^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Two angles of a triangle are 65° and 45°. Find the third angle.",
        steps: ["180° − (65° + 45°) = 180° − 110°."],
        answer: "70°",
      },
      practiceSet: [
        { prompt: "The angles of a triangle are in the ratio 2 : 3 : 4. Find the angles.", answer: "9 parts of 20°: 40°, 60°, 80°" },
        { prompt: "One angle of a triangle is a right angle and another is 35°. Find the third angle.", answer: "55°" },
        { prompt: "One angle of a triangle is 70° and the other two angles are equal. Find each of the equal angles.", answer: "(180° − 70°) ÷ 2 = 55°" },
        { prompt: "One angle of a triangle is one third of a right angle and another is twice the first. Find the third angle and name the triangle by its angles.", answer: "30° and 60° leave 90°: right-angled" },
      ],
      pyqExampleId: "f1583126-0c10-46b7-a1a9-2bddffc5bf13",
      traps: [
        {
          title: "Stopping at x",
          body: "Finding x is only the middle step. If the angles are 2x, 4x and 3x and x = 20, the angles are 40°, 80° and 60°, not 20°.",
        },
        {
          title: "Dropping the added number",
          body: "An angle written as (5x + 6)° keeps its 6. Include it both in the sum and when you work out that angle at the end.",
        },
        {
          title: "Taking a right angle as 180°",
          body: "A right angle is 90°; a straight angle is 180°. Half of a right angle is 45°, not 90°.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6pftr-quads",
      name: "Quadrilaterals and regular polygons",
      intuition:
        "A square is a very tidy shape: every side and every angle is the same. A rhombus keeps the equal sides but leans over, so one diagonal grows long and the other gets short. Knowing what each shape keeps and loses answers most quadrilateral questions.",
      definition:
        "- A **quadrilateral** has 4 sides, and its 4 angles add up to 360°.\n" +
        "- A **diagonal** joins two opposite corners. To **bisect** each other means the diagonals cut each other into two equal halves.\n" +
        "- The diagonals of a **square** and a **rectangle** are always **equal**. The diagonals of a **rhombus** are usually of **different lengths**; they are equal only when the rhombus is a square.\n" +
        "- The diagonals of a **square** and a **rhombus** cross at **right angles**.\n" +
        "- A **regular polygon** has **all sides equal and all angles equal**: an equilateral triangle and a square are regular; a rectangle that is not a square, a rhombus that is not a square and a right-angled triangle are not.",
      table: {
        columns: ["Shape", "Sides", "Angles", "Diagonals"],
        rows: [
          { cells: ["Square", "All 4 equal", "All 90°", "Equal, cross at right angles, bisect each other"] },
          { cells: ["Rectangle", "Opposite sides equal", "All 90°", "Equal, bisect each other"] },
          { cells: ["Rhombus", "All 4 equal", "Opposite angles equal", "Cross at right angles, bisect each other, usually unequal"] },
          { cells: ["Parallelogram", "Opposite sides equal and parallel", "Opposite angles equal", "Bisect each other, usually unequal"] },
        ],
        caption: "A square is a special rectangle and a special rhombus, so it has every property of both.",
      },
      selfCheckExample: {
        prompt: "Which quadrilateral has all four sides equal and all four angles equal to 90°?",
        steps: ["All sides equal and all angles right angles."],
        answer: "A square",
      },
      practiceSet: [
        { prompt: "Is a rectangle with sides 4 cm and 6 cm a regular polygon? Give the reason.", answer: "No: its angles are equal but its sides are not" },
        { prompt: "Which quadrilateral has all four sides equal but diagonals of different lengths?", answer: "A rhombus that is not a square" },
        { prompt: "Name the regular polygon with three sides.", answer: "An equilateral triangle" },
        { prompt: "Name the two quadrilaterals whose diagonals are always equal in length.", answer: "The square and the rectangle" },
      ],
      pyqExampleId: "ee6ea226-ab14-43dc-9a1c-d93556f0d6c6",
      traps: [
        {
          title: "Giving a rhombus equal diagonals",
          body: "A rhombus has equal sides, not equal diagonals. Its diagonals are equal only when it is also a square.",
        },
        {
          title: "Calling every equal-angled shape regular",
          body: "A regular polygon needs equal sides AND equal angles. A rectangle has four equal angles but is not regular unless it is a square.",
        },
        {
          title: "Thinking a right-angled triangle can be regular",
          body: "The angles of a regular triangle are all 60°. A triangle with a 90° angle cannot have three equal angles, so it is never regular.",
        },
      ],
    },
  ],
};
