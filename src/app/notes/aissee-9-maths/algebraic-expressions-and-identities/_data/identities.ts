import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_AE_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Standard Identities",
  title: "Standard Identities",
  oneLineDefinition:
    "An identity is an equality that is true for every value of its letters, such as (a + b)² = a² + 2ab + b², and it lets you find a value without finding the letters themselves.",
  whyItMatters:
    "Eleven of the chapter's 19 questions use an identity. Five square a sum or difference (a surd squared, (3a + 4b)², a + b + c with ab + bc + ca, a⁄b + b⁄a = 2, and a³ + b³ + c³ − 3abc), three use a² − b² (a quotient of squares of numbers, two squared brackets, a chain of products), and three work with x and 1⁄x.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9aeid-square",
      name: "Squares of sums and differences",
      intuition:
        "A square of side (a + b) cuts into a square a², a square b² and two rectangles ab. So (a + b)² is a² + b² plus 2ab, never just a² + b². Knowing a + b and ab is enough to find a² + b² without finding a or b.",
      definition:
        "- **(a + b)² = a² + 2ab + b²** and **(a − b)² = a² − 2ab + b²**.\n" +
        "- So **a² + b² = (a + b)² − 2ab = (a − b)² + 2ab**.\n" +
        "- **(x + a)(x + b) = x² + (a + b)x + ab**.\n" +
        "- **(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)**.\n" +
        "- **a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)**.\n" +
        "- If **(a − b)² = 0**, then a = b.",
      formula: {
        label: "Square identities",
        latex: "(a \\pm b)^2 = a^2 \\pm 2ab + b^2 \\qquad (a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca) \\qquad a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)",
        symbols: [
          { symbol: "a, b, c", meaning: "any numbers or expressions" },
        ],
      },
      authoredExample: {
        prompt: "If \\(x - y = 5\\) and \\(xy = 14\\), find \\(x^2 + y^2\\).",
        steps: [
          "\\((x - y)^2 = x^2 + y^2 - 2xy\\), so \\(x^2 + y^2 = (x - y)^2 + 2xy\\).",
          "\\(= 25 + 28 = 53\\).",
        ],
        answer: "53",
      },
      selfCheckExample: {
        prompt: "If \\(a + b + c = 7\\) and \\(ab + bc + ca = 12\\), find \\(a^2 + b^2 + c^2\\).",
        steps: ["\\(7^2 - 2 \\times 12\\)."],
        answer: "25",
      },
      practiceSet: [
        { prompt: "Expand \\((2m + 5)^2\\).", answer: "\\(4m^2 + 20m + 25\\)" },
        { prompt: "Find \\(103^2\\) using \\((a + b)^2\\).", answer: "\\(10000 + 600 + 9 = 10609\\)" },
        { prompt: "Find \\((\\sqrt{3} + 1)^2\\).", answer: "\\(3 + 2\\sqrt{3} + 1 = 4 + 2\\sqrt{3}\\)" },
        { prompt: "If \\(a + b + c = 6\\) and \\(a^2 + b^2 + c^2 = 14\\), find \\(ab + bc + ca\\).", answer: "\\(36 - 14 = 22 = 2(ab + bc + ca)\\), so 11" },
      ],
      pyqExampleId: "ce441095-074e-4e5d-8547-7791acb46cea",
      traps: [
        {
          title: "Squaring term by term",
          body: "(a + b)² is a² + 2ab + b², not a² + b². For example (3 + 4)² is 49, while 3² + 4² is only 25.",
        },
        {
          title: "Dropping the 2 in the middle term",
          body: "The middle term of (2a + 5b)² is 2 × 2a × 5b = 20ab, not 10ab.",
        },
        {
          title: "Forgetting to halve at the end",
          body: "(a + b + c)² − (a² + b² + c²) gives 2(ab + bc + ca). Halve it to get ab + bc + ca.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9aeid-diff",
      name: "Difference of two squares",
      intuition:
        "Cut a small square b² out of the corner of a big square a², and the L-shaped piece left can be rearranged into a rectangle (a + b) long and (a − b) wide. That turns a hard subtraction of squares into one easy multiplication.",
      definition:
        "- **a² − b² = (a + b)(a − b)**, for numbers and for expressions.\n" +
        "- **With numbers**: 52² − 48² = 100 × 4 = 400, with no squaring at all.\n" +
        "- **With expressions**: for p² − q², work out p + q and p − q first, then multiply.\n" +
        "- **A chain**: (a + 1⁄a)(a − 1⁄a) = a² − 1⁄a². Multiplying by (a² + 1⁄a²) then gives a⁴ − 1⁄a⁴, and each further bracket doubles the power again.",
      formula: {
        label: "Difference of squares",
        latex: "a^2 - b^2 = (a + b)(a - b)",
        symbols: [
          { symbol: "a, b", meaning: "any numbers or expressions" },
        ],
      },
      authoredExample: {
        prompt: "Find the value of \\(\\frac{68^2 - 32^2}{59^2 - 41^2}\\).",
        steps: [
          "Top: \\((68 + 32)(68 - 32) = 100 \\times 36\\).",
          "Bottom: \\((59 + 41)(59 - 41) = 100 \\times 18\\).",
          "Value \\(= \\frac{36}{18} = 2\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Simplify \\((3x + 2y)^2 - (3x - 2y)^2\\).",
        steps: ["Sum of the brackets \\(6x\\), difference \\(4y\\): \\(6x \\times 4y\\)."],
        answer: "\\(24xy\\)",
      },
      practiceSet: [
        { prompt: "Find \\(75^2 - 25^2\\).", answer: "\\(100 \\times 50 = 5000\\)" },
        { prompt: "Find \\(9.8 \\times 10.2\\) using \\(a^2 - b^2\\).", answer: "\\((10 - 0.2)(10 + 0.2) = 100 - 0.04 = 99.96\\)" },
        { prompt: "Simplify \\(\\left(x + \\frac{1}{x}\\right)\\left(x - \\frac{1}{x}\\right)\\).", answer: "\\(x^2 - \\frac{1}{x^2}\\)" },
        { prompt: "Simplify \\((a + 2b)^2 - (a - 2b)^2\\).", answer: "\\(2a \\times 4b = 8ab\\)" },
      ],
      pyqExampleId: "5f157926-1fcf-441f-b342-bbcd072ac28d",
      traps: [
        {
          title: "Confusing a² − b² with (a − b)²",
          body: "a² − b² = (a + b)(a − b), but (a − b)² = a² − 2ab + b². They are different expressions.",
        },
        {
          title: "Losing a minus sign",
          body: "In p² − q², p − q may come out negative. Keep its sign: (x)² − (x + 1)² = (−1)(2x + 1) = −2x − 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9aeid-recip",
      name: "x and 1/x",
      intuition:
        "When a number and its reciprocal are multiplied, the answer is 1. So in (x + 1⁄x)², the middle term 2 × x × 1⁄x is just 2, and the square of x + 1⁄x is x² + 1⁄x² plus 2. That one fact unlocks every question of this kind.",
      definition:
        "- **(x + 1⁄x)² = x² + 1⁄x² + 2** and **(x − 1⁄x)² = x² + 1⁄x² − 2**.\n" +
        "- So **x² + 1⁄x² = (x + 1⁄x)² − 2 = (x − 1⁄x)² + 2**.\n" +
        "- Square again: **x⁴ + 1⁄x⁴ = (x² + 1⁄x²)² − 2**.\n" +
        "- **x³ + 1⁄x³ = (x + 1⁄x)³ − 3(x + 1⁄x)**.\n" +
        "- A square root gives two signs; use what the question says (if x > 1, then x − 1⁄x is positive).\n" +
        "- If x = 2 + √3, then 1⁄x = 2 − √3, because (2 + √3)(2 − √3) = 4 − 3 = 1.",
      formula: {
        label: "x and its reciprocal",
        latex: "x^2 + \\frac{1}{x^2} = \\left(x + \\frac{1}{x}\\right)^2 - 2 = \\left(x - \\frac{1}{x}\\right)^2 + 2 \\qquad x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right)",
        symbols: [
          { symbol: "x", meaning: "any non-zero number" },
        ],
      },
      authoredExample: {
        prompt: "If \\(x + \\frac{1}{x} = 6\\), find \\(x^2 + \\frac{1}{x^2}\\) and \\(x^4 + \\frac{1}{x^4}\\).",
        steps: [
          "\\(x^2 + \\frac{1}{x^2} = 6^2 - 2 = 34\\).",
          "\\(x^4 + \\frac{1}{x^4} = 34^2 - 2 = 1156 - 2 = 1154\\).",
        ],
        answer: "34 and 1154",
      },
      selfCheckExample: {
        prompt: "If \\(x + \\frac{1}{x} = 3\\), find \\(x^3 + \\frac{1}{x^3}\\).",
        steps: ["\\(3^3 - 3 \\times 3\\)."],
        answer: "18",
      },
      practiceSet: [
        { prompt: "If \\(x - \\frac{1}{x} = 4\\), find \\(x^2 + \\frac{1}{x^2}\\).", answer: "\\(16 + 2 = 18\\)" },
        { prompt: "If \\(x^2 + \\frac{1}{x^2} = 62\\) and \\(x > 0\\), find \\(x + \\frac{1}{x}\\).", answer: "\\((x + \\frac{1}{x})^2 = 64\\), so 8" },
        { prompt: "If \\(x = 3 + \\sqrt{8}\\), find \\(\\frac{1}{x}\\).", answer: "\\(3 - \\sqrt{8}\\), since \\((3 + \\sqrt{8})(3 - \\sqrt{8}) = 9 - 8 = 1\\)" },
        { prompt: "If \\(x + \\frac{1}{x} = 4\\), find \\(x^2 + \\frac{1}{x^2}\\).", answer: "\\(16 - 2 = 14\\)" },
      ],
      pyqExampleId: "b0f7390c-22e4-4e22-a758-ca272318b843",
      traps: [
        {
          title: "Using + 2 where − 2 belongs",
          body: "From x + 1⁄x, take 2 away to get x² + 1⁄x². From x − 1⁄x, add 2. If x − 1⁄x = 6, then x² + 1⁄x² = 38, not 34.",
        },
        {
          title: "Ignoring the sign of a square root",
          body: "If (x − 1⁄x)² = 16, then x − 1⁄x is 4 or −4. Use the condition in the question to choose.",
        },
      ],
    },
  ],
};
