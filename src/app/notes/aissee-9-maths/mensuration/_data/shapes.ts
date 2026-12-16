import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_ME_SHAPES_NOTE: SubtopicNote = {
  subtopicName: "Triangles and Quadrilaterals",
  title: "Triangles and Quadrilaterals",
  oneLineDefinition:
    "A triangle's area is half its base times its height, and a parallelogram, rhombus or trapezium each has its own short formula built from the same idea.",
  whyItMatters:
    "Six of the chapter's 39 questions are on these shapes. Three use triangles (the side of an equilateral triangle from its area, the cost of sowing a field with sides 15 m, 20 m and 25 m, and a parallelogram's height found from the triangle cut off by a diagonal), and three use a rhombus, a trapezium and a parallelogram.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9mesh-triangle",
      name: "Area of a triangle",
      intuition:
        "Cut a rectangle along a diagonal and you get two equal triangles, so a triangle covers half of the rectangle with the same base and height. When no height is given, use the special formula for an equilateral triangle, or Heron's formula when all three sides are known.",
      definition:
        "- **Any triangle**: area = ½ × base × height. The height meets the base at a right angle.\n" +
        "- **Right triangle**: the two sides at the right angle are the base and the height. Sides a, b, c with **a² + b² = c²** make a right triangle (for example 3, 4, 5 or 5, 12, 13).\n" +
        "- **Equilateral triangle of side a**: area = (√3 ÷ 4) × a².\n" +
        "- **Heron's formula** for sides a, b, c: semi-perimeter **s = (a + b + c) ÷ 2**, then area = √(s(s − a)(s − b)(s − c)).\n" +
        "- **Height from the area**: height = 2 × area ÷ base. A diagonal cuts a parallelogram into two equal triangles, so the height of one of them on a side is the distance between that side and the opposite side.",
      formula: {
        label: "Triangle areas",
        latex: "\\text{Area} = \\frac{1}{2}bh \\qquad \\text{equilateral: } \\frac{\\sqrt{3}}{4}a^2 \\qquad \\text{Heron: } \\sqrt{s(s-a)(s-b)(s-c)},\\ s = \\frac{a+b+c}{2}",
        symbols: [
          { symbol: "b, h", meaning: "base and the height on that base" },
          { symbol: "a, b, c", meaning: "the three sides (Heron's formula)" },
          { symbol: "s", meaning: "the semi-perimeter, half the perimeter" },
        ],
      },
      authoredExample: {
        prompt: "A triangle has sides 9 cm, 10 cm and 17 cm. Find its area and its height on the 9 cm side.",
        steps: [
          "\\(s = \\frac{9 + 10 + 17}{2} = 18\\), so \\(s - a = 9,\\ s - b = 8,\\ s - c = 1\\).",
          "Area \\(= \\sqrt{18 \\times 9 \\times 8 \\times 1} = \\sqrt{1296} = 36\\ \\text{cm}^2\\).",
          "Height on the 9 cm side \\(= \\frac{2 \\times 36}{9} = 8\\) cm.",
        ],
        answer: "Area 36 cm², height 8 cm",
      },
      selfCheckExample: {
        prompt: "An equilateral triangle has area 25√3 cm². Find its side.",
        steps: ["\\(\\frac{\\sqrt{3}}{4}a^2 = 25\\sqrt{3}\\) gives \\(a^2 = 100\\)."],
        answer: "10 cm",
      },
      practiceSet: [
        { prompt: "Find the area of a triangle with sides 7 cm, 24 cm and 25 cm.", answer: "49 + 576 = 625, a right triangle: ½ × 7 × 24 = 84 cm²" },
        { prompt: "An equilateral triangle has side 12 cm. Find its area.", answer: "(√3 ÷ 4) × 144 = 36√3 cm²" },
        { prompt: "A triangle has area 54 cm² and base 12 cm. Find its height.", answer: "2 × 54 ÷ 12 = 9 cm" },
        { prompt: "Find the area of a triangle with sides 10 cm, 10 cm and 12 cm.", answer: "s = 16, area = √(16 × 6 × 6 × 4) = 48 cm²" },
      ],
      pyqExampleId: "ee706db9-ab85-4173-bddb-2965c257e885",
      traps: [
        {
          title: "Using the full perimeter for s",
          body: "Heron's formula uses half the perimeter. For sides 6, 8 and 10, s is 12, not 24.",
        },
        {
          title: "Forgetting the square in (√3 ÷ 4) × a²",
          body: "An equilateral triangle of side 8 has area (√3 ÷ 4) × 64 = 16√3, not (√3 ÷ 4) × 8 = 2√3.",
        },
        {
          title: "Taking a slanting side as the height",
          body: "The height must meet the base at a right angle. Only in a right triangle is a side also a height.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9mesh-quad",
      name: "Parallelogram, rhombus and trapezium",
      intuition:
        "Slice the slanting end off a parallelogram and slide it to the other end: you get a rectangle with the same base and height. A rhombus is split by its diagonals into four equal right triangles, and a trapezium covers as much as a rectangle whose length is the average of its two parallel sides.",
      definition:
        "- **Parallelogram**: area = base × height (the perpendicular height, not the slanting side).\n" +
        "- **Rhombus**: all four sides are equal, so side = perimeter ÷ 4. The diagonals cut each other in half at right angles, and area = **½ × d₁ × d₂**.\n" +
        "- In a rhombus, **half of each diagonal and a side make a right triangle**: (d₁ ÷ 2)² + (d₂ ÷ 2)² = side².\n" +
        "- **Trapezium**: area = ½ × (sum of the parallel sides) × (distance between them).",
      formula: {
        label: "Four-sided figures",
        latex: "\\text{parallelogram} = bh \\qquad \\text{rhombus} = \\frac{1}{2}d_1 d_2 \\qquad \\text{trapezium} = \\frac{1}{2}(a + b)h",
        symbols: [
          { symbol: "b, h", meaning: "base and perpendicular height" },
          { symbol: "d₁, d₂", meaning: "the two diagonals of the rhombus" },
          { symbol: "a, b", meaning: "the parallel sides of the trapezium" },
        ],
      },
      authoredExample: {
        prompt: "A rhombus has side 13 cm and one diagonal 10 cm. Find its area.",
        steps: [
          "Half of the given diagonal is 5 cm. Half of the other is \\(\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\) cm, so that diagonal is 24 cm.",
          "Area \\(= \\frac{1}{2} \\times 10 \\times 24 = 120\\ \\text{cm}^2\\).",
        ],
        answer: "120 cm²",
      },
      selfCheckExample: {
        prompt: "A trapezium has parallel sides 10 cm and 16 cm and area 117 cm². Find the distance between the parallel sides.",
        steps: ["\\(\\frac{1}{2} \\times 26 \\times h = 117\\), so \\(13h = 117\\)."],
        answer: "9 cm",
      },
      practiceSet: [
        { prompt: "A parallelogram has base 12 cm and height 8 cm. Find its area.", answer: "96 cm²" },
        { prompt: "A rhombus has diagonals 16 cm and 30 cm. Find its area and its side.", answer: "Area 240 cm², side √(64 + 225) = 17 cm" },
        { prompt: "A trapezium has parallel sides 7 cm and 13 cm, 6 cm apart. Find its area.", answer: "½ × 20 × 6 = 60 cm²" },
        { prompt: "A parallelogram has area 84 cm² and height 6 cm. Find its base.", answer: "14 cm" },
      ],
      pyqExampleId: "8366b08b-3fc1-4836-b24d-871eef8f9245",
      traps: [
        {
          title: "Multiplying the diagonals without halving",
          body: "A rhombus with diagonals 6 cm and 8 cm has area ½ × 6 × 8 = 24 cm², not 48 cm².",
        },
        {
          title: "Using the perimeter as the side of a rhombus",
          body: "A rhombus with perimeter 52 cm has side 13 cm. Divide by 4 before using the right triangle.",
        },
        {
          title: "Adding the slanting sides of a trapezium",
          body: "Only the two parallel sides go into the formula. The slanting sides are not used at all.",
        },
      ],
    },
  ],
};
