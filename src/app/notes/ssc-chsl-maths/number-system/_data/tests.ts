import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_NS_TESTS_NOTE: SubtopicNote = {
  subtopicName: "Divisibility Tests",
  title: "Divisibility Tests",
  oneLineDefinition:
    "A divisibility test reads a number's digits, by their sum, their alternating sum or the last few of them, to decide whether it divides exactly without doing the division.",
  whyItMatters:
    "Seven questions in the bank, all from the 2024 shifts: a missing digit that makes a number divisible by 9, two missing digits for a divisor such as 88, which option is divisible by 22, what survives a shuffle of the digits, and a two-digit number found from its reverse. A long division would eat the 36 seconds a CHSL question allows; a test takes a few seconds once it is automatic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslnste-digitsum",
      name: "The digit-sum tests and the last-digit tests",
      intuition:
        "Some divisors care only about the end of a number, because 10, 100 and 1000 are already multiples of them. Others, 3 and 9, care only about the digits added up, because every power of 10 is one more than a multiple of 9. Knowing which kind a divisor is tells you where to look.",
      definition:
        "- **By 3:** the digit sum is a multiple of 3. **By 9:** the digit sum is a multiple of 9.\n" +
        "- **By 2:** the last digit is even. **By 5:** the last digit is 0 or 5. **By 10:** the last digit is 0.\n" +
        "- **By 4:** the number formed by the last two digits is a multiple of 4. **By 8:** the last THREE digits form a multiple of 8.\n" +
        "- **A missing digit for 3 or 9:** add the known digits to get S. The missing digit must lift S to a multiple of 3 or 9, and a digit runs only from 0 to 9. For 9 there is usually one answer; for 3 there can be three or four, so read whether the least or the greatest is asked.\n" +
        "- **A shuffle of the digits** keeps the digit sum, so divisibility by 3 and 9 always survives it. The last-digit tests (2, 4, 5, 8, 10) and the test for 11 depend on where the digits sit, so a shuffle can break them.\n" +
        "- **Fast route:** while adding, strike out digits that make 9 (such as 4 and 5, or 2 and 7). What is left gives the same answer for 3 and 9.",
      formula: {
        label: "The digit-sum test",
        latex:
          "9 \\mid N \\Leftrightarrow 9 \\mid (\\text{sum of the digits of } N), \\qquad 3 \\mid N \\Leftrightarrow 3 \\mid (\\text{sum of the digits of } N)",
      },
      authoredExample: {
        prompt: "What is the greatest digit x for which the number 51x426 is divisible by 3?",
        steps: [
          "Digit sum \\(= 5 + 1 + x + 4 + 2 + 6 = 18 + x\\).",
          "18 is already a multiple of 3, so \\(x\\) must be a multiple of 3: \\(x = 0, 3, 6\\) or \\(9\\).",
          "The greatest is \\(x = 9\\). (Check: \\(519426 = 3 \\times 173142\\).)",
        ],
        answer: "9",
      },
      selfCheckExample: {
        prompt: "The number 4k7256 is divisible by 9. What is the digit k?",
        steps: [
          "Digit sum \\(= 4 + k + 7 + 2 + 5 + 6 = 24 + k\\).",
          "The next multiple of 9 is 27, so \\(k = 3\\). The one after, 36, would need \\(k = 12\\), which is not a digit.",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Is 7362 divisible by 4?", answer: "No: 62 is not a multiple of 4" },
        { prompt: "Is 91512 divisible by 8?", answer: "Yes: \\(512 = 8 \\times 64\\)" },
        { prompt: "What is the least digit d for which 3d48 is divisible by 3?", answer: "0 (the digit sum 15 is already a multiple of 3)" },
        { prompt: "A number divisible by 9 has its digits rearranged. Is the new number divisible by 9?", answer: "Yes: the digit sum does not change" },
      ],
      pyqExampleId: "01a32cce-3da8-4cd2-94ea-b1333ddb578f",
      traps: [
        {
          title: "Forgetting that a digit stops at 9",
          body:
            "If the known digits add to 40, the digit for 9 must give 45, so it is 5. A jump to 54 would need 14, which is not a single digit, so only the next multiple counts.",
        },
        {
          title: "Using the last two digits for 8",
          body:
            "The test for 8 needs the last three digits, because 1000 is a multiple of 8 but 100 is not. 2116 ends in 16, a multiple of 8, yet 2116 is not divisible by 8 (116 is not).",
        },
        {
          title: "Expecting every test to survive a shuffle",
          body:
            "Rearranging 132 gives 312 and 123. All three are divisible by 3, but only 132 and 312 are divisible by 4. Only the digit-sum tests for 3 and 9 are safe under a shuffle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslnste-eleven",
      name: "The test for 11 and divisors made of two parts",
      intuition:
        "A big divisor is usually two small ones glued together, like 88 = 8 × 11. If the two parts share no factor, a number divisible by both is divisible by their product, so you run two easy tests in place of one hard one.",
      definition:
        "- **By 11:** add the digits in the odd places (1st, 3rd, 5th, ...) and the digits in the even places. The number is divisible by 11 when the difference of the two sums is 0 or a multiple of 11 (11, 22, or a negative such as \\(-11\\)).\n" +
        "- **A composite divisor:** split it into parts that share no factor and test each part: \\(22 = 2 \\times 11\\), \\(33 = 3 \\times 11\\), \\(36 = 4 \\times 9\\), \\(45 = 5 \\times 9\\), \\(72 = 8 \\times 9\\), \\(88 = 8 \\times 11\\), \\(99 = 9 \\times 11\\).\n" +
        "- The parts must be co-prime. \\(24 = 4 \\times 6\\) does NOT work, since 4 and 6 share 2: 12 passes both tests but is not divisible by 24. Use \\(24 = 3 \\times 8\\).\n" +
        "- **Two missing digits:** settle the last-digit part first (5, 8 or 4 fixes the last digit or two), then use the 11 or the digit-sum part for the other digit.\n" +
        "- 'Natural number' digits run from 1 to 9, so 0 is ruled out: a natural last digit divisible by 5 must be 5.",
      formula: {
        label: "The alternating-sum test for 11",
        latex: "11 \\mid N \\Leftrightarrow 11 \\mid (S_{\\text{odd}} - S_{\\text{even}})",
        symbols: [
          { symbol: "\\(S_{\\text{odd}}\\)", meaning: "sum of the digits in the 1st, 3rd, 5th, ... places" },
          { symbol: "\\(S_{\\text{even}}\\)", meaning: "sum of the digits in the 2nd, 4th, 6th, ... places" },
        ],
      },
      authoredExample: {
        prompt: "Find the digit p for which the number 91p354 is divisible by 33.",
        steps: [
          "\\(33 = 3 \\times 11\\), and 3 and 11 share no factor, so test both.",
          "For 11: digits 9, 1, p, 3, 5, 4. Odd places \\(9 + p + 5 = 14 + p\\); even places \\(1 + 3 + 4 = 8\\). The difference \\(6 + p\\) must be a multiple of 11, so \\(p = 5\\).",
          "For 3: digit sum \\(9 + 1 + 5 + 3 + 5 + 4 = 27\\), a multiple of 3. Both parts pass.",
        ],
        answer: "\\(p = 5\\)",
      },
      selfCheckExample: {
        prompt: "Is 347182 divisible by 22?",
        steps: [
          "It ends in 2, so it is even.",
          "For 11: odd places \\(3 + 7 + 8 = 18\\), even places \\(4 + 1 + 2 = 7\\), difference 11. So it is divisible by 11.",
          "Even and divisible by 11, so it is divisible by 22 (\\(22 \\times 15781 = 347182\\)).",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Is 9284 divisible by 11?", answer: "Yes: \\((9 + 8) - (2 + 4) = 11\\)" },
        { prompt: "Into which two co-prime tests does divisibility by 36 split?", answer: "4 and 9" },
        { prompt: "Is 52416 divisible by 6?", answer: "Yes: it is even and its digit sum 18 is a multiple of 3" },
        { prompt: "Is 61248 divisible by 24?", answer: "Yes: 248 is a multiple of 8 and the digit sum 21 is a multiple of 3" },
      ],
      pyqExampleId: "c9c50cc7-b930-431c-9371-81211cc01b22",
      traps: [
        {
          title: "Splitting a divisor into parts that share a factor",
          body:
            "To test 24, use 3 and 8, not 4 and 6. Parts with a common factor can both pass while the number fails, as 12 does with 4 and 6.",
        },
        {
          title: "Rejecting a difference of 11",
          body:
            "The test for 11 needs the difference to be a MULTIPLE of 11, not zero. A difference of 11, 22 or \\(-11\\) passes just as 0 does.",
        },
        {
          title: "Letting a natural-number digit be 0",
          body:
            "When the digits are called natural numbers, 0 is not allowed. A last digit that must make the number divisible by 5 is then 5.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslnste-place",
      name: "Place value: a number built from its digits",
      intuition:
        "The 7 in 73 is worth seventy, not seven. Writing a number as tens and units turns a riddle about its digits into two short equations, and it also shows why the digit-sum test works: each 10 is a 9 plus 1.",
      definition:
        "- A two-digit number with tens digit \\(a\\) and units digit \\(b\\) is \\(10a + b\\). Reversed, it is \\(10b + a\\).\n" +
        "- The reverse minus the number is \\(9(b - a)\\): always a multiple of 9. The number plus its reverse is \\(11(a + b)\\): always a multiple of 11.\n" +
        "- A three-digit number is \\(100a + 10b + c\\). Reversing it changes it by \\(99(c - a)\\).\n" +
        "- Since \\(10 = 9 + 1\\), a number and its digit sum leave the same remainder on division by 9 (and by 3). That is the reason behind the digit-sum test.\n" +
        "- **Fast route:** in a 'find the number' question, check the options. Keep the ones with the right digit sum, then see which one moves the right way when reversed.",
      formula: {
        label: "A two-digit number and its reverse",
        latex: "(10b + a) - (10a + b) = 9(b - a), \\qquad (10a + b) + (10b + a) = 11(a + b)",
      },
      authoredExample: {
        prompt:
          "The digits of a two-digit number add up to 11. When the digits are reversed, the number decreases by 45. Find the number.",
        steps: [
          "Let the number be \\(10a + b\\). Reversing lowers it by \\(9(a - b) = 45\\), so \\(a - b = 5\\).",
          "With \\(a + b = 11\\): add the two equations to get \\(2a = 16\\), so \\(a = 8\\) and \\(b = 3\\).",
          "The number is 83. (Check: \\(83 - 38 = 45\\) and \\(8 + 3 = 11\\).)",
        ],
        answer: "83",
      },
      selfCheckExample: {
        prompt:
          "A two-digit number added to its reverse gives 121, and its tens digit is 3 more than its units digit. Find the number.",
        steps: [
          "\\(11(a + b) = 121\\), so \\(a + b = 11\\). Also \\(a - b = 3\\).",
          "\\(a = 7\\), \\(b = 4\\): the number is 74 (\\(74 + 47 = 121\\)).",
        ],
        answer: "74",
      },
      practiceSet: [
        { prompt: "By how much does 82 decrease when its digits are reversed?", answer: "54, which is \\(9 \\times 6\\)" },
        { prompt: "A two-digit number and its reverse differ by 63. What is the difference of its two digits?", answer: "7" },
        { prompt: "By how much is 715 greater than 517?", answer: "198, which is \\(99 \\times 2\\)" },
        { prompt: "What remainder does 4705 leave when divided by 9?", answer: "7, the remainder of its digit sum 16" },
      ],
      pyqExampleId: "d9878c8e-9a2c-4c05-8836-c39d7eaf1970",
      traps: [
        {
          title: "Writing the number as the sum of its digits",
          body:
            "A number with digits \\(a\\) and \\(b\\) is \\(10a + b\\), not \\(a + b\\). Setting up \\(a + b\\) as the number loses the tens and every equation after it.",
        },
        {
          title: "Answering with the reversed number",
          body:
            "A number and its reverse have the same digit sum, so both sit among the options. If reversing makes the number BIGGER, the original has the smaller tens digit; if it makes it smaller, the larger.",
        },
      ],
    },
  ],
};
