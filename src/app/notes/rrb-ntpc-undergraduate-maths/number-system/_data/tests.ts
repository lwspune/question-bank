import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_NS_TESTS_NOTE: SubtopicNote = {
  subtopicName: "Divisibility Tests",
  title: "Divisibility Tests",
  oneLineDefinition:
    "A divisibility rule looks at the end of a number or at a sum of its digits and answers 'does it divide?' without long division, often giving the remainder too.",
  whyItMatters:
    "Twelve questions in the bank, all but one EASY: which option is divisible by 6, 7 or 11, which numbers fail for 68 or 88, and how much to add to a number to reach a multiple. A test takes a few seconds once it is automatic, which matters when RRB NTPC allows about 54 seconds a question and takes a third of a mark for each wrong answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrunste-table",
      name: "The tests for 2, 3, 4, 5, 6, 8, 9 and 10, and checking 7",
      intuition:
        "10 is divisible by 2 and 5, 100 by 4, and 1000 by 8, so everything left of the last one, two or three digits is already a multiple of those divisors. And every power of 10 is 1 more than a multiple of 9, so a number and its digit sum always leave equal remainders on 3 and on 9.",
      definition:
        "- **2:** the last digit is even. **5:** the last digit is 0 or 5. **10:** the last digit is 0.\n" +
        "- **4:** the last two digits make a multiple of 4. **8:** the last three digits make a multiple of 8.\n" +
        "- **3:** the digit sum is a multiple of 3. **9:** the digit sum is a multiple of 9.\n" +
        "- **6:** the number is even **and** its digit sum is a multiple of 3.\n" +
        "- **7:** double the last digit and subtract it from the rest; repeat until the number is small. For 3,409: \\(340 - 18 = 322\\), then \\(32 - 4 = 28\\), a multiple of 7, so 3,409 is too.\n" +
        "- **Remainders come free:** the remainder on 8 is the remainder of the last three digits, and the remainder on 9 is the remainder of the digit sum.",
      formula: {
        label: "Remainders read from the digits",
        latex: "N \\bmod 9 = (\\text{digit sum}) \\bmod 9 \\qquad N \\bmod 8 = (\\text{last three digits}) \\bmod 8",
      },
      authoredExample: {
        prompt: "Which of 3,15,428 and 2,46,912 is divisible by 6?",
        steps: [
          "Both are even, so the test for 3 decides.",
          "3,15,428: digit sum \\(3 + 1 + 5 + 4 + 2 + 8 = 23\\), not a multiple of 3.",
          "2,46,912: digit sum \\(2 + 4 + 6 + 9 + 1 + 2 = 24\\), a multiple of 3.",
        ],
        answer: "2,46,912",
      },
      selfCheckExample: {
        prompt: "What is the remainder when 58,316 is divided by 8?",
        steps: ["Only the last three digits matter: \\(316 = 8 \\times 39 + 4\\)."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Is 7,344 divisible by 4?", answer: "Yes: 44 is a multiple of 4" },
        {
          prompt: "Is 1,267 divisible by 7?",
          answer: "Yes",
          method: "\\(126 - 14 = 112\\), then \\(11 - 4 = 7\\).",
        },
        {
          prompt: "What is the remainder when 8,05,421 is divided by 9?",
          answer: "2",
          method: "Digit sum \\(8 + 0 + 5 + 4 + 2 + 1 = 20\\), and \\(20 = 9 \\times 2 + 2\\).",
        },
        { prompt: "Is 61,250 divisible by 2, by 5 and by 10?", answer: "Yes to all three: it ends in 0" },
      ],
      pyqExampleId: "c7cd7a0e-5005-4a65-a260-a19e3c00da18",
      traps: [
        {
          title: "Using the last two digits for 8",
          body: "The test for 8 needs the last three digits. In 1,124 the last two digits, 24, are a multiple of 8, but 124 is not, so 1,124 is not divisible by 8.",
        },
        {
          title: "Testing 6 with the digit sum alone",
          body: "2,571 passes the test for 3 (its digits add to 15) but ends in an odd digit, so 6 does not divide it. Divisibility by 6 needs the test for 2 as well.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunste-eleven",
      name: "The alternating test for 11",
      intuition:
        "Every power of 10 sits one step from a multiple of 11: 10 is 11 minus 1, 100 is 99 plus 1, 1000 is 1001 minus 1. So the digits count alternately plus and minus, and that signed total leaves the same remainder on 11 as the whole number.",
      definition:
        "- Count positions starting at the **units digit**, which is position 1; the tens digit is position 2.\n" +
        "- Total the digits in odd positions, total the digits in even positions, and take the second total from the first.\n" +
        "- If the difference is 0 or a multiple of 11 (including a negative one such as \\(-11\\)), the number is divisible by 11.\n" +
        "- The difference also gives the remainder: odd-place sum minus even-place sum, brought into the range 0 to 10 by adding or taking away 11.",
      formula: {
        label: "Test for 11",
        latex: "(\\text{odd-place sum}) - (\\text{even-place sum}) \\in \\{0, \\pm 11, \\pm 22, \\dots\\}",
      },
      authoredExample: {
        prompt: "Is 5,28,374 divisible by 11?",
        steps: [
          "Reading from the units digit: 4, 7, 3, 8, 2, 5.",
          "Positions 1, 3, 5: \\(4 + 3 + 2 = 9\\). Positions 2, 4, 6: \\(7 + 8 + 5 = 20\\).",
          "\\(9 - 20 = -11\\), a multiple of 11.",
        ],
        answer: "Yes (\\(528374 = 11 \\times 48034\\))",
      },
      selfCheckExample: {
        prompt: "What is the remainder when 7,316 is divided by 11?",
        steps: [
          "From the right: 6, 1, 3, 7. Odd places \\(6 + 3 = 9\\), even places \\(1 + 7 = 8\\).",
          "\\(9 - 8 = 1\\), so the remainder is 1. Check: \\(7316 = 11 \\times 665 + 1\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        {
          prompt: "Is 9,152 divisible by 11?",
          answer: "Yes",
          method: "Odd places \\(2 + 1 = 3\\), even places \\(5 + 9 = 14\\); \\(3 - 14 = -11\\).",
        },
        {
          prompt: "Is 6,345 divisible by 11?",
          answer: "No",
          method: "Odd places \\(5 + 3 = 8\\), even places \\(4 + 6 = 10\\); the difference \\(-2\\) is not a multiple of 11.",
        },
        { prompt: "Is 1,21,121 divisible by 11?", answer: "Yes: both place sums are 4" },
        { prompt: "Which two-digit numbers are divisible by 11?", answer: "11, 22, 33, ..., 99: those with both digits equal" },
      ],
      pyqExampleId: "3f215c1c-bdf1-454c-b565-355fb21ebc08",
      traps: [
        {
          title: "Treating a negative difference as a fail",
          body: "A difference of \\(-11\\) or \\(-22\\) is a multiple of 11, so the number passes. Only the size of the difference matters, not its sign.",
        },
        {
          title: "Reading a remainder straight off a negative difference",
          body: "For 41 the difference is \\(1 - 4 = -3\\). The remainder on 11 is \\(-3 + 11 = 8\\), not 3: \\(41 = 11 \\times 3 + 8\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunste-composite",
      name: "Splitting a divisor into co-prime parts",
      intuition:
        "A number divisible by two co-prime numbers is divisible by their product, because neither part can borrow a factor from the other. That lets you test a large divisor such as 72 with two tests you already know, 8 and 9.",
      definition:
        "- To test a composite divisor, split it into **co-prime** parts and run each part's test.\n" +
        "- Useful splits: \\(12 = 4 \\times 3\\), \\(15 = 3 \\times 5\\), \\(18 = 2 \\times 9\\), \\(36 = 4 \\times 9\\), \\(45 = 5 \\times 9\\), \\(72 = 8 \\times 9\\), \\(132 = 4 \\times 3 \\times 11\\).\n" +
        "- Only co-prime parts work: 4 and 6 share 2, so passing both does not prove divisibility by 24.\n" +
        "- **Fast route:** to find the option that is **not** divisible, run the cheapest test first (the last digits). One failed part settles it.",
      formula: {
        label: "Common co-prime splits",
        latex: "12 = 4 \\times 3 \\quad 18 = 2 \\times 9 \\quad 36 = 4 \\times 9 \\quad 45 = 5 \\times 9 \\quad 72 = 8 \\times 9",
      },
      authoredExample: {
        prompt: "Is 31,752 divisible by 72?",
        steps: [
          "\\(72 = 8 \\times 9\\), and 8 and 9 are co-prime.",
          "Test for 8: \\(752 = 8 \\times 94\\). It passes.",
          "Test for 9: \\(3 + 1 + 7 + 5 + 2 = 18\\). It passes.",
        ],
        answer: "Yes (\\(31752 = 72 \\times 441\\))",
      },
      selfCheckExample: {
        prompt: "Is 4,620 divisible by 132?",
        steps: [
          "\\(132 = 4 \\times 3 \\times 11\\), three co-prime parts.",
          "4: the last two digits, 20, pass. 3: the digit sum 12 passes.",
          "11: odd places \\(0 + 6 = 6\\), even places \\(2 + 4 = 6\\), difference 0. It passes.",
        ],
        answer: "Yes (\\(4620 = 132 \\times 35\\))",
      },
      practiceSet: [
        { prompt: "Is 2,316 divisible by 12?", answer: "Yes: 16 is a multiple of 4 and the digit sum 12 is a multiple of 3" },
        { prompt: "Is 5,430 divisible by 18?", answer: "No: it is even, but its digit sum 12 is not a multiple of 9" },
        {
          prompt: "Why does a number divisible by 4 and by 6 not have to be divisible by 24?",
          answer: "4 and 6 share the factor 2; 12 is divisible by both but not by 24",
        },
        { prompt: "Is 7,425 divisible by 45?", answer: "Yes: it ends in 5 and its digit sum is 18" },
      ],
      pyqExampleId: "902b7589-d096-4361-95e2-0995ae0e66d5",
      traps: [
        {
          title: "Multiplying two divisors that share a factor",
          body: "12 passes the tests for 4 and for 6, yet 12 is not divisible by 24. Only co-prime parts can be multiplied back together.",
        },
        {
          title: "Running every test after one has failed",
          body: "When one co-prime part fails, the number is not divisible by the whole divisor. Stop there and move to the next option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunste-topup",
      name: "Topping a number up to the nearest multiple",
      intuition:
        "Once you know what a number leaves over, you know how far it sits from the multiples on either side: the remainder is the distance down, and the divisor minus the remainder is the distance up.",
      definition:
        "- Find the remainder \\(r\\) on division by \\(d\\), with a test or a short division.\n" +
        "- Least number to **subtract**: \\(r\\). Least number to **add**: \\(d - r\\) (or 0 when \\(r = 0\\)).\n" +
        "- **Nearest multiple:** \\(r\\) below or \\(d - r\\) above, whichever is smaller.\n" +
        "- **Writing a digit \\(x\\) at the end** of \\(N\\) gives \\(10N + x\\). Find the remainder of \\(10N\\) on \\(d\\); then \\(x = d - r\\), as long as that is a single digit.",
      formula: {
        label: "Distance to a multiple",
        latex: "\\text{subtract } r \\qquad \\text{add } d - r",
        symbols: [
          { symbol: "d", meaning: "the divisor" },
          { symbol: "r", meaning: "the remainder the number leaves on d" },
        ],
      },
      authoredExample: {
        prompt: "What is the smallest number you can add to 6,827 to get a multiple of 9?",
        steps: [
          "Digit sum \\(6 + 8 + 2 + 7 = 23\\), so the remainder on 9 is 5.",
          "Add \\(9 - 5 = 4\\): 6,831 has digit sum 18.",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "What is the smallest number you can take away from 52,914 to get a multiple of 11?",
        steps: [
          "From the right: 4, 1, 9, 2, 5. Odd places \\(4 + 9 + 5 = 18\\), even places \\(1 + 2 = 3\\).",
          "\\(18 - 3 = 15\\), which leaves 4 on division by 11, so the remainder is 4.",
          "Subtract 4: \\(52910 = 11 \\times 4810\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        {
          prompt: "What is the nearest number to 3,481 that is divisible by 8?",
          answer: "3,480",
          method: "\\(481 = 8 \\times 60 + 1\\): 1 below, 7 above.",
        },
        {
          prompt: "What is the smallest number you can add to 1,234 to get a multiple of 7?",
          answer: "5",
          method: "\\(1234 = 7 \\times 176 + 2\\), so add \\(7 - 2 = 5\\).",
        },
        {
          prompt: "What is the least digit that can be written at the end of 352 to make the four-digit number divisible by 7?",
          answer: "1",
          method: "\\(3520 = 7 \\times 502 + 6\\), so the digit is \\(7 - 6 = 1\\): \\(3521 = 7 \\times 503\\).",
        },
        {
          prompt: "What is the smallest number you can take away from 9,005 to get a multiple of 3?",
          answer: "2",
          method: "Digit sum 14 leaves 2 on division by 3.",
        },
      ],
      pyqExampleId: "83108ac4-76bc-4aab-908b-2471d12c2551",
      traps: [
        {
          title: "Adding the remainder instead of what is missing",
          body: "A number that leaves 5 on division by 9 needs 4 more to reach a multiple, not 5. Adding the remainder only doubles it.",
        },
        {
          title: "Looking for the nearest multiple on one side only",
          body: "3,486 leaves 6 on division by 8. The multiple below is 6 away and the one above is 2 away, so the nearest is 3,488.",
        },
      ],
    },
  ],
};
