import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_M2_POLYGONS_NOTE: SubtopicNote = {
  subtopicName: "Triangles and Quadrilaterals",
  title: "Triangles and Quadrilaterals",
  oneLineDefinition:
    "Every straight-edged figure is a rectangle, a triangle or a few of them joined, so a handful of area and perimeter formulas, used in the right unit, settle the whole page.",
  whyItMatters:
    "Thirteen questions in the bank, eight EASY and five MODERATE, four from the 2024 shifts and nine from the 2025 shifts. Five turn a rectangle's perimeter, ratio or diagonal into its sides, three count the tiles or panels that cover a floor or a wall, and three are triangles or a four-sided figure cut into two triangles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslm2po-rectangle",
      name: "Rectangles: perimeter, area and diagonal",
      intuition:
        "A rectangle is fixed by two numbers, its length and breadth. SSC never hands you both: it gives a perimeter and a ratio, or a perimeter and a diagonal, or ties the rectangle to a square. Turn whatever is given into those two numbers first, and every other answer follows in one line.",
      definition:
        "- **Perimeter** \\(= 2(l + b)\\), so half the perimeter is \\(l + b\\). **Area** \\(= lb\\). **Diagonal** \\(= \\sqrt{l^2 + b^2}\\).\n" +
        "- **Sum and difference**: if \\(l + b = S\\) and \\(l - b = D\\), then \\(l = \\frac{S + D}{2}\\) and \\(b = \\frac{S - D}{2}\\).\n" +
        "- **Sides in a ratio** \\(m : n\\): call them \\(mk\\) and \\(nk\\), use the perimeter or the area to find \\(k\\), then multiply back.\n" +
        "- **Length to perimeter** \\(m : p\\): the perimeter is twice \\(l + b\\), so \\(l : (l + b) = m : \\frac{p}{2}\\), and the breadth takes the other \\(\\frac{p}{2} - m\\) parts.\n" +
        "- **Perimeter and diagonal together give the area** without the sides: \\((l + b)^2 = l^2 + b^2 + 2lb\\), so \\(2lb = (l + b)^2 - d^2\\).\n" +
        "- **A rectangle tied to a square** of side \\(s\\): write the rectangle's sides as \\(s\\) plus or minus the stated amounts, expand, and the \\(s^2\\) terms cancel, leaving a one-step equation.\n" +
        "- **Fast route**: sides and diagonal often form a Pythagorean triple (3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25 and their multiples). Test the options against \\(l + b\\) and the triple before any algebra.",
      formula: {
        label: "Rectangle",
        latex:
          "P = 2(l + b) \\qquad A = lb \\qquad d = \\sqrt{l^2 + b^2} \\qquad 2lb = (l + b)^2 - d^2",
      },
      authoredExample: {
        prompt: "A rectangle has a perimeter of 46 cm and a diagonal of 17 cm. Find its area.",
        steps: [
          "Half the perimeter: \\(l + b = 23\\). The diagonal gives \\(l^2 + b^2 = 17^2 = 289\\).",
          "\\(2lb = 23^2 - 289 = 529 - 289 = 240\\), so the area \\(lb = 120\\ \\text{cm}^2\\).",
          "Check with a triple: 8, 15, 17 is one, and \\(15 + 8 = 23\\), \\(15 \\times 8 = 120\\).",
        ],
        answer: "120 cm²",
      },
      selfCheckExample: {
        prompt: "The length and breadth of a rectangle are in the ratio 3 : 2 and its area is 600 cm². Find its perimeter.",
        steps: [
          "Sides \\(3k\\) and \\(2k\\): \\(6k^2 = 600\\), so \\(k^2 = 100\\) and \\(k = 10\\).",
          "The sides are 30 cm and 20 cm, so the perimeter is \\(2(30 + 20) = 100\\) cm.",
        ],
        answer: "100 cm",
      },
      practiceSet: [
        {
          prompt: "A rectangular plot is 12 m longer than it is wide, and its perimeter is 104 m. Find its length.",
          answer: "32 m",
          method: "\\(l + b = 52\\), \\(l - b = 12\\), so \\(l = \\frac{52 + 12}{2}\\).",
        },
        { prompt: "A rectangle is 24 cm long and 7 cm wide. Find its diagonal.", answer: "25 cm", method: "\\(\\sqrt{576 + 49} = \\sqrt{625}\\)." },
        {
          prompt:
            "A rectangle is 5 cm longer than the side of a square and 3 cm narrower than it, and the rectangle's area is 9 cm² more than the square's. Find the side of the square.",
          answer: "12 cm",
          method: "\\((s + 5)(s - 3) - s^2 = 2s - 15 = 9\\).",
        },
        {
          prompt: "The length and the perimeter of a rectangle are in the ratio 5 : 16, and its breadth is 9 cm. Find its length.",
          answer: "15 cm",
          method: "\\(l : (l + b) = 5 : 8\\), so the breadth is 3 parts \\(= 9\\) and one part is 3.",
        },
      ],
      pyqExampleId: "7ff2a667-9a55-41f7-ab7b-a5a8e9d96365",
      traps: [
        {
          title: "Quartering a rectangle's perimeter",
          body:
            "Perimeter divided by 4 is the side of a square. For a rectangle, divide the perimeter by 2 to get length plus breadth, then use the ratio or the difference to split it.",
        },
        {
          title: "Squaring the sum without the middle term",
          body:
            "\\((l + b)^2\\) is \\(l^2 + b^2 + 2lb\\), not \\(l^2 + b^2\\). With a perimeter of 46 and a diagonal of 17 the area is \\(\\frac{529 - 289}{2} = 120\\); dropping the 2 gives 240, which is often printed as a wrong option.",
        },
        {
          title: "Reading a length to perimeter ratio as length to breadth",
          body:
            "If length : perimeter is 5 : 16, the breadth is not 11 parts. Halve the perimeter's share first: length : (length + breadth) is 5 : 8, so the breadth is 3 parts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm2po-square",
      name: "Squares, rhombuses and trapeziums",
      intuition:
        "A square is a rectangle with equal sides, so its diagonal is a side times √2 and its area is half the diagonal squared. A rhombus is a square that has been pushed over: its diagonals still cross at right angles, so half of their product is its area. A trapezium is a rectangle with one slanted end, and the average of its two parallel sides plays the part of the length.",
      definition:
        "- **Square** of side \\(a\\): area \\(a^2\\), perimeter \\(4a\\), diagonal \\(a\\sqrt{2}\\). From the diagonal alone: side \\(= \\frac{d}{\\sqrt{2}}\\), area \\(= \\frac{d^2}{2}\\).\n" +
        "- **Rhombus** with diagonals \\(d_1\\) and \\(d_2\\): area \\(= \\frac{1}{2} d_1 d_2\\). The diagonals cut each other in half at right angles, so a side is \\(\\sqrt{\\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2}\\).\n" +
        "- **Parallelogram**: area \\(=\\) base \\(\\times\\) the height drawn to that base, never base times the slanted side.\n" +
        "- **Trapezium** with parallel sides \\(a\\) and \\(b\\), a distance \\(h\\) apart: area \\(= \\frac{1}{2}(a + b) \\times h\\). Given the area, \\(h = \\frac{2A}{a + b}\\).\n" +
        "- **Fast route** with decimals: add the parallel sides first and halve the sum; one of the two products is then usually a round number.",
      formula: {
        label: "Square, rhombus, parallelogram, trapezium",
        latex:
          "d_{\\text{sq}} = a\\sqrt{2} \\qquad A_{\\text{sq}} = \\frac{d^2}{2} \\qquad A_{\\text{rhombus}} = \\frac{1}{2} d_1 d_2 \\qquad A_{\\text{par}} = b \\times h \\qquad A_{\\text{trap}} = \\frac{1}{2}(a + b)h",
      },
      authoredExample: {
        prompt: "A trapezium has parallel sides of 14 cm and 22 cm and an area of 162 cm². Find the distance between the parallel sides.",
        steps: [
          "\\(\\frac{1}{2}(14 + 22) = 18\\).",
          "\\(18 \\times h = 162\\), so \\(h = 9\\) cm.",
        ],
        answer: "9 cm",
      },
      selfCheckExample: {
        prompt: "The diagonal of a square is 12 cm. Find its area and its side.",
        steps: [
          "Area \\(= \\frac{12^2}{2} = 72\\ \\text{cm}^2\\).",
          "Side \\(= \\frac{12}{\\sqrt{2}} = 6\\sqrt{2}\\) cm, and \\((6\\sqrt{2})^2 = 72\\) agrees.",
        ],
        answer: "72 cm² and 6√2 cm",
      },
      practiceSet: [
        { prompt: "A rhombus has diagonals of 16 cm and 30 cm. Find its area.", answer: "240 cm²" },
        {
          prompt: "A rhombus has diagonals of 10 cm and 24 cm. Find the length of its side.",
          answer: "13 cm",
          method: "Half diagonals 5 and 12: \\(\\sqrt{25 + 144}\\).",
        },
        {
          prompt: "Find the area of a trapezium whose parallel sides are 9.5 cm and 6.5 cm, with 4.5 cm between them.",
          answer: "36 cm²",
          method: "\\(\\frac{1}{2} \\times 16 \\times 4.5\\).",
        },
        { prompt: "A square has an area of 98 cm². Find its diagonal.", answer: "14 cm", method: "\\(d^2 = 2 \\times 98 = 196\\)." },
        { prompt: "A parallelogram has a base of 15 cm and a height of 6 cm to that base. Find its area.", answer: "90 cm²" },
      ],
      pyqExampleId: "c17c5611-1070-4cc9-93c6-5d4016d7aec7",
      traps: [
        {
          title: "Squaring the diagonal for a square's area",
          body:
            "A square's area is half the square of its diagonal. A diagonal of 12 gives 72, not 144.",
        },
        {
          title: "Using the slanted side as the height",
          body:
            "A trapezium or parallelogram is measured with the perpendicular distance between its parallel sides. The slanted side is longer, so using it overstates the area.",
        },
        {
          title: "Forgetting the half in a rhombus",
          body:
            "A rhombus's area is half the product of its diagonals. Diagonals of 16 and 30 give 240, not 480.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm2po-triangle",
      name: "Triangles: base and height, Heron, and altitudes",
      intuition:
        "Any side of a triangle can be its base, and each base has its own height. The area does not care which pair you pick, so once the area is known from one pair, the height to any other side is just twice the area divided by that side.",
      definition:
        "- **Area** \\(= \\frac{1}{2} \\times\\) base \\(\\times\\) the height drawn to that base.\n" +
        "- **Heron's formula** when only the three sides are known: \\(s = \\frac{a + b + c}{2}\\), area \\(= \\sqrt{s(s - a)(s - b)(s - c)}\\).\n" +
        "- **Isosceles triangle**: the height from the top meets the base at its middle, so height \\(= \\sqrt{\\text{equal side}^2 - \\left(\\frac{\\text{base}}{2}\\right)^2}\\).\n" +
        "- **Equilateral triangle** of side \\(a\\): perimeter \\(3a\\), height \\(\\frac{\\sqrt{3}}{2}a\\), area \\(\\frac{\\sqrt{3}}{4}a^2\\).\n" +
        "- **Altitude to any side** \\(= \\frac{2 \\times \\text{area}}{\\text{that side}}\\). Find the area once, by whichever height is easy, then divide.\n" +
        "- **A four-sided figure with a diagonal drawn** is two triangles on that diagonal: find each area and add.\n" +
        "- **Fast route**: check \\(a^2 + b^2 = c^2\\) first. A right triangle's area is half the product of its two shorter sides, with no Heron needed.\n" +
        "- Fencing or a rope round a plot is the **perimeter** times the rate; grass or paint over it is the **area** times the rate.",
      formula: {
        label: "Triangle",
        latex:
          "A = \\frac{1}{2}bh \\qquad s = \\frac{a + b + c}{2} \\qquad A = \\sqrt{s(s - a)(s - b)(s - c)} \\qquad A_{\\text{equi}} = \\frac{\\sqrt{3}}{4}a^2 \\qquad h_a = \\frac{2A}{a}",
      },
      authoredExample: {
        prompt: "A triangle has sides of 25 cm, 25 cm and 14 cm. Find its area, and the altitude to one of the 25 cm sides.",
        steps: [
          "It is isosceles, so the height to the 14 cm base is \\(\\sqrt{25^2 - 7^2} = \\sqrt{576} = 24\\) cm.",
          "Area \\(= \\frac{1}{2} \\times 14 \\times 24 = 168\\ \\text{cm}^2\\).",
          "Altitude to a 25 cm side \\(= \\frac{2 \\times 168}{25} = 13.44\\) cm.",
        ],
        answer: "168 cm² and 13.44 cm",
      },
      selfCheckExample: {
        prompt: "Find the area of a triangle with sides of 9 cm, 10 cm and 17 cm.",
        steps: [
          "\\(s = \\frac{9 + 10 + 17}{2} = 18\\).",
          "Area \\(= \\sqrt{18 \\times 9 \\times 8 \\times 1} = \\sqrt{1296} = 36\\ \\text{cm}^2\\).",
        ],
        answer: "36 cm²",
      },
      practiceSet: [
        { prompt: "Find the area of an equilateral triangle of side 8 cm.", answer: "16√3 cm², about 27.71 cm²" },
        {
          prompt: "A triangular field has sides of 20 m, 21 m and 29 m. Find its area.",
          answer: "210 m²",
          method: "\\(400 + 441 = 841 = 29^2\\), a right triangle: \\(\\frac{1}{2} \\times 20 \\times 21\\).",
        },
        { prompt: "A triangle has an area of 96 cm² and one side of 16 cm. Find the altitude to that side.", answer: "12 cm" },
        {
          prompt:
            "A diagonal of 10 cm splits a quadrilateral into two triangles whose heights to that diagonal are 4 cm and 6 cm. Find the area of the quadrilateral.",
          answer: "50 cm²",
          method: "\\(\\frac{1}{2} \\times 10 \\times 4 + \\frac{1}{2} \\times 10 \\times 6\\).",
        },
        {
          prompt: "Fencing an equilateral triangular park of side 48 m costs ₹12 a metre. Find the total cost.",
          answer: "₹1,728",
          method: "\\(3 \\times 48 \\times 12\\).",
        },
      ],
      pyqExampleId: "e5a8aa8b-54a3-4c24-a05f-b34c0f0923d6",
      traps: [
        {
          title: "Taking the easy height for every side",
          body:
            "A triangle has a different altitude to each side. When the question asks for the altitude to one of the equal sides of an isosceles triangle, find the area first, then divide twice the area by that side.",
        },
        {
          title: "Using the whole base in an isosceles triangle",
          body:
            "The height from the top of an isosceles triangle meets the base at its middle, so it pairs with half the base. With sides 25, 25 and 14 the height is \\(\\sqrt{625 - 49} = 24\\), not \\(\\sqrt{625 - 196}\\).",
        },
        {
          title: "Halving again after Heron",
          body:
            "Heron's formula already gives the full area. Use \\(s\\), half the perimeter, inside the root, and do not halve the result.",
        },
        {
          title: "Pricing a fence by area",
          body:
            "A rope or fence runs round the edge, so its cost is the perimeter times the rate. The area is for grass, paint or tiles.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm2po-tiling",
      name: "Tiles, panels and covering a floor",
      intuition:
        "Covering a floor with tiles is a division of areas: how many tile-sized pieces fit in the floor. The only real danger is units, since floors come in metres and tiles in centimetres.",
      definition:
        "- **Number of tiles** \\(= \\frac{\\text{area of the floor}}{\\text{area of one tile}}\\), with both areas in the same unit.\n" +
        "- \\(1\\ \\text{m} = 100\\ \\text{cm}\\), so \\(1\\ \\text{m}^2 = 10{,}000\\ \\text{cm}^2\\). Turn the floor's sides into centimetres before multiplying.\n" +
        "- **Fast route**: divide side by side. If the floor is \\(L \\times B\\) and the tile \\(l \\times b\\), the count is \\(\\frac{L}{l} \\times \\frac{B}{b}\\). When both divisions come out whole, the tiles fit with no cutting and the two methods agree.\n" +
        "- **A tile given by its perimeter and a ratio**: find \\(k\\) from the perimeter first, exactly as for a rectangle, then count.\n" +
        "- **Panels on a wall**: only the face that touches the wall counts; a thickness is not used.\n" +
        "- **Cost** of carpet, paint or tiling \\(=\\) area \\(\\times\\) rate per square metre.",
      formula: {
        label: "Covering a floor",
        latex: "N = \\frac{L \\times B}{l \\times b} = \\frac{L}{l} \\times \\frac{B}{b}",
      },
      authoredExample: {
        prompt: "A hall 7.2 m long and 4.8 m wide is to be laid with square tiles of side 40 cm. How many tiles are needed?",
        steps: [
          "In centimetres the hall is 720 by 480.",
          "Along the length: \\(\\frac{720}{40} = 18\\) tiles. Along the width: \\(\\frac{480}{40} = 12\\) tiles.",
          "Tiles \\(= 18 \\times 12 = 216\\).",
          "Check by areas: \\(7.2 \\times 4.8 = 34.56\\ \\text{m}^2\\), one tile is \\(0.16\\ \\text{m}^2\\), and \\(\\frac{34.56}{0.16} = 216\\).",
        ],
        answer: "216 tiles",
      },
      selfCheckExample: {
        prompt:
          "A rectangular tile has a perimeter of 140 cm, and its length and breadth are in the ratio 5 : 2. How many such tiles cover a floor 10 m long and 6 m wide?",
        steps: [
          "\\(2(5k + 2k) = 14k = 140\\), so \\(k = 10\\) and the tile is 50 cm by 20 cm.",
          "Along the length: \\(\\frac{1000}{50} = 20\\). Along the width: \\(\\frac{600}{20} = 30\\).",
          "Tiles \\(= 20 \\times 30 = 600\\).",
        ],
        answer: "600 tiles",
      },
      practiceSet: [
        { prompt: "How many tiles of 25 cm by 20 cm cover a floor 5 m by 4 m?", answer: "400", method: "\\(20 \\times 20\\)." },
        {
          prompt: "A wall 8 m by 3 m is covered with boards 2 m by 0.5 m by 0.02 m (thickness ignored). How many boards are needed?",
          answer: "24",
          method: "\\(\\frac{24}{2 \\times 0.5}\\).",
        },
        { prompt: "Carpeting a room 6 m by 5 m costs ₹80 a square metre. Find the total cost.", answer: "₹2,400" },
        {
          prompt: "A square floor of side 7.5 m is laid with square tiles of side 30 cm. How many tiles are needed?",
          answer: "625",
          method: "\\(\\frac{750}{30} = 25\\) each way.",
        },
      ],
      pyqExampleId: "94942286-e428-44ae-856e-6429110c5c50",
      traps: [
        {
          title: "Dividing square metres by square centimetres",
          body:
            "A floor of 24 m² and a tile of 600 cm² do not give 0.04 tiles. Write the floor in square centimetres first (240,000), then divide: 400 tiles. One square metre is 10,000 square centimetres, not 100.",
        },
        {
          title: "Using a panel's thickness",
          body:
            "Panels or boards laid flat on a wall cover only their face. Multiply length by breadth of the face and leave the thickness out.",
        },
        {
          title: "Dividing perimeters instead of areas",
          body:
            "The number of tiles is floor area over tile area. Floor perimeter over tile perimeter counts nothing useful and gives a far smaller number.",
        },
      ],
    },
  ],
};
