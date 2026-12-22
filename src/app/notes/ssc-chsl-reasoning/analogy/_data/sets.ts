import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RAN_SETS_NOTE: SubtopicNote = {
  subtopicName: "Number Set Analogy",
  title: "Number Set Analogy",
  oneLineDefinition:
    "A number set analogy gives two sets of three numbers that follow one rule and asks which option set follows the same rule.",
  whyItMatters:
    "Nine questions in the bank, eight EASY and one MODERATE, all from the 2024 shifts. Each set hides two links, and the options are built so that most of them pass one link and fail the other. Find both links on the given sets, then test them on the options in the quickest order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslranse-chain",
      name: "A chain: each number from the one before",
      intuition:
        "In many sets the second number is made from the first and the third from the second, like links in a chain: double, then halve; square, then double. Find each link separately on both given sets.",
      definition:
        "1. Compare the first and second numbers of both given sets. Look for a ratio first, then a square.\n" +
        "2. Compare the second and third numbers the same way. If that fails, compare the first and third.\n" +
        "3. Write the rule as two steps, such as 'second = 3 × first, third = second ÷ 2'.\n" +
        "4. Test each option on step one, strike out the failures, then test the survivors on step two.\n" +
        "- Read the NOTE: the numbers must be used whole. 13 cannot be split into 1 and 3.",
      authoredExample: {
        prompt:
          "(6, 18, 9) and (10, 30, 15) follow the same rule. Which set follows it too?\n\n(a) (14, 42, 21) (b) (14, 42, 28) (c) (12, 42, 21) (d) (13, 39, 26)",
        steps: [
          "First to second: \\(6 \\times 3 = 18\\), \\(10 \\times 3 = 30\\). Second to third: \\(18 \\div 2 = 9\\), \\(30 \\div 2 = 15\\).",
          "Step one: (c) fails, since \\(12 \\times 3 = 36\\), not 42. The other three pass.",
          "Step two: in (a) \\(42 \\div 2 = 21\\), which fits. In (b) half of 42 is 21, not 28, and in (d) half of 39 is 19.5, not 26.",
        ],
        answer: "(a) (14, 42, 21)",
      },
      selfCheckExample: {
        prompt:
          "(4, 16, 20) and (7, 28, 35) follow the same rule. Which set follows it too: (9, 36, 45), (9, 36, 44) or (8, 36, 45)?",
        steps: [
          "Second = 4 × first: 16 and 28. Third = 5 × first: 20 and 35.",
          "(9, 36, 45): \\(4 \\times 9 = 36\\) and \\(5 \\times 9 = 45\\). The other two fail one step each.",
        ],
        answer: "(9, 36, 45)",
      },
      practiceSet: [
        {
          prompt: "(3, 12, 6) and (5, 20, 10) follow a rule. Which fits: (8, 32, 16) or (8, 32, 12)?",
          answer: "(8, 32, 16)",
          method: "Multiply by 4, then halve.",
        },
        { prompt: "(2, 10, 50) and (3, 15, 75) follow a rule. Complete (4, 20, ?).", answer: "100", method: "Each number is 5 times the one before." },
        { prompt: "(88, 44, 22) and (64, 32, 16) follow a rule. Complete (96, 48, ?).", answer: "24", method: "Each number is half the one before." },
        {
          prompt: "(7, 49, 98) and (6, 36, 72) follow a rule. Complete (11, ?, ?).",
          answer: "(11, 121, 242)",
          method: "Square, then double.",
        },
      ],
      pyqExampleId: "74d8ccf6-d4cb-48d8-bbf9-8b08133671c3",
      traps: [
        {
          title: "An option that passes one link",
          body:
            "Most wrong options are right in two places and wrong in one. Never pick a set because its first two numbers fit; check the third against the rule too.",
        },
        {
          title: "Linking the wrong pair",
          body:
            "If second to third shows no clean rule, the third may come from the first instead: in (7, 21, 49) the third is the square of the first, while 21 to 49 has no clean link.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslranse-combine",
      name: "The third number from the first two",
      intuition:
        "In other sets the third number is made from both of the first two together: their sum, their product, the sum of their squares, or the product plus a small number. Try them simplest first.",
      definition:
        "Try, in this order:\n" +
        "1. **Sum** or **difference** of the first two.\n" +
        "2. **Product**, or the product times a fixed number (\\(a \\times b \\times 4\\)).\n" +
        "3. **Product plus or minus** a small number (\\(a \\times b + 5\\)).\n" +
        "4. **Sum of the squares** (\\(a^2 + b^2\\)) or the **square of the product** (\\((a \\times b)^2\\)).\n" +
        "5. A link between the first two as well, such as 'first = 3 × second, third = first + second'.\n" +
        "- Speed move: when the third number is far bigger than the first two, skip the sum and start at the product.",
      formula: {
        label: "The common combining rules",
        latex: "c = a + b \\qquad c = a \\times b \\pm d \\qquad c = a^2 + b^2 \\qquad c = (a \\times b)^2",
        symbols: [
          { symbol: "\\(a, b, c\\)", meaning: "the first, second and third numbers of a set" },
          { symbol: "d", meaning: "a small fixed number, the same in every set" },
        ],
      },
      authoredExample: {
        prompt:
          "(6, 3, 45) and (4, 5, 41) follow the same rule. Which set follows it too?\n\n(a) (7, 2, 51) (b) (8, 1, 65) (c) (5, 6, 60) (d) (3, 9, 91)",
        steps: [
          "Sum and product fail (9 and 18 are far from 45). The sum of squares: \\(36 + 9 = 45\\) and \\(16 + 25 = 41\\).",
          "(a) \\(49 + 4 = 53\\); (b) \\(64 + 1 = 65\\); (c) \\(25 + 36 = 61\\); (d) \\(9 + 81 = 90\\).",
        ],
        answer: "(b) (8, 1, 65)",
      },
      selfCheckExample: {
        prompt:
          "(7, 4, 25) and (9, 6, 51) follow the same rule. Which set follows it too: (5, 8, 37), (5, 8, 43) or (6, 6, 30)?",
        steps: [
          "\\(7 \\times 4 = 28\\) and \\(28 - 3 = 25\\); \\(9 \\times 6 = 54\\) and \\(54 - 3 = 51\\). The rule is the product minus 3.",
          "\\(5 \\times 8 - 3 = 37\\). The other two give 37 and 33, not 43 and 30.",
        ],
        answer: "(5, 8, 37)",
      },
      practiceSet: [
        { prompt: "(12, 5, 17) and (20, 9, 29) follow a rule. What links the third number to the first two?", answer: "The sum." },
        {
          prompt: "(3, 4, 144) and (2, 5, 100) follow the rule third = (first × second) squared. Complete (5, 3, ?).",
          answer: "225",
        },
        { prompt: "(9, 3, 27) and (8, 4, 32) follow a rule. Complete (7, 5, ?).", answer: "35", method: "The product." },
        { prompt: "(15, 6, 9) and (22, 8, 14) follow a rule. Complete (31, 12, ?).", answer: "19", method: "The difference." },
      ],
      pyqExampleId: "e1d96f16-cd1b-4eac-9d72-72be87304ced",
      traps: [
        {
          title: "Sum of squares or square of the sum?",
          body:
            "For 3 and 4, the sum of the squares is \\(9 + 16 = 25\\), but the square of the sum is \\(7^2 = 49\\). Both appear as options, so say which one the given sets use before you calculate.",
        },
        {
          title: "Stopping at the first rule that fits",
          body:
            "A product rule may fit the first set by chance. Check the second set as well; only a rule that fits both given sets is the rule.",
        },
      ],
    },
  ],
};
