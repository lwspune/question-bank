import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_RN_RATIONAL_NOTE: SubtopicNote = {
  subtopicName: "Rational Numbers",
  title: "Rational Numbers",
  oneLineDefinition:
    "A rational number is one that can be written as p/q with q not zero; they follow fixed rules (closure, commutative, associative, identities), and between any two of them lie infinitely many more.",
  whyItMatters:
    "All six questions of the chapter are on this page: three name a property (the multiplicative identity, the associative property, how many rationals lie between two), and three compute or compare (a product with 0 in it, the least of four signed answers, numbers between 2 and 3).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9rnra-properties",
      name: "Properties of rational numbers",
      intuition:
        "The properties are the rules that let you rearrange a sum or a product without changing the answer. Commutative is about ORDER (2 × 3 = 3 × 2); associative is about GROUPING (brackets). The identities are the numbers that change nothing: adding 0, multiplying by 1.",
      definition:
        "- A **rational number** is p/q with p and q integers and **q ≠ 0**. Every integer is rational (5 = 5/1).\n" +
        "- **Additive identity: 0**; **multiplicative identity: 1**.\n" +
        "- **Additive inverse** of a is −a; **multiplicative inverse (reciprocal)** of a/b is b/a (0 has none).\n" +
        "- Between any two rational numbers there are **infinitely many** rational numbers.",
      table: {
        columns: ["Property", "Example", "Holds for + and ×?"],
        rows: [
          { cells: ["Commutative (order)", "a × b = b × a", "Yes; not for − or ÷"] },
          { cells: ["Associative (grouping)", "(a + b) + c = a + (b + c)", "Yes; not for − or ÷"] },
          { cells: ["Distributive", "a × (b + c) = ab + ac", "× over + and −"] },
          { cells: ["Closure", "a + b is rational", "+, −, × always; ÷ except by 0"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which property does 5 + (−3) = (−3) + 5 show?",
        steps: ["Only the order changed."],
        answer: "Commutative property of addition",
      },
      practiceSet: [
        { prompt: "What is the additive identity of rational numbers?", answer: "0" },
        { prompt: "Find the multiplicative inverse of −3/7.", answer: "−7/3" },
        { prompt: "Which property does (4 + 5) + 6 = 4 + (5 + 6) show?", answer: "Associative property of addition" },
        { prompt: "How many rational numbers lie between 1/3 and 1/2?", answer: "Infinitely many" },
      ],
      pyqExampleId: "6d8c06c6-2a6b-4515-a8dd-ec9fc57ad13c",
      traps: [
        {
          title: "Swapping commutative and associative",
          body: "Changed ORDER is commutative. Changed BRACKETS with the order kept is associative.",
        },
        {
          title: "Thinking 0 is the multiplicative identity",
          body: "Multiplying by 0 gives 0, which changes the number. The multiplicative identity is 1; 0 is the identity for addition.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9rnra-operations",
      name: "Working with signs and comparing rationals",
      intuition:
        "Signs follow two rules: like signs make a plus, unlike signs make a minus, for both multiplying and dividing. To compare fractions, turn them into decimals or give them a common denominator. To find a number between two, take their average.",
      definition:
        "- **(+) × (+) = +**, **(−) × (−) = +**, **(+) × (−) = −**; the same for division.\n" +
        "- Do **× and ÷ before + and −** (BODMAS): 3 − 6 × (−5) = 3 + 30.\n" +
        "- Any product with a **factor 0** is 0.\n" +
        "- On the number line, the more negative number is the **smaller**: −48 < −4.\n" +
        "- A rational number between a and b: **(a + b) ÷ 2**.",
      formula: {
        label: "A number between two",
        latex: "a < \\frac{a + b}{2} < b",
        symbols: [
          { symbol: "a, b", meaning: "two rational numbers, a < b" },
        ],
      },
      authoredExample: {
        prompt: "Which is least: −8 × 5, 20 ÷ (−4), 2 − 3 × (−4), (−6) × (−7)?",
        steps: [
          "\\(-8 \\times 5 = -40\\); \\(20 \\div (-4) = -5\\); \\(2 - 3 \\times (-4) = 2 + 12 = 14\\); \\((-6) \\times (-7) = 42\\).",
          "The most negative is \\(-40\\).",
        ],
        answer: "−8 × 5 = −40",
      },
      selfCheckExample: {
        prompt: "Find a rational number between 1/4 and 1/2.",
        steps: ["\\(\\frac{1}{2}\\left(\\frac{1}{4} + \\frac{1}{2}\\right) = \\frac{3}{8}\\)."],
        answer: "3/8 (one of many)",
      },
      practiceSet: [
        { prompt: "Find (−4/5) × (−10/3).", answer: "8/3" },
        { prompt: "Find (7/9) × (−12/5) × 0 × (3/4).", answer: "0" },
        { prompt: "Which is greater, −2/3 or −3/4?", answer: "−2/3 (−0.67 > −0.75)" },
        { prompt: "Is 13/4 between 3 and 4?", answer: "Yes, it is 3.25" },
      ],
      pyqExampleId: "cbc33fc9-4971-450c-8cfd-a97450ce1b93",
      traps: [
        {
          title: "Thinking the bigger digits make a bigger negative",
          body: "−50 is LESS than −5: it is farther left on the number line.",
        },
        {
          title: "Doing the subtraction first",
          body: "4 − 2 × (−3) is 4 + 6 = 10, not 2 × (−3) = −6 from (4 − 2) first. Multiply before you subtract.",
        },
      ],
    },
  ],
};
