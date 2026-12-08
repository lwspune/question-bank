import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_ME_PLANE_NOTE: SubtopicNote = {
  subtopicName: "Area of Plane Figures",
  title: "Area of Plane Figures",
  oneLineDefinition:
    "The area of a flat shape is the number of unit squares it covers: length times breadth for a rectangle, half the base times the height for a triangle, and Heron's formula when only the three sides are known.",
  whyItMatters:
    "Nine of the chapter's 21 questions are on flat shapes: two find a triangle's area (an equilateral triangle from its perimeter, and a triangle from its three sides), three use rectangles, squares and a trapezium, and four compare a figure with another drawn inside it or on the same base.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9mepl-triangle",
      name: "Area of a triangle",
      intuition:
        "Cut a rectangle along its diagonal and you get two equal triangles, so a triangle is half a rectangle with the same base and height. When the height is not given, an equilateral triangle has its own formula, and any triangle with three known sides can use Heron's formula.",
      definition:
        "- **Any triangle**: area = ½ × base × height, where the height is the perpendicular from the opposite corner to the base.\n" +
        "- **Equilateral triangle of side a**: area = (√3 ÷ 4) × a². Its perimeter is 3a, so a = perimeter ÷ 3.\n" +
        "- **Heron's formula** for sides a, b, c: first the semi-perimeter **s = (a + b + c) ÷ 2**, then area = √(s(s − a)(s − b)(s − c)).\n" +
        "- **Right triangle**: the two sides at the right angle are the base and the height.",
      formula: {
        label: "Heron's formula",
        latex: "s = \\frac{a + b + c}{2} \\qquad \\text{Area} = \\sqrt{s(s-a)(s-b)(s-c)}",
        symbols: [
          { symbol: "a, b, c", meaning: "the three sides" },
          { symbol: "s", meaning: "the semi-perimeter, half the perimeter" },
        ],
      },
      authoredExample: {
        prompt: "Find the area of a triangle with sides 13 cm, 14 cm and 15 cm.",
        steps: [
          "\\(s = \\frac{13 + 14 + 15}{2} = 21\\).",
          "\\(s - a = 8,\\ s - b = 7,\\ s - c = 6\\).",
          "Area \\(= \\sqrt{21 \\times 8 \\times 7 \\times 6} = \\sqrt{7056} = 84\\ \\text{cm}^2\\).",
        ],
        answer: "84 cm²",
      },
      selfCheckExample: {
        prompt: "An equilateral triangle has a perimeter of 24 cm. Find its area.",
        steps: ["Side \\(= 8\\) cm, area \\(= \\frac{\\sqrt{3}}{4} \\times 64 = 16\\sqrt{3}\\)."],
        answer: "16√3 cm²",
      },
      practiceSet: [
        { prompt: "Find the area of a triangle with base 12 cm and height 7 cm.", answer: "42 cm²" },
        { prompt: "Find the area of a triangle with sides 5 cm, 12 cm and 13 cm.", answer: "s = 15, area = √(15 × 10 × 3 × 2) = 30 cm²" },
        { prompt: "An equilateral triangle has side 10 cm. Find its area.", answer: "25√3 cm²" },
        { prompt: "A right triangle has the sides at its right angle 9 cm and 8 cm. Find its area.", answer: "36 cm²" },
      ],
      pyqExampleId: "e6a45d71-e380-47df-9df9-eb7ef0a9f973",
      traps: [
        {
          title: "Using the full perimeter for s",
          body: "Heron's formula uses HALF the perimeter. For sides 6, 8 and 10, s is 12, not 24.",
        },
        {
          title: "Forgetting the square in √3/4 × a²",
          body: "For an equilateral triangle of side 6, the area is (√3 ÷ 4) × 36 = 9√3, not (√3 ÷ 4) × 6.",
        },
        {
          title: "Taking a slant side as the height",
          body: "The height must meet the base at a right angle. In a triangle that is not right-angled, no side is the height.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9mepl-quad",
      name: "Rectangles, squares and trapeziums",
      intuition:
        "A rectangle 5 cm by 3 cm holds 3 rows of 5 unit squares, so its area is 15 cm². A trapezium has two parallel sides of different lengths; it covers as much as a rectangle whose length is the average of those two sides.",
      definition:
        "- **Rectangle**: area = l × b, perimeter = 2(l + b). **Square**: area = a², perimeter = 4a.\n" +
        "- **Parallelogram**: area = base × height (the perpendicular height, not the slant side).\n" +
        "- **Trapezium**: area = ½ × (sum of the parallel sides) × (distance between them).\n" +
        "- **Units**: 1 m = 100 cm, so **1 m² = 100 × 100 = 10,000 cm²**. Convert the area by 10,000, not by 100.\n" +
        "- Area and perimeter have different units, so they can only be **numerically** equal: for a square that happens when 4a = a².",
      formula: {
        label: "Trapezium",
        latex: "\\text{Area} = \\frac{1}{2}(a + b) \\times h",
        symbols: [
          { symbol: "a, b", meaning: "the two parallel sides" },
          { symbol: "h", meaning: "the perpendicular distance between them" },
        ],
      },
      authoredExample: {
        prompt: "A trapezium has parallel sides 9 cm and 15 cm, 6 cm apart. Find its area.",
        steps: [
          "Sum of the parallel sides \\(= 9 + 15 = 24\\).",
          "Area \\(= \\frac{1}{2} \\times 24 \\times 6 = 72\\ \\text{cm}^2\\).",
        ],
        answer: "72 cm²",
      },
      selfCheckExample: {
        prompt: "A room is 6 m long and 4 m wide. Find its floor area in cm².",
        steps: ["\\(6 \\times 4 = 24\\ \\text{m}^2\\), and \\(24 \\times 10{,}000 = 2{,}40{,}000\\)."],
        answer: "2,40,000 cm²",
      },
      practiceSet: [
        { prompt: "Find the area of a parallelogram with base 14 cm and height 5 cm.", answer: "70 cm²" },
        { prompt: "A trapezium has area 60 cm² and parallel sides 8 cm and 12 cm. Find the distance between them.", answer: "6 cm" },
        { prompt: "Express 3.5 m² in cm².", answer: "35,000 cm²" },
        { prompt: "A rectangle has length 6 cm. What breadth makes its area and perimeter numerically equal?", answer: "6b = 2(6 + b), so b = 3 cm" },
      ],
      pyqExampleId: "7c17f04b-51fa-4d42-bc96-f73a1c2c07cc",
      traps: [
        {
          title: "Converting square metres by 100",
          body: "1 m = 100 cm, but 1 m² is 100 cm by 100 cm, which is 10,000 cm². So 2 m² is 20,000 cm², not 200 cm².",
        },
        {
          title: "Halving the wrong thing in a trapezium",
          body: "Add the two PARALLEL sides first, then halve and multiply by the height. The slanting sides are not used at all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9mepl-inside",
      name: "Figures on the same base, and figures inside figures",
      intuition:
        "A triangle and a parallelogram standing on the same base and reaching up to the same parallel line have the same height. The triangle's area is half base times height, the parallelogram's is base times height, so the triangle is always exactly half. The same picture explains a circle drawn inside a square, and a square inside that circle.",
      definition:
        "- Parallelograms **on the same base and between the same parallels** have equal areas.\n" +
        "- A triangle on the same base and between the same parallels as a parallelogram has **half** its area.\n" +
        "- The largest circle inside a square of side a has **diameter a**.\n" +
        "- The largest square inside a circle has its **diagonal equal to the diameter**. A square with diagonal d has area **d² ÷ 2**.",
      formula: {
        label: "Triangle and parallelogram on the same base",
        latex: "\\text{area}(\\triangle) = \\frac{1}{2}\\,\\text{area}(\\text{parallelogram}) \\qquad \\text{square from its diagonal: } \\frac{d^2}{2}",
        symbols: [
          { symbol: "d", meaning: "the diagonal of the square" },
        ],
      },
      authoredExample: {
        prompt: "ABCD is a parallelogram of area 60 cm² and P is any point on CD. Find the area of triangle APB.",
        steps: [
          "Triangle APB has base AB, and its vertex P lies on CD, the line parallel to AB.",
          "So it is on the same base and between the same parallels as ABCD: area \\(= \\frac{1}{2} \\times 60 = 30\\ \\text{cm}^2\\).",
        ],
        answer: "30 cm²",
      },
      selfCheckExample: {
        prompt: "A square has a diagonal of 10 cm. Find its area.",
        steps: ["\\(\\frac{10^2}{2} = 50\\)."],
        answer: "50 cm²",
      },
      practiceSet: [
        { prompt: "A triangle and a parallelogram are on the same base and between the same parallels. The triangle's area is 18 cm². Find the parallelogram's area.", answer: "36 cm²" },
        { prompt: "The largest circle is cut from a square of side 14 cm. Find the circle's radius.", answer: "7 cm" },
        { prompt: "The largest square is cut from a circle of radius 5 cm. Find the square's area.", answer: "Diagonal 10 cm, area 50 cm²" },
        { prompt: "Two parallelograms are on the same base and between the same parallels. One has area 40 cm². What is the other's?", answer: "40 cm²" },
      ],
      pyqExampleId: "c7fbc353-1b52-4683-9640-c4b470968ee4",
      traps: [
        {
          title: "Taking the side of the inner square as the diameter",
          body: "A square inside a circle touches it at its four corners, so its DIAGONAL is the diameter. In a circle of diameter 8 the square's side is 8 ÷ √2, not 8.",
        },
        {
          title: "Missing the shared parallels",
          body: "The half rule holds only when the triangle's top vertex lies on the line parallel to the base. Check where the vertex is before halving.",
        },
      ],
    },
  ],
};
