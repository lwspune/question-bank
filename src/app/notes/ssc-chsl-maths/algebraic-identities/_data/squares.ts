import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_AI_SQUARES_NOTE: SubtopicNote = {
  subtopicName: "Squares of a Binomial",
  title: "Squares of a Binomial",
  oneLineDefinition:
    "The square of a sum or a difference of two terms always expands into the two squares plus or minus twice their product, and almost every SSC identity question is that one line used forwards or backwards.",
  whyItMatters:
    "Ten questions in the bank, eight EASY and two MODERATE, all from the 2025 shifts. They give a sum or a difference with a product and ask for the squares, compare the square of a sum with the square of a difference, push a difference of squares up to fourth powers, or start from a number minus its reciprocal. Each one is two short lines once you know which form you are holding.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslaisq-sumprod",
      name: "Sum of squares from a sum or a difference and a product",
      intuition:
        "Draw a square of side a + b. It splits into a square of side a, a square of side b and two rectangles of area ab each. So the big square is the two small squares plus 2ab, and taking away the two rectangles leaves just the two squares.",
      definition:
        "- **Square of a sum**: \\((a + b)^2 = a^2 + 2ab + b^2\\).\n" +
        "- **Square of a difference**: \\((a - b)^2 = a^2 - 2ab + b^2\\).\n" +
        "- So \\(a^2 + b^2 = (a + b)^2 - 2ab = (a - b)^2 + 2ab\\). Given the SUM, take 2ab away. Given the DIFFERENCE, add 2ab.\n" +
        "- The same two lines run backwards: from \\(a^2 + b^2\\) and \\(ab\\) you get \\((a + b)^2\\) by adding 2ab and \\((a - b)^2\\) by taking it away.\n" +
        "- **Fast check (put in numbers)**: when the sum and product are small whole numbers, think of two numbers that fit (sum 13 and product 36 are 9 and 4) and work the answer out directly. This is safe whenever such a pair exists. If no whole pair fits, trust the identity: it works for every pair, whole or not.",
      formula: {
        label: "Square of a sum and of a difference",
        latex: "(a + b)^2 = a^2 + 2ab + b^2 \\qquad (a - b)^2 = a^2 - 2ab + b^2 \\qquad a^2 + b^2 = (a + b)^2 - 2ab = (a - b)^2 + 2ab",
        symbols: [
          { symbol: "a, b", meaning: "any two numbers or terms" },
          { symbol: "ab", meaning: "their product" },
        ],
      },
      authoredExample: {
        prompt: "If \\(x + y = 13\\) and \\(xy = 36\\), find \\(x^2 + y^2\\) and \\((x - y)^2\\).",
        steps: [
          "The sum is given, so take away twice the product: \\(x^2 + y^2 = 13^2 - 2 \\times 36 = 169 - 72 = 97\\).",
          "For the difference, take away 2xy once more: \\((x - y)^2 = 97 - 72 = 25\\).",
          "Check with numbers: 9 and 4 add to 13 and multiply to 36. Then \\(81 + 16 = 97\\) and \\((9 - 4)^2 = 25\\).",
        ],
        answer: "\\(x^2 + y^2 = 97\\) and \\((x - y)^2 = 25\\)",
      },
      selfCheckExample: {
        prompt: "If \\(a - b = 6\\) and \\(ab = 27\\), find \\(a^2 + b^2\\).",
        steps: [
          "The difference is given, so add twice the product: \\(36 + 2 \\times 27 = 36 + 54 = 90\\).",
          "Check: 9 and 3 differ by 6 and multiply to 27, and \\(81 + 9 = 90\\).",
        ],
        answer: "90",
      },
      practiceSet: [
        { prompt: "If \\(p + q = 10\\) and \\(pq = 21\\), find \\(p^2 + q^2\\).", answer: "58 (\\(100 - 42\\))" },
        { prompt: "If \\(m - n = 3\\) and \\(mn = 40\\), find \\(m^2 + n^2\\).", answer: "89 (\\(9 + 80\\))" },
        { prompt: "If \\((x + y)^2 = 144\\) and \\(xy = 20\\), find \\(x^2 + y^2\\).", answer: "104 (\\(144 - 40\\))" },
        { prompt: "If \\(a^2 + b^2 = 65\\) and \\(ab = 28\\), find \\((a + b)^2\\).", answer: "121 (\\(65 + 56\\))" },
      ],
      pyqExampleId: "546f98d5-2895-4c72-aaa2-e77e47c733ac",
      traps: [
        {
          title: "Taking 2ab away when the difference is given",
          body:
            "From \\(a - b\\) the square is \\(a^2 - 2ab + b^2\\), so \\(a^2 + b^2 = (a - b)^2 + 2ab\\). The 2ab is added back. Only the square of a SUM has 2ab taken away.",
        },
        {
          title: "Using ab instead of 2ab",
          body:
            "The cross term in \\((a + b)^2\\) is twice the product. With \\(a + b = 10\\) and \\(ab = 21\\), the answer is \\(100 - 42 = 58\\), not \\(100 - 21 = 79\\). A wrong option is often built on exactly this slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslaisq-gap",
      name: "The square of a sum against the square of a difference",
      intuition:
        "The squares of a + b and a − b share the same a² and b². They differ only in the middle term, which is +2ab in one and −2ab in the other. So their difference is 4ab and their sum is twice the two squares, with nothing else left.",
      definition:
        "- \\((a + b)^2 - (a - b)^2 = 4ab\\). The squares cancel and the two middle terms add.\n" +
        "- \\((a + b)^2 + (a - b)^2 = 2(a^2 + b^2)\\). The middle terms cancel and the squares double.\n" +
        "- **Spot an expanded square**: \\(a^2 - 2ab + b^2\\) is \\((a - b)^2\\), so a long expression such as \\(47^2 - 2 \\times 47 \\times 37 + 37^2\\) is just \\((47 - 37)^2\\). Take out a common factor first: \\(3m^2 + 3n^2 - 6mn = 3(m - n)^2\\).\n" +
        "- **Fast route with surds**: for \\((\\sqrt{7} + \\sqrt{3})^2 - (\\sqrt{7} - \\sqrt{3})^2\\) never expand both brackets. Use 4ab straight away.\n" +
        "- Given both \\(a + b\\) and \\(a - b\\), the product is \\(ab = \\frac{(a + b)^2 - (a - b)^2}{4}\\).",
      formula: {
        label: "Difference and sum of the two squares",
        latex: "(a + b)^2 - (a - b)^2 = 4ab \\qquad (a + b)^2 + (a - b)^2 = 2(a^2 + b^2)",
      },
      authoredExample: {
        prompt: "Find the value of \\((\\sqrt{7} + \\sqrt{3})^2 - (\\sqrt{7} - \\sqrt{3})^2\\).",
        steps: [
          "This is \\((a + b)^2 - (a - b)^2\\) with \\(a = \\sqrt{7}\\) and \\(b = \\sqrt{3}\\), so it equals 4ab.",
          "\\(4 \\times \\sqrt{7} \\times \\sqrt{3} = 4\\sqrt{21}\\).",
          "Check by expanding: \\((10 + 2\\sqrt{21}) - (10 - 2\\sqrt{21}) = 4\\sqrt{21}\\).",
        ],
        answer: "\\(4\\sqrt{21}\\)",
      },
      selfCheckExample: {
        prompt: "Find the value of \\((\\sqrt{6} + 1)^2 + (\\sqrt{6} - 1)^2\\).",
        steps: [
          "The sum of the two squares is \\(2(a^2 + b^2)\\) with \\(a = \\sqrt{6}\\) and \\(b = 1\\).",
          "\\(2(6 + 1) = 14\\).",
        ],
        answer: "14",
      },
      practiceSet: [
        { prompt: "Simplify \\((3x + 2)^2 - (3x - 2)^2\\).", answer: "\\(24x\\) (\\(4 \\times 3x \\times 2\\))" },
        { prompt: "If \\(a + b = 9\\) and \\(a - b = 5\\), find ab.", answer: "14 (\\(\\frac{81 - 25}{4}\\))" },
        { prompt: "If \\(m - n = 4\\), find \\(3m^2 + 3n^2 - 6mn\\).", answer: "48 (\\(3 \\times 4^2\\))" },
        { prompt: "Find the value of \\(47^2 - 2 \\times 47 \\times 37 + 37^2\\).", answer: "100 (\\((47 - 37)^2\\))" },
      ],
      pyqExampleId: "2ac547ac-2673-438d-a214-7db855697605",
      traps: [
        {
          title: "Writing 2ab for the gap between the two squares",
          body:
            "The square of a sum has +2ab and the square of a difference has −2ab, so the gap between them is 4ab. Stopping at 2ab gives exactly half the answer.",
        },
        {
          title: "Dropping the common factor",
          body:
            "\\(2p^2 + 2q^2 - 4pq\\) is \\(2(p - q)^2\\), not \\((p - q)^2\\). Take the factor out first, then spot the square inside, and multiply it back at the end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslaisq-fourth",
      name: "Difference of squares, up to fourth powers",
      intuition:
        "Cut a small square out of the corner of a big one and slide the leftover strip round: it makes a rectangle whose sides are the sum and the difference of the two sides. Fourth powers are squares of squares, so the same cut works twice.",
      definition:
        "- **Difference of squares**: \\(a^2 - b^2 = (a + b)(a - b)\\). It turns \\(87^2 - 13^2\\) into \\(100 \\times 74\\).\n" +
        "- **Fourth powers**: \\(a^4 - b^4 = (a^2 + b^2)(a^2 - b^2) = (a^2 + b^2)(a + b)(a - b)\\).\n" +
        "- **The middle-term form**: \\(a^4 + a^2b^2 + b^4 = (a^2 + b^2)^2 - a^2b^2 = (a^2 + ab + b^2)(a^2 - ab + b^2)\\). With \\(b = 1\\): \\(a^4 + a^2 + 1 = (a^2 + a + 1)(a^2 - a + 1)\\).\n" +
        "- **Fast route**: when the question gives BOTH \\(a + b\\) and \\(a - b\\), find the numbers: \\(a\\) is half their sum and \\(b\\) half their difference. Then work out any power directly. This is always safe.\n" +
        "- **Large numbers in a fraction**: if a number appears again and again (25, 625, 1250), call it a letter, factorise, and cancel before you put the number back.",
      formula: {
        label: "Difference of squares and the fourth-power factors",
        latex: "a^2 - b^2 = (a + b)(a - b) \\qquad a^4 - b^4 = (a^2 + b^2)(a + b)(a - b) \\qquad a^4 + a^2b^2 + b^4 = (a^2 + ab + b^2)(a^2 - ab + b^2)",
      },
      authoredExample: {
        prompt: "If \\(x + y = 9\\) and \\(x - y = 3\\), find \\(x^4 - y^4\\).",
        steps: [
          "Both the sum and the difference are given, so find the numbers: \\(x = \\frac{9 + 3}{2} = 6\\) and \\(y = \\frac{9 - 3}{2} = 3\\).",
          "\\(x^4 - y^4 = 1296 - 81 = 1215\\).",
          "Check by factors: \\(x^2 + y^2 = 45\\), so \\(45 \\times 9 \\times 3 = 1215\\).",
        ],
        answer: "1215",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(87^2 - 13^2\\) without squaring either number.",
        steps: ["\\(87^2 - 13^2 = (87 + 13)(87 - 13)\\).", "\\(= 100 \\times 74 = 7400\\)."],
        answer: "7400",
      },
      practiceSet: [
        { prompt: "Find the value of \\(64^2 - 36^2\\).", answer: "2800 (\\(100 \\times 28\\))" },
        { prompt: "If \\(a + b = 7\\) and \\(a - b = 3\\), find \\(a^4 - b^4\\).", answer: "609 (\\(a = 5, b = 2\\): \\(625 - 16\\))" },
        { prompt: "If \\(x^2 + y^2 = 50\\) and \\(xy = 7\\), find \\(x^4 + x^2y^2 + y^4\\).", answer: "2451 (\\(2500 - 49\\))" },
        { prompt: "Find the value of \\(\\frac{a^4 + a^2 + 1}{a^2 + a + 1}\\) when \\(a = 9\\).", answer: "73 (\\(a^2 - a + 1\\))" },
      ],
      pyqExampleId: "fa19a8e7-e3d2-4f88-b215-d15939a6324e",
      traps: [
        {
          title: "Reading a² − b² as (a − b)²",
          body:
            "\\(a^2 - b^2\\) is the product \\((a + b)(a - b)\\). The square \\((a - b)^2\\) is \\(a^2 - 2ab + b^2\\), a different number: for 64 and 36 the first is 2800 and the second is 784.",
        },
        {
          title: "Treating x⁴ + x²y² + y⁴ as a perfect square",
          body:
            "\\((x^2 + y^2)^2 = x^4 + 2x^2y^2 + y^4\\) has one \\(x^2y^2\\) too many. Square \\(x^2 + y^2\\) and then take away \\((xy)^2\\) once.",
        },
        {
          title: "Expanding big powers before cancelling",
          body:
            "In a fraction full of \\(25^4\\) and \\(25^2\\), working out every power first is slow and easy to get wrong. Write the number as a letter, factorise, and the denominator usually cancels one factor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslaisq-recip",
      name: "Squaring x + 1/x and x − 1/x",
      intuition:
        "A number times its reciprocal is always 1. So when you square x + 1/x, the middle term 2 × x × 1/x is just 2, and the squares come out with no letter in the middle. Every step up the ladder works the same way.",
      definition:
        "- If \\(x + \\frac{1}{x} = k\\), then \\(x^2 + \\frac{1}{x^2} = k^2 - 2\\).\n" +
        "- If \\(x - \\frac{1}{x} = k\\), then \\(x^2 + \\frac{1}{x^2} = k^2 + 2\\). The sign flips because the middle term of \\((x - \\frac{1}{x})^2\\) is \\(-2\\).\n" +
        "- **Next rung**: \\(x^4 + \\frac{1}{x^4} = \\left(x^2 + \\frac{1}{x^2}\\right)^2 - 2\\). Here it is always minus 2, whichever sign you started with, because you are now squaring a sum.\n" +
        "- **Switching**: \\(\\left(x - \\frac{1}{x}\\right)^2 = \\left(x + \\frac{1}{x}\\right)^2 - 4\\), the same 4ab rule with \\(ab = 1\\).",
      formula: {
        label: "The reciprocal ladder",
        latex: "x^2 + \\frac{1}{x^2} = \\left(x + \\frac{1}{x}\\right)^2 - 2 = \\left(x - \\frac{1}{x}\\right)^2 + 2 \\qquad x^4 + \\frac{1}{x^4} = \\left(x^2 + \\frac{1}{x^2}\\right)^2 - 2",
      },
      authoredExample: {
        prompt: "If \\(x - \\frac{1}{x} = 3\\), find \\(x^2 + \\frac{1}{x^2}\\) and then \\(x^4 + \\frac{1}{x^4}\\).",
        steps: [
          "A difference is given, so add 2: \\(x^2 + \\frac{1}{x^2} = 3^2 + 2 = 11\\).",
          "Square the sum just found and take away 2: \\(x^4 + \\frac{1}{x^4} = 11^2 - 2 = 119\\).",
        ],
        answer: "11, then 119",
      },
      selfCheckExample: {
        prompt: "If \\(y + \\frac{1}{y} = 5\\), find \\(y^2 + \\frac{1}{y^2}\\).",
        steps: ["A sum is given, so take away 2.", "\\(25 - 2 = 23\\)."],
        answer: "23",
      },
      practiceSet: [
        { prompt: "If \\(a + \\frac{1}{a} = 4\\), find \\(a^4 + \\frac{1}{a^4}\\).", answer: "194 (\\(14^2 - 2\\))" },
        { prompt: "If \\(p - \\frac{1}{p} = 1\\), find \\(p^2 + \\frac{1}{p^2}\\).", answer: "3 (\\(1 + 2\\))" },
        { prompt: "If \\(x + \\frac{1}{x} = 6\\), find \\(\\left(x - \\frac{1}{x}\\right)^2\\).", answer: "32 (\\(36 - 4\\))" },
        { prompt: "If \\(m^2 + \\frac{1}{m^2} = 18\\), find \\(\\left(m + \\frac{1}{m}\\right)^2\\).", answer: "20 (\\(18 + 2\\))" },
      ],
      pyqExampleId: "d2a0641f-7138-4332-afe8-842f280589d0",
      traps: [
        {
          title: "Taking 2 away when x − 1/x is given",
          body:
            "The square of \\(x - \\frac{1}{x}\\) is \\(x^2 - 2 + \\frac{1}{x^2}\\), so to get \\(x^2 + \\frac{1}{x^2}\\) you ADD 2. With \\(x - \\frac{1}{x} = 3\\) the answer is 11, not 7.",
        },
        {
          title: "Adding 2 again on the fourth-power rung",
          body:
            "Once you have \\(x^2 + \\frac{1}{x^2}\\), it is a sum. Squaring it always needs minus 2, even if the question began with \\(x - \\frac{1}{x}\\).",
        },
      ],
    },
  ],
};
