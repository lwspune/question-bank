import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_EX_EQUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Fractional Powers and Equations",
  title: "Fractional Powers and Equations",
  oneLineDefinition:
    "A fractional power is a root (a to the power ½ is √a), and when two powers of the same base are equal, their exponents are equal too.",
  whyItMatters:
    "Eight of the chapter's 12 questions are on this page. Two find the value of a fractional power, four find an unknown in a power by making both sides the same base, and two are harder identities (three fractions that add to 1, and z when 2ˣ = 3ʸ = 6ᶻ).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9exeq-roots",
      name: "Roots as powers",
      intuition:
        "What power of 9 gives 3? Since \\(9^{\\frac{1}{2}} \\times 9^{\\frac{1}{2}} = 9^1 = 9\\), the number \\(9^{\\frac{1}{2}}\\) must be the square root of 9, which is 3. In the same way, a power of ⅓ is a cube root. A power like ⅔ means take the cube root, then square it.",
      definition:
        "- **a to the power 1/n is the n-th root of a**: \\(9^{\\frac{1}{2}} = \\sqrt{9} = 3\\) and \\(8^{\\frac{1}{3}} = \\sqrt[3]{8} = 2\\).\n" +
        "- **a to the power m/n**: take the n-th root, then raise it to the power m. Taking the root first keeps the numbers small.\n" +
        "- A **negative** fractional power: work out the positive one, then take the reciprocal.\n" +
        "- √a is a to the power ½, so (√a)ⁿ is a to the power n ÷ 2: (√3)⁶ = 3³ = 27.\n" +
        "- The laws of exponents work for fractional powers too.",
      formula: {
        label: "Fractional powers",
        latex: "a^{\\frac{1}{n}} = \\sqrt[n]{a} \\qquad a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^{m} \\qquad (\\sqrt{a})^{n} = a^{\\frac{n}{2}}",
        symbols: [
          { symbol: "a", meaning: "a positive number" },
          { symbol: "m, n", meaning: "whole numbers, n not zero" },
        ],
      },
      authoredExample: {
        prompt: "Find the value of \\(32^{-\\frac{3}{5}}\\).",
        steps: [
          "The fifth root first: \\(32^{\\frac{1}{5}} = 2\\), since \\(2^5 = 32\\).",
          "Then the power 3: \\(2^3 = 8\\), so \\(32^{\\frac{3}{5}} = 8\\).",
          "The minus sign means the reciprocal: \\(32^{-\\frac{3}{5}} = \\frac{1}{8}\\).",
        ],
        answer: "1/8",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(81^{\\frac{1}{4}}\\).",
        steps: ["\\(3^4 = 81\\), so the fourth root of 81 is 3."],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Find the value of \\(125^{\\frac{2}{3}}\\).", answer: "\\((\\sqrt[3]{125})^2 = 5^2 = 25\\)" },
        { prompt: "Find the value of \\((\\sqrt{2})^{6}\\).", answer: "\\(2^3 = 8\\)" },
        { prompt: "Find the value of \\(16^{-\\frac{1}{2}}\\).", answer: "\\(\\frac{1}{4}\\)" },
        { prompt: "Find the value of \\(\\left(9^{\\frac{3}{2}}\\right)^{\\frac{1}{3}}\\).", answer: "\\(9^{\\frac{1}{2}} = 3\\)" },
      ],
      pyqExampleId: "a0e61909-fc85-4e59-87a4-d658b032b984",
      traps: [
        {
          title: "Dividing instead of taking a root",
          body: "27 to the power ⅓ is the cube root of 27, which is 3. It is not 27 ÷ 3 = 9.",
        },
        {
          title: "Forgetting the reciprocal",
          body: "A negative fractional power still flips the number: 25 to the power −½ is 1/5, not −5.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9exeq-equate",
      name: "Making the bases equal",
      intuition:
        "If 2 to some power equals 2⁹, that power must be 9. So when an unknown sits in a power, rewrite both sides as powers of the same base. Then drop the base and solve the plain equation between the powers.",
      definition:
        "- Write both sides with the **same base**: 8 = 2³, 125 = 5³, (√3)⁸ = 3⁴.\n" +
        "- Combine each side into a single power with the laws (add powers when multiplying).\n" +
        "- If **aˣ = aʸ**, then **x = y**. Solve that equation.\n" +
        "- A sum of equal powers: 3ˣ + 3ˣ + 3ˣ = 3 × 3ˣ = 3ˣ⁺¹. It is not 3³ˣ.",
      formula: {
        label: "Equal powers of the same base",
        latex: "a^{x} = a^{y} \\Rightarrow x = y \\qquad (a > 0,\\ a \\neq 1)",
        symbols: [
          { symbol: "a", meaning: "the common base" },
          { symbol: "x, y", meaning: "the two powers" },
        ],
      },
      authoredExample: {
        prompt: "Find x if \\(2^{3x} \\times 2^{x + 1} = 8^3\\).",
        steps: [
          "Left side: add the powers, \\(3x + (x + 1) = 4x + 1\\), so it is \\(2^{4x + 1}\\).",
          "Right side: \\(8^3 = (2^3)^3 = 2^9\\).",
          "So \\(4x + 1 = 9\\), \\(4x = 8\\) and \\(x = 2\\).",
        ],
        answer: "x = 2",
      },
      selfCheckExample: {
        prompt: "Find x if \\(3^x + 3^x + 3^x = 243\\).",
        steps: ["\\(3 \\times 3^x = 3^{x + 1}\\), and \\(243 = 3^5\\). So \\(x + 1 = 5\\)."],
        answer: "x = 4",
      },
      practiceSet: [
        { prompt: "Find x if \\(5^{x - 2} = 125\\).", answer: "\\(125 = 5^3\\), so x − 2 = 3 and x = 5" },
        { prompt: "Find x if \\((\\sqrt{3})^{8} = 3^x\\).", answer: "\\((\\sqrt{3})^8 = 3^4\\), so x = 4" },
        { prompt: "Find x if \\(4^x = 2^{x + 3}\\).", answer: "\\(2^{2x} = 2^{x + 3}\\), so x = 3" },
        { prompt: "Find m if \\(\\left(\\frac{3}{5}\\right)^{4} \\times \\left(\\frac{3}{5}\\right)^{-7} = \\left(\\frac{3}{5}\\right)^{2m + 1}\\).", answer: "−3 = 2m + 1, so m = −2" },
      ],
      pyqExampleId: "29878401-7b65-4482-9fca-d5d5272ec121",
      traps: [
        {
          title: "Equating powers of different bases",
          body: "From 4ˣ = 2⁶ you cannot say x = 6. First write 4ˣ as 2²ˣ; then 2x = 6 and x = 3.",
        },
        {
          title: "Squaring √a the wrong way",
          body: "(√5)¹⁰ is 5⁵, not 5¹⁰ or 5²⁰. Each √5 is 5 to the power ½, so halve the power.",
        },
        {
          title: "Adding equal powers by adding exponents",
          body: "2ˣ + 2ˣ is 2 × 2ˣ = 2ˣ⁺¹, not 2²ˣ. The laws add exponents only when powers are MULTIPLIED.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9exeq-identities",
      name: "Harder identities with powers",
      intuition:
        "Two tricks crack the hard ones. When several powers are all equal, call their common value k and write each base as a power of k. And when fractions have powers like \\(x^{b - a}\\) in the bottom, multiply top and bottom by \\(x^a\\): the messy terms become simple powers that add up neatly.",
      definition:
        "- If \\(a^x = b^y = k\\), then \\(a = k^{\\frac{1}{x}}\\) and \\(b = k^{\\frac{1}{y}}\\). Then use how the bases are linked, such as 6 = 2 × 3.\n" +
        "- If aˣ = bʸ = (ab)ᶻ, then **1/z = 1/x + 1/y**, so z = xy ÷ (x + y).\n" +
        "- For a fraction like \\(\\frac{1}{1 + x^{b - a}}\\), multiply top and bottom by \\(x^a\\): it becomes \\(\\frac{x^a}{x^a + x^b}\\).\n" +
        "- Powers that cancel: \\(x^{a - b} \\times x^{b - c} \\times x^{c - a} = x^0 = 1\\).",
      formula: {
        label: "Equal powers of linked bases",
        latex: "a^x = b^y = (ab)^z \\;\\Rightarrow\\; \\frac{1}{z} = \\frac{1}{x} + \\frac{1}{y}",
        symbols: [
          { symbol: "a, b", meaning: "two positive bases" },
          { symbol: "x, y, z", meaning: "non-zero powers" },
        ],
      },
      authoredExample: {
        prompt: "Simplify \\(\\frac{1}{1 + x^{b - a}} + \\frac{1}{1 + x^{a - b}}\\), where x is a positive number.",
        steps: [
          "Multiply the top and bottom of the first fraction by \\(x^a\\): it becomes \\(\\frac{x^a}{x^a + x^b}\\).",
          "Multiply the top and bottom of the second by \\(x^b\\): it becomes \\(\\frac{x^b}{x^b + x^a}\\).",
          "Same bottom, so add the tops: \\(\\frac{x^a + x^b}{x^a + x^b} = 1\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "If \\(2^x = 3\\), find \\(8^x\\).",
        steps: ["\\(8^x = (2^3)^x = (2^x)^3 = 3^3\\)."],
        answer: "27",
      },
      practiceSet: [
        { prompt: "If \\(3^a = 5^b = 15^c\\), which is true: \\(\\frac{1}{c} = \\frac{1}{a} + \\frac{1}{b}\\) or \\(c = a + b\\)?", answer: "\\(\\frac{1}{c} = \\frac{1}{a} + \\frac{1}{b}\\), because 15 = 3 × 5" },
        { prompt: "If \\(5^x = 4\\), find \\(25^x\\).", answer: "\\((5^x)^2 = 16\\)" },
        { prompt: "Simplify \\(x^{a - b} \\times x^{b - c} \\times x^{c - a}\\).", answer: "\\(x^0 = 1\\)" },
        { prompt: "If \\(10^x = 2\\) and \\(10^y = 5\\), find \\(x + y\\).", answer: "\\(10^{x + y} = 10\\), so x + y = 1" },
      ],
      pyqExampleId: "7a9a6166-5522-4449-ad92-f9b151a09b32",
      traps: [
        {
          title: "Adding the powers instead of their reciprocals",
          body: "If aˣ = bʸ = (ab)ᶻ, then z is not x + y. The reciprocals add: 1/z = 1/x + 1/y, so for positive x and y, z is smaller than both.",
        },
        {
          title: "Multiplying only the top",
          body: "To change \\(\\frac{1}{1 + x^{b - a}}\\), multiply the top AND the bottom by \\(x^a\\). Multiplying only one of them changes the value.",
        },
      ],
    },
  ],
};
