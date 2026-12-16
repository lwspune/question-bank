import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_FA_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors and Division",
  title: "Factors and Division",
  oneLineDefinition:
    "To factorise is to write an expression as a product; the identities for squares and cubes do most of it, and dividing a polynomial is easiest once both parts are factorised.",
  whyItMatters:
    "All six questions of the chapter are on this page. Three factorise with an identity (a difference of squares, a difference of cubes, a perfect square hidden in x + 1/x), and three divide one polynomial by another (cancelling common factors, finding a quotient, finding a remainder).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9fafa-identities",
      name: "Factorising with identities",
      intuition:
        "Factorising is multiplying done backwards. If you know that (a + b)(a − b) = a² − b², then whenever you meet one square minus another, you can split it straight into two brackets. Spot the shape first, then fill in a and b.",
      definition:
        "- **Take out common factors first**: 6x² + 9x = 3x(2x + 3).\n" +
        "- **Difference of squares**: a² − b² = (a + b)(a − b). Here a or b can be a whole bracket: 4p² − (q − r)² = (2p + q − r)(2p − q + r).\n" +
        "- **Perfect squares**: a² + 2ab + b² = (a + b)² and a² − 2ab + b² = (a − b)².\n" +
        "- **Cubes**: a³ − b³ = (a − b)(a² + ab + b²) and a³ + b³ = (a + b)(a² − ab + b²).\n" +
        "- Write each term as a square or a cube first: 8 = 2³, 27x³ = (3x)³, 3√3 x³ = (√3 x)³.\n" +
        "- With x and 1/x: \\(x^2 + \\frac{1}{x^2} + 2 = \\left(x + \\frac{1}{x}\\right)^2\\), so put t for \\(x + \\frac{1}{x}\\) and factorise in t.",
      formula: {
        label: "Identities for factorising",
        latex: "a^2 - b^2 = (a + b)(a - b), \\quad a^2 \\pm 2ab + b^2 = (a \\pm b)^2, \\quad a^3 - b^3 = (a - b)(a^2 + ab + b^2), \\quad a^3 + b^3 = (a + b)(a^2 - ab + b^2)",
        symbols: [{ symbol: "a, b", meaning: "any terms, even whole brackets" }],
      },
      authoredExample: {
        prompt: "Factorise \\(25x^2 - (y - 2)^2\\).",
        steps: [
          "This is a square minus a square: \\(a = 5x\\) and \\(b = (y - 2)\\).",
          "\\(a^2 - b^2 = (a + b)(a - b) = (5x + y - 2)(5x - (y - 2))\\).",
          "Open the second bracket carefully: \\(5x - y + 2\\).",
        ],
        answer: "\\((5x + y - 2)(5x - y + 2)\\)",
      },
      selfCheckExample: {
        prompt: "Factorise \\(a^3 - 64\\).",
        steps: ["\\(64 = 4^3\\), so use \\(a^3 - b^3\\) with \\(b = 4\\)."],
        answer: "\\((a - 4)(a^2 + 4a + 16)\\)",
      },
      practiceSet: [
        { prompt: "Factorise 49 − 16t².", answer: "(7 + 4t)(7 − 4t)" },
        { prompt: "Factorise x² + 10x + 25.", answer: "(x + 5)²" },
        { prompt: "Factorise 27m³ − 1.", answer: "(3m − 1)(9m² + 3m + 1)" },
        { prompt: "Factorise y³ + 8.", answer: "(y + 2)(y² − 2y + 4)" },
      ],
      pyqExampleId: "99de768d-c3d2-4edd-90e9-4a5c4e46ecbe",
      traps: [
        {
          title: "Writing a² − b² as (a − b)²",
          body: "A difference of squares splits into two different brackets, (a + b)(a − b). (a − b)² is a² − 2ab + b², which has a middle term.",
        },
        {
          title: "Getting the middle sign of a cube wrong",
          body: "In a³ − b³ = (a − b)(a² + ab + b²) the middle term is plus. In a³ + b³ it is minus. The sign in the first bracket matches the question.",
        },
        {
          title: "Dropping the brackets when b is a bracket",
          body: "a² − (b − c)² gives (a + b − c)(a − b + c). The minus in front of the second bracket changes both signs inside it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9fafa-division",
      name: "Dividing polynomials",
      intuition:
        "Dividing 12 by 4 is easy because 12 = 4 × 3. Polynomials work the same way: factorise the top, and whatever matches the bottom cancels. What is left is the quotient. When the bottom is x − a, putting x = a into the top gives the remainder straight away.",
      definition:
        "- **Factorise, then cancel**: divide the numbers, divide the powers of x, and cancel any bracket that appears on top and bottom.\n" +
        "- **Splitting the middle term**: for x² + bx + c, find two numbers that multiply to c and add to b. x² − 2x − 15: −5 and 3 work, so it is (x − 5)(x + 3).\n" +
        "- **Long division**: divide the first term by the first term, multiply back, subtract, and repeat.\n" +
        "- **Check**: quotient × divisor + remainder = the polynomial you started with.\n" +
        "- **Remainder theorem**: when p(x) is divided by (x − a), the remainder is **p(a)**. For (x + a), put x = −a.",
      formula: {
        label: "Division and the remainder theorem",
        latex: "p(x) = (\\text{divisor}) \\times (\\text{quotient}) + \\text{remainder}, \\qquad p(x) \\div (x - a) \\text{ leaves remainder } p(a)",
        symbols: [{ symbol: "p(x)", meaning: "the polynomial being divided" }],
      },
      authoredExample: {
        prompt: "Divide \\(3x^2 + 5x - 12\\) by \\((x + 3)\\).",
        steps: [
          "First terms: \\(3x^2 \\div x = 3x\\). Then \\(3x(x + 3) = 3x^2 + 9x\\).",
          "Subtract: \\((3x^2 + 5x - 12) - (3x^2 + 9x) = -4x - 12 = -4(x + 3)\\).",
          "So \\(3x^2 + 5x - 12 = (x + 3)(3x - 4)\\): the quotient is \\(3x - 4\\) and the remainder is 0.",
        ],
        answer: "\\(3x - 4\\)",
      },
      selfCheckExample: {
        prompt: "Find the remainder when \\(x^2 + 3x - 7\\) is divided by \\((x - 1)\\).",
        steps: ["Put \\(x = 1\\): \\(1 + 3 - 7\\)."],
        answer: "−3",
      },
      practiceSet: [
        { prompt: "Divide x² − 9 by (x − 3).", answer: "x + 3" },
        { prompt: "Divide 6(x² + 7x + 10) by 3(x + 2).", answer: "6(x + 2)(x + 5) ÷ 3(x + 2) = 2(x + 5)" },
        { prompt: "Find the remainder when 2x² + x + 1 is divided by (x + 1).", answer: "Put x = −1: 2 − 1 + 1 = 2" },
        { prompt: "Divide 15x³y by 5xy.", answer: "3x²" },
      ],
      pyqExampleId: "60bffd78-b362-4d25-afe2-359af646cdbd",
      traps: [
        {
          title: "Putting the wrong sign into the remainder theorem",
          body: "For a divisor (x − 2) put x = 2; for (x + 2) put x = −2. The value of x is the one that makes the divisor zero.",
        },
        {
          title: "Cancelling terms instead of factors",
          body: "You may cancel a bracket that multiplies the whole top, never a single term inside a sum. Factorise the top first.",
        },
        {
          title: "Losing a sign while subtracting",
          body: "In long division subtract the whole product: (5x − 12) − (9x) is −4x − 12. Write the subtraction in brackets.",
        },
      ],
    },
  ],
};
