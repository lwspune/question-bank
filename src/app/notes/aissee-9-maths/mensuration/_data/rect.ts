import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_ME_RECT_NOTE: SubtopicNote = {
  subtopicName: "Rectangles and Squares",
  title: "Rectangles and Squares",
  oneLineDefinition:
    "A rectangle's area is length times breadth and its perimeter is twice the sum of length and breadth; a square is a rectangle whose four sides are equal.",
  whyItMatters:
    "Seven of the chapter's 39 questions are on rectangles and squares. Four find a side, an area or both sides (a chess board from its perimeter, a plot from its tiling cost, a square from its diagonal, a rectangle whose sides change by a percentage), and three compare a square and a rectangle with the same perimeter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9mere-measure",
      name: "Area and perimeter of rectangles and squares",
      intuition:
        "A rectangle 6 cm long and 4 cm wide holds 4 rows of 6 unit squares, so its area is 24 cm². Walk once around it and you cover 6 + 4 + 6 + 4 = 20 cm, its perimeter. Area counts the squares inside; perimeter measures the boundary.",
      definition:
        "- **Rectangle**: area = l × b, perimeter = 2(l + b). So **half the perimeter is l + b**.\n" +
        "- **Square of side a**: area = a², perimeter = 4a.\n" +
        "- **Square from its diagonal d**: the diagonal is a√2, so the area is **d² ÷ 2**.\n" +
        "- **Cost**: tiling, flooring or turfing is paid per square metre, so cost = area × rate. Fencing is paid per metre, so cost = perimeter × rate.\n" +
        "- If the sides change by percentages and the **perimeter stays the same**, then new length + new breadth = old length + old breadth.",
      formula: {
        label: "Rectangle and square",
        latex: "A = l \\times b \\qquad P = 2(l + b) \\qquad \\text{square: } A = a^2 = \\frac{d^2}{2},\\ P = 4a",
        symbols: [
          { symbol: "l, b", meaning: "length and breadth of the rectangle" },
          { symbol: "a", meaning: "side of the square" },
          { symbol: "d", meaning: "diagonal of the square" },
        ],
      },
      authoredExample: {
        prompt: "A rectangular garden is 25 m long and 16 m wide. Find the cost of fencing it at ₹ 12 per metre and the cost of turfing it at ₹ 5 per m².",
        steps: [
          "Fencing goes round the boundary: perimeter \\(= 2(25 + 16) = 82\\) m, cost \\(= 82 \\times 12\\) = ₹ 984.",
          "Turfing covers the inside: area \\(= 25 \\times 16 = 400\\ \\text{m}^2\\), cost \\(= 400 \\times 5\\) = ₹ 2000.",
        ],
        answer: "Fencing ₹ 984, turfing ₹ 2000",
      },
      selfCheckExample: {
        prompt: "The diagonal of a square is 12 cm. Find the area of the square.",
        steps: ["Area \\(= \\frac{d^2}{2} = \\frac{144}{2}\\)."],
        answer: "72 cm²",
      },
      practiceSet: [
        { prompt: "A rectangle is 15 cm long and 8 cm wide. Find its area and its perimeter.", answer: "120 cm² and 46 cm" },
        { prompt: "A square field has a perimeter of 64 m. Find its area.", answer: "Side 16 m, area 256 m²" },
        { prompt: "The side of a square is 30 cm less than its perimeter. Find the side.", answer: "4a − a = 30, so a = 10 cm" },
        {
          prompt: "A rectangle has a perimeter of 100 cm. Its length is increased by 20% and its breadth decreased by 30%, and the perimeter stays the same. Find the original length and breadth.",
          answer: "l + b = 50 and 1.2l + 0.7b = 50, so 0.5l = 15: l = 30 cm, b = 20 cm",
        },
      ],
      pyqExampleId: "41ff7564-3afc-4cee-b105-6b0863b91a84",
      traps: [
        {
          title: "Taking the whole perimeter as l + b",
          body: "A perimeter of 90 m means l + b = 45 m. The perimeter counts each side twice, so halve it first.",
        },
        {
          title: "Squaring the diagonal and stopping",
          body: "A square with diagonal 10 cm has area 100 ÷ 2 = 50 cm², not 100 cm². The diagonal is longer than the side.",
        },
        {
          title: "Using the area for a fencing cost",
          body: "Fencing is priced per metre of boundary, so it uses the perimeter. Tiling and flooring are priced per square metre, so they use the area.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9mere-same",
      name: "A square and a rectangle with the same perimeter",
      intuition:
        "Take a loop of string 40 cm long. Shape it into a square and each side is 10 cm, enclosing 100 cm². Pull it into a long thin rectangle, 18 cm by 2 cm, and it encloses only 36 cm². Same boundary, very different areas: the square always encloses the most.",
      definition:
        "- Find the common perimeter from the shape you know completely.\n" +
        "- The square's side is **perimeter ÷ 4**. The rectangle's **l + b = perimeter ÷ 2**, which gives its missing side.\n" +
        "- Of all rectangles with the same perimeter, the **square has the largest area**.\n" +
        "- If a square has side a, a rectangle with the same perimeter is (a + x) by (a − x), and its area is a² − x². So **the difference in their areas is x²**.",
      formula: {
        label: "Same perimeter",
        latex: "\\text{side} = \\frac{P}{4} \\qquad l + b = \\frac{P}{2} \\qquad a^2 - (a + x)(a - x) = x^2",
        symbols: [
          { symbol: "P", meaning: "the perimeter both shapes share" },
          { symbol: "a", meaning: "side of the square" },
          { symbol: "x", meaning: "how far the rectangle's length is above a" },
        ],
      },
      authoredExample: {
        prompt: "A square and a rectangle each have a perimeter of 56 cm. The rectangle is 20 cm long. Find the difference between their areas.",
        steps: [
          "Square: side \\(= 56 \\div 4 = 14\\) cm, area \\(= 196\\ \\text{cm}^2\\).",
          "Rectangle: \\(l + b = 28\\), so \\(b = 8\\) cm and the area is \\(20 \\times 8 = 160\\ \\text{cm}^2\\).",
          "Difference \\(= 196 - 160 = 36\\ \\text{cm}^2\\). Check: the length is \\(14 + 6\\), and \\(6^2 = 36\\).",
        ],
        answer: "36 cm²",
      },
      selfCheckExample: {
        prompt: "A rectangle 25 cm by 9 cm has the same perimeter as a square. Find the area of the square.",
        steps: ["Perimeter \\(= 2(25 + 9) = 68\\) cm, so the side is 17 cm and the area is \\(17^2\\)."],
        answer: "289 cm²",
      },
      practiceSet: [
        { prompt: "A square has side 15 m. A rectangle with the same perimeter is 21 m long. Find its breadth.", answer: "Perimeter 60 m, l + b = 30, breadth 9 m" },
        { prompt: "A square and a rectangle both have a perimeter of 32 cm. The rectangle is 11 cm long. Find the difference between their areas.", answer: "64 − 55 = 9 cm²" },
        { prompt: "A wire 36 cm long is bent into a square. Find the area it encloses.", answer: "Side 9 cm, area 81 cm²" },
        { prompt: "Which has the larger area: a square with perimeter 40 cm, or a rectangle 12 cm by 8 cm?", answer: "The square: 100 cm² against 96 cm²" },
      ],
      pyqExampleId: "90c3e0ea-a376-4de3-ae6b-5d095c425f0f",
      traps: [
        {
          title: "Dividing the perimeter by 2 for the square's side",
          body: "A square has four equal sides, so its side is the perimeter ÷ 4. Perimeter ÷ 2 is the rectangle's length plus breadth.",
        },
        {
          title: "Giving the rectangle the bigger area",
          body: "A rectangle never encloses more than the square with the same perimeter. If a square of area 64 and such a rectangle differ by 4, the rectangle's area is 60, not 68.",
        },
      ],
    },
  ],
};
