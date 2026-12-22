import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_AI_SQUARES_NOTE: SubtopicNote = {
  subtopicName: "Squares of a Binomial",
  title: "Squares of a Binomial",
  oneLineDefinition:
    "The square of a sum and the square of a difference differ by four times the product, so any two of sum, difference and product give the third.",
  whyItMatters:
    "Sixteen questions in the bank, all EASY, each from a different shift, and every one has the same shape: the sum and the product of two positive numbers are given and their difference is asked. One identity answers all sixteen, and on most of them the options can be tested faster than the identity can be worked.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruaisq-expand",
      name: "Expanding a sum or a difference squared",
      intuition:
        "Squaring a sum gives the two squares plus twice the product. Squaring a difference gives the two squares minus twice the product. Everything else on this page is these two lines moved around.",
      definition:
        "- \\((a + b)^2 = a^2 + 2ab + b^2\\) and \\((a - b)^2 = a^2 - 2ab + b^2\\).\n" +
        "- Add the two lines and the products cancel; subtract them and the squares cancel. That gives \\(a^2 + b^2\\) and \\(4ab\\).\n" +
        "- \\(a^2 - b^2 = (a + b)(a - b)\\) turns a difference of two big squares into one easy product.\n" +
        "- **Mental squares:** write a number near a round one as a sum or difference, such as \\(103 = 100 + 3\\), and expand.",
      formula: {
        label: "The square identities",
        latex:
          "(a + b)^2 = a^2 + 2ab + b^2 \\qquad (a - b)^2 = a^2 - 2ab + b^2 \\\\ a^2 + b^2 = (a + b)^2 - 2ab = (a - b)^2 + 2ab \\\\ (a + b)^2 - (a - b)^2 = 4ab \\qquad a^2 - b^2 = (a + b)(a - b)",
      },
      authoredExample: {
        prompt: "If \\(a + b = 12\\) and \\(ab = 35\\), find \\(a^2 + b^2\\).",
        steps: [
          "\\(a^2 + b^2 = (a + b)^2 - 2ab\\).",
          "\\(= 144 - 70 = 74\\).",
          "Check with the numbers 7 and 5: \\(49 + 25 = 74\\).",
        ],
        answer: "\\(74\\)",
      },
      selfCheckExample: {
        prompt: "If \\(a - b = 4\\) and \\(ab = 21\\), find \\(a^2 + b^2\\).",
        steps: ["\\(a^2 + b^2 = (a - b)^2 + 2ab\\).", "\\(= 16 + 42 = 58\\)."],
        answer: "\\(58\\)",
      },
      practiceSet: [
        { prompt: "Find \\(103^2\\) by writing 103 as \\(100 + 3\\).", answer: "\\(10000 + 600 + 9 = 10609\\)" },
        { prompt: "Find \\(97^2\\) by writing 97 as \\(100 - 3\\).", answer: "\\(10000 - 600 + 9 = 9409\\)" },
        { prompt: "Find \\(64^2 - 36^2\\) without squaring either number.", answer: "\\((64 + 36)(64 - 36) = 100 \\times 28 = 2800\\)" },
        { prompt: "If \\(a + b = 9\\) and \\(a^2 + b^2 = 41\\), find \\(ab\\).", answer: "\\(2ab = 81 - 41 = 40\\), so \\(ab = 20\\)" },
      ],
      traps: [
        {
          title: "Squaring a sum term by term",
          body:
            "\\((a + b)^2\\) is not \\(a^2 + b^2\\): the middle term \\(2ab\\) is always there. \\((7 + 5)^2 = 144\\), while \\(49 + 25\\) is only 74.",
        },
        {
          title: "Taking 2ab when 4ab is needed",
          body:
            "The square of a sum and the square of a difference are \\(4ab\\) apart, not \\(2ab\\). Each one is \\(2ab\\) away from \\(a^2 + b^2\\), so the gap between them is twice that.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruaisq-difference",
      name: "The difference from the sum and the product",
      intuition:
        "Given the sum and the product, square the sum and take away four times the product. What is left is the square of the difference, so one square root finishes the question.",
      definition:
        "1. Square the sum: \\(s^2\\).\n" +
        "2. Multiply the product by 4: \\(4p\\).\n" +
        "3. Subtract: \\(s^2 - 4p = (a - b)^2\\).\n" +
        "4. Take the positive square root. This is the 'positive difference' the question asks for.\n\n" +
        "This route always works and needs no guessing, so use it when the sum is large (40 or more) and the two numbers are hard to see.",
      formula: {
        label: "Difference from sum and product",
        latex: "(a - b)^2 = (a + b)^2 - 4ab \\qquad a - b = \\sqrt{s^2 - 4p}",
        symbols: [
          { symbol: "\\(s\\)", meaning: "the sum of the two numbers" },
          { symbol: "\\(p\\)", meaning: "the product of the two numbers" },
        ],
      },
      authoredExample: {
        prompt: "The sum of two positive numbers is 58 and their product is 760. Find the positive difference between them.",
        steps: [
          "\\(s^2 = 58^2 = 3364\\).",
          "\\(4p = 4 \\times 760 = 3040\\).",
          "\\((a - b)^2 = 3364 - 3040 = 324\\), so \\(a - b = 18\\).",
          "Check: the numbers are \\(\\frac{58 + 18}{2} = 38\\) and \\(\\frac{58 - 18}{2} = 20\\), and \\(38 \\times 20 = 760\\).",
        ],
        answer: "\\(18\\)",
      },
      selfCheckExample: {
        prompt: "The sum of two positive numbers is 75 and their product is 1350. Find the positive difference between them.",
        steps: ["\\(75^2 - 4 \\times 1350 = 5625 - 5400 = 225\\).", "\\(\\sqrt{225} = 15\\)."],
        answer: "\\(15\\)",
      },
      practiceSet: [
        { prompt: "Two positive numbers add up to 62 and multiply to 945. Find their positive difference.", answer: "\\(3844 - 3780 = 64\\), so \\(8\\)" },
        { prompt: "Two positive numbers add up to 90 and multiply to 2000. Find their positive difference.", answer: "\\(8100 - 8000 = 100\\), so \\(10\\)" },
        { prompt: "Two positive numbers add up to 50 and multiply to 609. Find their positive difference.", answer: "\\(2500 - 2436 = 64\\), so \\(8\\)" },
        { prompt: "Two positive numbers add up to 49 and multiply to 600. Find their positive difference.", answer: "\\(2401 - 2400 = 1\\), so \\(1\\)" },
      ],
      pyqExampleId: "589c8a43-acf7-42d5-9df7-66887b89df28",
      traps: [
        {
          title: "Stopping at the square",
          body:
            "\\(s^2 - 4p\\) is the square of the difference, not the difference. Printed options often include the number before the square root is taken, or its half.",
        },
        {
          title: "Subtracting 2p instead of 4p",
          body:
            "\\(s^2 - 2p\\) is \\(a^2 + b^2\\), a different quantity. The difference needs \\(s^2 - 4p\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruaisq-options",
      name: "Testing an option by rebuilding the two numbers",
      intuition:
        "If the difference is d, the two numbers are half of the sum plus d and half of the sum minus d. Multiply them and see if you get the product. With small sums this is quicker than squaring.",
      definition:
        "1. **Parity first.** For two whole numbers, the sum and the difference are both even or both odd (they differ by twice the smaller number). Strike out every option of the wrong kind.\n" +
        "2. **Rebuild.** For each option d left, the numbers are \\(\\frac{s + d}{2}\\) and \\(\\frac{s - d}{2}\\).\n" +
        "3. **Multiply.** The option whose two numbers give the printed product is the answer.\n\n" +
        "**When it is safe:** the parity rule needs whole numbers. If \\(s^2 - 4p\\) is not a perfect square, the numbers are not whole, the rule says nothing, and you must use the identity.",
      formula: {
        label: "The two numbers from sum and difference",
        latex: "a = \\frac{s + d}{2} \\qquad b = \\frac{s - d}{2}",
        symbols: [
          { symbol: "\\(s\\)", meaning: "the sum" },
          { symbol: "\\(d\\)", meaning: "the difference being tested" },
        ],
      },
      authoredExample: {
        prompt:
          "The sum of two positive numbers is 29 and their product is 204. Their positive difference is one of 4, 5, 6 and 9. Which?",
        steps: [
          "29 is odd, so the difference is odd: 4 and 6 go.",
          "Test 5: the numbers are \\(\\frac{34}{2} = 17\\) and \\(\\frac{24}{2} = 12\\); \\(17 \\times 12 = 204\\). It fits.",
          "No need to test 9.",
        ],
        answer: "\\(5\\)",
      },
      selfCheckExample: {
        prompt:
          "The sum of two positive numbers is 24 and their product is 108. Their positive difference is one of 9, 11, 12 and 15. Which?",
        steps: [
          "24 is even, so the difference is even: only 12 is left.",
          "Check: 18 and 6, and \\(18 \\times 6 = 108\\).",
        ],
        answer: "\\(12\\)",
      },
      practiceSet: [
        { prompt: "Two positive whole numbers have sum 33. Can their difference be 8?", answer: "No. The sum is odd, so the difference must be odd." },
        { prompt: "Two positive numbers have sum 21 and product 104. Find their positive difference.", answer: "\\(5\\) (the numbers are 13 and 8)" },
        { prompt: "Two positive numbers have sum 34 and product 225. Find their positive difference.", answer: "\\(16\\) (the numbers are 25 and 9)" },
        { prompt: "Two positive numbers have sum 19 and product 84. Find their positive difference.", answer: "\\(5\\) (the numbers are 12 and 7)" },
      ],
      pyqExampleId: "91cfa62f-ac2b-422a-9c23-743d52ba7b02",
      traps: [
        {
          title: "Using parity on numbers that are not whole",
          body:
            "If two numbers add to 10 and multiply to 20, \\(s^2 - 4p = 20\\) is not a perfect square, so the difference is \\(\\sqrt{20}\\). Parity only works when the answer is a whole number.",
        },
        {
          title: "Halving the option, not the sum plus the option",
          body:
            "The larger number is half of \\(s + d\\), not \\(s\\) plus half of \\(d\\). With sum 29 and difference 5 the numbers are 17 and 12, which add back to 29.",
        },
      ],
    },
  ],
};
