import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_FA_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factorisation",
  title: "Factorisation",
  oneLineDefinition:
    "Factorising writes an expression as a product: take out a common factor, group terms, use an identity such as a² − b² = (a + b)(a − b), or split the middle term of a quadratic.",
  whyItMatters:
    "All seven questions of the chapter are on this page: five factorise with a common factor, grouping or an identity (one divides two polynomials after factorising), and two factorise a quadratic by splitting its middle term.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9fafa-identities",
      name: "Common factors, grouping and identities",
      intuition:
        "Factorising is expanding backwards. Look first for anything every term shares and take it out. If nothing is shared, look for a known shape, most often a square minus a square, or group the terms in pairs that do share something.",
      definition:
        "- **Common factor**: 6x² + 9x = 3x(2x + 3).\n" +
        "- **Difference of squares**: **a² − b² = (a + b)(a − b)**.\n" +
        "- **Perfect squares**: a² + 2ab + b² = (a + b)²; a² − 2ab + b² = (a − b)².\n" +
        "- **Grouping**: ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y).\n" +
        "- (a + b)³ = a³ + b³ + 3ab(a + b), so **(a + b)³ − a³ − b³ = 3ab(a + b)**.\n" +
        "- To **divide** polynomials, factorise both and cancel the common factors.",
      formula: {
        label: "Difference of squares",
        latex: "a^2 - b^2 = (a + b)(a - b)",
        symbols: [],
      },
      authoredExample: {
        prompt: "Factorise (9y² − 4) + (3y + 2)².",
        steps: [
          "\\(9y^2 - 4 = (3y + 2)(3y - 2)\\).",
          "Take out \\(3y + 2\\): \\((3y + 2)[(3y - 2) + (3y + 2)] = (3y + 2)(6y)\\).",
        ],
        answer: "6y(3y + 2)",
      },
      selfCheckExample: {
        prompt: "Divide 3m(m² − 9) by 3m(m + 3).",
        steps: ["\\(m^2 - 9 = (m + 3)(m - 3)\\), then cancel."],
        answer: "m − 3",
      },
      practiceSet: [
        { prompt: "Factorise 16x² − 25.", answer: "(4x + 5)(4x − 5)" },
        { prompt: "Factorise ab + a + b + 1.", answer: "(a + 1)(b + 1)" },
        { prompt: "Factorise x² + 10x + 25.", answer: "(x + 5)²" },
        { prompt: "Find 53² − 47² by factorising.", answer: "(53 + 47)(53 − 47) = 600" },
      ],
      pyqExampleId: "ad5ecbcb-e489-4350-aa86-708148e4636a",
      traps: [
        {
          title: "Writing a² − b² as (a − b)²",
          body: "x² − 9 is (x + 3)(x − 3). (x − 3)² is x² − 6x + 9, a different expression.",
        },
        {
          title: "Stopping too early",
          body: "2x³ − 8x = 2x(x² − 4) is not finished: x² − 4 factorises again, giving 2x(x + 2)(x − 2).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9fafa-quadratic",
      name: "Splitting the middle term",
      intuition:
        "To factorise ax² + bx + c, look for two numbers that multiply to a × c and add to b. They split the middle term into two pieces, and then grouping finishes the job.",
      definition:
        "- For **ax² + bx + c**, find two numbers p and q with **p × q = a × c** and **p + q = b**.\n" +
        "- Write bx as px + qx, then group in pairs and take out the common factor.\n" +
        "- **Check by expanding**: the product of the two brackets must give back all three terms.\n" +
        "- If ax² + bx + c = (rx + s)(tx + u), then **s × u = c** and **r × t = a**.",
      formula: {
        label: "Splitting the middle term",
        latex: "ax^2 + bx + c:\\quad p \\times q = ac,\\ \\ p + q = b",
        symbols: [
          { symbol: "p, q", meaning: "the two numbers that split bx" },
        ],
      },
      authoredExample: {
        prompt: "Factorise 6x² + 7x + 2.",
        steps: [
          "\\(a \\times c = 12\\); the numbers 3 and 4 multiply to 12 and add to 7.",
          "\\(6x^2 + 3x + 4x + 2 = 3x(2x + 1) + 2(2x + 1) = (3x + 2)(2x + 1)\\).",
        ],
        answer: "(3x + 2)(2x + 1)",
      },
      selfCheckExample: {
        prompt: "Factorise x² − 5x + 6.",
        steps: ["Two numbers multiplying to 6 and adding to −5: −2 and −3."],
        answer: "(x − 2)(x − 3)",
      },
      practiceSet: [
        { prompt: "Factorise x² + 7x + 12.", answer: "(x + 3)(x + 4)" },
        { prompt: "Factorise 2x² + 5x − 3.", answer: "ac = −6: 6 and −1, giving (2x − 1)(x + 3)" },
        { prompt: "Factorise 3x² − 10x + 8.", answer: "ac = 24: −4 and −6, giving (3x − 4)(x − 2)" },
        { prompt: "If x² + 2x − 15 = (x + 5)(x + k), find k.", answer: "5k = −15, so k = −3" },
      ],
      pyqExampleId: "d8946d15-7528-464b-aff0-3554e2fca8cf",
      traps: [
        {
          title: "Looking for numbers that multiply to c alone",
          body: "When a is not 1, the two numbers must multiply to a × c. For 2x² + 7x + 3 that is 6 (1 and 6), not 3.",
        },
        {
          title: "Not checking the signs",
          body: "x² − x − 12 is (x − 4)(x + 3), not (x + 4)(x − 3): expand to see the middle term is −x.",
        },
      ],
    },
  ],
};
