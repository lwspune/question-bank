import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_AE_EXPRESSIONS_NOTE: SubtopicNote = {
  subtopicName: "Expressions and Identities",
  title: "Expressions and Identities",
  oneLineDefinition:
    "An algebraic expression is built from terms of numbers and letters; like terms add, a word problem becomes an expression, and the standard identities expand or shorten products in one step.",
  whyItMatters:
    "All eight questions of the chapter are on this page: five build or read an expression (ages, a two-digit number, a coefficient, a polynomial and its variables, p(x) + p(−x)), and three add expressions or use the identities.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9aeex-terms",
      name: "Terms, coefficients and writing expressions",
      intuition:
        "In 5x²y, the 5 is the numerical coefficient and x²y the letters. When no number is written, it is 1. Word problems turn into expressions the same way: a number with tens digit a and units digit b is not ab, it is 10 tens plus b ones, 10a + b.",
      definition:
        "- **Term**: a product of a number and letters, like 7xy. **Numerical coefficient**: the number in front (1 if none is written).\n" +
        "- **Like terms** have the same letters with the same powers (3ab and −ab); only like terms can be added.\n" +
        "- A **polynomial in one variable** has only one letter, like x² − 5x + 6.\n" +
        "- **p(a)** means put a in place of x: if p(x) = 2x − 1, then p(−x) = −2x − 1.\n" +
        "- A two-digit number with tens digit a and units digit b is **10a + b**. An age n years ago was **(present − n)**.",
      formula: {
        label: "Two-digit number",
        latex: "\\text{number} = 10 \\times (\\text{tens digit}) + (\\text{units digit})",
        symbols: [],
      },
      authoredExample: {
        prompt: "The units digit of a two-digit number is twice its tens digit a. Write the number.",
        steps: [
          "Tens digit \\(a\\), units digit \\(2a\\).",
          "Number \\(= 10a + 2a = 12a\\).",
        ],
        answer: "12a",
      },
      selfCheckExample: {
        prompt: "If p(x) = 3x + 2, find p(x) − p(−x).",
        steps: ["\\(p(-x) = -3x + 2\\), so \\((3x + 2) - (-3x + 2)\\)."],
        answer: "6x",
      },
      practiceSet: [
        { prompt: "What is the numerical coefficient of −ab²?", answer: "−1" },
        { prompt: "Ravi is twice as old as Anu. Anu will be y in 2 years. Write Ravi's present age.", answer: "Anu is y − 2 now, so 2(y − 2)" },
        { prompt: "How many variables are in 3p²q − q + 4?", answer: "Two (p and q)" },
        { prompt: "The tens digit of a number is 2 less than its units digit b. Write the number.", answer: "10(b − 2) + b = 11b − 20" },
      ],
      pyqExampleId: "e3b33914-d931-4864-aa49-3d0d0e2bc1a8",
      traps: [
        {
          title: "Writing the digits side by side",
          body: "A number with tens digit a and units digit b is 10a + b, not a × b or a + b.",
        },
        {
          title: "Coefficient 0 for a bare term",
          body: "In x³ alone the coefficient is 1, not 0: x³ means 1 × x³.",
        },
        {
          title: "Mixing up past and present age",
          body: "If someone was x years old 4 years ago, they are x + 4 now, not x − 4.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9aeex-identities",
      name: "Adding expressions and the standard identities",
      intuition:
        "An identity is true for every value of the letters, so it can replace slow multiplying. (a + b)² is a square of side a + b cut into one a × a square, one b × b square and two a × b strips: a² + 2ab + b².",
      definition:
        "- To add expressions, collect **like terms**: 3x − 2y + 5x + y = 8x − y.\n" +
        "- **(a + b)² = a² + 2ab + b²**; **(a − b)² = a² − 2ab + b²**.\n" +
        "- **(a + b)(a − b) = a² − b²**.\n" +
        "- Subtracting the first two: **(a + b)² − (a − b)² = 4ab**; adding them: **(a + b)² + (a − b)² = 2(a² + b²)**.\n" +
        "- In an identity, **a and b can be whole terms**: (3x + 2y)² uses a = 3x, b = 2y.",
      formula: {
        label: "Key identities",
        latex: "(a+b)^2 = a^2 + 2ab + b^2 \\qquad (a+b)(a-b) = a^2 - b^2 \\qquad (a+b)^2 - (a-b)^2 = 4ab",
        symbols: [],
      },
      authoredExample: {
        prompt: "Simplify (3x + y)² + (3x − y)².",
        steps: [
          "Use \\((a+b)^2 + (a-b)^2 = 2(a^2 + b^2)\\) with \\(a = 3x\\), \\(b = y\\).",
          "\\(2(9x^2 + y^2) = 18x^2 + 2y^2\\).",
        ],
        answer: "18x² + 2y²",
      },
      selfCheckExample: {
        prompt: "Find 102 × 98 using an identity.",
        steps: ["\\((100 + 2)(100 - 2) = 10000 - 4\\)."],
        answer: "9996",
      },
      practiceSet: [
        { prompt: "Expand (2p − 5)².", answer: "4p² − 20p + 25" },
        { prompt: "Simplify (x + 4y)² − (x − 4y)².", answer: "16xy" },
        { prompt: "Add 2a + 3b − c and 4c − a − b.", answer: "a + 2b + 3c" },
        { prompt: "Find 47² − 43².", answer: "(47 − 43)(47 + 43) = 360" },
      ],
      pyqExampleId: "5a84b816-95aa-4d73-a5f2-ef657746c5de",
      traps: [
        {
          title: "Dropping the middle term",
          body: "(x + 3)² is x² + 6x + 9, not x² + 9. The 2ab term is always there.",
        },
        {
          title: "Squaring a only, not its number",
          body: "In (4m + n)², a = 4m, so a² = 16m², not 4m².",
        },
      ],
    },
  ],
};
