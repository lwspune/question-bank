import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_QP_SHAPES_NOTE: SubtopicNote = {
  subtopicName: "Quadrilaterals and Polygons",
  title: "Quadrilaterals and Polygons",
  oneLineDefinition:
    "A polygon is a closed figure of straight sides; its angles add up to (n − 2) × 180°, and the quadrilaterals (parallelogram, rhombus, rectangle, square, kite, trapezium) each have their own rules for sides, angles and diagonals.",
  whyItMatters:
    "All 12 questions of the chapter are on this page: four use the angle sum of a quadrilateral or a polygon, six use the properties of parallelograms, rhombuses and squares, and two ask about convex polygons and rotational symmetry.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9qpsh-angles",
      name: "Angle sum of a polygon",
      intuition:
        "Draw every diagonal from one corner of a pentagon: you cut it into 3 triangles. Each triangle has 180°, so the pentagon's angles add up to 3 × 180° = 540°. A polygon with n sides always splits into n − 2 triangles this way.",
      definition:
        "- **Sum of the interior angles** of an n-sided polygon = **(n − 2) × 180°**.\n" +
        "- Triangle 180°, quadrilateral **360°**, pentagon 540°, hexagon 720°.\n" +
        "- In a **regular** polygon all angles are equal, so each is (n − 2) × 180° ÷ n.\n" +
        "- The **exterior angles** of any polygon, one at each corner, add up to **360°**.\n" +
        "- Angles in a ratio a : b : c : d: one part = 360° ÷ (a + b + c + d).",
      formula: {
        label: "Angle sum",
        latex: "\\text{sum of interior angles} = (n - 2) \\times 180^\\circ",
        symbols: [
          { symbol: "n", meaning: "number of sides" },
        ],
      },
      authoredExample: {
        prompt: "The angles of a quadrilateral are in the ratio 1 : 2 : 3 : 4. Find them and say how many are obtuse.",
        steps: [
          "\\(1 + 2 + 3 + 4 = 10\\) parts make \\(360^\\circ\\), so one part is \\(36^\\circ\\).",
          "The angles are \\(36^\\circ, 72^\\circ, 108^\\circ, 144^\\circ\\). Two are obtuse (more than \\(90^\\circ\\)).",
        ],
        answer: "36°, 72°, 108°, 144°; two obtuse",
      },
      selfCheckExample: {
        prompt: "Find the sum of the angles of an octagon.",
        steps: ["\\((8 - 2) \\times 180^\\circ\\)."],
        answer: "1080°",
      },
      practiceSet: [
        { prompt: "Three angles of a quadrilateral are 80°, 100° and 70°. Find the fourth.", answer: "110°" },
        { prompt: "Find each angle of a regular pentagon.", answer: "540° ÷ 5 = 108°" },
        { prompt: "In quadrilateral PQRS, ∠P + ∠R = 150°. Find ∠Q + ∠S.", answer: "210°" },
        { prompt: "Each exterior angle of a regular polygon is 40°. How many sides has it?", answer: "360 ÷ 40 = 9" },
      ],
      pyqExampleId: "b3ceb86c-49a1-4a8a-82db-c42d9906fbe7",
      traps: [
        {
          title: "Using n × 180°",
          body: "A pentagon's angles add to (5 − 2) × 180° = 540°, not 5 × 180°. Subtract 2 from the number of sides first.",
        },
        {
          title: "Using 180° for a quadrilateral",
          body: "Only a triangle's angles add to 180°. Any four-sided figure, of any shape, adds to 360°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9qpsh-parallelogram",
      name: "Parallelograms, rhombuses, rectangles and squares",
      intuition:
        "A parallelogram is a rectangle that has been pushed over: the opposite sides stay equal and parallel, but the corners are no longer 90°. Push a square over the same way and you get a rhombus, with all four sides still equal.",
      definition:
        "- **Parallelogram**: opposite sides equal and parallel; **opposite angles equal**; **adjacent angles add to 180°**; diagonals **bisect each other**.\n" +
        "- **Rhombus**: a parallelogram with all sides equal; its diagonals cross at **90°** and bisect its angles.\n" +
        "- **Rectangle**: a parallelogram with all angles 90°; its diagonals are **equal**.\n" +
        "- **Square**: all sides equal **and** all angles 90°; diagonals equal and at 90°.\n" +
        "- With AD parallel to BC, a diagonal BD makes **alternate angles** equal: ∠ADB = ∠DBC.",
      formula: {
        label: "Angles of a parallelogram",
        latex: "\\angle A = \\angle C,\\ \\angle B = \\angle D \\qquad \\angle A + \\angle B = 180^\\circ",
        symbols: [
          { symbol: "∠A, ∠C", meaning: "a pair of opposite angles" },
          { symbol: "∠A, ∠B", meaning: "a pair of adjacent angles" },
        ],
      },
      authoredExample: {
        prompt: "Two adjacent angles of a parallelogram are (3x + 10)° and (2x + 20)°. Find the angles.",
        steps: [
          "Adjacent angles add to \\(180^\\circ\\): \\(5x + 30 = 180\\), so \\(x = 30\\).",
          "The angles are \\(100^\\circ\\) and \\(80^\\circ\\); the other two are equal to these.",
        ],
        answer: "100°, 80°, 100°, 80°",
      },
      selfCheckExample: {
        prompt: "In rhombus PQRS, ∠PQR = 70°. Find ∠PSR.",
        steps: ["Opposite angles are equal."],
        answer: "70°",
      },
      practiceSet: [
        { prompt: "One angle of a parallelogram is 65°. Find the angle next to it.", answer: "115°" },
        { prompt: "In rhombus ABCD, ∠BAC = 30°. Find ∠ABD.", answer: "The diagonals meet at 90°, so 180 − 90 − 30 = 60°" },
        { prompt: "A rectangle's diagonal AC is 13 cm. How long is BD?", answer: "13 cm" },
        { prompt: "Which quadrilateral has all sides equal but its angles not 90°?", answer: "A rhombus" },
      ],
      pyqExampleId: "c3227ca9-45fc-4f53-a50a-d641d49b7d57",
      traps: [
        {
          title: "Making adjacent angles equal",
          body: "In a parallelogram it is OPPOSITE angles that are equal. Adjacent angles add to 180°, so they are equal only in a rectangle.",
        },
        {
          title: "Giving every parallelogram equal diagonals",
          body: "Equal diagonals belong to rectangles and squares. A rhombus or a slanted parallelogram has one long and one short diagonal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9qpsh-kinds",
      name: "Convex polygons and rotational symmetry",
      intuition:
        "Stretch a rubber band around a shape: if it touches every side, the shape is convex and no corner points inward. Turn a shape about its centre: count how many times in one full turn it looks exactly the same. That count is its order of rotational symmetry.",
      definition:
        "- **Convex polygon**: every diagonal lies **inside** it; no interior angle is more than 180°.\n" +
        "- **Concave polygon**: at least one diagonal goes partly **outside**; one corner points inward.\n" +
        "- **Regular polygon**: all sides equal **and** all angles equal.\n" +
        "- **Order of rotational symmetry**: how many times a figure fits onto itself in one full turn (360°).",
      table: {
        columns: ["Figure", "Order", "Smallest turn"],
        rows: [
          { cells: ["Equilateral triangle", "3", "120°"] },
          { cells: ["Rhombus", "2", "180°"] },
          { cells: ["Regular pentagon", "5", "72°"] },
          { cells: ["Regular hexagon", "6", "60°"] },
          { cells: ["Circle", "No limit", "Any angle"] },
          { cells: ["Scalene triangle", "1", "360°"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the order of rotational symmetry of a regular octagon?",
        steps: ["It fits onto itself after every 45° turn: \\(360 \\div 45\\)."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "A polygon has one diagonal partly outside it. Is it convex or concave?", answer: "Concave" },
        { prompt: "Which has the higher order of rotational symmetry, a regular pentagon or a rhombus?", answer: "The regular pentagon (5 against 2)" },
        { prompt: "What smallest turn brings a regular hexagon back onto itself?", answer: "60°" },
        { prompt: "Is a rectangle a regular polygon?", answer: "No: its angles are equal but its sides are not" },
      ],
      pyqExampleId: "b80ccfaa-fb49-4f65-9b88-db975fd4ffe8",
      traps: [
        {
          title: "Counting the starting position twice",
          body: "A figure that only fits after a full 360° turn has order 1, not 0 or 2. Count the fits from just after the start up to and including the full turn.",
        },
        {
          title: "Calling every equal-sided figure regular",
          body: "A rhombus has four equal sides but unequal angles, so it is not regular. Regular needs equal sides AND equal angles.",
        },
      ],
    },
  ],
};
