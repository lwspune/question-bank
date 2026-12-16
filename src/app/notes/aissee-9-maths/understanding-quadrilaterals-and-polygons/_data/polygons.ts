import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_QP_POLYGONS_NOTE: SubtopicNote = {
  subtopicName: "Polygons and Angle Sums",
  title: "Polygons and Angle Sums",
  oneLineDefinition:
    "The interior angles of a polygon with n sides add up to (n − 2) × 180°, its exterior angles always add up to 360°, and a polygon with n sides has n(n − 3) ÷ 2 diagonals.",
  whyItMatters:
    "Eight of the chapter's 16 questions are here. Four use the sum of the interior angles (two quadrilaterals with angles in a ratio, a pentagon standing on a line, and three statements about exterior angles), three use the angles of a regular polygon (two find the number of sides, one the smallest interior angle possible), and one counts the diagonals of a hexagon.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9qppo-sum",
      name: "Angle sum of a polygon",
      intuition:
        "From one corner of a polygon, draw lines to every other corner. A pentagon splits into 3 triangles, a hexagon into 4: always 2 fewer triangles than sides. Each triangle holds 180°, so the angles of an n-sided polygon add to (n − 2) × 180°.",
      definition:
        "- **Sum of the interior angles** of an n-sided polygon = **(n − 2) × 180°**: triangle 180°, quadrilateral 360°, pentagon 540°, hexagon 720°.\n" +
        "- **Sum of the exterior angles**, one at each corner, is **360° for every polygon**.\n" +
        "- At each corner, **interior angle + exterior angle = 180°**. An angle on a straight line next to a corner gives the inside angle as 180° minus it.\n" +
        "- Angles in a ratio: add the parts, then **one part = angle sum ÷ total parts**.",
      formula: {
        label: "Angle sums",
        latex: "\\text{interior sum} = (n - 2) \\times 180^\\circ \\qquad \\text{exterior sum} = 360^\\circ",
        symbols: [
          { symbol: "n", meaning: "number of sides of the polygon" },
        ],
      },
      authoredExample: {
        prompt: "The angles of a pentagon are in the ratio 2 : 3 : 4 : 4 : 5. Find the largest angle.",
        steps: [
          "Angle sum of a pentagon \\(= (5 - 2) \\times 180^\\circ = 540^\\circ\\).",
          "Total parts \\(= 2 + 3 + 4 + 4 + 5 = 18\\), so one part \\(= 540^\\circ \\div 18 = 30^\\circ\\).",
          "Largest angle \\(= 5 \\times 30^\\circ = 150^\\circ\\).",
        ],
        answer: "150°",
      },
      selfCheckExample: {
        prompt: "The interior angles of a polygon add up to 1080°. How many sides does it have?",
        steps: ["\\((n - 2) \\times 180 = 1080\\), so \\(n - 2 = 6\\)."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "Find the sum of the interior angles of a hexagon.", answer: "4 × 180° = 720°" },
        { prompt: "Three angles of a quadrilateral are 75°, 95° and 110°. Find the fourth.", answer: "360° − 280° = 80°" },
        { prompt: "The angles of a quadrilateral are in the ratio 1 : 2 : 3 : 4. Find the largest angle.", answer: "One part 36°, largest 144°" },
        { prompt: "A triangle has interior angles 50°, 60° and 70°. Find its three exterior angles.", answer: "130°, 120° and 110° (they add to 360°)" },
      ],
      pyqExampleId: "803ba36d-fc06-4075-b72d-99edfcc8d967",
      traps: [
        {
          title: "Using n instead of n − 2",
          body: "A hexagon's angles add to (6 − 2) × 180° = 720°, not 6 × 180° = 1080°.",
        },
        {
          title: "Thinking the exterior sum grows with the sides",
          body: "The exterior angles of a triangle, a hexagon or a 20-sided polygon all add to 360°. Only the interior sum grows.",
        },
        {
          title: "Using the outside angle as the inside one",
          body: "If a side meets a straight line at 70°, the polygon's angle at that corner is 180° − 70° = 110°. Check which angle is inside the figure.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9qppo-regular",
      name: "Angles of a regular polygon",
      intuition:
        "Walk round a regular polygon and at every corner you turn by the same amount. One full trip turns you through 360°, so each turn, the exterior angle, is 360° shared equally among the n corners.",
      definition:
        "- A **regular polygon** has all sides equal and all angles equal.\n" +
        "- **Each exterior angle = 360° ÷ n**, and **each interior angle = 180° − each exterior angle**.\n" +
        "- **Number of sides = 360° ÷ each exterior angle.** From an interior angle, find the exterior angle first.\n" +
        "- More sides give a bigger interior angle. The fewest sides is 3, the equilateral triangle, so **no regular polygon has an interior angle below 60°**.\n" +
        "- An interior angle is possible only if 360° ÷ (180° − that angle) is a whole number.",
      formula: {
        label: "Regular polygon",
        latex: "\\text{each exterior} = \\frac{360^\\circ}{n} \\qquad \\text{each interior} = 180^\\circ - \\frac{360^\\circ}{n} \\qquad n = \\frac{360^\\circ}{\\text{each exterior}}",
        symbols: [
          { symbol: "n", meaning: "number of sides" },
        ],
      },
      authoredExample: {
        prompt: "Each interior angle of a regular polygon is 140°. How many sides does it have?",
        steps: [
          "Each exterior angle \\(= 180^\\circ - 140^\\circ = 40^\\circ\\).",
          "Number of sides \\(= 360^\\circ \\div 40^\\circ = 9\\).",
        ],
        answer: "9",
      },
      selfCheckExample: {
        prompt: "Find each interior angle of a regular octagon.",
        steps: ["Each exterior angle is \\(360^\\circ \\div 8 = 45^\\circ\\); the interior angle is \\(180^\\circ - 45^\\circ\\)."],
        answer: "135°",
      },
      practiceSet: [
        { prompt: "Find each exterior angle of a regular decagon.", answer: "360° ÷ 10 = 36°" },
        { prompt: "Each exterior angle of a regular polygon is 30°. How many sides does it have?", answer: "12" },
        { prompt: "Each interior angle of a regular polygon is 108°. How many sides does it have?", answer: "Exterior 72°, so 5 sides" },
        { prompt: "Can a regular polygon have each interior angle equal to 130°?", answer: "No: 360° ÷ 50° = 7.2 is not a whole number" },
      ],
      pyqExampleId: "42676d02-abc2-45a2-b846-576e0d62ef9a",
      traps: [
        {
          title: "Dividing 360° by the interior angle",
          body: "360° ÷ n gives the EXTERIOR angle. For an interior angle of 144°, use 360° ÷ 36° = 10 sides, not 360° ÷ 144°.",
        },
        {
          title: "Thinking more sides make the angle smaller",
          body: "Each exterior angle shrinks as n grows, so each interior angle grows towards 180°. The smallest interior angle is the triangle's 60°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9qppo-diagonals",
      name: "Number of diagonals",
      intuition:
        "From one corner you can draw a diagonal to every other corner except itself and its two neighbours, so n − 3 diagonals start at each corner. Doing that at all n corners counts every diagonal twice, once from each end.",
      definition:
        "- A **diagonal** joins two corners that are not next to each other.\n" +
        "- **Diagonals from one corner = n − 3.**\n" +
        "- **Total diagonals = n(n − 3) ÷ 2.** A quadrilateral has 2.",
      formula: {
        label: "Diagonals of a polygon",
        latex: "\\text{diagonals} = \\frac{n(n - 3)}{2}",
        symbols: [
          { symbol: "n", meaning: "number of sides" },
        ],
      },
      authoredExample: {
        prompt: "How many diagonals does an octagon have?",
        steps: [
          "\\(n = 8\\): each corner starts \\(8 - 3 = 5\\) diagonals.",
          "Total \\(= \\frac{8 \\times 5}{2} = 20\\).",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt: "How many diagonals does a pentagon have?",
        steps: ["\\(\\frac{5 \\times 2}{2}\\)."],
        answer: "5",
      },
      practiceSet: [
        { prompt: "How many diagonals does a quadrilateral have?", answer: "4 × 1 ÷ 2 = 2" },
        { prompt: "How many diagonals does a decagon have?", answer: "10 × 7 ÷ 2 = 35" },
        { prompt: "How many diagonals can be drawn from one corner of a 12-sided polygon?", answer: "12 − 3 = 9" },
        { prompt: "A polygon has 14 diagonals. How many sides does it have?", answer: "n(n − 3) = 28, so n = 7" },
      ],
      pyqExampleId: "37e53aba-bfbd-484b-bd65-350129458a00",
      traps: [
        {
          title: "Forgetting to halve",
          body: "n(n − 3) counts each diagonal twice. A pentagon has 5 × 2 ÷ 2 = 5 diagonals, not 10.",
        },
        {
          title: "Joining a corner to its neighbours",
          body: "A line to a next-door corner is a side, not a diagonal. That is why each corner gives n − 3, not n − 1.",
        },
      ],
    },
  ],
};
