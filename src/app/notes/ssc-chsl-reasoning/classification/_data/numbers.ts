import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RCL_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Number Classification",
  title: "Number Classification",
  oneLineDefinition:
    "A number classification gives four numbers, four number pairs or four sets of three, where three follow one rule and one does not, and asks for the one that does not.",
  whyItMatters:
    "Seven questions in the bank, all from the 2025 shifts: one about single numbers, three about number pairs and three about sets of three. Six are EASY and one MODERATE. The rules are school arithmetic, so the marks go to the student who tries the rules in a fixed order and checks all four options.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrclnu-property",
      name: "Single numbers: prime, square, cube or multiple",
      intuition:
        "When the options are plain numbers, each one is judged on its own. Three share a property, such as being prime or being a perfect square, and the fourth lacks it. Test the quick properties first and stop as soon as exactly one number stands apart.",
      definition:
        "Try these tests in order:\n" +
        "1. **Odd or even.** If three are even and one is odd, you are nearly done.\n" +
        "2. **Prime or composite.** A prime has exactly two factors, 1 and itself.\n" +
        "3. **Perfect square or cube** (49, 64, 125, 144).\n" +
        "4. **A common factor** such as 3, 7 or 11.\n" +
        "- To test a number for being prime, divide only by the primes up to its square root. For 83, \\(9^2 = 81\\) is the last square below it, so try 2, 3, 5 and 7.\n" +
        "- The 25 primes below 100: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.\n" +
        "- A test must leave exactly one number out. If it splits the four two and two, move to the next test.",
      authoredExample: {
        prompt: "Select the odd one out: 49, 77, 91, 53.",
        steps: [
          "All four are odd, so odd or even does not separate them.",
          "Prime test: \\(49 = 7 \\times 7\\), \\(77 = 7 \\times 11\\), \\(91 = 7 \\times 13\\). For 53, try 2, 3, 5 and 7 (\\(7^2 = 49\\) is below 53, \\(11^2 = 121\\) is far above it). None divides 53, so it is prime.",
          "Three are composite and multiples of 7; one is prime.",
        ],
        answer: "53",
      },
      selfCheckExample: {
        prompt: "Select the odd one out: 64, 125, 27, 81.",
        steps: [
          "\\(64 = 4^3\\), \\(125 = 5^3\\), \\(27 = 3^3\\): three perfect cubes.",
          "\\(81 = 9^2\\) is a square but not a cube (\\(4^3 = 64\\), \\(5^3 = 125\\)).",
        ],
        answer: "81",
      },
      practiceSet: [
        { prompt: "Is 91 a prime number?", answer: "No", method: "\\(91 = 7 \\times 13\\)." },
        { prompt: "Which of these is prime: 57, 59, 63?", answer: "59", method: "\\(57 = 3 \\times 19\\) and \\(63 = 7 \\times 9\\)." },
        { prompt: "Select the odd one out: 36, 100, 144, 120.", answer: "120", method: "The other three are perfect squares." },
        {
          prompt: "To decide whether 89 is prime, which is the largest prime you need to divide by?",
          answer: "7",
          method: "\\(9^2 = 81\\) is below 89 and \\(10^2 = 100\\) is above it, so the primes up to 9 are enough.",
        },
      ],
      pyqExampleId: "a6f53b61-8493-418b-851f-6f09df9052fa",
      traps: [
        {
          title: "Putting 1 among the primes",
          body: "1 has only one factor, so it is neither prime nor composite. The smallest prime is 2, and it is the only even prime.",
        },
        {
          title: "Taking every odd number as prime",
          body: "51, 87 and 91 look prime but are not: \\(51 = 3 \\times 17\\), \\(87 = 3 \\times 29\\), \\(91 = 7 \\times 13\\). Divide before you decide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrclnu-pairs",
      name: "Number pairs: one rule from left to right",
      intuition:
        "In a pair question each option is two numbers, and the right one is made from the left one by the same rule in three options. The sizes of the two numbers tell you which rule to try first.",
      definition:
        "Look at how the two numbers compare in size, then test:\n" +
        "1. **Close in size:** the difference. Subtract in full for every option.\n" +
        "2. **One a few times the other:** the ratio. Divide the bigger by the smaller, whichever side it is on.\n" +
        "3. **The right far bigger:** a square or cube of the left, then a square or cube plus or minus a small number.\n" +
        "4. **Still nothing:** the left times its next number, \\(n \\times (n + 1)\\).\n" +
        "- Read the NOTE in the stem: use the numbers whole. 13 may be squared, but it may not be split into 1 and 3.\n" +
        "- Speed move: test the rule on the first option, then go straight to the option that looks least like the others.",
      formula: {
        label: "The pair rules to try",
        latex: "b = a + d \\qquad b = k \\times a \\qquad b = a^2 \\pm d \\qquad b = a^3 \\pm d \\qquad b = a(a + 1)",
        symbols: [
          { symbol: "\\(a, b\\)", meaning: "the left and right numbers of a pair" },
          { symbol: "d", meaning: "a fixed number added or taken away, the same in every pair" },
          { symbol: "k", meaning: "a fixed multiplier, the same in every pair" },
        ],
      },
      authoredExample: {
        prompt: "Select the odd pair: (a) (23, 92) (b) (31, 124) (c) (17, 68) (d) (26, 102)",
        steps: [
          "The right number is about four times the left, so try a ratio: \\(92 \\div 23 = 4\\).",
          "\\(31 \\times 4 = 124\\) and \\(17 \\times 4 = 68\\) fit.",
          "\\(26 \\times 4 = 104\\), not 102, so (d) breaks the rule.",
        ],
        answer: "(d) (26, 102)",
      },
      selfCheckExample: {
        prompt: "Select the odd pair: (15, 226), (9, 82), (12, 145), (7, 48).",
        steps: [
          "The right number is near the square of the left: \\(15^2 = 225\\), \\(9^2 = 81\\), \\(12^2 = 144\\). Each right number is the square plus 1.",
          "\\(7^2 + 1 = 50\\), not 48. (48 is \\(7^2 - 1\\).)",
        ],
        answer: "(7, 48)",
      },
      practiceSet: [
        {
          prompt: "The pairs (4527, 4139) and (3811, 3423) follow one rule. What number goes with 6050?",
          answer: "5662",
          method: "Each right number is 388 less than the left.",
        },
        {
          prompt: "Which pair breaks the rule 'right = left squared': (14, 196), (16, 256), (18, 314)?",
          answer: "(18, 314)",
          method: "\\(18^2 = 324\\).",
        },
        { prompt: "The pairs (6, 216) and (4, 64) follow one rule. What number goes with 5?", answer: "125", method: "The right number is the cube of the left." },
        {
          prompt: "The pairs (8, 72) and (5, 30) follow the rule right = left × (left + 1). What number goes with 9?",
          answer: "90",
          method: "\\(9 \\times 10 = 90\\).",
        },
      ],
      pyqExampleId: "bc844842-191c-442e-954c-578d78acffd6",
      traps: [
        {
          title: "Dividing the small number by the big one",
          body: "The bigger number may sit on the left. In (1452, 484) the left is three times the right; dividing 484 by 1452 gives a fraction and hides the rule. Always divide the bigger by the smaller.",
        },
        {
          title: "Judging a difference by its last digits",
          body: "(7315, 6725) and (5408, 4828) look alike, but the gaps are 590 and 580. Subtract every pair in full before you call two gaps equal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrclnu-sets",
      name: "Sets of three: a step, a multiple or a build",
      intuition:
        "Here each option is a group of three numbers tied together inside the group. The tie is usually one of three kinds: the same step between neighbours, fixed multiples of the first number, or a number built from the ones before it.",
      definition:
        "Test the kinds in this order:\n" +
        "1. **A constant step:** the same difference from the first to the second as from the second to the third, such as (52, 45, 38).\n" +
        "2. **Multiples of the first:** divide the second and third by the first. (12, 36, 48) is the first number times 3 and times 4.\n" +
        "3. **A build:** the second is made from the first (\\(3a - 1\\), \\(2a + 5\\)) and the third from the first two (their sum or difference).\n" +
        "- Check both links in every option. Most wrong options pass one link and fail the other.",
      authoredExample: {
        prompt: "Select the odd group: (a) (12, 35, 23) (b) (20, 59, 39) (c) (15, 44, 29) (d) (18, 53, 36)",
        steps: [
          "Steps: 12 to 35 is +23 and 35 to 23 is −12, while 20 to 59 is +39. The steps change, so this is not a constant step.",
          "The second number is close to three times the first: \\(3 \\times 12 - 1 = 35\\), \\(3 \\times 20 - 1 = 59\\), \\(3 \\times 15 - 1 = 44\\), \\(3 \\times 18 - 1 = 53\\). All four pass this link.",
          "The third number is the second minus the first: \\(35 - 12 = 23\\), \\(59 - 20 = 39\\), \\(44 - 15 = 29\\). But \\(53 - 18 = 35\\), not 36.",
        ],
        answer: "(d) (18, 53, 36)",
      },
      selfCheckExample: {
        prompt: "Select the odd group: (48, 42, 36), (75, 69, 63), (31, 25, 19), (60, 53, 47).",
        steps: [
          "Three groups fall by 6 at each step: 48, 42, 36; 75, 69, 63; 31, 25, 19.",
          "60 to 53 is a fall of 7, so the last group breaks the step.",
        ],
        answer: "(60, 53, 47)",
      },
      practiceSet: [
        {
          prompt: "The groups (11, 33, 44) and (9, 27, 36) follow one rule. Complete (14, 42, ?).",
          answer: "56",
          method: "The second is 3 times the first and the third is 4 times the first.",
        },
        { prompt: "The group (17, 29, 41) rises by a constant step. What is the step?", answer: "12" },
        {
          prompt: "Which group breaks the rule 'third = first + second': (14, 23, 37), (19, 26, 45), (22, 31, 52)?",
          answer: "(22, 31, 52)",
          method: "\\(22 + 31 = 53\\).",
        },
        {
          prompt: "The group (5, 11, 16) follows the rule second = 2 × first + 1 and third = first + second. Complete (8, ?, ?).",
          answer: "(8, 17, 25)",
        },
      ],
      pyqExampleId: "d16d4590-4918-41ff-a8d7-761f4d45d51f",
      traps: [
        {
          title: "Checking only one link",
          body: "A group can pass the first link and fail the second. Test the second number and the third number in every option, not just the one that looks wrong.",
        },
        {
          title: "A step that holds only once",
          body: "(90, 72, 54) falls by 18 twice, but (90, 72, 56) falls by 18 and then by 16. Work out both steps before you call a step constant.",
        },
      ],
    },
  ],
};
