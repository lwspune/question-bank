import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_NS_DIGITS_NOTE: SubtopicNote = {
  subtopicName: "Missing Digits",
  title: "Missing Digits",
  oneLineDefinition:
    "Treat the hidden digit as an unknown inside the divisibility rule, then keep only the digits from 0 to 9 that the rule allows.",
  whyItMatters:
    "Thirteen questions in the bank, six of them MODERATE: a number with one or two digits hidden and a divisor from 4 up to 45. Four of them use 24 and ask for the largest or smallest A + B, and the order you run the two tests in decides how long they take.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrunsdg-sum",
      name: "A missing digit from the digit sum",
      intuition:
        "The tests for 3 and 9 only care about the digit sum, so a hidden digit just has to bring the known sum up to the next multiple. A single digit can add at most 9, which leaves only a few choices.",
      definition:
        "- Call the total of the known digits \\(S\\). You need \\(S + x\\) to land on a multiple of 9 (or of 3).\n" +
        "- **Divisor 9:** usually a single digit works, the gap from \\(S\\) up to the next multiple of 9. The exception: when \\(S\\) is a multiple of 9 already, both 0 and 9 work.\n" +
        "- **Divisor 3:** usually three digits work, spaced 3 apart (for example 1, 4 and 7).\n" +
        "- With **two** unknown digits, their sum can be anything from 0 to 18, so \\(S + A + B\\) may reach one multiple of 9 or two. List the possible sums before you choose.\n" +
        "- 'Least' or 'greatest' in the stem tells you which of the allowed values to pick.",
      formula: {
        label: "The hidden digit completes a multiple",
        latex: "S + x \\in \\{9, 18, 27, \\dots\\} \\qquad 0 \\le x \\le 9",
        symbols: [
          { symbol: "S", meaning: "the sum of the known digits" },
          { symbol: "x", meaning: "the missing digit" },
        ],
      },
      authoredExample: {
        prompt: "Which digit should replace * in 52*41 so that the number is divisible by 9?",
        steps: [
          "Known digits: \\(5 + 2 + 4 + 1 = 12\\).",
          "The next multiple of 9 is 18, so the digit is \\(18 - 12 = 6\\).",
          "Check: 52,641 has digit sum 18.",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "The five-digit number 4A7B2 is divisible by 9. What values can A + B take?",
        steps: [
          "Known digits: \\(4 + 7 + 2 = 13\\).",
          "\\(A + B\\) lies from 0 to 18, so \\(13 + A + B\\) can be 18 or 27.",
          "So \\(A + B = 5\\) or \\(A + B = 14\\).",
        ],
        answer: "5 or 14",
      },
      practiceSet: [
        { prompt: "What is the smallest digit x for which 31x5 is divisible by 3?", answer: "0", method: "\\(3 + 1 + 5 = 9\\) is already a multiple of 3." },
        { prompt: "Which digit makes 7_284 divisible by 9?", answer: "6", method: "\\(7 + 2 + 8 + 4 = 21\\); 27 needs 6." },
        { prompt: "Which digits x make 2x14 divisible by 3?", answer: "2, 5 and 8", method: "\\(2 + 1 + 4 = 7\\), so \\(7 + x\\) must be 9, 12 or 15." },
        { prompt: "What is the greatest digit that makes 6_51 divisible by 3?", answer: "9", method: "\\(6 + 5 + 1 = 12\\), so x can be 0, 3, 6 or 9." },
      ],
      pyqExampleId: "6ea12261-0115-47c8-8a2e-445262104977",
      traps: [
        {
          title: "Giving one digit for the test for 3",
          body: "The test for 3 usually allows three digits, 3 apart. When a question asks for the least or the greatest, pick from all three, not the first one you find.",
        },
        {
          title: "Missing the second multiple when two digits are hidden",
          body: "Two hidden digits can add up to as much as 18. With a known sum of 13, the total can be 18 or 27, so A + B can be 5 or 14.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunsdg-place",
      name: "A missing digit from the last digits or the test for 11",
      intuition:
        "The tests for 4 and 8 look only at the end of the number, so a hidden digit there leaves a short list of endings to check. The test for 11 turns into a one-line equation in the hidden digit.",
      definition:
        "- **4:** the last two digits must be a multiple of 4. **8:** the last three must be a multiple of 8. List the endings the hidden digit can make and keep those that pass.\n" +
        "- A hidden digit outside the last two (for 4) or last three (for 8) places can be anything.\n" +
        "- **11:** write the odd-place sum minus the even-place sum (places counted from the right) with the hidden digit in it, and set it equal to 0, 11 or \\(-11\\). As the digit runs from 0 to 9, usually only one of these is reachable.",
      formula: {
        label: "Equation from the test for 11",
        latex: "(\\text{odd-place sum}) - (\\text{even-place sum}) \\in \\{0, 11, -11\\}",
      },
      authoredExample: {
        prompt: "Which digit should replace p in the number 6p3 so that it is divisible by 11?",
        steps: [
          "From the right the digits are 3, p, 6.",
          "Odd places \\(3 + 6 = 9\\); the even place holds p.",
          "\\(9 - p = 0\\) gives \\(p = 9\\). Check: \\(693 = 11 \\times 63\\).",
        ],
        answer: "9",
      },
      selfCheckExample: {
        prompt: "Which digits x make the number 5,3x6 divisible by 8?",
        steps: [
          "The last three digits are 3x6, from 306 to 396 in steps of 10.",
          "Multiples of 8 in that list: \\(336 = 8 \\times 42\\) and \\(376 = 8 \\times 47\\).",
        ],
        answer: "3 or 7",
      },
      practiceSet: [
        { prompt: "Which digit x makes 47x6 divisible by 4: 1 or 2?", answer: "1", method: "16 is a multiple of 4; 26 is not." },
        { prompt: "Which digit a makes 8a5 divisible by 11?", answer: "2", method: "\\(5 + 8 - a = 13 - a\\) must be 11, so \\(a = 2\\): \\(825 = 11 \\times 75\\)." },
        { prompt: "Which digits x make 2x8 divisible by 8?", answer: "0, 4 and 8", method: "208, 248 and 288 are multiples of 8." },
        { prompt: "A three-digit number ends in 4. Which tens digits make it divisible by 4?", answer: "Any even digit: 0, 2, 4, 6 or 8" },
      ],
      pyqExampleId: "1b9f556a-5328-4068-9b88-d7feff446dcb",
      traps: [
        {
          title: "Forgetting the minus eleven case",
          body: "The difference in the test for 11 can be \\(-11\\) as well as 0 or 11. When 0 and 11 give no digit from 0 to 9, try \\(-11\\) before you decide no digit works.",
        },
        {
          title: "Using the hundreds digit in the test for 4",
          body: "Only the last two digits decide divisibility by 4. In 7X12 the hidden digit sits in the hundreds place, so every digit works: 12 is a multiple of 4.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunsdg-pair",
      name: "Two hidden digits and two tests at once",
      intuition:
        "A divisor like 24 or 45 is two simple divisors joined together. One of the two tests looks at the last digits and pins the last hidden digit to one or two values. Only then is the digit-sum test short.",
      definition:
        "- Split the divisor into co-prime parts: \\(6 = 2 \\times 3\\), \\(12 = 4 \\times 3\\), \\(24 = 8 \\times 3\\), \\(45 = 5 \\times 9\\), \\(72 = 8 \\times 9\\).\n" +
        "- **First** run the last-digits test (2, 4, 5 or 8). It usually leaves the last digit one or two choices: for 24, an ending 52B passes for B = 0 and 8.\n" +
        "- **Then** run the digit-sum test (3 or 9) for each choice and list the values of the other digit.\n" +
        "- For the **largest** A + B take the largest of these totals; for the **smallest**, the smallest. Check both last-digit choices: neither always wins.\n" +
        "- Read the stem's limits: 'positive digits' rules out 0.",
      formula: {
        label: "Co-prime splits used with hidden digits",
        latex: "12 = 4 \\times 3 \\quad 24 = 8 \\times 3 \\quad 45 = 5 \\times 9 \\quad 72 = 8 \\times 9",
      },
      authoredExample: {
        prompt: "The six-digit number 53A41B is divisible by 72. Find A and B.",
        steps: [
          "\\(72 = 8 \\times 9\\). Test for 8 first: 41B must be a multiple of 8. \\(408 = 8 \\times 51\\), so the next is 416, and B = 6 is the only digit.",
          "Test for 9: \\(5 + 3 + A + 4 + 1 + 6 = 19 + A\\) must be 27, so A = 8.",
          "Check: \\(538416 = 72 \\times 7478\\).",
        ],
        answer: "A = 8, B = 6",
      },
      selfCheckExample: {
        prompt: "The five-digit number 6A84B is divisible by 12. What is the greatest value of A + B?",
        steps: [
          "\\(12 = 4 \\times 3\\). Test for 4: 4B is 40, 44 or 48, so B is 0, 4 or 8.",
          "Test for 3: \\(6 + 8 + 4 = 18\\), so A + B must be a multiple of 3.",
          "B = 8: A is 1, 4 or 7, best A + B = 15. B = 4: best 12. B = 0: best 9.",
        ],
        answer: "15 (the number 67,848)",
      },
      practiceSet: [
        { prompt: "The number 5x2y is divisible by both 10 and 9. Find x.", answer: "2", method: "y = 0, and \\(5 + x + 2 = 9\\) gives x = 2." },
        { prompt: "Which digit B makes 7,31B divisible by both 2 and 5?", answer: "0" },
        { prompt: "The number 84A6 is divisible by 6. Which digits can A be?", answer: "0, 3, 6 or 9", method: "It is even; \\(8 + 4 + 6 = 18\\), so A must be a multiple of 3." },
        { prompt: "The number 2A5B is divisible by 15 and B is not 0. What is the least value of A?", answer: "0", method: "B = 5; \\(2 + 5 + 5 = 12\\) is already a multiple of 3." },
      ],
      pyqExampleId: "b9065043-0cd6-4427-abd8-03acc9c49122",
      traps: [
        {
          title: "Starting with the digit-sum test",
          body: "With two hidden digits the digit-sum test alone allows many pairs. The last-digits test cuts the last digit to one or two values, so run it first.",
        },
        {
          title: "Checking only one ending",
          body: "For 24 both B = 0 and B = 8 can pass the test for 8. A largest A + B usually comes from B = 8 and a smallest from B = 0, but work out both before you answer.",
        },
        {
          title: "Allowing 0 when the digits are positive",
          body: "If the stem says the digits are positive, B = 0 is ruled out, and for 45 only B = 5 passes the test for 5.",
        },
      ],
    },
  ],
};
