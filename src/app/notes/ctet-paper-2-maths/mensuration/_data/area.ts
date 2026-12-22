import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_ME_AREA_NOTE: SubtopicNote = {
  subtopicName: "Perimeter and Area",
  title: "Perimeter and Area",
  oneLineDefinition:
    "Perimeter is the length of the boundary of a flat shape and area is the surface it covers, found for rectangles, squares, triangles, trapeziums and circles from their sides, heights and radii.",
  whyItMatters:
    "13 questions: one from August 2023, one from January 2024, two from July 2024, four from December 2024 (two on 14 Dec, two on 15 Dec) and five from the 2026 papers (7 Feb, 8 Feb, 1 Mar). Trapeziums are asked most, then circles and wheels, then rectangles and right triangles where Pythagoras gives the missing side. Many questions join two shapes: a triangle equal in area to a rectangle, a circle equal in area to a rectangle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mmear-rectangle-triangle",
      name: "Rectangle, square and right triangle",
      intuition:
        "Area counts unit squares inside a shape; perimeter walks once around its edge. A right triangle is half a rectangle, and Pythagoras finds the side you are not given.",
      definition:
        "- **Rectangle:** area = length × breadth, perimeter = 2(length + breadth). Length + breadth alone is only **half** the perimeter.\n" +
        "- **Square** of side \\(a\\): area = \\(a^2\\), perimeter = \\(4a\\). From its diagonal \\(d\\): area = \\(\\frac{d^2}{2}\\).\n" +
        "- **Triangle:** area = \\(\\frac{1}{2}\\) × base × height. In a **right triangle** the two sides that meet at the right angle are the base and the height.\n" +
        "- **Pythagoras:** in a right triangle, hypotenuse² = base² + height². The **diagonal** of a rectangle is the hypotenuse of a right triangle made by two sides.\n" +
        "- If three sides fit \\(a^2 + b^2 = c^2\\) (as 3, 4, 5 or 5, 12, 13 or 8, 15, 17), the triangle is right-angled at the angle facing \\(c\\).\n" +
        "- Units: 1 m = 100 cm, so 1 m² = 10000 cm².",
      formula: {
        label: "Rectangle and right triangle",
        latex: "A_{\\text{rect}} = l \\times b,\\quad P = 2(l + b),\\quad A_{\\triangle} = \\tfrac{1}{2} b h,\\quad c^2 = a^2 + b^2",
        symbols: [
          { symbol: "l, b", meaning: "length and breadth" },
          { symbol: "h", meaning: "height, at right angles to the base" },
          { symbol: "c", meaning: "hypotenuse, the side facing the right angle" },
        ],
      },
      authoredExample: {
        prompt:
          "A rectangular garden has area 60 m² and one side 5 m. Find its other side, its diagonal and its perimeter.",
        steps: [
          "Other side = area ÷ known side = \\(60 \\div 5 = 12\\) m.",
          "The diagonal is the hypotenuse of a right triangle with sides 5 m and 12 m: \\(\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\) m.",
          "Perimeter = \\(2(5 + 12) = 34\\) m.",
        ],
        answer: "Other side 12 m, diagonal 13 m, perimeter 34 m",
      },
      selfCheckExample: {
        prompt:
          "The two shorter sides of a right triangle are 9 cm and 12 cm. Find its hypotenuse and its area.",
        steps: [
          "Hypotenuse = \\(\\sqrt{81 + 144} = \\sqrt{225} = 15\\) cm.",
          "Area = \\(\\frac{1}{2} \\times 9 \\times 12 = 54\\) cm².",
        ],
        answer: "Hypotenuse 15 cm, area 54 cm²",
      },
      practiceSet: [
        { prompt: "The diagonal of a square is 10 cm. What is its area?", answer: "50 cm²", method: "Area = \\(\\frac{10^2}{2}\\)." },
        { prompt: "Find the perimeter and the area of a rectangle 18 cm by 7 cm.", answer: "Perimeter 50 cm, area 126 cm²" },
        { prompt: "A right triangle has area 84 cm² and one of its shorter sides is 7 cm. Find its perimeter.", answer: "56 cm", method: "Other short side = \\(2 \\times 84 \\div 7 = 24\\) cm, hypotenuse = \\(\\sqrt{49 + 576} = 25\\) cm." },
        { prompt: "Is a triangle with sides 8 cm, 15 cm and 17 cm right-angled? If so, find its area.", answer: "Yes, since \\(64 + 225 = 289\\). Area = 60 cm²." },
      ],
      pyqExampleId: "d8d12931-0579-40e9-81b0-1672985a4f85",
      traps: [
        {
          title: "Length plus breadth is not the perimeter",
          body: "Papers put \\(l + b\\) among the options. The perimeter of a rectangle is twice that: \\(2(l + b)\\).",
        },
        {
          title: "The hypotenuse is never the height",
          body: "In a right triangle, area uses the two sides that meet at the right angle. If you are given one of them and the area, find the other short side first, then the hypotenuse.",
        },
        {
          title: "Square from its diagonal",
          body: "The area of a square is \\(\\frac{d^2}{2}\\), not \\(d^2\\). A square with diagonal 6 cm has area 18 cm².",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mmear-trapezium",
      name: "Area of a trapezium",
      intuition:
        "Cut a trapezium along a diagonal and you get two triangles of the same height. Add their areas and you get half the sum of the parallel sides times the height.",
      definition:
        "- A **trapezium** has one pair of **parallel sides**. The **height** is the perpendicular distance between them, not a slanting side.\n" +
        "- Area = \\(\\frac{1}{2}\\) × (sum of parallel sides) × height.\n" +
        "- The **perimeter** adds all four sides, so sum of parallel sides = perimeter − sum of non-parallel sides.\n" +
        "- If the two slanting sides are **equal**, drop perpendiculars from the shorter parallel side: they cut off two equal pieces of the longer side, and each piece, the height and a slanting side form a right triangle. Use Pythagoras.\n" +
        "- A quadrilateral ABCD with \\(\\angle A = \\angle B = 90^\\circ\\) has AD and BC both perpendicular to AB, so AD ∥ BC: it is a trapezium whose height is AB.\n" +
        "- A **rhombus** with diagonals \\(d_1\\) and \\(d_2\\) has area \\(\\frac{1}{2} d_1 d_2\\).",
      formula: {
        label: "Trapezium",
        latex: "A = \\tfrac{1}{2}(a + b) \\times h",
        symbols: [
          { symbol: "a, b", meaning: "the two parallel sides" },
          { symbol: "h", meaning: "perpendicular distance between them" },
        ],
      },
      authoredExample: {
        prompt:
          "A trapezium has parallel sides 8 cm and 26 cm, and each of its two slanting sides is 15 cm. Find its area.",
        steps: [
          "Drop perpendiculars from the ends of the 8 cm side. They cut off \\((26 - 8) \\div 2 = 9\\) cm at each end of the 26 cm side.",
          "Each 9 cm piece, a 15 cm slanting side and the height make a right triangle: height = \\(\\sqrt{15^2 - 9^2} = \\sqrt{144} = 12\\) cm.",
          "Area = \\(\\frac{1}{2} \\times (8 + 26) \\times 12 = 17 \\times 12 = 204\\) cm².",
        ],
        answer: "204 cm²",
      },
      selfCheckExample: {
        prompt:
          "A trapezium has perimeter 50 cm. Its two non-parallel sides are 10 cm each and the distance between its parallel sides is 6 cm. Find its area.",
        steps: [
          "Sum of the parallel sides = \\(50 - 20 = 30\\) cm.",
          "Area = \\(\\frac{1}{2} \\times 30 \\times 6 = 90\\) cm².",
        ],
        answer: "90 cm²",
      },
      practiceSet: [
        { prompt: "Find the area of a trapezium with parallel sides 6 cm and 14 cm and height 5 cm.", answer: "50 cm²" },
        { prompt: "A trapezium of area 96 cm² has parallel sides 10 cm and 14 cm. What is its height?", answer: "8 cm", method: "\\(h = 2 \\times 96 \\div 24\\)." },
        { prompt: "Find the area of a rhombus whose diagonals are 10 cm and 16 cm.", answer: "80 cm²" },
        { prompt: "In quadrilateral PQRS, \\(\\angle P = \\angle Q = 90^\\circ\\), PQ = 8 cm, PS = 5 cm and QR = 11 cm. Find its area.", answer: "64 cm²", method: "PS ∥ QR with height PQ: \\(\\frac{1}{2}(5 + 11) \\times 8\\)." },
      ],
      pyqExampleId: "101f2d84-6f61-4565-ab85-e55f9bf8c7fe",
      traps: [
        {
          title: "Use the height, not the slanting side",
          body: "With slanting sides of 13 cm and a height of 12 cm, multiply by 12. Putting 13 in the formula gives a wrong option the papers set.",
        },
        {
          title: "Take away the slanting sides first",
          body: "When the perimeter is given, the parallel sides add up to the perimeter minus the two slanting sides. Do not put the whole perimeter in the formula.",
        },
        {
          title: "Half of the sum",
          body: "Forgetting the \\(\\frac{1}{2}\\) doubles the answer. Area is half the sum of the parallel sides, times the height.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mmear-circle",
      name: "Circumference and area of a circle",
      intuition:
        "The circumference is the distance round a circle; a wheel covers exactly this much ground in one turn. The area grows with the square of the radius, so areas add, but radii do not.",
      definition:
        "- **Diameter** = 2 × radius. Read the question carefully: if a diameter is given, halve it first.\n" +
        "- **Circumference** (the perimeter of a circle) = \\(2\\pi r\\) = \\(\\pi d\\).\n" +
        "- **Area** = \\(\\pi r^2\\). Use \\(\\pi = \\frac{22}{7}\\) when the question says so.\n" +
        "- A **wheel** moves forward by one circumference in each complete round: distance = number of rounds × \\(2\\pi r\\).\n" +
        "- A **ring** (a circle with a smaller circle cut out) has area \\(\\pi(R^2 - r^2)\\).\n" +
        "- When one circle has the same area as two others together, \\(R^2 = r_1^2 + r_2^2\\).\n" +
        "- A shape of equal area: find the first shape's area, set it equal to \\(\\pi r^2\\), and solve for \\(r\\).",
      formula: {
        label: "Circle",
        latex: "C = 2\\pi r,\\qquad A = \\pi r^2",
        symbols: [
          { symbol: "r", meaning: "radius" },
          { symbol: "π", meaning: "about 22/7 or 3.14" },
        ],
      },
      authoredExample: {
        prompt:
          "A wire bent into a square of side 22 cm is opened out and bent into a circle. Find the radius and the area of the circle. (Use \\(\\pi = \\frac{22}{7}\\))",
        steps: [
          "The length of the wire stays the same: perimeter of the square = \\(4 \\times 22 = 88\\) cm, so the circumference is 88 cm.",
          "\\(2 \\times \\frac{22}{7} \\times r = 88\\) gives \\(r = 88 \\times \\frac{7}{44} = 14\\) cm.",
          "Area = \\(\\frac{22}{7} \\times 14 \\times 14 = 616\\) cm².",
        ],
        answer: "Radius 14 cm, area 616 cm²",
      },
      selfCheckExample: {
        prompt:
          "A wheel of diameter 70 cm makes 500 complete rounds. How far does it travel, in metres? (Use \\(\\pi = \\frac{22}{7}\\))",
        steps: [
          "One round = circumference = \\(\\frac{22}{7} \\times 70 = 220\\) cm.",
          "500 rounds = \\(220 \\times 500 = 110000\\) cm = 1100 m.",
        ],
        answer: "1100 m",
      },
      practiceSet: [
        { prompt: "Find the area of a circle of radius 21 cm. (Use \\(\\pi = \\frac{22}{7}\\))", answer: "1386 cm²" },
        { prompt: "The area of a circle is 154 cm². What is its circumference? (Use \\(\\pi = \\frac{22}{7}\\))", answer: "44 cm", method: "\\(r^2 = 49\\), so \\(r = 7\\) cm." },
        { prompt: "A ring has outer radius 10 cm and inner radius 4 cm. Find its area. (Use \\(\\pi = \\frac{22}{7}\\))", answer: "264 cm²", method: "\\(\\frac{22}{7} \\times (100 - 16)\\)." },
        { prompt: "How many complete rounds does a wheel of radius 35 cm make to cover 1.1 km? (Use \\(\\pi = \\frac{22}{7}\\))", answer: "500", method: "One round is 220 cm and 1.1 km is 110000 cm." },
      ],
      pyqExampleId: "707eeb1c-e0d2-46dc-b966-b5503061dec7",
      traps: [
        {
          title: "A diameter is not a radius",
          body: "A sheet of diameter 16 cm has radius 8 cm. Using 16 as the radius gives one of the wrong options.",
        },
        {
          title: "Areas add, radii do not",
          body: "A circle whose area equals the areas of circles of radii 6 m and 8 m together does not have radius 14 m. Add the squares: \\(R^2 = 36 + 64 = 100\\), so \\(R = 10\\) m.",
        },
        {
          title: "Change the units at the end",
          body: "A wheel's radius is in cm but the answer may be asked in metres. Divide centimetres by 100 before you choose.",
        },
      ],
    },
  ],
};
