import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SI_SURDS_NOTE: SubtopicNote = {
  subtopicName: "Surds and Indices",
  title: "Surds and Indices",
  oneLineDefinition:
    "A surd is a root that does not come out whole, such as √2; it follows the laws of indices because a root is a fractional power, and it is simplified by taking out square factors, expanding, or clearing it from a denominator.",
  whyItMatters:
    "Thirteen questions in the bank, ten EASY and three MODERATE, and every one comes from the 2025 shifts. They ask for an unknown power, the order of three roots, the square of a sum of surds, the value of a square identity, or a fraction with a root below the line. Each is a two-line answer once the surds are written in their simplest form.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslsisu-indices",
      name: "Laws of indices and comparing roots",
      intuition:
        "A power is a count of how many times a number is multiplied by itself, so multiplying two powers of the same number just adds the counts. A root runs the count backwards, which is why a square root is the power one half.",
      definition:
        "- **Same base**: \\(a^m \\times a^n = a^{m + n}\\), \\(a^m \\div a^n = a^{m - n}\\), \\((a^m)^n = a^{mn}\\).\n" +
        "- \\(a^0 = 1\\) and \\(a^{-n} = \\frac{1}{a^n}\\).\n" +
        "- **A root is a fractional power**: \\(\\sqrt{a} = a^{1/2}\\), \\(\\sqrt[n]{a} = a^{1/n}\\), so \\((\\sqrt{2})^6 = 2^3 = 8\\) and \\(16^{3/4} = 2^3 = 8\\).\n" +
        "- **To find an unknown power**, write every number as a power of the same prime (\\(8 = 2^3\\), \\(9 = 3^2\\)), add the powers on each side, and set them equal.\n" +
        "- **To compare roots of different orders**, raise every one to the LCM of the root orders. The roots disappear and you compare whole numbers: for \\(\\sqrt{2}\\) and \\(\\sqrt[3]{3}\\), the 6th powers are 8 and 9.\n" +
        "- **Where it breaks**: the laws join powers of the SAME base, or of the same power (\\(a^n b^n = (ab)^n\\)). \\(2^3 \\times 3^2\\) has neither, so it is \\(8 \\times 9 = 72\\) and cannot be written as one power of 6. Raising to a power keeps the order only for positive numbers, which every root here is.",
      formula: {
        label: "The laws of indices",
        latex: "a^m a^n = a^{m + n} \\qquad \\frac{a^m}{a^n} = a^{m - n} \\qquad (a^m)^n = a^{mn} \\qquad a^{-n} = \\frac{1}{a^n} \\qquad \\sqrt[n]{a} = a^{1/n}",
        symbols: [
          { symbol: "a", meaning: "the base, a positive number" },
          { symbol: "m, n", meaning: "the powers" },
        ],
      },
      authoredExample: {
        prompt: "If \\(8^2 \\times (\\sqrt{2})^6 = 2^k \\times 4\\), find \\(k\\).",
        steps: [
          "Write everything as a power of 2: \\(8^2 = 2^6\\), \\((\\sqrt{2})^6 = 2^3\\), \\(4 = 2^2\\).",
          "Left side: \\(2^{6 + 3} = 2^9\\). Right side: \\(2^{k + 2}\\).",
          "So \\(k + 2 = 9\\) and \\(k = 7\\).",
          "Check: \\(64 \\times 8 = 512\\), and \\(2^7 \\times 4 = 128 \\times 4 = 512\\).",
        ],
        answer: "\\(k = 7\\)",
      },
      selfCheckExample: {
        prompt: "Which is larger, \\(\\sqrt[3]{4}\\) or \\(\\sqrt{2}\\)?",
        steps: [
          "The LCM of 3 and 2 is 6. Raise both to the 6th power.",
          "\\((\\sqrt[3]{4})^6 = 4^2 = 16\\) and \\((\\sqrt{2})^6 = 2^3 = 8\\).",
        ],
        answer: "\\(\\sqrt[3]{4}\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\(5^7 \\div 5^4\\).", answer: "125 (\\(5^3\\))" },
        { prompt: "If \\(3^x = 81 \\times 3^2\\), find \\(x\\).", answer: "6 (\\(3^4 \\times 3^2\\))" },
        { prompt: "Simplify \\((2^3)^2 \\div 2^4\\).", answer: "4 (\\(2^{6 - 4}\\))" },
        { prompt: "Find the value of \\(16^{3/4}\\).", answer: "8 (\\((2^4)^{3/4} = 2^3\\))" },
        { prompt: "Arrange \\(\\sqrt[3]{3}\\) and \\(\\sqrt{2}\\) in ascending order.", answer: "\\(\\sqrt{2}, \\sqrt[3]{3}\\) (6th powers 8 and 9)" },
      ],
      pyqExampleId: "d358a199-a1ca-452b-a2c1-0eff33e39878",
      traps: [
        {
          title: "Multiplying the powers when the bases are multiplied",
          body: "\\(a^3 \\times a^4\\) is \\(a^7\\): the powers add. They multiply only for a power of a power, \\((a^3)^4 = a^{12}\\).",
        },
        {
          title: "Ranking roots by the number under them",
          body:
            "\\(\\sqrt[3]{10}\\) is smaller than \\(\\sqrt{6}\\) even though 10 is larger than 6, because a cube root shrinks a number more than a square root. Bring both to the same root order before comparing.",
        },
        {
          title: "Joining powers of different bases",
          body: "\\(2^3 \\times 3^2\\) is \\(8 \\times 9 = 72\\), not \\(6^5\\). The laws need one base, or one power as in \\(2^3 \\times 3^3 = 6^3\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslsisu-simplify",
      name: "Simplifying and squaring surds",
      intuition:
        "√72 looks like a new number, but 72 hides a 36, and the square root of 36 is plain 6. Pull every hidden square out from under the root and most surds turn out to be the same few roots in disguise, which can then be added like apples.",
      definition:
        "- **Take out the largest square factor**: \\(\\sqrt{ab} = \\sqrt{a}\\sqrt{b}\\), so \\(\\sqrt{72} = \\sqrt{36}\\sqrt{2} = 6\\sqrt{2}\\). Squares to look for: 4, 9, 16, 25, 36, 49, 64, 81, 100.\n" +
        "- **Like surds** (the same number under the root) add and subtract like terms: \\(4\\sqrt{3} + 2\\sqrt{3} = 6\\sqrt{3}\\).\n" +
        "- **Unlike surds do not join**: \\(\\sqrt{2} + \\sqrt{3}\\) is not \\(\\sqrt{5}\\). Simplify first; often they turn out alike.\n" +
        "- **Squaring a sum or difference**: \\((\\sqrt{a} \\pm \\sqrt{b})^2 = a + b \\pm 2\\sqrt{ab}\\). The middle term is never dropped.\n" +
        "- **Fast route**: if \\(x = \\sqrt{p} + \\sqrt{q}\\) and both simplify to the same surd, join them first and square one term: \\(\\sqrt{20} + \\sqrt{5} = 3\\sqrt{5}\\), so \\(x^2 = 45\\). If they stay unlike, expand with the middle term instead.",
      formula: {
        label: "Splitting a root, like surds, and the square of a sum of surds",
        latex: "\\sqrt{ab} = \\sqrt{a}\\sqrt{b} \\qquad m\\sqrt{a} + n\\sqrt{a} = (m + n)\\sqrt{a} \\qquad (\\sqrt{a} \\pm \\sqrt{b})^2 = a + b \\pm 2\\sqrt{ab}",
        symbols: [
          { symbol: "a, b", meaning: "the positive numbers under the roots" },
          { symbol: "m, n", meaning: "the numbers in front of like surds" },
        ],
      },
      authoredExample: {
        prompt: "If \\(x = \\sqrt{48} - \\sqrt{12}\\), find \\(x^2\\).",
        steps: [
          "\\(\\sqrt{48} = \\sqrt{16}\\sqrt{3} = 4\\sqrt{3}\\) and \\(\\sqrt{12} = 2\\sqrt{3}\\).",
          "So \\(x = 2\\sqrt{3}\\) and \\(x^2 = 4 \\times 3 = 12\\).",
          "Check by expanding: \\(48 + 12 - 2\\sqrt{576} = 60 - 48 = 12\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "Expand \\((\\sqrt{7} - \\sqrt{3})^2\\).",
        steps: [
          "\\(a + b = 7 + 3 = 10\\), and the middle term is \\(2\\sqrt{21}\\), taken away.",
        ],
        answer: "\\(10 - 2\\sqrt{21}\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\(\\sqrt{98}\\).", answer: "\\(7\\sqrt{2}\\) (\\(\\sqrt{49}\\sqrt{2}\\))" },
        { prompt: "Simplify \\(\\sqrt{75} - \\sqrt{27}\\).", answer: "\\(2\\sqrt{3}\\) (\\(5\\sqrt{3} - 3\\sqrt{3}\\))" },
        { prompt: "Expand \\((\\sqrt{5} + \\sqrt{3})^2\\).", answer: "\\(8 + 2\\sqrt{15}\\)" },
        { prompt: "If \\(x = \\sqrt{18} + \\sqrt{2}\\), find \\(x^2\\).", answer: "32 (\\(x = 4\\sqrt{2}\\))" },
        { prompt: "Find \\(\\frac{\\sqrt{80}}{\\sqrt{5}}\\).", answer: "4 (\\(\\sqrt{16}\\))" },
      ],
      pyqExampleId: "2b8734b5-f76a-431a-888c-1cb798571921",
      traps: [
        {
          title: "Adding the numbers under unlike roots",
          body: "\\(\\sqrt{2} + \\sqrt{8}\\) is not \\(\\sqrt{10}\\). Since \\(\\sqrt{8} = 2\\sqrt{2}\\), the sum is \\(3\\sqrt{2}\\).",
        },
        {
          title: "Squaring a sum of surds without the middle term",
          body: "\\((\\sqrt{5} + \\sqrt{2})^2\\) is \\(7 + 2\\sqrt{10}\\). Writing only \\(5 + 2 = 7\\) loses the \\(2\\sqrt{ab}\\) part.",
        },
        {
          title: "Taking out a square factor that is not the largest",
          body:
            "\\(\\sqrt{72} = 2\\sqrt{18}\\) is true but not finished, because 18 still holds a 9. Take out 36 at once to reach \\(6\\sqrt{2}\\), or the like surds will not show.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslsisu-identities",
      name: "Square identities as shortcuts",
      intuition:
        "Some long sums are a square in disguise. When the middle number is exactly twice the product of the other two, the three terms fold into one square, and pages of decimal multiplication shrink to a single division.",
      definition:
        "- \\((a + b)^2 - (a - b)^2 = 4ab\\): the squares and the \\(2ab\\) terms of the two brackets do not cancel; the \\(2ab\\) terms add.\n" +
        "- \\((a + b)^2 + (a - b)^2 = 2(a^2 + b^2)\\): here the \\(2ab\\) terms cancel.\n" +
        "- \\(a^2 - b^2 = (a - b)(a + b)\\), and \\(a^2 + 2ab + b^2 = (a + b)^2\\).\n" +
        "- **With surds**: \\((\\sqrt{p} + \\sqrt{q})^2 - (\\sqrt{p} - \\sqrt{q})^2 = 4\\sqrt{pq}\\), with no expanding needed.\n" +
        "- **Spotting the square**: in \\(\\frac{a^2 + k + b^2}{a^2 - b^2}\\), test whether \\(k = 2ab\\). Checking the last digit of \\(2ab\\) is a quick first test. If it fits, the value is \\(\\frac{(a + b)^2}{(a - b)(a + b)} = \\frac{a + b}{a - b}\\).\n" +
        "- The fold is safe only when the middle term is exactly \\(2ab\\). If it is not, work the numbers out directly.",
      formula: {
        label: "The square identities",
        latex: "(a + b)^2 - (a - b)^2 = 4ab \\qquad (a + b)^2 + (a - b)^2 = 2(a^2 + b^2) \\qquad a^2 - b^2 = (a - b)(a + b)",
      },
      authoredExample: {
        prompt: "Find the value of \\(\\frac{(3.75)^2 + 9.375 + (1.25)^2}{(3.75)^2 - (1.25)^2}\\).",
        steps: [
          "Test the middle term: \\(2 \\times 3.75 \\times 1.25 = 2 \\times 4.6875 = 9.375\\). It is \\(2ab\\).",
          "So the top is \\((3.75 + 1.25)^2 = 5^2\\) and the bottom is \\((3.75 - 1.25)(3.75 + 1.25) = 2.5 \\times 5\\).",
          "Value \\(= \\frac{5}{2.5} = 2\\).",
          "Check directly: \\(14.0625 + 9.375 + 1.5625 = 25\\) and \\(14.0625 - 1.5625 = 12.5\\); \\(25 \\div 12.5 = 2\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Find \\((\\sqrt{7} + \\sqrt{5})^2 - (\\sqrt{7} - \\sqrt{5})^2\\).",
        steps: ["This is \\(4ab\\) with \\(a = \\sqrt{7}\\), \\(b = \\sqrt{5}\\): \\(4\\sqrt{35}\\)."],
        answer: "\\(4\\sqrt{35}\\)",
      },
      practiceSet: [
        { prompt: "Find \\((\\sqrt{10} + \\sqrt{3})^2 - (\\sqrt{10} - \\sqrt{3})^2\\).", answer: "\\(4\\sqrt{30}\\)" },
        { prompt: "Find \\((\\sqrt{6} + 1)^2 + (\\sqrt{6} - 1)^2\\).", answer: "14 (\\(2(6 + 1)\\))" },
        { prompt: "Find \\(57^2 - 43^2\\) without squaring either number.", answer: "1400 (\\(14 \\times 100\\))" },
        { prompt: "Find \\(\\frac{(8.6)^2 - (1.4)^2}{8.6 + 1.4}\\).", answer: "7.2 (\\(8.6 - 1.4\\))" },
      ],
      pyqExampleId: "b9c27ada-8f8f-4563-b47b-8a2ef2d61d75",
      traps: [
        {
          title: "Taking the difference of the two squares as 2ab",
          body: "\\((a + b)^2 - (a - b)^2\\) is \\(4ab\\). One bracket has \\(+2ab\\) and the other \\(-2ab\\), so subtracting gives \\(2ab + 2ab\\).",
        },
        {
          title: "Folding into a square without testing the middle term",
          body:
            "\\(a^2 + k + b^2\\) is \\((a + b)^2\\) only when \\(k = 2ab\\) exactly. Multiply it out once before you rely on the shortcut.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslsisu-rationalise",
      name: "Clearing a root from the denominator",
      intuition:
        "A root below a fraction line is hard to divide by. Its partner with the sign flipped, the conjugate, multiplies with it to give a whole number, because the root terms cancel. Multiply top and bottom by that partner and the root moves to the top, where it is harmless.",
      definition:
        "- **The conjugate** of \\(a + \\sqrt{b}\\) is \\(a - \\sqrt{b}\\), and of \\(\\sqrt{a} + \\sqrt{b}\\) it is \\(\\sqrt{a} - \\sqrt{b}\\).\n" +
        "- Their product has no root: \\((a + \\sqrt{b})(a - \\sqrt{b}) = a^2 - b\\) and \\((\\sqrt{a} + \\sqrt{b})(\\sqrt{a} - \\sqrt{b}) = a - b\\).\n" +
        "- **To rationalise**, multiply the top AND the bottom by the conjugate of the bottom. For a single root, multiply by the root itself: \\(\\frac{1}{\\sqrt{a}} = \\frac{\\sqrt{a}}{a}\\).\n" +
        "- **Fast route for a reciprocal**: if \\(a^2 - b = 1\\), then \\(\\frac{1}{a - \\sqrt{b}} = a + \\sqrt{b}\\) at once. So for \\(x = a - \\sqrt{b}\\), \\(x + \\frac{1}{x} = 2a\\) and \\(x - \\frac{1}{x} = -2\\sqrt{b}\\).\n" +
        "- The fast route needs \\(a^2 - b = 1\\). Otherwise divide the conjugate by \\(a^2 - b\\).",
      formula: {
        label: "Rationalising a denominator with its conjugate",
        latex: "\\frac{1}{a + \\sqrt{b}} = \\frac{a - \\sqrt{b}}{a^2 - b} \\qquad (\\sqrt{a} + \\sqrt{b})(\\sqrt{a} - \\sqrt{b}) = a - b",
        symbols: [
          { symbol: "a, b", meaning: "positive numbers, with b not a perfect square" },
        ],
      },
      authoredExample: {
        prompt: "Rationalise and simplify \\(\\frac{6}{4 - \\sqrt{10}}\\).",
        steps: [
          "Multiply top and bottom by the conjugate \\(4 + \\sqrt{10}\\).",
          "Bottom: \\(16 - 10 = 6\\). Top: \\(6(4 + \\sqrt{10})\\).",
          "The 6s cancel: the value is \\(4 + \\sqrt{10}\\).",
          "Check in decimals: \\(6 \\div 0.838 \\approx 7.16\\), and \\(4 + 3.162 = 7.162\\).",
        ],
        answer: "\\(4 + \\sqrt{10}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(x = 4 + \\sqrt{15}\\), find \\(x - \\frac{1}{x}\\).",
        steps: [
          "\\(16 - 15 = 1\\), so \\(\\frac{1}{x} = 4 - \\sqrt{15}\\).",
          "\\(x - \\frac{1}{x} = (4 + \\sqrt{15}) - (4 - \\sqrt{15}) = 2\\sqrt{15}\\).",
        ],
        answer: "\\(2\\sqrt{15}\\)",
      },
      practiceSet: [
        { prompt: "Rationalise \\(\\frac{1}{\\sqrt{7}}\\).", answer: "\\(\\frac{\\sqrt{7}}{7}\\)" },
        { prompt: "Rationalise \\(\\frac{3}{\\sqrt{5} - \\sqrt{2}}\\).", answer: "\\(\\sqrt{5} + \\sqrt{2}\\) (bottom \\(5 - 2 = 3\\))" },
        { prompt: "Rationalise \\(\\frac{4}{3 + \\sqrt{5}}\\).", answer: "\\(3 - \\sqrt{5}\\) (bottom \\(9 - 5 = 4\\))" },
        { prompt: "If \\(x = 2 + \\sqrt{3}\\), find \\(x + \\frac{1}{x}\\).", answer: "4 (\\(\\frac{1}{x} = 2 - \\sqrt{3}\\))" },
        { prompt: "If \\(x = \\sqrt{2} + 1\\), find \\(\\frac{1}{x}\\).", answer: "\\(\\sqrt{2} - 1\\)" },
      ],
      pyqExampleId: "6926faf0-55e8-4c09-9abf-49035deba562",
      traps: [
        {
          title: "Multiplying only the bottom by the conjugate",
          body:
            "Multiplying the bottom alone changes the value of the fraction. Multiply the top by the same conjugate, so that you are multiplying by 1.",
        },
        {
          title: "Using the reciprocal shortcut when the bottom is not 1",
          body:
            "\\(\\frac{1}{3 - \\sqrt{2}}\\) is \\(\\frac{3 + \\sqrt{2}}{9 - 2} = \\frac{3 + \\sqrt{2}}{7}\\), not \\(3 + \\sqrt{2}\\). The flip alone works only when \\(a^2 - b = 1\\).",
        },
      ],
    },
  ],
};
