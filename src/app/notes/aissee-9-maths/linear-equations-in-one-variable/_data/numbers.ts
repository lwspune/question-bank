import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_LE_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Numbers and Equations",
  title: "Numbers and Equations",
  oneLineDefinition:
    "A linear equation in one variable says two expressions in x are equal; you solve it by doing the same thing to both sides until x stands alone.",
  whyItMatters:
    "Four of the chapter's 13 questions are on this page: one asks which equation matches a sentence, one adds three consecutive multiples of 7, one reverses the digits of a two-digit number, and one changes the top and bottom of a fraction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9lenu-solve",
      name: "Writing and solving an equation",
      intuition:
        "An equation is a balance: the left side weighs the same as the right. Add, subtract, multiply or divide both sides by the same amount and it stays balanced. Keep doing that until x is alone on one side. Turning a sentence into an equation is just translating word by word.",
      definition:
        "- Call the unknown number **x**. \"7 more than x\" is **x + 7**; \"5 less than x\" is **x − 5**; \"3 times x\" is **3x**.\n" +
        "- \"8 times (7 more than x)\" needs a bracket: **8(x + 7)**.\n" +
        "- Moving a term to the other side **changes its sign**: + becomes −, × becomes ÷.\n" +
        "- With fractions, **multiply every term by the LCM** of the denominators first.\n" +
        "- Consecutive numbers: **x, x + 1, x + 2**. Consecutive even or odd numbers: **x, x + 2, x + 4**. Consecutive multiples of k: **kn, kn + k, kn + 2k**.\n" +
        "- Check by putting your answer back into the original words.",
      formula: {
        label: "Solving ax + b = cx + d",
        latex: "ax + b = cx + d \\;\\Rightarrow\\; (a - c)x = d - b \\;\\Rightarrow\\; x = \\frac{d - b}{a - c}",
        symbols: [
          { symbol: "a, c", meaning: "the numbers multiplying x on each side" },
          { symbol: "b, d", meaning: "the plain numbers on each side" },
        ],
      },
      authoredExample: {
        prompt: "Five less than three times a number is equal to the number increased by 11. Write the equation and find the number.",
        steps: [
          "Three times the number, less 5: \\(3x - 5\\). The number increased by 11: \\(x + 11\\).",
          "Equation: \\(3x - 5 = x + 11\\).",
          "Move \\(x\\) to the left and 5 to the right: \\(3x - x = 11 + 5\\), so \\(2x = 16\\) and \\(x = 8\\).",
          "Check: \\(3 \\times 8 - 5 = 19\\) and \\(8 + 11 = 19\\).",
        ],
        answer: "\\(3x - 5 = x + 11\\); the number is 8",
      },
      selfCheckExample: {
        prompt: "The sum of three consecutive numbers is 51. Find the largest of them.",
        steps: ["\\(x + (x + 1) + (x + 2) = 51\\), so \\(3x + 3 = 51\\) and \\(x = 16\\). The numbers are 16, 17, 18."],
        answer: "18",
      },
      practiceSet: [
        { prompt: "Solve 5x − 9 = 2x + 12.", answer: "3x = 21, so x = 7" },
        { prompt: "Six times a number, decreased by 4, equals 20. Write the equation and find the number.", answer: "6x − 4 = 20, so x = 4" },
        { prompt: "The sum of three consecutive multiples of 5 is 105. Find the largest of them.", answer: "15k + 15 = 105, k = 6: 30, 35, 40, so 40" },
        { prompt: "Solve x ÷ 4 + 3 = 8.", answer: "x ÷ 4 = 5, so x = 20" },
      ],
      pyqExampleId: "a81cc7f1-c03c-4599-95ad-cfb81ca1cef5",
      traps: [
        {
          title: "Writing \"5 less than x\" as 5 − x",
          body: "\"5 less than x\" means start with x and take 5 away: x − 5. The order matters for subtraction.",
        },
        {
          title: "Multiplying only the first term of a bracket",
          body: "4 times (x + 6) is 4x + 24, not 4x + 6. The number outside multiplies everything inside.",
        },
        {
          title: "Keeping the sign when a term moves",
          body: "From 2x + 9 = 25, moving 9 across gives 2x = 25 − 9 = 16, not 25 + 9.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9lenu-digits",
      name: "Digit and fraction problems",
      intuition:
        "The number 47 is not 4 + 7. It is 4 tens and 7 ones, so it is 10 × 4 + 7. Writing a two-digit number this way turns a digit puzzle into an equation. A fraction puzzle works the same way: write the top and bottom in terms of one unknown, make the change, and set the new fraction equal to the one given.",
      definition:
        "- A two-digit number with tens digit a and units digit b is **10a + b**. With the digits reversed it is **10b + a**.\n" +
        "- If the digits add to S, call the tens digit a and the units digit **S − a**: one unknown.\n" +
        "- Reversing the digits changes the number by **9 × (difference of the digits)**.\n" +
        "- For a fraction, write the numerator as n and the denominator using n (such as 2n + 5). After the change, **cross-multiply** to solve.\n" +
        "- The question usually wants the **original** number or fraction, not the changed one.",
      formula: {
        label: "Two-digit number",
        latex: "\\text{number} = 10a + b \\qquad \\text{reversed} = 10b + a \\qquad (10a + b) - (10b + a) = 9(a - b)",
        symbols: [
          { symbol: "a", meaning: "the tens digit" },
          { symbol: "b", meaning: "the units digit" },
        ],
      },
      authoredExample: {
        prompt: "The digits of a two-digit number add up to 11. When the digits are reversed, the new number is 27 more than the original. Find the number.",
        steps: [
          "Let the tens digit be \\(a\\); the units digit is \\(11 - a\\).",
          "Number \\(= 10a + (11 - a) = 9a + 11\\). Reversed \\(= 10(11 - a) + a = 110 - 9a\\).",
          "\\((110 - 9a) - (9a + 11) = 27\\), so \\(99 - 18a = 27\\), \\(18a = 72\\) and \\(a = 4\\).",
          "The number is 47. Check: \\(74 - 47 = 27\\).",
        ],
        answer: "47",
      },
      selfCheckExample: {
        prompt: "The denominator of a fraction is 3 more than its numerator. If 2 is added to both, the fraction becomes 3/4. Find the fraction.",
        steps: ["\\(\\frac{n + 2}{n + 5} = \\frac{3}{4}\\), so \\(4n + 8 = 3n + 15\\) and \\(n = 7\\)."],
        answer: "7/10",
      },
      practiceSet: [
        { prompt: "The tens digit of a two-digit number is twice its units digit, and the digits add up to 12. Find the number.", answer: "u + 2u = 12, u = 4: the number is 84" },
        { prompt: "Write the two-digit number whose tens digit is a and units digit is b.", answer: "10a + b" },
        { prompt: "When the digits of a two-digit number are swapped, the number goes down by 36. By how much is the tens digit bigger than the units digit?", answer: "9 × (difference) = 36, so 4" },
        { prompt: "The numerator of a fraction is 5 less than its denominator. If 3 is added to the numerator, the fraction becomes 3/4. Find the fraction.", answer: "(d − 2) ÷ d = 3/4, d = 8: the fraction is 3/8" },
      ],
      pyqExampleId: "7e2fc168-bc5a-475e-8ea5-adf68d967f88",
      traps: [
        {
          title: "Writing a number as the sum of its digits",
          body: "A number with tens digit a and units digit b is 10a + b, not a + b and not a × b.",
        },
        {
          title: "Giving the changed fraction",
          body: "Once you find the numerator, build the ORIGINAL fraction from it. The fraction after the change is the one given in the question.",
        },
        {
          title: "Changing only one part of the fraction",
          body: "If the question changes both the numerator and the denominator, apply both changes before you cross-multiply.",
        },
      ],
    },
  ],
};
