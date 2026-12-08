import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_BA_EXPRESSIONS_NOTE: SubtopicNote = {
  subtopicName: "Algebraic Expressions",
  title: "Algebraic Expressions",
  oneLineDefinition:
    "An algebraic expression uses letters for numbers; you find its value by putting in the numbers, and you simplify it by removing brackets and adding like terms.",
  whyItMatters:
    "Four of the nine questions are on this page, two EASY and two MODERATE: the value of abc for given a, b and c, a sum of powers of 0, a long expression with three kinds of brackets, and what happens when a number is first added to 100 and then taken from 100.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6baex-value",
      name: "Finding the value of an expression",
      intuition:
        "A letter in algebra is a box waiting for a number. To find the value, put each number in its box and do the arithmetic. Letters written side by side are multiplied: abc means a × b × c.",
      definition:
        "- Letters written together are **multiplied**: **abc = a × b × c**, **3x = 3 × x**.\n" +
        "- **Substitute** the given numbers, then follow the order of operations: brackets, powers, × and ÷, + and −.\n" +
        "- **Any non-zero number to the power 0 is 1**: \\(5^0 = 1\\), \\(p^0 = 1\\).\n" +
        "- \\(x^2\\) means x × x, not 2 × x.",
      formula: {
        label: "Power 0",
        latex: "a^0 = 1 \\quad (a \\neq 0) \\qquad abc = a \\times b \\times c",
        symbols: [
          { symbol: "a, b, c", meaning: "any numbers (a not zero for the power 0)" },
        ],
      },
      authoredExample: {
        prompt: "Find the value of \\(2x + y^2\\) when \\(x = 7\\) and \\(y = 3\\).",
        steps: [
          "\\(2x = 2 \\times 7 = 14\\) and \\(y^2 = 3 \\times 3 = 9\\).",
          "\\(14 + 9 = 23\\).",
        ],
        answer: "23",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(xyz\\) when \\(x = 2\\), \\(y = 5\\) and \\(z = 9\\).",
        steps: ["\\(2 \\times 5 \\times 9 = 90\\)."],
        answer: "90",
      },
      practiceSet: [
        { prompt: "Find the value of \\(7^0 + 3^0\\).", answer: "2" },
        { prompt: "Find the value of \\(pq - r\\) when \\(p = 6\\), \\(q = 4\\) and \\(r = 5\\).", answer: "19" },
        { prompt: "Find the value of \\((x^0 + y^0 + z^0) \\times 4\\).", answer: "12" },
        { prompt: "Find the value of \\(3a^2\\) when \\(a = 4\\).", answer: "48" },
      ],
      pyqExampleId: "a9bdb0bc-c03c-48e8-aa2a-407935c3dd66",
      traps: [
        {
          title: "Taking a power of 0 as 0",
          body: "Any non-zero number to the power 0 is 1, not 0. So \\((p^0 + q^0) \\times r^0 = (1 + 1) \\times 1 = 2\\).",
        },
        {
          title: "Adding letters written together",
          body: "abc means a × b × c. With a = 18, b = 10, c = 6 it is 1080, not 18 + 10 + 6.",
        },
        {
          title: "Reading a square as doubling",
          body: "\\(y^2\\) is y × y. When y = 3 it is 9, not 6.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6baex-brackets",
      name: "Removing brackets and adding like terms",
      intuition:
        "Like terms are the same kind of thing: 3 apples and 5 apples make 8 apples, but 3 apples and 5 bananas stay as they are. In algebra, 3b and 5b are like terms and add to 8b; 3b and 5c cannot be added. A minus sign in front of a bracket turns every sign inside it round.",
      definition:
        "- **Like terms** have the same letters: 4a and −a are like; 4a and 4b are not.\n" +
        "- Add or subtract only the **numbers in front** of like terms: 5x − 2x = 3x.\n" +
        "- **+( )**: the bracket just goes. **−( )**: every sign inside **changes**: −(a − b) = −a + b.\n" +
        "- A number in front multiplies every term inside: 3(a − b) = 3a − 3b.\n" +
        "- With several brackets, remove the **innermost** first: ( ), then { }, then [ ].",
      formula: {
        label: "Signs before a bracket",
        latex: "-(a - b) = -a + b \\qquad k(a + b) = ka + kb",
        symbols: [
          { symbol: "k", meaning: "a number multiplying the bracket" },
        ],
      },
      authoredExample: {
        prompt: "Simplify \\(5x - [2y - (x - 3y)]\\).",
        steps: [
          "Innermost first: \\(2y - (x - 3y) = 2y - x + 3y = 5y - x\\).",
          "Then \\(5x - (5y - x) = 5x - 5y + x = 6x - 5y\\).",
        ],
        answer: "\\(6x - 5y\\)",
      },
      selfCheckExample: {
        prompt: "Simplify \\(7a - (3a - 2)\\).",
        steps: ["The minus sign turns \\(-2\\) into \\(+2\\): \\(7a - 3a + 2\\)."],
        answer: "\\(4a + 2\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\(4m + 3n - m + 2n\\).", answer: "\\(3m + 5n\\)" },
        { prompt: "Simplify \\(2(p + 3) - p\\).", answer: "\\(p + 6\\)" },
        { prompt: "A number n is added to 50 to give A and taken from 50 to give B. Find A + B.", answer: "100, because the n's cancel" },
        { prompt: "Simplify \\(10 - [4 - (6 - x)]\\).", answer: "\\(12 - x\\)" },
      ],
      pyqExampleId: "f1dfbfc7-c72f-493a-bbf2-4af2a6bc73fe",
      traps: [
        {
          title: "Changing only the first sign",
          body: "A minus before a bracket changes EVERY sign inside: −(2c − 3b) = −2c + 3b, not −2c − 3b.",
        },
        {
          title: "Multiplying only the first term",
          body: "−3(a − b − 2c) = −3a + 3b + 6c. The 3 multiplies each term in the bracket.",
        },
        {
          title: "Adding unlike terms",
          body: "8c and 3b cannot be joined: 8c + 3b is already as simple as it gets.",
        },
      ],
    },
  ],
};
