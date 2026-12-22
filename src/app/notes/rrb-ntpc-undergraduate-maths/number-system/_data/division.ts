import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_NS_DIVISION_NOTE: SubtopicNote = {
  subtopicName: "Division Algorithm and Place Value",
  title: "Division Algorithm and Place Value",
  oneLineDefinition:
    "Every whole number can be written in its parts: as divisor times quotient plus remainder, or as ten times its tens digit plus its units digit.",
  whyItMatters:
    "Eleven questions in the bank, all but one EASY: four division sums where the divisor is given as a multiple of both the quotient and the remainder, two on multiples and remainders, and five two-digit numbers whose digits are reversed. Each needs one line of algebra once the number is written in its parts.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrunsdv-algorithm",
      name: "The division algorithm",
      intuition:
        "Dividing is packing into equal groups: the divisor is the group size, the quotient is how many full groups you make, and the remainder is what is left over. Putting the groups back together returns the dividend.",
      definition:
        "- **Dividend = divisor × quotient + remainder**, where the remainder is 0 or more and smaller than the divisor.\n" +
        "- Any one of the four can be found from the other three: divisor \\(= \\frac{\\text{dividend} - \\text{remainder}}{\\text{quotient}}\\).\n" +
        "- **A chained stem** ('the divisor is a times the quotient and b times the remainder'): find the divisor from the remainder first (divisor = b × remainder), then the quotient (divisor ÷ a), then the dividend.\n" +
        "- **Fast route for the options:** dividend minus remainder must be divisible by the divisor, so the options that fail this drop out at once.",
      formula: {
        label: "Division algorithm",
        latex: "N = d \\times q + r, \\qquad 0 \\le r < d",
        symbols: [
          { symbol: "N", meaning: "dividend" },
          { symbol: "d", meaning: "divisor" },
          { symbol: "q", meaning: "quotient" },
          { symbol: "r", meaning: "remainder" },
        ],
      },
      authoredExample: {
        prompt: "In a division sum the divisor is 6 times the quotient and 4 times the remainder. The remainder is 18. Find the dividend.",
        steps: [
          "Divisor \\(= 4 \\times 18 = 72\\).",
          "Quotient \\(= 72 \\div 6 = 12\\).",
          "Dividend \\(= 72 \\times 12 + 18 = 864 + 18 = 882\\).",
        ],
        answer: "882",
      },
      selfCheckExample: {
        prompt: "When a number is divided by 23, the quotient is 41 and 17 is left over. Find the number.",
        steps: ["\\(23 \\times 41 = 943\\).", "\\(943 + 17 = 960\\)."],
        answer: "960",
      },
      practiceSet: [
        { prompt: "A number leaves quotient 15 and remainder 7 when divided by 12. Find the number.", answer: "187", method: "\\(12 \\times 15 + 7 = 187\\)." },
        { prompt: "The dividend is 500, the quotient 23 and the remainder 17. Find the divisor.", answer: "21", method: "\\((500 - 17) \\div 23 = 483 \\div 23 = 21\\)." },
        {
          prompt: "In a division sum the divisor is 8 times the quotient and 2 times the remainder. The remainder is 20. Find the dividend.",
          answer: "220",
          method: "Divisor 40, quotient 5: \\(40 \\times 5 + 20 = 220\\).",
        },
        { prompt: "Can a division by 13 leave a remainder of 13?", answer: "No: a remainder of 13 means one more 13 fits" },
      ],
      pyqExampleId: "961fc02a-f1b5-4862-a45e-c604fbc48d42",
      traps: [
        {
          title: "Starting a chained stem from the quotient",
          body: "In 'the divisor is a times the quotient and b times the remainder', only the remainder is given as a number. Find the divisor from it first; the quotient comes after.",
        },
        {
          title: "A remainder that is not smaller than the divisor",
          body: "A remainder equal to or larger than the divisor means one more full group fits. If your working gives one, the quotient is too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunsdv-multiple",
      name: "The largest and smallest multiples, and divisors that leave a remainder",
      intuition:
        "Dividing the largest number of a given size by d tells you how far it overshoots the last multiple of d; take that overshoot away and you land on the multiple. In the same way, a number that leaves r when it divides M fits exactly into what is left after r is taken away.",
      definition:
        "- **Largest n-digit multiple of d:** divide 999...9 (n nines) by d and take away what is left over.\n" +
        "- **Smallest n-digit multiple of d:** divide 10...0 by d; if the remainder is r, add \\(d - r\\) (or nothing when r is 0).\n" +
        "- **A divisor that leaves r:** if N divides M and leaves r, then N divides \\(M - r\\), and N must be greater than r. List the divisors of \\(M - r\\) and drop those not greater than r.",
      formula: {
        label: "Multiples at the edge, and a divisor with a remainder",
        latex: "\\text{largest} = 99\\ldots9 - r \\qquad N \\mid (M - r),\\; N > r",
      },
      authoredExample: {
        prompt: "What is the largest four-digit number exactly divisible by 73?",
        steps: [
          "\\(9999 \\div 73\\): \\(73 \\times 136 = 9928\\), remainder \\(9999 - 9928 = 71\\).",
          "Largest multiple \\(= 9999 - 71 = 9928\\).",
        ],
        answer: "9928",
      },
      selfCheckExample: {
        prompt: "What is the smallest four-digit number exactly divisible by 47?",
        steps: [
          "\\(47 \\times 21 = 987\\), so 1000 leaves remainder 13.",
          "Add \\(47 - 13 = 34\\): \\(1000 + 34 = 1034 = 47 \\times 22\\).",
        ],
        answer: "1034",
      },
      practiceSet: [
        {
          prompt: "A number N divides 150 and leaves remainder 6. What is the greatest value of N?",
          answer: "144",
          method: "N divides \\(150 - 6 = 144\\), and 144 itself is greater than 6.",
        },
        {
          prompt: "How many numbers divide 41 and leave remainder 5?",
          answer: "5",
          method: "They divide 36 and are greater than 5: 6, 9, 12, 18 and 36.",
        },
        { prompt: "What is the largest three-digit multiple of 17?", answer: "986", method: "\\(999 = 17 \\times 58 + 13\\), and \\(999 - 13 = 986\\)." },
        { prompt: "What is the smallest five-digit multiple of 25?", answer: "10000" },
      ],
      pyqExampleId: "eceabfe2-4f2e-4b88-a15c-7bacdc49fa63",
      traps: [
        {
          title: "Keeping a divisor smaller than the remainder",
          body: "4 divides 144, but 4 cannot leave remainder 6 when it divides 150. A divisor that leaves r must be greater than r.",
        },
        {
          title: "Subtracting the remainder for the smallest multiple",
          body: "For the smallest n-digit multiple you go up, not down: add the divisor minus the remainder. Going down drops you to a number with one digit fewer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunsdv-place",
      name: "Two-digit numbers and reversed digits",
      intuition:
        "The digit 4 in 47 is worth 40, not 4. Writing a two-digit number as ten times its tens digit plus its units digit turns every reversed-digits question into two short equations.",
      definition:
        "- A two-digit number with tens digit \\(a\\) and units digit \\(b\\) is \\(10a + b\\); reversed, it is \\(10b + a\\).\n" +
        "- Reversed minus original \\(= 9(b - a)\\), so 'reversing adds 36' means \\(b - a = 4\\).\n" +
        "- Original plus reversed \\(= 11(a + b)\\).\n" +
        "- 'k times the sum of its digits' gives \\(10a + b = k(a + b)\\); collect the a terms and the b terms to get a ratio of the digits.\n" +
        "- **Fast route:** check each option's digit sum and digit difference against the stem; usually only one option passes both.",
      formula: {
        label: "Place value of two digits",
        latex: "\\overline{ab} = 10a + b \\qquad \\overline{ba} - \\overline{ab} = 9(b - a) \\qquad \\overline{ab} + \\overline{ba} = 11(a + b)",
      },
      authoredExample: {
        prompt: "The digits of a two-digit number add up to 10. Reversing the digits makes the number 54 less. Find the number.",
        steps: [
          "\\(a + b = 10\\), and the number falls by \\(9(a - b) = 54\\), so \\(a - b = 6\\).",
          "Adding: \\(2a = 16\\), so \\(a = 8\\) and \\(b = 2\\).",
          "Check: \\(82 - 28 = 54\\).",
        ],
        answer: "82",
      },
      selfCheckExample: {
        prompt: "A two-digit number is 7 times the sum of its digits, and its tens digit is 4 more than its units digit. Find the number.",
        steps: [
          "\\(10a + b = 7(a + b)\\) gives \\(3a = 6b\\), so \\(a = 2b\\).",
          "\\(a - b = 4\\) gives \\(b = 4\\) and \\(a = 8\\).",
          "Check: \\(84 = 7 \\times 12\\).",
        ],
        answer: "84",
      },
      practiceSet: [
        { prompt: "A two-digit number and its reverse add up to 121. What is the sum of its digits?", answer: "11", method: "\\(11(a + b) = 121\\)." },
        { prompt: "A two-digit number minus its reverse is 45. What is the difference between its digits?", answer: "5", method: "\\(9(a - b) = 45\\)." },
        {
          prompt: "The digits of a two-digit number add up to 8, and the number is 18 more than its reverse. Find the number.",
          answer: "53",
          method: "\\(a - b = 2\\) and \\(a + b = 8\\).",
        },
        { prompt: "Can a two-digit number and its reverse differ by 40?", answer: "No: the difference is always a multiple of 9" },
      ],
      pyqExampleId: "a98a45f3-fd9f-4316-9171-1e1600b37f23",
      traps: [
        {
          title: "Writing the number as the sum of its digits",
          body: "A number with digits a and b is worth \\(10a + b\\), not \\(a + b\\). The tens digit carries ten times its face value.",
        },
        {
          title: "Getting the direction of the reversal wrong",
          body: "If the reversed number is larger, the units digit is the bigger digit. 'Reversing adds 18' means \\(b - a = 2\\), not \\(a - b = 2\\).",
        },
      ],
    },
  ],
};
