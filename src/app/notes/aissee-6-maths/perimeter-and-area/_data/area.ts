import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_PA_AREA_NOTE: SubtopicNote = {
  subtopicName: "Area",
  title: "Area",
  oneLineDefinition:
    "Area is the space a shape covers, in square units: length × breadth for a rectangle, side × side for a square, half of base × height for a triangle, and π × radius × radius for a circle.",
  whyItMatters:
    "Nine of the 17 questions are on this page, three EASY and six MODERATE. Four use the area of a rectangle, a square or a triangle (one counts the tiles on a path), four find the area of a shape with parts cut out or joined on, and one finds a diameter from the area of a circle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6paar-rect",
      name: "Rectangles, squares, triangles and tiles",
      intuition:
        "A rectangle 4 cm long and 3 cm wide can be filled with 3 rows of 4 one-centimetre squares: 12 squares. That count is its area, 12 square cm. A triangle with the same base and height covers exactly half of that rectangle.",
      definition:
        "- **Rectangle: area = length × breadth.** **Square: area = side × side.**\n" +
        "- **Triangle: area = ½ × base × height.**\n" +
        "- Working back: **length = area ÷ breadth**. If a square and a rectangle have equal areas, find the square's area first.\n" +
        "- **Number of tiles = area of the floor ÷ area of one tile**, or tiles along × tiles across. Put both in the **same unit** first: 1 m = 100 cm.\n" +
        "- Area is in **square units**: sq cm, sq m.",
      formula: {
        label: "Areas",
        latex: "A_{\\text{rect}} = l \\times b \\qquad A_{\\text{sq}} = a^2 \\qquad A_{\\triangle} = \\frac{1}{2} \\times b \\times h",
        symbols: [
          { symbol: "l, b", meaning: "length and breadth (for the triangle, b is its base)" },
          { symbol: "a", meaning: "the side of the square" },
          { symbol: "h", meaning: "the height of the triangle" },
        ],
      },
      authoredExample: {
        prompt: "A floor 6 m long and 4 m wide is covered with square tiles of side 50 cm. How many tiles are needed?",
        steps: [
          "Same unit: the floor is 600 cm by 400 cm.",
          "Tiles along: \\(600 \\div 50 = 12\\). Tiles across: \\(400 \\div 50 = 8\\).",
          "Tiles needed \\(= 12 \\times 8 = 96\\).",
        ],
        answer: "96 tiles",
      },
      selfCheckExample: {
        prompt: "Find the area of a triangle with base 10 cm and height 7 cm.",
        steps: ["½ × 10 × 7."],
        answer: "35 sq cm",
      },
      practiceSet: [
        { prompt: "Find the area of a rectangle 14 cm long and 9 cm wide.", answer: "126 sq cm" },
        { prompt: "A rectangle has an area of 96 sq cm and a length of 12 cm. Find its breadth.", answer: "8 cm" },
        { prompt: "A square and a rectangle have the same area. The side of the square is 12 cm and the length of the rectangle is 16 cm. Find the breadth of the rectangle.", answer: "144 ÷ 16 = 9 cm" },
        { prompt: "How many square tiles of side 20 cm are needed to cover a path 4 m long and 1 m wide?", answer: "20 × 5 = 100" },
      ],
      pyqExampleId: "b03cd895-ad8a-46cf-8a04-f62f93a9ca78",
      traps: [
        {
          title: "Mixing metres and centimetres",
          body: "A path 60 m long has 6000 cm of length. Dividing 60 by a 25 cm tile gives nonsense; change to the same unit first.",
        },
        {
          title: "Forgetting the half for a triangle",
          body: "The area of a triangle is half of base × height. Base 12 cm and height 24 cm give 144 sq cm, not 288 sq cm.",
        },
        {
          title: "Confusing area and perimeter",
          body: "Area counts the squares inside (length × breadth); perimeter measures the edge (2 × (length + breadth)). Read which one is asked.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6paar-composite",
      name: "Cut-out, shaded and cross shapes",
      intuition:
        "A strange shape is just ordinary shapes stuck together, or a big shape with holes. Break it into rectangles you can work out, then add the pieces that are there and take away the pieces that are missing.",
      definition:
        "- **Shaded area = area of the big shape − area of every white part.**\n" +
        "- **Joined shapes**: split the figure into rectangles that **do not overlap**, find each area and add.\n" +
        "- A **plus-shaped cross** is a centre square and four arms; count the centre square only once.\n" +
        "- **Cutting a square from a corner** makes the area smaller, but the perimeter stays the same: two edges are removed and two edges of the same length take their place.",
      formula: {
        label: "Shaded area",
        latex: "A_{\\text{shaded}} = A_{\\text{whole}} - A_{\\text{white parts}}",
        symbols: [
          { symbol: "A whole", meaning: "the area of the outer shape" },
          { symbol: "A white parts", meaning: "the total area of every part left unshaded or cut out" },
        ],
      },
      authoredExample: {
        prompt: "From a rectangular card 15 cm by 10 cm, a square of side 3 cm is cut from each corner. Find the area and the perimeter of the card left.",
        steps: [
          "Card: \\(15 \\times 10 = 150\\) sq cm. Four squares: \\(4 \\times 3 \\times 3 = 36\\) sq cm.",
          "Area left: \\(150 - 36 = 114\\) sq cm.",
          "Each cut takes away two 3 cm edges and adds two new 3 cm edges, so the perimeter stays \\(2 \\times (15 + 10) = 50\\) cm.",
        ],
        answer: "114 sq cm and 50 cm",
      },
      selfCheckExample: {
        prompt: "A rectangle 12 cm by 8 cm has a white square of side 5 cm inside it, and the rest is shaded. Find the shaded area.",
        steps: ["96 sq cm − 25 sq cm."],
        answer: "71 sq cm",
      },
      practiceSet: [
        { prompt: "A plus-shaped figure is made of 5 equal squares, each of side 3 cm. Find its area.", answer: "5 × 9 = 45 sq cm" },
        { prompt: "An L shape is made by joining a rectangle 6 cm by 2 cm and a rectangle 4 cm by 2 cm, without overlapping. Find its area.", answer: "12 + 8 = 20 sq cm" },
        { prompt: "A rectangular garden 20 m by 15 m has a square pond of side 5 m in it. Find the area of the garden without the pond.", answer: "300 − 25 = 275 sq m" },
        { prompt: "A square sheet of side 10 cm has a square of side 2 cm cut from each corner. Find the area left.", answer: "100 − 16 = 84 sq cm" },
      ],
      pyqExampleId: "9c963ab9-82a0-4f64-a7d2-e6d02340d356",
      traps: [
        {
          title: "Thinking a corner cut changes the perimeter",
          body: "Cutting a square out of a corner removes two edges and adds two equal edges. The area goes down; the perimeter does not change.",
        },
        {
          title: "Taking away only one white part",
          body: "When a shaded rectangle has two white shapes inside, subtract both of them from the big rectangle.",
        },
        {
          title: "Counting the overlap twice",
          body: "If you split a cross into a long strip and two short arms, the centre is inside the strip only. Adding two full strips counts the centre square twice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6paar-circle",
      name: "Area of a circle",
      intuition:
        "A circle's area grows with the square of its radius: double the radius and the area becomes four times as big. The number π (about 22/7) turns radius × radius into the area.",
      definition:
        "- **Area of a circle = π × r × r**, where r is the radius. Use **π = 22/7** when the question says so.\n" +
        "- **Diameter = 2 × radius.** If you are given the diameter, halve it first.\n" +
        "- Working back from the area: **r × r = area ÷ π**, then find the number that multiplied by itself gives that (196 = 14 × 14).\n" +
        "- Read whether the question wants the **radius or the diameter**.",
      formula: {
        label: "Area of a circle",
        latex: "A = \\pi r^2 \\qquad \\left(\\pi = \\frac{22}{7}\\right)",
        symbols: [
          { symbol: "r", meaning: "the radius of the circle" },
          { symbol: "π", meaning: "a fixed number, taken as 22/7" },
        ],
      },
      authoredExample: {
        prompt: "Find the area of a circle of radius 21 cm. \\(\\left(\\pi = \\frac{22}{7}\\right)\\)",
        steps: [
          "\\(A = \\frac{22}{7} \\times 21 \\times 21\\).",
          "\\(21 \\div 7 = 3\\), so \\(A = 22 \\times 3 \\times 21 = 1386\\) sq cm.",
        ],
        answer: "1386 sq cm",
      },
      selfCheckExample: {
        prompt: "The area of a circle is 154 sq cm. Find its radius. (π = 22/7)",
        steps: ["r × r = 154 × 7 ÷ 22 = 49, and 7 × 7 = 49."],
        answer: "7 cm",
      },
      practiceSet: [
        { prompt: "Find the area of a circle of radius 10.5 cm. (π = 22/7)", answer: "346.5 sq cm" },
        { prompt: "The area of a circle is 38.5 sq cm. Find its radius. (π = 22/7)", answer: "r × r = 12.25, so r = 3.5 cm" },
        { prompt: "Find the area of a circle of diameter 70 cm. (π = 22/7)", answer: "r = 35 cm, so 3850 sq cm" },
        { prompt: "The area of a circle is 2464 sq cm. Find its diameter. (π = 22/7)", answer: "r × r = 784, r = 28 cm, so the diameter is 56 cm" },
      ],
      pyqExampleId: "7293c7c3-6858-4173-922f-701a0ff856f7",
      traps: [
        {
          title: "Using the diameter as the radius",
          body: "For a circle of diameter 70 cm the radius is 35 cm. Putting 70 into π × r × r gives four times the real area.",
        },
        {
          title: "Giving the radius when the diameter is asked",
          body: "Working back from the area gives the radius first. If the question asks for the diameter, double it.",
        },
        {
          title: "Reading r² as 2 × r",
          body: "r² means r × r. For r = 7 it is 49, not 14.",
        },
      ],
    },
  ],
};
