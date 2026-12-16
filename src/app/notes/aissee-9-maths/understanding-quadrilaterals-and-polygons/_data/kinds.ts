import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_QP_KINDS_NOTE: SubtopicNote = {
  subtopicName: "Kinds of Quadrilaterals",
  title: "Kinds of Quadrilaterals",
  oneLineDefinition:
    "Parallelograms, rectangles, rhombuses, squares, trapeziums and kites are quadrilaterals told apart by their sides, angles and diagonals.",
  whyItMatters:
    "Eight of the chapter's 16 questions are here. Four find angles (opposite angles of a parallelogram, two parallelograms cut by a diagonal, and the angle where two angle bisectors meet), two find a rhombus's side or perimeter from its diagonals, and two test which quadrilateral has which property.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9qpki-angles",
      name: "Angles in a parallelogram",
      intuition:
        "Opposite sides of a parallelogram are parallel, so every side is a transversal of the other pair. That one fact gives all the angle rules: neighbouring angles add to 180°, opposite angles are equal, and a diagonal makes equal alternate angles with the two parallel sides.",
      definition:
        "- **Opposite angles are equal**; **adjacent angles add to 180°**.\n" +
        "- Opposite sides are equal, and the **diagonals bisect each other**.\n" +
        "- A diagonal crosses two parallel sides, so **alternate angles are equal**: in parallelogram ABCD, ∠DAC = ∠ACB.\n" +
        "- An exterior angle at a corner and the interior angle there add to 180°.\n" +
        "- In **any** quadrilateral ABCD, if the bisectors of ∠A and ∠B meet at P, then **∠APB = ½(∠C + ∠D)**.",
      formula: {
        label: "Parallelogram angles",
        latex: "\\angle A = \\angle C,\\ \\angle B = \\angle D \\qquad \\angle A + \\angle B = 180^\\circ \\qquad \\angle APB = \\tfrac{1}{2}(\\angle C + \\angle D)",
        symbols: [
          { symbol: "A, B, C, D", meaning: "the corners, taken in order" },
          { symbol: "P", meaning: "where the bisectors of angles A and B meet" },
        ],
      },
      authoredExample: {
        prompt: "In parallelogram PQRS, ∠P = 65° and the diagonal PR makes ∠SPR = 30°. Find ∠Q, ∠R, ∠S and ∠PRQ.",
        steps: [
          "Adjacent angles add to \\(180^\\circ\\): \\(\\angle Q = 115^\\circ\\). Opposite angles are equal: \\(\\angle R = 65^\\circ\\), \\(\\angle S = 115^\\circ\\).",
          "SP is parallel to QR, and PR crosses both, so \\(\\angle PRQ = \\angle SPR = 30^\\circ\\) (alternate angles).",
        ],
        answer: "∠Q = 115°, ∠R = 65°, ∠S = 115°, ∠PRQ = 30°",
      },
      selfCheckExample: {
        prompt: "In quadrilateral ABCD, ∠C = 80° and ∠D = 120°. The bisectors of ∠A and ∠B meet at P. Find ∠APB.",
        steps: ["\\(\\angle A + \\angle B = 160^\\circ\\), so the half-angles add to \\(80^\\circ\\) and \\(\\angle APB = 180^\\circ - 80^\\circ\\)."],
        answer: "100°",
      },
      practiceSet: [
        { prompt: "One angle of a parallelogram is 72°. Find the other three.", answer: "108°, 72° and 108°" },
        { prompt: "Two adjacent angles of a parallelogram are in the ratio 4 : 5. Find them.", answer: "80° and 100°" },
        { prompt: "The diagonals of parallelogram ABCD meet at O, and AC = 14 cm. Find AO.", answer: "7 cm" },
        { prompt: "In parallelogram ABCD, ∠BAC = 35°. Find ∠ACD.", answer: "35° (alternate angles, AB parallel to DC)" },
      ],
      pyqExampleId: "98b9c2e1-f233-40c5-870c-81f56b7c15a2",
      traps: [
        {
          title: "Making adjacent angles equal",
          body: "In a parallelogram it is OPPOSITE angles that are equal. Angles next to each other add to 180°.",
        },
        {
          title: "Using the exterior angle as the interior one",
          body: "If the angle outside corner B, on the extended side, is 65°, then ∠B itself is 115°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9qpki-rhombus",
      name: "Side of a rhombus from its diagonals",
      intuition:
        "The two diagonals of a rhombus cut each other in half at right angles, splitting it into four equal right triangles. Each triangle has the half-diagonals as its two short sides and a side of the rhombus as its longest side.",
      definition:
        "- The diagonals of a rhombus **bisect each other at right angles**.\n" +
        "- So **side² = (half of d₁)² + (half of d₂)²**.\n" +
        "- All four sides are equal: **perimeter = 4 × side**.",
      formula: {
        label: "Rhombus side",
        latex: "\\text{side} = \\sqrt{\\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2} \\qquad \\text{perimeter} = 4 \\times \\text{side}",
        symbols: [
          { symbol: "d₁, d₂", meaning: "the two diagonals" },
        ],
      },
      authoredExample: {
        prompt: "The diagonals of a rhombus are 24 cm and 10 cm. Find its side and its perimeter.",
        steps: [
          "Half-diagonals: 12 cm and 5 cm.",
          "Side \\(= \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13\\) cm.",
          "Perimeter \\(= 4 \\times 13 = 52\\) cm.",
        ],
        answer: "13 cm and 52 cm",
      },
      selfCheckExample: {
        prompt: "A rhombus has side 17 cm and one diagonal 16 cm. Find the other diagonal.",
        steps: ["Half of 16 is 8; the other half-diagonal is \\(\\sqrt{17^2 - 8^2} = 15\\)."],
        answer: "30 cm",
      },
      practiceSet: [
        { prompt: "The diagonals of a rhombus are 30 cm and 16 cm. Find its side.", answer: "√(15² + 8²) = 17 cm" },
        { prompt: "The diagonals of a rhombus are 18 cm and 24 cm. Find its perimeter.", answer: "Side √(81 + 144) = 15 cm, perimeter 60 cm" },
        { prompt: "At what angle do the diagonals of a rhombus cut each other?", answer: "90°" },
        { prompt: "A rhombus has perimeter 40 cm and one diagonal 12 cm. Find the other diagonal.", answer: "Side 10, halves 6 and 8, so 16 cm" },
      ],
      pyqExampleId: "ddc9e637-cda5-4aec-a4f9-50a9d048df72",
      traps: [
        {
          title: "Using the whole diagonals",
          body: "The right triangle uses HALF of each diagonal. Diagonals 10 and 24 give a side of √(25 + 144) = 13, not √(100 + 576).",
        },
        {
          title: "Stopping at the side when the perimeter is asked",
          body: "After finding the side, multiply by 4 if the question asks for the perimeter.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9qpki-family",
      name: "Which quadrilateral has which property",
      intuition:
        "The special quadrilaterals form a family. A square is the most special: it is a rectangle and a rhombus at once. Every rectangle and every rhombus is a parallelogram, so each inherits all of a parallelogram's properties and adds its own.",
      definition:
        "- **Every square is a rectangle and a rhombus. Every rectangle and every rhombus is a parallelogram.** The reverse is not true.\n" +
        "- **Equal diagonals**: rectangle and square (also an isosceles trapezium). So equal diagonals alone do **not** make a square.\n" +
        "- **Diagonals at right angles**: rhombus, square and kite.\n" +
        "- A square needs both: all sides equal **and** all angles 90°.",
      table: {
        columns: ["Quadrilateral", "Sides", "Angles", "Diagonals"],
        rows: [
          { cells: ["Parallelogram", "Opposite sides parallel and equal", "Opposite angles equal", "Bisect each other"] },
          { cells: ["Rectangle", "Opposite sides equal", "All 90°", "Equal, and bisect each other"] },
          { cells: ["Rhombus", "All four equal", "Opposite angles equal", "Bisect each other at right angles"] },
          { cells: ["Square", "All four equal", "All 90°", "Equal, and bisect each other at right angles"] },
          { cells: ["Trapezium", "One pair of sides parallel", "Angles on the same slant side add to 180°", "Equal only when the trapezium is isosceles"] },
          { cells: ["Kite", "Two pairs of equal sides next to each other", "One pair of opposite angles equal", "Cross at right angles"] },
        ],
        caption: "Read down a column to see which shapes share a property.",
      },
      selfCheckExample: {
        prompt: "A quadrilateral has all four sides equal and equal diagonals. What is it?",
        steps: ["Four equal sides make a rhombus; a rhombus with equal diagonals has right angles."],
        answer: "A square",
      },
      practiceSet: [
        { prompt: "Is every rectangle a parallelogram?", answer: "Yes" },
        { prompt: "Which quadrilaterals have diagonals that cross at right angles?", answer: "The rhombus, the square and the kite" },
        { prompt: "Is every rhombus a square?", answer: "No: its angles need not be 90°" },
        { prompt: "Name the quadrilateral whose diagonals are equal and cross at right angles.", answer: "A square" },
      ],
      pyqExampleId: "3ddbd82c-7519-44b8-9280-06af84c2075a",
      traps: [
        {
          title: "Equal diagonals mean a square",
          body: "A rectangle also has equal diagonals, and so does an isosceles trapezium. A square needs equal sides as well.",
        },
        {
          title: "Equal sides mean a square",
          body: "A rhombus has four equal sides but its angles need not be right angles, so it need not be a square.",
        },
      ],
    },
  ],
};
