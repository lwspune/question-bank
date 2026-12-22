import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_M2_QUADS_NOTE: SubtopicNote = {
  subtopicName: "Rectangles, Squares and Other Quadrilaterals",
  title: "Rectangles, Squares and Other Quadrilaterals",
  oneLineDefinition:
    "Area is the flat space a figure covers and perimeter is the distance round its edge; for a four-sided figure both come from its sides, its height or its diagonals.",
  whyItMatters:
    "Nine questions in the bank sit on this page, eight of them EASY: a rectangle's perimeter, a path round a garden, a trapezium, a rhombus from its diagonals. Each is one formula and one line of arithmetic, so the mark goes to whoever picks the right formula first. The one HARD row, an octagon cut into rectangles, rests on the square's diagonal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrum2qu-rectangle",
      name: "Area and perimeter of a rectangle and a square, and a path round them",
      intuition:
        "Perimeter is how far you walk to go once round the edge. Area is how much floor the shape covers. A rectangle's edge is two lengths and two breadths, so **half the perimeter is length plus breadth**, and most perimeter questions start from that sum.",
      definition:
        "- Rectangle of length \\(l\\) and breadth \\(b\\): area \\(= l \\times b\\), perimeter \\(= 2(l + b)\\).\n" +
        "- Square of side \\(a\\): area \\(= a^2\\), perimeter \\(= 4a\\).\n" +
        "- **A path of width \\(w\\) all round the outside** makes the outer rectangle \\((l + 2w)\\) by \\((b + 2w)\\). Inside the edge it is \\((l - 2w)\\) by \\((b - 2w)\\).\n" +
        "- Area of the path \\(=\\) outer area \\(-\\) inner area.\n" +
        "- **Tiles:** number of tiles \\(=\\) floor area \\(\\div\\) area of one tile, both in the same unit.\n" +
        "- **Fast route:** a path outside adds \\(8w\\) to the perimeter (each of the four sides grows by \\(2w\\)); a path inside takes \\(8w\\) off. This is safe only for a path of one width running all the way round. A path along one side, or two roads crossing the middle, needs the full working.",
      formula: {
        label: "Rectangle, square and outer path",
        latex: "A = l \\times b, \\quad P = 2(l + b), \\quad A_{\\text{square}} = a^2, \\quad P_{\\text{outer}} = 2(l + b) + 8w",
        symbols: [
          { symbol: "\\(l\\)", meaning: "length" },
          { symbol: "\\(b\\)", meaning: "breadth" },
          { symbol: "\\(a\\)", meaning: "side of a square" },
          { symbol: "\\(w\\)", meaning: "width of a path running all round" },
        ],
      },
      authoredExample: {
        prompt: "A rectangle has a perimeter of 64 cm, and its length is 3 times its breadth. Find its area.",
        steps: [
          "Half the perimeter: \\(l + b = 32\\).",
          "With \\(l = 3b\\): \\(4b = 32\\), so \\(b = 8\\) cm and \\(l = 24\\) cm.",
          "Area \\(= 24 \\times 8 = 192\\ \\text{cm}^2\\).",
          "Check: \\(2(24 + 8) = 64\\).",
        ],
        answer: "\\(192\\ \\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt: "A rectangular lawn is 30 m by 20 m. A path 3 m wide runs all round it on the outside. Find the area of the path.",
        steps: [
          "Outer rectangle: \\(36 \\times 26 = 936\\ \\text{m}^2\\).",
          "Lawn: \\(30 \\times 20 = 600\\ \\text{m}^2\\).",
          "Path \\(= 936 - 600 = 336\\ \\text{m}^2\\).",
        ],
        answer: "\\(336\\ \\text{m}^2\\)",
      },
      practiceSet: [
        { prompt: "A square has a perimeter of 52 cm. What is its area?", answer: "\\(169\\ \\text{cm}^2\\) (side 13 cm)" },
        { prompt: "A rectangle is 15 cm long and has a perimeter of 46 cm. What is its breadth?", answer: "8 cm" },
        {
          prompt: "The length of a rectangle is 5 cm more than its breadth, and its perimeter is 50 cm. What is its length?",
          answer: "15 cm",
        },
        {
          prompt: "A rectangular plot is 40 m by 25 m. A path 2 m wide runs all round it on the outside. What is the perimeter of the outer edge of the path?",
          answer: "146 m",
        },
        {
          prompt: "A room is 6 m by 4 m. How many square tiles of side 50 cm are needed to cover its floor?",
          answer: "96 tiles",
        },
      ],
      pyqExampleId: "189be770-120e-4e64-8c53-3956d7fcb215",
      traps: [
        {
          title: "Taking the whole perimeter as length plus breadth",
          body: "A perimeter of 56 cm means \\(l + b = 28\\), not 56. Halve the perimeter before you set up the equation.",
        },
        {
          title: "Adding the path width only once",
          body: "A path of width \\(w\\) on the outside lies on both ends of each side, so each side grows by \\(2w\\) and the perimeter by \\(8w\\), not \\(4w\\).",
        },
        {
          title: "Dividing metres by centimetres",
          body: "A floor in square metres and a tile in square centimetres give a wrong count. Convert both to one unit (\\(1\\ \\text{m}^2 = 10000\\ \\text{cm}^2\\)) before dividing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum2qu-diagonal",
      name: "The diagonal of a square, and a square inside a square",
      intuition:
        "A diagonal cuts a square into two right triangles with equal legs. Pythagoras then gives the diagonal as the side times \\(\\sqrt{2}\\), and the side as the diagonal divided by \\(\\sqrt{2}\\). That one fact settles the square-in-a-square questions and the 45° corners of an octagon.",
      definition:
        "- Square of side \\(a\\): diagonal \\(d = a\\sqrt{2}\\), so \\(a = \\dfrac{d}{\\sqrt{2}}\\) and area \\(= a^2 = \\dfrac{d^2}{2}\\).\n" +
        "- Rectangle: diagonal \\(= \\sqrt{l^2 + b^2}\\).\n" +
        "- **A square inside a square**, its corners on the midpoints of the outer square's sides: inner side \\(=\\) outer side \\(\\div \\sqrt{2}\\), and the inner area is exactly half the outer area. The same holds for the perimeters: inner perimeter \\(=\\) outer perimeter \\(\\div \\sqrt{2}\\).\n" +
        "- **A 45° corner:** a right triangle with two equal legs and hypotenuse \\(h\\) has legs \\(\\dfrac{h}{\\sqrt{2}}\\) and area \\(\\dfrac{h^2}{4}\\).\n" +
        "- **Fast route:** when the options carry \\(\\sqrt{2}\\), the answer is usually one multiply or one divide by \\(\\sqrt{2}\\). Check it by the halving of the area.",
      formula: {
        label: "Square and rectangle diagonals",
        latex: "d = a\\sqrt{2}, \\quad A = a^2 = \\frac{d^2}{2}, \\quad d_{\\text{rect}} = \\sqrt{l^2 + b^2}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "side of the square" },
          { symbol: "\\(d\\)", meaning: "diagonal" },
        ],
      },
      authoredExample: {
        prompt: "The diagonal of a square is 14 cm. Find its side and its area.",
        steps: [
          "Side \\(= \\frac{14}{\\sqrt{2}} = 7\\sqrt{2}\\) cm.",
          "Area \\(= \\frac{14^2}{2} = \\frac{196}{2} = 98\\ \\text{cm}^2\\).",
          "Check: \\((7\\sqrt{2})^2 = 49 \\times 2 = 98\\).",
        ],
        answer: "Side \\(7\\sqrt{2}\\) cm, area \\(98\\ \\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt: "A rectangle is 24 cm long and 7 cm wide. Find the length of its diagonal.",
        steps: ["\\(24^2 + 7^2 = 576 + 49 = 625\\).", "Diagonal \\(= \\sqrt{625} = 25\\) cm."],
        answer: "25 cm",
      },
      practiceSet: [
        { prompt: "A square has a side of 9 cm. What is the length of its diagonal?", answer: "\\(9\\sqrt{2}\\) cm" },
        { prompt: "A square has a diagonal of 20 cm. What is its area?", answer: "\\(200\\ \\text{cm}^2\\)" },
        {
          prompt: "A smaller square has its corners on the midpoints of the sides of a square of side 12 cm. What is the area of the smaller square?",
          answer: "\\(72\\ \\text{cm}^2\\)",
        },
        {
          prompt: "A right triangle has two equal legs and a hypotenuse of 6 cm. What is its area?",
          answer: "\\(9\\ \\text{cm}^2\\) (each leg is \\(3\\sqrt{2}\\) cm)",
        },
      ],
      pyqExampleId: "f415f749-c305-41ec-a023-a9be726a7188",
      traps: [
        {
          title: "Halving the side for the inner square",
          body: "A square on the midpoints of another has side \\(\\frac{a}{\\sqrt{2}}\\), about 0.71 of the outer side, not half of it. Only its area is half.",
        },
        {
          title: "Squaring the diagonal for the area",
          body: "A square's area from its diagonal is \\(\\frac{d^2}{2}\\). Writing \\(d^2\\) doubles the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum2qu-parallel",
      name: "Area of a parallelogram and a trapezium",
      intuition:
        "Cut the slanting triangle off one end of a parallelogram and slide it to the other end: you get a rectangle with the same base and the same height. A trapezium is like a rectangle whose width is the average of its two parallel sides.",
      definition:
        "- **Parallelogram:** area \\(=\\) base \\(\\times\\) height, where the height is measured at right angles to that base, never along the slanting side.\n" +
        "- **Trapezium** with parallel sides \\(a\\) and \\(b\\) a distance \\(h\\) apart: area \\(= \\frac{1}{2}(a + b)h\\).\n" +
        "- Many identical tiles: total area \\(=\\) number of tiles \\(\\times\\) area of one tile.\n" +
        "- **Fast route:** for a trapezium, take the average of the parallel sides first (it is often a whole number), then multiply by the height. Working backwards, height \\(=\\) area \\(\\div\\) average of the parallel sides.",
      formula: {
        label: "Parallelogram and trapezium",
        latex: "A_{\\text{parallelogram}} = b \\times h, \\quad A_{\\text{trapezium}} = \\frac{1}{2}(a + b)\\,h",
        symbols: [
          { symbol: "\\(a\\), \\(b\\)", meaning: "the parallel sides of a trapezium (b alone is the parallelogram's base)" },
          { symbol: "\\(h\\)", meaning: "perpendicular height" },
        ],
      },
      authoredExample: {
        prompt: "A trapezium has parallel sides of 14 cm and 22 cm, which are 9 cm apart. Find its area.",
        steps: [
          "Average of the parallel sides: \\(\\frac{14 + 22}{2} = 18\\) cm.",
          "Area \\(= 18 \\times 9 = 162\\ \\text{cm}^2\\).",
        ],
        answer: "\\(162\\ \\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt: "A parallelogram has a base of 15 cm and a height of 7 cm on that base. Find its area.",
        steps: ["Area \\(= 15 \\times 7 = 105\\ \\text{cm}^2\\)."],
        answer: "\\(105\\ \\text{cm}^2\\)",
      },
      practiceSet: [
        {
          prompt: "A trapezium has an area of 120 \\(\\text{cm}^2\\) and parallel sides of 10 cm and 14 cm. How far apart are the parallel sides?",
          answer: "10 cm",
        },
        { prompt: "A parallelogram has an area of 96 \\(\\text{cm}^2\\) and a base of 12 cm. What is its height on that base?", answer: "8 cm" },
        {
          prompt: "A wall is covered with 250 identical tiles, each a parallelogram with base 10 cm and height 4 cm. What area do the tiles cover?",
          answer: "\\(10000\\ \\text{cm}^2\\)",
        },
        {
          prompt: "A trapezium has parallel sides of 9 m and 15 m and an area of 84 \\(\\text{m}^2\\). What is its height?",
          answer: "7 m",
        },
      ],
      pyqExampleId: "153c13fb-1ef2-437f-9102-ab24e367c2ad",
      traps: [
        {
          title: "Multiplying the base by the slanting side",
          body: "A parallelogram's area uses the perpendicular height. The slanting side is longer than the height, so base times slant side always comes out too big.",
        },
        {
          title: "Dropping the half in a trapezium",
          body: "\\((a + b) \\times h\\) is twice the trapezium's area. Halve the sum of the parallel sides, or halve the product at the end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrum2qu-split",
      name: "Area of a quadrilateral from its diagonals",
      intuition:
        "A diagonal splits any four-sided figure into two triangles that share it as a base. Each triangle is half of base times height, so the whole figure is half the diagonal times the two heights added. When the two diagonals cross at right angles, the heights add up to the other diagonal.",
      definition:
        "- **Any quadrilateral** with a diagonal \\(d\\) and perpendiculars \\(h_1\\), \\(h_2\\) from the other two corners: area \\(= \\frac{1}{2}d(h_1 + h_2)\\).\n" +
        "- **Diagonals at right angles** (a rhombus, a kite, a square, or any such figure): area \\(= \\frac{1}{2}d_1 d_2\\).\n" +
        "- **Rhombus:** the diagonals cut each other in half at right angles, so each side \\(= \\sqrt{\\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2}\\).\n" +
        "- **Fast route:** half the product of the diagonals is one line of work, but it is safe only when the diagonals are perpendicular. A rectangle's diagonals are equal and not perpendicular (unless it is a square), so the rule gives a wrong area for it.",
      formula: {
        label: "Areas from diagonals",
        latex: "A = \\frac{1}{2}\\,d\\,(h_1 + h_2), \\quad A_{\\perp} = \\frac{1}{2}\\,d_1 d_2, \\quad \\text{side} = \\sqrt{\\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2}",
        symbols: [
          { symbol: "\\(d\\)", meaning: "the diagonal the perpendiculars fall on" },
          { symbol: "\\(h_1\\), \\(h_2\\)", meaning: "perpendiculars from the other two corners" },
          { symbol: "\\(d_1\\), \\(d_2\\)", meaning: "two diagonals that cross at right angles" },
        ],
      },
      authoredExample: {
        prompt: "A rhombus has diagonals of 10 cm and 24 cm. Find its area and the length of its side.",
        steps: [
          "Area \\(= \\frac{1}{2} \\times 10 \\times 24 = 120\\ \\text{cm}^2\\).",
          "Half-diagonals: 5 cm and 12 cm, meeting at a right angle.",
          "Side \\(= \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\) cm.",
        ],
        answer: "Area \\(120\\ \\text{cm}^2\\), side 13 cm",
      },
      selfCheckExample: {
        prompt: "A quadrilateral has a diagonal of 18 cm. The perpendiculars on it from the other two corners are 7 cm and 5 cm. Find its area.",
        steps: ["Sum of the perpendiculars: \\(7 + 5 = 12\\) cm.", "Area \\(= \\frac{1}{2} \\times 18 \\times 12 = 108\\ \\text{cm}^2\\)."],
        answer: "\\(108\\ \\text{cm}^2\\)",
      },
      practiceSet: [
        { prompt: "A kite has diagonals of 9 cm and 14 cm that cross at right angles. What is its area?", answer: "\\(63\\ \\text{cm}^2\\)" },
        { prompt: "A rhombus has an area of 150 \\(\\text{cm}^2\\) and one diagonal of 20 cm. What is the other diagonal?", answer: "15 cm" },
        { prompt: "A rhombus has diagonals of 16 cm and 30 cm. What is its perimeter?", answer: "68 cm (each side is 17 cm)" },
        { prompt: "A square has a diagonal of 12 cm. Using its diagonals, what is its area?", answer: "\\(72\\ \\text{cm}^2\\)" },
      ],
      pyqExampleId: "af82a17a-6589-451e-905e-0a64ede8106b",
      traps: [
        {
          title: "Using only one perpendicular",
          body: "The diagonal splits the figure into two triangles, one on each side. Add both perpendiculars before multiplying; one of them alone gives only one triangle's share.",
        },
        {
          title: "Half the product of diagonals on a rectangle",
          body: "\\(\\frac{1}{2}d_1 d_2\\) needs diagonals at right angles. A rectangle that is not a square fails that test, so find its area as length times breadth.",
        },
      ],
    },
  ],
};
