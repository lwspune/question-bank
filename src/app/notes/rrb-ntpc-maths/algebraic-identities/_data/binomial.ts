import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_AI_BINOMIAL_NOTE: SubtopicNote = {
  subtopicName: "Squares and Cubes of a Binomial",
  title: "Squares and Cubes of a Binomial",
  oneLineDefinition:
    "A binomial is a two-term expression like a + b, and a handful of fixed expansions of its square and cube turn a given sum and product into almost any other value.",
  whyItMatters:
    "Six questions in the bank, each from a different shift: four EASY and two MODERATE. Three link a sum or difference, a product and a sum of squares (give two, find the third), one adds two squares of large numbers, one is a difference of two squares in disguise, and one hides an expanded cube inside decimals. None of them needs you to find the unknowns themselves.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbaibi-sumprod",
      name: "Squares from a sum or difference and a product",
      intuition:
        "Squaring a + b gives the two squares plus two copies of the product ab. So if you know the sum and the product, you already know the sum of the squares: take the product out twice. Squaring a − b takes the same two copies away instead of adding them, which is why the sum and the difference differ by exactly 4ab once squared.",
      definition:
        "- **Square of a sum:** \\((a + b)^2 = a^2 + 2ab + b^2\\).\n" +
        "- **Square of a difference:** \\((a - b)^2 = a^2 - 2ab + b^2\\).\n" +
        "- **Sum of squares, two ways:** \\(a^2 + b^2 = (a + b)^2 - 2ab = (a - b)^2 + 2ab\\).\n" +
        "- **Sum from difference:** \\((a + b)^2 = (a - b)^2 + 4ab\\).\n" +
        "- The terms may carry numbers. In \\((3x + 2y)^2\\) the middle term is twice the product of \\(3x\\) and \\(2y\\), which is \\(12xy\\).\n" +
        "- **Speed move:** never solve for the letters. Build the asked value from the given sum (or difference) and product in one line.\n" +
        "- **Checking move:** if the givens are met by small whole numbers you can spot (sum 9, product 14 means 7 and 2), put them in and test the option. When the letters are not whole numbers, trust the identity and skip the check.\n" +
        "- When asked for the positive value of a sum or difference, find its square first and take the positive root.",
      formula: {
        label: "Squares of a sum and a difference",
        latex:
          "(a \\pm b)^2 = a^2 \\pm 2ab + b^2 \\qquad a^2 + b^2 = (a + b)^2 - 2ab \\qquad (a + b)^2 = (a - b)^2 + 4ab",
      },
      authoredExample: {
        prompt: "If \\(x + y = 9\\) and \\(xy = 14\\), find \\(x^2 + y^2\\) and the positive value of \\(x - y\\).",
        steps: [
          "\\(x^2 + y^2 = (x + y)^2 - 2xy = 81 - 28 = 53\\).",
          "\\((x - y)^2 = (x + y)^2 - 4xy = 81 - 56 = 25\\), so the positive value of \\(x - y\\) is 5.",
          "Check with numbers: 7 and 2 add to 9 and multiply to 14. \\(49 + 4 = 53\\) and \\(7 - 2 = 5\\).",
        ],
        answer: "\\(x^2 + y^2 = 53\\) and \\(x - y = 5\\)",
      },
      selfCheckExample: {
        prompt: "If \\(2a - 5b = 3\\) and \\(ab = 2\\), find \\(4a^2 + 25b^2\\).",
        steps: [
          "\\((2a - 5b)^2 = 4a^2 - 20ab + 25b^2\\), so \\(4a^2 + 25b^2 = (2a - 5b)^2 + 20ab\\).",
          "\\(= 9 + 20 \\times 2 = 49\\).",
        ],
        answer: "49",
      },
      practiceSet: [
        { prompt: "If \\(a + b = 11\\) and \\(ab = 24\\), find \\(a^2 + b^2\\).", answer: "\\(121 - 48 = 73\\)" },
        { prompt: "If \\(m - n = 4\\) and \\(mn = 45\\), find \\(m^2 + n^2\\).", answer: "\\(16 + 90 = 106\\)" },
        {
          prompt: "If \\(p + q = 10\\) and \\(pq = 21\\), find the positive value of \\(p - q\\).",
          answer: "\\((p - q)^2 = 100 - 84 = 16\\), so 4",
        },
        {
          prompt: "If \\(4x + y = 13\\) and \\(xy = 3\\), find \\(16x^2 + y^2\\).",
          answer: "\\(169 - 8 \\times 3 = 145\\)",
        },
      ],
      pyqExampleId: "398ede61-1e98-4bf6-ba4f-c9a5ec85a17d",
      traps: [
        {
          title: "Dropping the numbers from the middle term",
          body:
            "In \\((3x + 2y)^2\\) the middle term is \\(2 \\times 3x \\times 2y = 12xy\\). Writing \\(2xy\\) or \\(6xy\\) gives a wrong square, and the wrong answer is often printed.",
        },
        {
          title: "Taking the wrong root",
          body:
            "When the square of \\(a - b\\) is 25, the value of \\(a - b\\) is 5 or \\(-5\\). If the question asks for the positive value, give 5; if it gives a condition, use it to choose.",
        },
        {
          title: "Trying to find the letters first",
          body:
            "With a sum of 6 and a product of 7, the numbers are \\(3 + \\sqrt{2}\\) and \\(3 - \\sqrt{2}\\). Hunting for them wastes a minute. The sum of their squares is simply \\(36 - 14 = 22\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbaibi-twosq",
      name: "Adding and subtracting the two squares",
      intuition:
        "Write the square of a + b and the square of a − b one under the other. Adding them makes the 2ab terms cancel and leaves two copies of each square. Subtracting them makes the squares cancel and leaves 4ab. So a fraction built from these two squares often collapses to a plain number.",
      definition:
        "- **Add the two squares:** \\((a + b)^2 + (a - b)^2 = 2(a^2 + b^2)\\).\n" +
        "- **Subtract them:** \\((a + b)^2 - (a - b)^2 = 4ab\\).\n" +
        "- **Difference of two squares:** \\(a^2 - b^2 = (a + b)(a - b)\\).\n" +
        "- A fourth-power version: \\(a^4 + b^4 - 2a^2b^2 = (a^2 - b^2)^2 = [(a + b)(a - b)]^2\\).\n" +
        "- **Speed move for numbers:** \\(93^2 - 7^2 = 100 \\times 86\\). Pick the pair that makes the sum or difference round.\n" +
        "- **Spotting the pattern:** a stem with \\((a + b)\\) and \\((a - b)\\) of the same two numbers, or of \\(x + \\frac{k}{x}\\) and \\(x - \\frac{k}{x}\\), is asking for one of these lines. Give the two numbers names and the arithmetic disappears.",
      formula: {
        label: "Sum and difference of the two squares",
        latex:
          "(a + b)^2 + (a - b)^2 = 2(a^2 + b^2) \\qquad (a + b)^2 - (a - b)^2 = 4ab \\qquad a^2 - b^2 = (a + b)(a - b)",
      },
      authoredExample: {
        prompt: "Simplify \\(\\frac{(738 + 262)^2 - (738 - 262)^2}{738 \\times 262}\\).",
        steps: [
          "Let \\(a = 738\\) and \\(b = 262\\). The numerator is \\((a + b)^2 - (a - b)^2 = 4ab\\).",
          "So the fraction is \\(\\frac{4ab}{ab} = 4\\).",
          "Check: \\(1000^2 - 476^2 = 1000000 - 226576 = 773424\\), and \\(4 \\times 193356 = 773424\\).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "Find \\(93^2 - 7^2\\) without squaring either number.",
        steps: ["\\(93^2 - 7^2 = (93 + 7)(93 - 7) = 100 \\times 86\\).", "\\(= 8600\\)."],
        answer: "8600",
      },
      practiceSet: [
        { prompt: "Find \\(57^2 - 43^2\\).", answer: "\\(100 \\times 14 = 1400\\)" },
        {
          prompt: "If \\(a + b = 12\\) and \\(a - b = 2\\), find \\(ab\\) using the two squares.",
          answer: "\\(4ab = 144 - 4 = 140\\), so \\(ab = 35\\)",
        },
        {
          prompt: "Find the value of \\(\\left(x + \\frac{5}{x}\\right)^2 - \\left(x - \\frac{5}{x}\\right)^2\\).",
          answer: "\\(4 \\times x \\times \\frac{5}{x} = 20\\)",
        },
        {
          prompt: "If \\(a^2 + b^2 = 50\\) and \\(a + b = 8\\), find \\((a - b)^2\\).",
          answer: "\\(2 \\times 50 - 64 = 36\\)",
        },
      ],
      pyqExampleId: "2da7e0fc-9928-4910-ba09-05517ab4e1ae",
      traps: [
        {
          title: "Losing the factor of 2 when adding the squares",
          body:
            "\\((a + b)^2 + (a - b)^2\\) is \\(2(a^2 + b^2)\\), not \\(a^2 + b^2\\). Divided by \\(a^2 + b^2\\), it gives 2, not 1.",
        },
        {
          title: "Writing 2ab for the difference of the squares",
          body:
            "\\((a + b)^2 - (a - b)^2 = 4ab\\). Each square carries one \\(2ab\\) with opposite signs, so the gap between them is two copies, which is 4ab.",
        },
        {
          title: "Reading a⁴ + b⁴ − 2a²b² as a fourth power of a − b",
          body:
            "\\(a^4 + b^4 - 2a^2b^2 = (a^2 - b^2)^2\\). With \\(a = 2\\) and \\(b = 1\\) it is 9, while \\((a - b)^4\\) is 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbaibi-cube",
      name: "The cube of a sum or a difference",
      intuition:
        "Cubing a + b gives the two cubes plus two middle terms, and those middle terms together are 3ab times (a + b). So a sum and a product are again enough for the sum of the cubes. Read backwards, the same four-term pattern lets you spot an expanded cube hidden in a long decimal sum and fold it back into one small cube.",
      definition:
        "- **Cube of a sum:** \\((a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3 = a^3 + b^3 + 3ab(a + b)\\).\n" +
        "- **Cube of a difference:** \\((a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3 = a^3 - b^3 - 3ab(a - b)\\).\n" +
        "- **So:** \\(a^3 + b^3 = (a + b)^3 - 3ab(a + b)\\) and \\(a^3 - b^3 = (a - b)^3 + 3ab(a - b)\\).\n" +
        "- **Spotting an expanded cube:** four terms, the first and last are cubes of two numbers a and b, and the middle two are exactly \\(3a^2b\\) and \\(3ab^2\\). Signs \\(+ + + +\\) mean \\((a + b)^3\\); signs \\(+ - + -\\) mean \\((a - b)^3\\).\n" +
        "- **Speed move:** in a decimal stem, test the middle numbers first. If 0.69 sits beside \\(0.23\\), it is \\(3 \\times 0.23\\), a sign the stem is a cube in disguise.\n" +
        "- The pattern needs both middle terms. If one is missing or its number is not 3 times the right product, it is not a cube, and you must work it out directly.",
      formula: {
        label: "Cubes of a sum and a difference",
        latex:
          "(a + b)^3 = a^3 + b^3 + 3ab(a + b) \\qquad (a - b)^3 = a^3 - b^3 - 3ab(a - b)",
      },
      authoredExample: {
        prompt: "If \\(a + b = 7\\) and \\(ab = 10\\), find \\(a^3 + b^3\\).",
        steps: [
          "\\(a^3 + b^3 = (a + b)^3 - 3ab(a + b)\\).",
          "\\(= 343 - 3 \\times 10 \\times 7 = 343 - 210 = 133\\).",
          "Check: 5 and 2 add to 7 and multiply to 10, and \\(125 + 8 = 133\\).",
        ],
        answer: "133",
      },
      selfCheckExample: {
        prompt:
          "Find \\(1.7^3 + 3 \\times 1.7^2 \\times 0.3 + 3 \\times 1.7 \\times 0.3^2 + 0.3^3\\).",
        steps: [
          "With \\(a = 1.7\\) and \\(b = 0.3\\), the four terms are \\(a^3 + 3a^2b + 3ab^2 + b^3\\).",
          "That is \\((a + b)^3 = 2^3 = 8\\).",
        ],
        answer: "8",
      },
      practiceSet: [
        { prompt: "If \\(x - y = 3\\) and \\(xy = 10\\), find \\(x^3 - y^3\\).", answer: "\\(27 + 90 = 117\\)" },
        {
          prompt: "Find \\(4.7^3 - 3 \\times 4.7^2 \\times 1.7 + 3 \\times 4.7 \\times 1.7^2 - 1.7^3\\).",
          answer: "\\((4.7 - 1.7)^3 = 27\\)",
        },
        {
          prompt: "If \\(a + b = 5\\) and \\(a^3 + b^3 = 35\\), find \\(ab\\).",
          answer: "\\(125 - 15ab = 35\\), so \\(ab = 6\\)",
        },
        { prompt: "Expand \\((2x + 1)^3\\).", answer: "\\(8x^3 + 12x^2 + 6x + 1\\)" },
      ],
      pyqExampleId: "88ca3ea4-0e31-44c7-b180-d7c7ff54ae4b",
      traps: [
        {
          title: "Cubing term by term",
          body:
            "\\((a + b)^3\\) is not \\(a^3 + b^3\\). With \\(a = b = 1\\) the cube is 8 and the sum of cubes is 2. The missing part is \\(3ab(a + b)\\).",
        },
        {
          title: "The wrong sign in a³ − b³",
          body:
            "\\(a^3 - b^3 = (a - b)^3 + 3ab(a - b)\\), with a plus. With a difference of 3 and a product of 10 the answer is 117, while the minus sign gives \\(-63\\).",
        },
        {
          title: "Calling any four terms a cube",
          body:
            "Before folding four terms into a cube, check that each middle number is exactly 3 times the right product. A stem with \\(2 \\times 1.7^2 \\times 0.3\\) in the middle is not a cube.",
        },
      ],
    },
  ],
};
