import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RAN_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Number Set Analogy",
  title: "Number Set Analogy",
  oneLineDefinition:
    "In a number analogy the given pairs or sets follow one rule built from whole-number operations, and the right option is the only one that the same rule turns into its printed numbers.",
  whyItMatters:
    "Thirty-one questions in the bank, twenty-eight EASY and three MODERATE: eleven pairs and twenty sets of three. The question forbids breaking a number into its digits, so the rule always works on whole numbers. The fast route is to guess the rule from the first set, confirm it on the second, then compute it for each option.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurannu-pairs",
      name: "Number pairs: one or two operations",
      intuition:
        "In a pair, the second number is made from the first. Compare their sizes: about the same means add or subtract; about double or seven times means multiply, often with a small number added or taken away.",
      definition:
        "1. Divide the second number by the first, roughly. Close to 1: the rule is add or subtract (73 and 91: add 18). Close to a whole number k: the rule is times k, plus or minus a little.\n" +
        "2. Find the 'little' from the first pair: 47 and 96 is \\(47 \\times 2 = 94\\), plus 2.\n" +
        "3. Confirm the rule on the second pair before you test any option.\n" +
        "4. Apply the rule to each option's first number and compare with its second number.\n" +
        "- The size guess is safe with two-digit numbers. With small numbers such as 3 and 9, several rules fit (times 3, add 6, square), so the second pair decides.",
      formula: {
        label: "Multiply, then adjust",
        latex: "b = k \\times a \\pm c, \\qquad k \\approx \\frac{b}{a}",
        symbols: [
          { symbol: "a", meaning: "the first number of the pair" },
          { symbol: "b", meaning: "the second number of the pair" },
          { symbol: "k", meaning: "the whole-number multiplier" },
          { symbol: "c", meaning: "the small number added or taken away" },
        ],
      },
      authoredExample: {
        prompt:
          "Select the set in which the numbers are related in the same way as 23, 163 and 31, 219. (a) 27, 190 (b) 18, 128 (c) 35, 246 (d) 42, 293",
        steps: [
          "163 is about 7 times 23: \\(23 \\times 7 = 161\\), and \\(163 = 161 + 2\\).",
          "Check: \\(31 \\times 7 + 2 = 217 + 2 = 219\\). The rule is times 7, plus 2.",
          "(a) \\(27 \\times 7 + 2 = 191\\), (c) \\(35 \\times 7 + 2 = 247\\), (d) \\(42 \\times 7 + 2 = 296\\): none matches.",
          "(b) \\(18 \\times 7 + 2 = 126 + 2 = 128\\).",
        ],
        answer: "(b) 18, 128",
      },
      selfCheckExample: {
        prompt: "Which pair follows the same rule as 64, 81 and 125, 142? (a) 73, 91 (b) 48, 65 (c) 92, 108 (d) 37, 55",
        steps: [
          "\\(81 - 64 = 17\\) and \\(142 - 125 = 17\\): the rule is add 17.",
          "\\(48 + 17 = 65\\). The others give 90, 109 and 54.",
        ],
        answer: "(b) 48, 65",
      },
      practiceSet: [
        { prompt: "What rule turns 16 into 52 and 21 into 67?", answer: "Times 3, plus 4" },
        { prompt: "What rule turns 45 into 31 and 80 into 66?", answer: "Subtract 14" },
        { prompt: "With the rule 'times 5, minus 3', what number does 12 make?", answer: "57" },
        { prompt: "Does the pair 14, 85 follow the rule 'times 6, plus 1'?", answer: "Yes", method: "\\(14 \\times 6 = 84\\), and \\(84 + 1 = 85\\)." },
      ],
      pyqExampleId: "a777d1bc-bdbe-419c-bc06-367ff24aa1ff",
      traps: [
        {
          title: "Testing the rule on one pair only",
          body:
            "8 and 16 fits 'times 2' and also 'add 8'. Only the second given pair can tell them apart. Never test the options before both given pairs agree on one rule.",
        },
        {
          title: "Accepting 'about right'",
          body:
            "A wrong option is usually 1 or 2 away from the rule's value, such as 244 where the rule gives 246. Compute each option exactly; do not judge it by eye.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurannu-squares",
      name: "Squares in a pair or a set",
      intuition:
        "When the second number is roughly the first number squared, the rule is the square plus or minus a little, or the square of the next number up or down.",
      definition:
        "- Know these squares by heart: \\(11^2 = 121\\), \\(12^2 = 144\\), \\(13^2 = 169\\), \\(14^2 = 196\\), \\(15^2 = 225\\), \\(16^2 = 256\\), \\(17^2 = 289\\), \\(18^2 = 324\\), \\(19^2 = 361\\), \\(20^2 = 400\\), \\(21^2 = 441\\), \\(22^2 = 484\\), \\(23^2 = 529\\), \\(24^2 = 576\\), \\(25^2 = 625\\).\n" +
        "- If the second number is near \\(a^2\\), find the difference: 21 and 442 is \\(441 + 1\\).\n" +
        "- If it is a perfect square but not \\(a^2\\), try the next number: 15 and 256 is \\(16^2\\).\n" +
        "- A square can also sit inside a set of three: (4, 17, 21) is \\(4^2 + 1 = 17\\), then \\(4 + 17 = 21\\).",
      formula: {
        label: "Square rules",
        latex: "b = a^2 \\pm c \\qquad \\text{or} \\qquad b = (a \\pm 1)^2",
        symbols: [
          { symbol: "a", meaning: "the first number" },
          { symbol: "b", meaning: "the second number" },
          { symbol: "c", meaning: "a small number, usually 1" },
        ],
      },
      authoredExample: {
        prompt:
          "Select the pair related in the same way as 16, 255 and 23, 528. (a) 14, 197 (b) 19, 360 (c) 21, 442 (d) 25, 626",
        steps: [
          "\\(16^2 = 256\\), and 255 is 1 less. \\(23^2 = 529\\), and 528 is 1 less. The rule is square, minus 1.",
          "(a) \\(14^2 - 1 = 195\\), (c) \\(21^2 - 1 = 440\\), (d) \\(25^2 - 1 = 624\\): all three add 1 instead.",
          "(b) \\(19^2 - 1 = 361 - 1 = 360\\).",
        ],
        answer: "(b) 19, 360",
      },
      selfCheckExample: {
        prompt: "Which pair follows the same rule as 12, 121 and 21, 400? (a) 16, 225 (b) 18, 324 (c) 14, 196 (d) 25, 575",
        steps: [
          "121 is \\(11^2\\) and 400 is \\(20^2\\): the rule is the square of one less.",
          "16 gives \\(15^2 = 225\\). The others: \\(17^2 = 289\\), \\(13^2 = 169\\), \\(24^2 = 576\\).",
        ],
        answer: "(a) 16, 225",
      },
      practiceSet: [
        { prompt: "What is \\(17^2\\)?", answer: "289" },
        { prompt: "What rule turns 12 into 145 and 15 into 226?", answer: "Square, then add 1" },
        { prompt: "What rule turns 9 into 100 and 14 into 225?", answer: "Square the next number up", method: "\\(10^2 = 100\\) and \\(15^2 = 225\\)." },
        { prompt: "With the rule 'square, then subtract 4', what number does 21 make?", answer: "437" },
      ],
      pyqExampleId: "911143c2-4547-4e81-b261-86ea72ed9ff5",
      traps: [
        {
          title: "Missing the plus or minus 1",
          body:
            "When the rule is square plus 1, an option such as 16, 256 is printed beside the right one: \\(16^2 = 256\\) is a pure square, a different rule. Check the exact difference on both given pairs.",
        },
        {
          title: "Squaring the wrong number",
          body:
            "15 and 256 is not 15 squared plus something: \\(15^2 = 225\\), and 256 is \\(16^2\\). When the second number is itself a perfect square, test the square of the next number first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurannu-products",
      name: "Sets of three: the product rule",
      intuition:
        "In a set of three, one number is usually made from the other two. When that number is large, multiply the other two and see how far off you are.",
      definition:
        "1. Find the largest number in the set. If it is far bigger than the other two added together, multiply the other two.\n" +
        "2. Compare the product with the large number: equal, a little more or less (\\(16 \\times 9 = 144\\), and 141 is 3 less), or a whole multiple of it (two or three times the product).\n" +
        "3. See where the large number sits. It may be third, or in the middle: in (11, 44, 4) the 44 is made from 11 and 4.\n" +
        "4. Confirm on the second set, then compute for each option.",
      formula: {
        label: "Product rule",
        latex: "c = a \\times b \\pm k \\qquad \\text{or} \\qquad c = m \\times a \\times b",
        symbols: [
          { symbol: "a, b", meaning: "the two smaller numbers" },
          { symbol: "c", meaning: "the number made from them" },
          { symbol: "k", meaning: "a small number added or taken away" },
          { symbol: "m", meaning: "a small multiplier such as 2 or 3" },
        ],
      },
      authoredExample: {
        prompt:
          "Select the set related in the same way as (14, 6, 88) and (9, 11, 103). (a) (12, 7, 88) (b) (8, 13, 106) (c) (15, 5, 77) (d) (10, 9, 95)",
        steps: [
          "\\(14 \\times 6 = 84\\), and 88 is 4 more. \\(9 \\times 11 = 99\\), and 103 is 4 more. The rule is product plus 4.",
          "(b) \\(8 \\times 13 + 4 = 108\\), (c) \\(15 \\times 5 + 4 = 79\\), (d) \\(10 \\times 9 + 4 = 94\\): none matches.",
          "(a) \\(12 \\times 7 + 4 = 84 + 4 = 88\\).",
        ],
        answer: "(a) (12, 7, 88)",
      },
      selfCheckExample: {
        prompt: "Which set follows the same rule as (7, 31, 4) and (5, 33, 6)? (a) (8, 43, 5) (b) (9, 31, 3) (c) (6, 40, 6) (d) (4, 29, 7)",
        steps: [
          "The middle number is the outer two multiplied, plus 3: \\(7 \\times 4 + 3 = 31\\) and \\(5 \\times 6 + 3 = 33\\).",
          "(a) \\(8 \\times 5 + 3 = 43\\). The others give 30, 39 and 31.",
        ],
        answer: "(a) (8, 43, 5)",
      },
      practiceSet: [
        { prompt: "In the set (13, 4, 52), how is 52 made?", answer: "\\(13 \\times 4\\)" },
        { prompt: "In the set (9, 7, 189), how is 189 made?", answer: "Three times the product", method: "\\(9 \\times 7 = 63\\), and \\(3 \\times 63 = 189\\)." },
        { prompt: "With the rule 'product plus 5', what is the third number of the set (11, 6, ?)", answer: "71" },
        { prompt: "Does the set (16, 3, 50) follow the rule 'product plus 2'?", answer: "Yes", method: "\\(16 \\times 3 = 48\\), and \\(48 + 2 = 50\\)." },
      ],
      pyqExampleId: "281fbf62-c371-4efd-a189-7ed2563b913b",
      traps: [
        {
          title: "Missing the multiplier",
          body:
            "(13, 5, 195) is not 'product plus something': \\(13 \\times 5 = 65\\), and \\(195 = 3 \\times 65\\). When the large number is far more than the product, divide it by the product before you look for an added number.",
        },
        {
          title: "Assuming the made number is last",
          body:
            "In (11, 44, 4) the made number sits in the middle. Find the largest number first: it is usually the one made from the other two, wherever it is printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurannu-sums",
      name: "Sets of three: sums and steps",
      intuition:
        "When the three numbers are close in size, the rule is addition: the numbers step up or down by fixed amounts, or one number is the other two added, plus a constant.",
      definition:
        "- **Steps:** write the differences between neighbours. (62, 66, 74) steps +4, then +8. The right option has the same two steps.\n" +
        "- **Both from the first:** the later numbers may both come from the first: (140, 125, 161) is the first minus 15 and the first plus 21.\n" +
        "- **Sum plus a constant:** the largest number may be the other two added, plus a fixed number: (18, 11, 41) is \\(18 + 11 + 12\\).\n" +
        "- **Difference:** the third may be the second minus the first: (150, 171, 21).\n" +
        "- **Half:** the second may be half the first, and the third that half plus a number: (48, 24, 33).\n" +
        "- Test the first relation on every option; it usually strikes two. The second relation settles the rest.",
      authoredExample: {
        prompt:
          "Select the set related in the same way as (47, 52, 61) and (128, 133, 142). (a) (76, 81, 91) (b) (205, 210, 219) (c) (63, 69, 78) (d) (91, 96, 104)",
        steps: [
          "\\(47 + 5 = 52\\) and \\(52 + 9 = 61\\). \\(128 + 5 = 133\\) and \\(133 + 9 = 142\\). Steps +5, +9.",
          "First step on every option: (c) steps +6. Strike it.",
          "Second step: (a) \\(81 + 9 = 90\\), not 91. (d) \\(96 + 9 = 105\\), not 104. Strike both.",
          "(b) \\(205 + 5 = 210\\) and \\(210 + 9 = 219\\).",
        ],
        answer: "(b) (205, 210, 219)",
      },
      selfCheckExample: {
        prompt: "Which set follows the same rule as (21, 58, 17) and (9, 44, 15)? (a) (14, 51, 17) (b) (30, 70, 18) (c) (12, 45, 11) (d) (25, 62, 19)",
        steps: [
          "The middle number is the outer two added, plus 20: \\(21 + 17 + 20 = 58\\) and \\(9 + 15 + 20 = 44\\).",
          "(a) \\(14 + 17 + 20 = 51\\). The others give 68, 43 and 64.",
        ],
        answer: "(a) (14, 51, 17)",
      },
      practiceSet: [
        { prompt: "What are the steps in the set (34, 41, 55)?", answer: "+7, then +14" },
        { prompt: "In the set (26, 19, 55), how is 55 made from 26 and 19?", answer: "Their sum plus 10" },
        { prompt: "In the set (120, 165, 45), how is 45 made?", answer: "\\(165 - 120\\)" },
        { prompt: "A set starts at 90 and steps 5 down, then 10 down. Write the set.", answer: "(90, 85, 75)" },
      ],
      pyqExampleId: "4b45cbdb-1fa4-44e0-ac86-6ad3affd9b03",
      traps: [
        {
          title: "Checking only one step",
          body:
            "An option such as (74, 68, 55) passes a first step of 6 down and fails the second (13 down where 12 was needed). Options are built to pass one relation, so test both.",
        },
        {
          title: "Adding the wrong pair",
          body:
            "In (8, 35, 12) the middle number is the outer two added, plus 15. Adding the first two (43) finds no rule. When the largest number is in the middle, add the outer numbers.",
        },
      ],
    },
  ],
};
