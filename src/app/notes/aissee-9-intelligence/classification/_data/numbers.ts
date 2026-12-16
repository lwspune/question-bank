import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CL_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Odd Number Out",
  title: "Odd Number Out",
  oneLineDefinition:
    "In an odd-number-out question three numbers (or groups of numbers) share one property or rule and the fourth does not; find the property that fits exactly three.",
  whyItMatters:
    "Four of the eleven questions, two EASY and two MODERATE. Two pick a single number by a property (multiples of 7, prime numbers), and two pick a group of three numbers that breaks the rule the others follow (a difference, a square root plus a number).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9clnu-property",
      name: "A property of the number",
      intuition:
        "Ask a few quick questions about each number: is it prime? Is it a multiple of 3, 7 or 11? Is it a square or a cube? Even or odd? The property that is true for exactly three numbers picks out the fourth.",
      definition:
        "- **Prime:** exactly two factors, 1 and itself (13, 17, 37). The number 1 is **not** prime.\n" +
        "- **Multiples:** check 3 (digit sum divisible by 3), 7, 11 and 13.\n" +
        "- **Squares** (16, 25, 36) and **cubes** (27, 64, 125).\n" +
        "- Numbers like **51, 57, 91** look prime but are not: \\(51 = 3 \\times 17\\), \\(57 = 3 \\times 19\\), \\(91 = 7 \\times 13\\).",
      formula: {
        label: "Test for 3",
        latex: "\\text{digit sum divisible by } 3 \\;\\Rightarrow\\; \\text{number divisible by } 3",
      },
      authoredExample: {
        prompt: "Find the odd one out: 21, 35, 56, 66",
        steps: [
          "\\(21 = 7 \\times 3\\), \\(35 = 7 \\times 5\\), \\(56 = 7 \\times 8\\): multiples of 7.",
          "\\(66 = 6 \\times 11\\) is not a multiple of 7.",
        ],
        answer: "66",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: 16, 25, 36, 48",
        steps: ["16, 25 and 36 are squares; 48 is not."],
        answer: "48",
      },
      practiceSet: [
        { prompt: "Find the odd one out: 19, 23, 29, 33", answer: "33", method: "\\(33 = 3 \\times 11\\); the others are prime." },
        { prompt: "Find the odd one out: 27, 64, 100, 125", answer: "100", method: "The others are cubes." },
        { prompt: "Find the odd one out: 24, 36, 48, 54", answer: "54", method: "The others are multiples of 12." },
        { prompt: "Find the odd one out: 39, 51, 57, 61", answer: "61", method: "61 is prime; the others are multiples of 3." },
      ],
      pyqExampleId: "e31d5207-d48e-4bd2-aed0-178e1abc8a2a",
      traps: [
        {
          title: "Calling a number prime because it is odd",
          body: "87 and 91 are odd but not prime: \\(87 = 3 \\times 29\\) and \\(91 = 7 \\times 13\\). Test small factors before deciding.",
        },
        {
          title: "Picking a property that fits two",
          body: "Two numbers being even is not enough. The property must hold for exactly three of the four.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9clnu-groups",
      name: "Groups that follow a rule",
      intuition:
        "When each option is a group of numbers, the numbers inside a group are linked by one rule: the first minus the second gives the third, or a square root plus one number gives another. Find a rule that works for one group, test it on the others, and the group that fails is the answer.",
      definition:
        "- Try the simple links between the numbers of a group: **add, subtract, multiply, divide**.\n" +
        "- Look for **squares and square roots** (49 and 7, 64 and 8) and **powers** (3, 9, 27).\n" +
        "- The rule must fit **three** groups exactly; the group that fails it is the odd one.",
      formula: {
        label: "Rules to try in a group",
        latex: "a - b = c, \\quad a \\times b = c, \\quad a \\div b = c, \\quad \\sqrt{b} + c = a",
      },
      authoredExample: {
        prompt: "Choose the odd group: (5, 3, 16), (4, 6, 20), (7, 2, 18), (6, 3, 20)",
        steps: [
          "First group: \\((5 + 3) \\times 2 = 16\\). Second: \\((4 + 6) \\times 2 = 20\\). Third: \\((7 + 2) \\times 2 = 18\\).",
          "Fourth: \\((6 + 3) \\times 2 = 18\\), not 20.",
        ],
        answer: "(6, 3, 20)",
      },
      selfCheckExample: {
        prompt: "Choose the odd group: (3, 9, 27), (2, 4, 8), (5, 25, 125), (4, 12, 48)",
        steps: ["Each group is a number, its square and its cube. For 4 that would be (4, 16, 64)."],
        answer: "(4, 12, 48)",
      },
      practiceSet: [
        { prompt: "Choose the odd group: (8, 3, 5), (10, 4, 6), (15, 7, 8), (12, 5, 6)", answer: "(12, 5, 6)", method: "First − second = third; 12 − 5 = 7." },
        { prompt: "Choose the odd group: (2, 3, 6), (4, 5, 20), (3, 7, 21), (6, 2, 14)", answer: "(6, 2, 14)", method: "The product; 6 × 2 = 12." },
        { prompt: "Choose the odd pair: (9, 81), (7, 49), (6, 36), (8, 62)", answer: "(8, 62)", method: "A number and its square; \\(8^2 = 64\\)." },
        { prompt: "Choose the odd group: (6, 2, 3), (12, 4, 3), (20, 5, 4), (18, 3, 5)", answer: "(18, 3, 5)", method: "First ÷ second = third; 18 ÷ 3 = 6." },
      ],
      pyqExampleId: "f57a50e8-d2ae-4803-8c8d-8c7e31da9064",
      traps: [
        {
          title: "Testing the rule on one group only",
          body: "A rule found from the first group must be checked on all four. Only then can you say which one breaks it.",
        },
        {
          title: "Missing a square root",
          body: "When a group holds 25, 49 or 64, think of 5, 7 or 8. The rule often uses the root, not the number itself.",
        },
      ],
    },
  ],
};
