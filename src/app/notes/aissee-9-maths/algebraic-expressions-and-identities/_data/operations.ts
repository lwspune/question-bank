import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_AE_OPERATIONS_NOTE: SubtopicNote = {
  subtopicName: "Operations on Expressions",
  title: "Operations on Expressions",
  oneLineDefinition:
    "Expressions are added and subtracted by combining like terms, and multiplied by multiplying every term of one bracket by every term of the other.",
  whyItMatters:
    "Eight of the chapter's 19 questions are here. Three add or subtract expressions (one asks what must be added, one checks two statements), four multiply them, mostly as an area (a rectangle, a triangle, a wall with a door and a window cut out, apples in boxes), and one puts a given value into a sum of fractions and simplifies it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9aeop-addsub",
      name: "Adding and subtracting expressions",
      intuition:
        "3 apples and 5 apples make 8 apples, but 3 apples and 5 oranges stay as they are. Terms work the same way: 3x and 5x add to 8x, while 3x and 5y cannot be joined.",
      definition:
        "- **Like terms** have the same letters with the same powers: 3ab and −7ba are like terms; 3a and 3a² are not.\n" +
        "- Only like terms can be added or subtracted. Add their number parts and keep the letters.\n" +
        "- To **subtract** an expression, change the sign of **every** term in it, then add.\n" +
        "- **\"Subtract P from Q\"** means Q − P. **\"What must be added to P to get Q?\"** also means Q − P.\n" +
        "- A number outside a bracket multiplies every term inside: c(a − b) = ca − cb.",
      formula: {
        label: "Order of subtraction",
        latex: "\\text{subtract } P \\text{ from } Q: \\ Q - P \\qquad \\text{added to } P \\text{ to give } Q: \\ Q - P",
        symbols: [
          { symbol: "P, Q", meaning: "two expressions" },
        ],
      },
      authoredExample: {
        prompt: "Subtract \\(2a - 5b + 3c\\) from the sum of \\(4a + b - c\\) and \\(a - 2b + 6c\\).",
        steps: [
          "Sum: \\((4a + b - c) + (a - 2b + 6c) = 5a - b + 5c\\).",
          "Change every sign of \\(2a - 5b + 3c\\) and add: \\(5a - b + 5c - 2a + 5b - 3c\\).",
          "Collect like terms: \\(3a + 4b + 2c\\).",
        ],
        answer: "\\(3a + 4b + 2c\\)",
      },
      selfCheckExample: {
        prompt: "What must be added to \\(3x^2 - 2x + 5\\) to get \\(5x^2 + x - 1\\)?",
        steps: ["\\((5x^2 + x - 1) - (3x^2 - 2x + 5)\\)."],
        answer: "\\(2x^2 + 3x - 6\\)",
      },
      practiceSet: [
        { prompt: "Add \\(7p - 3q\\) and \\(-2p + 8q\\).", answer: "\\(5p + 5q\\)" },
        { prompt: "Subtract \\(4m - n\\) from \\(9m + 2n\\).", answer: "\\(5m + 3n\\)" },
        { prompt: "Simplify \\(2x(x - 3) - x(x - 5)\\).", answer: "\\(2x^2 - 6x - x^2 + 5x = x^2 - x\\)" },
        { prompt: "Which of these are like terms: \\(5xy\\), \\(5x\\), \\(-2yx\\), \\(3y\\)?", answer: "\\(5xy\\) and \\(-2yx\\)" },
      ],
      pyqExampleId: "5ce8c2b4-0b7c-48f5-b100-69c9f52ef9ca",
      traps: [
        {
          title: "Changing only the first sign",
          body: "Subtracting 5x − 2y means adding −5x + 2y. Every term inside the bracket changes sign, not just the first.",
        },
        {
          title: "Subtracting the wrong way round",
          body: "\"Subtract P from Q\" is Q − P. Working out P − Q gives the answer with every sign flipped.",
        },
        {
          title: "Joining unlike terms",
          body: "2a + 3b stays 2a + 3b. It is not 5ab, because a and b are different letters.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9aeop-multiply",
      name: "Multiplying expressions and areas",
      intuition:
        "Draw a rectangle (a + b) long and (c + d) wide and cut it into four smaller rectangles. Their areas are ac, ad, bc and bd, and together they make the whole. That is exactly how two brackets multiply.",
      definition:
        "- **Monomials**: multiply the numbers and add the powers of each letter: 3x² × 4x³ = 12x⁵.\n" +
        "- **Brackets**: multiply every term of the first by every term of the second, then collect like terms.\n" +
        "- Fractions multiply top by top and bottom by bottom: ⅔ × ⅙ = 2⁄18 = ⅑.\n" +
        "- **Areas with letters**: rectangle = length × breadth, triangle = ½ × base × height, area left = whole area minus the areas cut out.",
      formula: {
        label: "Two brackets",
        latex: "(a + b)(c + d) = ac + ad + bc + bd \\qquad x^m \\times x^n = x^{m+n}",
        symbols: [
          { symbol: "a, b, c, d", meaning: "the terms of the two brackets" },
          { symbol: "m, n", meaning: "powers of the same letter x" },
        ],
      },
      authoredExample: {
        prompt: "A rectangle has length \\((3x + 2)\\) and breadth \\((2x - 5)\\). Find its area.",
        steps: [
          "Area \\(= (3x + 2)(2x - 5)\\).",
          "\\(= 6x^2 - 15x + 4x - 10\\).",
          "\\(= 6x^2 - 11x - 10\\).",
        ],
        answer: "\\(6x^2 - 11x - 10\\)",
      },
      selfCheckExample: {
        prompt: "Multiply \\(\\left(\\frac{1}{2}x^2 + 4\\right)\\) by \\((2x^2 - 6)\\).",
        steps: ["\\(x^4 - 3x^2 + 8x^2 - 24\\)."],
        answer: "\\(x^4 + 5x^2 - 24\\)",
      },
      practiceSet: [
        { prompt: "Find \\(5a^2b \\times (-3ab^3)\\).", answer: "\\(-15a^3b^4\\)" },
        { prompt: "Expand \\((x + 4)(x - 7)\\).", answer: "\\(x^2 - 3x - 28\\)" },
        { prompt: "A floor is \\((4y + 1)\\) m long and \\(3y\\) m wide. A square rug of side \\(y\\) m lies on it. Find the area of floor not covered.", answer: "\\(12y^2 + 3y - y^2 = 11y^2 + 3y\\) m²" },
        { prompt: "Find the area of a triangle with base \\(2a\\) and height \\((3a + 4)\\).", answer: "\\(\\frac{1}{2} \\times 2a(3a + 4) = 3a^2 + 4a\\)" },
      ],
      pyqExampleId: "b0d8b8cf-b4a9-4e97-ae5a-3e8eccaaf5e9",
      traps: [
        {
          title: "Missing the cross terms",
          body: "(x + 3)(x + 5) is x² + 8x + 15, not x² + 15. Each term of one bracket meets each term of the other.",
        },
        {
          title: "Multiplying the powers",
          body: "x² × x³ = x⁵. The powers of the same letter are added, not multiplied.",
        },
        {
          title: "Halving twice in a triangle",
          body: "In ½ × base × height, halve once. Halving both the base and the height makes the area a quarter, not a half.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9aeop-substitute",
      name: "Putting in a value and simplifying fractions",
      intuition:
        "When one letter is given in terms of others, put it in and tidy up one fraction at a time. Expressions that look tangled often collapse to a plain number.",
      definition:
        "- Replace the letter by what it equals, **inside brackets**.\n" +
        "- A fraction does not change when its top and bottom are multiplied or divided by the same non-zero quantity.\n" +
        "- So (p + q) ÷ (p − q) can be written as (p⁄q + 1) ÷ (p⁄q − 1): find the ratio p⁄q first.\n" +
        "- **b − a = −(a − b).** Use it to give two fractions the same bottom before adding them.",
      formula: {
        label: "Two tools",
        latex: "\\frac{p + q}{p - q} = \\frac{\\frac{p}{q} + 1}{\\frac{p}{q} - 1} \\qquad b - a = -(a - b)",
        symbols: [
          { symbol: "p, q", meaning: "any two quantities, q not zero and p not equal to q" },
        ],
      },
      authoredExample: {
        prompt: "If \\(x = 3y\\), find the value of \\(\\frac{x + y}{x - y} + \\frac{x - y}{x + y}\\).",
        steps: [
          "\\(x + y = 4y\\) and \\(x - y = 2y\\).",
          "So the sum is \\(\\frac{4y}{2y} + \\frac{2y}{4y} = 2 + \\frac{1}{2}\\).",
        ],
        answer: "\\(\\frac{5}{2}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(a = 2b\\), find the value of \\(\\frac{a + b}{a - b}\\).",
        steps: ["\\(\\frac{3b}{b}\\)."],
        answer: "3",
      },
      practiceSet: [
        { prompt: "If \\(p = 5q\\), find the value of \\(\\frac{p - q}{p + q}\\).", answer: "\\(\\frac{4q}{6q} = \\frac{2}{3}\\)" },
        { prompt: "Simplify \\(\\frac{3}{a - b} + \\frac{3}{b - a}\\).", answer: "\\(\\frac{3}{a - b} - \\frac{3}{a - b} = 0\\)" },
        { prompt: "If \\(x = 2y\\), find the value of \\(\\frac{x^2 + y^2}{xy}\\).", answer: "\\(\\frac{5y^2}{2y^2} = \\frac{5}{2}\\)" },
        { prompt: "If \\(\\frac{m}{n} = 4\\), find the value of \\(\\frac{m + n}{m - n}\\).", answer: "\\(\\frac{4 + 1}{4 - 1} = \\frac{5}{3}\\)" },
      ],
      pyqExampleId: "ac7f6e2e-f8ff-4be5-a809-85e9542c6b37",
      traps: [
        {
          title: "Losing the sign when flipping a bracket",
          body: "1 ÷ (b − a) is −1 ÷ (a − b). Forgetting the minus turns a difference into a sum.",
        },
        {
          title: "Cancelling across a plus sign",
          body: "In (x + 2) ÷ x you cannot cancel the x's. Only a factor of the whole top and the whole bottom cancels.",
        },
      ],
    },
  ],
};
