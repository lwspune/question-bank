import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_LA_PARALLEL_NOTE: SubtopicNote = {
  subtopicName: "Parallel Lines and Angles",
  title: "Parallel Lines and Angles",
  oneLineDefinition:
    "When a transversal cuts two parallel lines, corresponding angles and alternate angles are equal, and the interior angles on the same side add up to 180°.",
  whyItMatters:
    "All nine questions of the chapter are on this page. One splits two complementary angles in a ratio, four test the rules for parallel lines and a transversal (true or false statements, perpendicular lines, x + y in a figure), and four find an angle in a figure that joins parallel lines with a bent line, a triangle or a parallelogram.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9lapa-pairs",
      name: "Pairs of angles",
      intuition:
        "A straight line is half a turn, 180°. So two angles that sit side by side on a straight line share that 180°. Where two lines cross, the angles facing each other are made by the same two lines, so they are equal.",
      definition:
        "- **Complementary** angles add up to **90°**. **Supplementary** angles add up to **180°**.\n" +
        "- A **linear pair** (two angles side by side on a straight line) adds up to 180°.\n" +
        "- Where two lines cross, **vertically opposite** angles are **equal**.\n" +
        "- The angles all the way round a point add up to **360°**. A **reflex** angle is more than 180°: reflex angle = 360° minus the ordinary angle.\n" +
        "- Two angles in a ratio a : b that are complementary: one part = 90° ÷ (a + b). Supplementary: one part = 180° ÷ (a + b).",
      formula: {
        label: "Angle pairs",
        latex: "\\text{complementary: } a + b = 90^\\circ, \\qquad \\text{supplementary: } a + b = 180^\\circ, \\qquad \\text{reflex} = 360^\\circ - \\text{angle}",
        symbols: [{ symbol: "a, b", meaning: "the two angles of the pair" }],
      },
      authoredExample: {
        prompt: "Two supplementary angles are in the ratio 7 : 2. Find the two angles.",
        steps: [
          "Supplementary angles add to \\(180^\\circ\\). The ratio has \\(7 + 2 = 9\\) parts.",
          "One part \\(= 180^\\circ \\div 9 = 20^\\circ\\).",
          "The angles are \\(7 \\times 20^\\circ = 140^\\circ\\) and \\(2 \\times 20^\\circ = 40^\\circ\\).",
        ],
        answer: "140° and 40°",
      },
      selfCheckExample: {
        prompt: "Find the complement of 38°.",
        steps: ["The complement is what is left of 90°: 90° − 38°."],
        answer: "52°",
      },
      practiceSet: [
        { prompt: "Two complementary angles are in the ratio 2 : 3. Find the two angles.", answer: "One part is 18°, so 36° and 54°" },
        { prompt: "Find the supplement of 75°.", answer: "105°" },
        { prompt: "Two lines cross and one of the four angles is 47°. Find the angle vertically opposite to it.", answer: "47°" },
        { prompt: "An angle is 130°. Find the reflex angle that goes with it.", answer: "360° − 130° = 230°" },
      ],
      pyqExampleId: "497e274e-920e-4b48-a2a5-cef944788d51",
      traps: [
        {
          title: "Sharing 180° for complementary angles",
          body: "Complementary angles share 90°, not 180°. Supplementary angles share 180°.",
        },
        {
          title: "Giving the parts instead of the angles",
          body: "In a ratio question, one part is only a step. Multiply it by each number of the ratio to get the angles.",
        },
        {
          title: "Making vertically opposite angles add to 180°",
          body: "Vertically opposite angles are equal. It is the angles side by side on a line that add to 180°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9lapa-transversal",
      name: "Parallel lines and a transversal",
      intuition:
        "A transversal crossing two parallel lines makes the same set of angles at both crossings, because the two lines point the same way. So an angle at the top crossing has a twin in the same position at the bottom crossing.",
      definition:
        "- A **transversal** is a line that cuts two or more lines. With two lines it makes **8 angles**.\n" +
        "- If the two lines are **parallel**: **corresponding** angles are equal, **alternate** interior angles are equal, and **co-interior** angles (interior angles on the same side) add up to **180°**.\n" +
        "- So the 8 angles come in only **two sizes**, and the two sizes add up to 180°. All 8 are equal only when the transversal is perpendicular (all 90°).\n" +
        "- The rules also work backwards: if corresponding angles or alternate angles are **equal**, or co-interior angles add to 180°, the lines **are parallel**.\n" +
        "- Two lines **parallel to the same line** are parallel to each other. Two lines **perpendicular to the same line** (in a plane) are parallel to each other.",
      formula: {
        label: "Parallel lines cut by a transversal",
        latex: "\\text{corresponding} = \\text{corresponding}, \\qquad \\text{alternate} = \\text{alternate}, \\qquad \\text{co-interior} + \\text{co-interior} = 180^\\circ",
        symbols: [],
      },
      authoredExample: {
        prompt: "Two parallel lines are cut by a transversal. One of the eight angles formed is 55°. Find the sizes of the other seven angles.",
        steps: [
          "The 8 angles come in two sizes, and the two sizes are supplementary.",
          "The other size is \\(180^\\circ - 55^\\circ = 125^\\circ\\).",
          "So four angles are \\(55^\\circ\\) and four are \\(125^\\circ\\): the other seven are three of \\(55^\\circ\\) and four of \\(125^\\circ\\).",
        ],
        answer: "Three angles of 55° and four of 125°",
      },
      selfCheckExample: {
        prompt: "Two parallel lines are cut by a transversal. One interior angle is 72°. Find the interior angle on the same side of the transversal.",
        steps: ["Co-interior angles add up to 180°: 180° − 72°."],
        answer: "108°",
      },
      practiceSet: [
        { prompt: "Two parallel lines are cut by a transversal. One alternate interior angle is 58°. Find the other alternate interior angle.", answer: "58°" },
        { prompt: "A transversal makes corresponding angles of 70° and 75° with two lines. Are the lines parallel?", answer: "No, corresponding angles of parallel lines are equal" },
        { prompt: "Lines p and q are both parallel to line r. How are p and q related?", answer: "p is parallel to q" },
        { prompt: "Two parallel lines are cut by a transversal. Two co-interior angles are 3y and 2y. Find y.", answer: "5y = 180°, so y = 36°" },
      ],
      pyqExampleId: "e8a3fc28-baf3-40d0-a771-e088114202e1",
      traps: [
        {
          title: "Making co-interior angles equal",
          body: "Interior angles on the same side of the transversal are supplementary (they add to 180°). It is the alternate angles that are equal.",
        },
        {
          title: "Thinking all eight angles are equal",
          body: "The eight angles have two sizes, an acute one and an obtuse one, unless the transversal is perpendicular.",
        },
        {
          title: "Calling lines parallel when the alternate angles differ",
          body: "Alternate angles of 80° and 100° add to 180°, but that does not make the lines parallel. For parallel lines the alternate angles must be equal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9lapa-figures",
      name: "Angles in a figure with parallel lines",
      intuition:
        "Figure questions hide one or two simple steps. Find an angle you can get at once (a straight line, a corresponding angle, a triangle), write it on the figure, and use it to reach the next one. When a line bends between two parallel lines, draw one more line through the bend, parallel to both.",
      definition:
        "- **Bent line between parallel lines**: through the bend draw a line parallel to both. The angle at the bend = the sum of the two alternate angles it makes, one with each parallel line.\n" +
        "- **Triangle between parallel lines**: carry an angle across with corresponding or alternate angles, then use the angle sum of a triangle (180°) or the **exterior angle** (the sum of the two opposite interior angles).\n" +
        "- A four-sided figure whose opposite sides are parallel is a **parallelogram**: its adjacent angles add to 180° and its opposite angles are equal.\n" +
        "- If the question asks for a **reflex** angle, find the ordinary angle first and take it from 360°.",
      formula: {
        label: "Angle at a bend between parallel lines",
        latex: "\\angle\\text{bend} = \\angle 1 + \\angle 2",
        symbols: [{ symbol: "∠1, ∠2", meaning: "the alternate angles the two arms of the bend make with the two parallel lines, measured on the side the bend points to" }],
      },
      authoredExample: {
        prompt: "AB and CD are parallel lines. A point O lies between them. ∠BAO = 35° and ∠DCO = 45°, both measured on the same side as O. Find ∠AOC.",
        steps: [
          "Through O draw a line parallel to AB (and so parallel to CD).",
          "The part of ∠AOC next to AB equals \\(35^\\circ\\) (alternate angles), and the part next to CD equals \\(45^\\circ\\).",
          "\\(\\angle AOC = 35^\\circ + 45^\\circ = 80^\\circ\\).",
        ],
        answer: "80°",
      },
      selfCheckExample: {
        prompt: "A triangle has one angle of 50° and another of 60°. Find the exterior angle at the third corner.",
        steps: ["The exterior angle is the sum of the two opposite interior angles: 50° + 60°."],
        answer: "110°",
      },
      practiceSet: [
        { prompt: "Two angles of a triangle are 45° and 75°. Find its third angle.", answer: "60°" },
        { prompt: "One angle of a parallelogram is 70°. Find the angle next to it.", answer: "110°" },
        { prompt: "The ordinary angle at a point is 95°. Find the reflex angle there.", answer: "265°" },
        { prompt: "A point P lies between two parallel lines. The arms of ∠P make alternate angles of 30° and 50° with the two lines, on the side P points to. Find ∠P.", answer: "80°" },
      ],
      pyqExampleId: "f981bdc7-b532-4bde-9775-751e6b0aca43",
      traps: [
        {
          title: "Giving the ordinary angle when the reflex one is asked",
          body: "A bend of 110° has a reflex angle of 250°. Read whether the figure marks the small or the big angle.",
        },
        {
          title: "Using parallel-line rules on lines that are not parallel",
          body: "Corresponding and alternate angles are equal only when the lines are marked or stated parallel. Check the arrows on the figure first.",
        },
        {
          title: "Taking the outside angle as the triangle's angle",
          body: "An angle outside a triangle, on a straight line with its corner, is 180° minus the inside angle. Turn it into the inside angle before using the angle sum.",
        },
      ],
    },
  ],
};
