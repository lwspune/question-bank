import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RMO_SETS_NOTE: SubtopicNote = {
  subtopicName: "Operations on Number Sets",
  title: "Operations on Number Sets",
  oneLineDefinition:
    "Two sample sets of four numbers are built by the same three steps. Find the steps from the samples, then pick the option that follows all three.",
  whyItMatters:
    "Six questions in the bank, 4 EASY and 2 MODERATE. Five use only adding, taking away, multiplying and dividing; one starts with a square. Each falls to the same routine: read each step, confirm it on the second set, then test the options one step at a time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrmons-rule",
      name: "Reading the three steps from two sets",
      intuition:
        "A set such as 40, 20, 27, 54 hides three small moves: 40 to 20, 20 to 27, 27 to 54. The second sample set uses the same moves on other numbers, which is what lets you tell two possible readings apart.",
      definition:
        "- Work one step at a time, first number to second, second to third, third to fourth.\n" +
        "- For each step try, in this order: **add or take away** (when the two numbers are close), then **multiply or divide** (when one is a clean multiple of the other).\n" +
        "- A step can often be read two ways: 12 to 36 is +24 and also ×3. Read the same step in the second set; the reading that fits both is the rule.\n" +
        "- **Speed move**: test step 1 on all four options first and cross out the ones that fail. Then test step 2 on the options left, then step 3. Most options fall at one step, so you rarely work all twelve.\n" +
        "- The note in the stem forbids splitting a number into its digits: 37 is thirty-seven, never 3 and 7.",
      authoredExample: {
        prompt:
          "Two sets of numbers follow the same operations: 40, 20, 27, 54 and 16, 8, 15, 30. Which option follows them? (a) 24, 12, 19, 38 (b) 30, 15, 21, 42 (c) 50, 25, 32, 60 (d) 18, 9, 16, 34",
        steps: [
          "First set: 40 to 20 is ÷2 (or −20), 20 to 27 is +7, 27 to 54 is ×2.",
          "Second set: 16 to 8 is ÷2 (−20 fails here), 8 to 15 is +7, 15 to 30 is ×2. Rule: ÷2, +7, ×2.",
          "Step 1 holds in every option. Step 2: 15 + 7 is 22, not 21, so (b) goes. Step 3: 32 × 2 is 64, not 60, so (c) goes; 16 × 2 is 32, not 34, so (d) goes.",
          "(a): \\(24 \\div 2 = 12\\), \\(12 + 7 = 19\\), \\(19 \\times 2 = 38\\).",
        ],
        answer: "(a) 24, 12, 19, 38",
      },
      selfCheckExample: {
        prompt:
          "Two sets of numbers follow the same operations: 9, 36, 30, 10 and 6, 24, 18, 6. Which option follows them? (a) 7, 28, 21, 9 (b) 15, 60, 54, 16 (c) 12, 48, 42, 14 (d) 3, 12, 6, 3",
        steps: [
          "Rule from both sets: ×4, then −6, then ÷3.",
          "(a) fails at step 2: \\(28 - 6 = 22\\). (b) fails at step 3: \\(54 \\div 3 = 18\\). (d) fails at step 3: \\(6 \\div 3 = 2\\).",
          "(c): \\(12 \\times 4 = 48\\), \\(48 - 6 = 42\\), \\(42 \\div 3 = 14\\).",
        ],
        answer: "(c) 12, 48, 42, 14",
      },
      practiceSet: [
        {
          prompt: "The sets 5, 15, 22, 44 and 8, 24, 31, 62 follow the same three steps. What are the steps?",
          answer: "Multiply by 3, add 7, multiply by 2",
          method: "5 to 15 could be +10, but 8 to 24 is +16, so the first step is ×3. Then \\(15 + 7 = 22\\), \\(22 \\times 2 = 44\\), and the same on the second set.",
        },
        {
          prompt: "The sets 90, 75, 25, 30 and 60, 45, 15, 20 follow the same three steps. Does 120, 105, 35, 40 follow them too?",
          answer: "Yes",
          method: "The steps are −15, ÷3, +5. \\(120 - 15 = 105\\), \\(105 \\div 3 = 35\\), \\(35 + 5 = 40\\).",
        },
        {
          prompt:
            "The sets 7, 14, 10, 30 and 11, 22, 18, 54 follow the same three steps. Which set follows them: 9, 18, 14, 42 or 9, 18, 15, 45?",
          answer: "9, 18, 14, 42",
          method: "The steps are ×2, −4, ×3. \\(18 - 4 = 14\\) and \\(14 \\times 3 = 42\\); the other set takes away 3.",
        },
      ],
      pyqExampleId: "84818f47-6d57-4de7-a583-87889256635c",
      traps: [
        {
          title: "Fixing a step from one set only",
          body:
            "12 to 36 is both +24 and ×3. Until the second set's step agrees, you do not know the rule, and the wrong reading picks a wrong option.",
        },
        {
          title: "Checking only the first step of each option",
          body:
            "Setters make the first step hold in most options. An option is right only when all three of its steps match the rule.",
        },
        {
          title: "Splitting a number into its digits",
          body:
            "The stem's note forbids it. A step from 23 to 5 cannot be 2 + 3; work with twenty-three as one number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrmons-powers",
      name: "When a step is a square or a cube",
      intuition:
        "A jump from a small number to a much bigger one, such as 9 to 81, is often a square rather than a product. Two sets settle it: a square changes its multiplier from set to set, a product does not.",
      definition:
        "- Suspect a power when the second number is the first number squared or cubed: 9 to 81, 7 to 343.\n" +
        "- Test it on the second set. 8 to 64 fits ×8 and also squaring; if the second set goes 12 to 144, the multiplier changed (×12), so the step is a square.\n" +
        "- Squares to know at sight: 11² = 121, 12² = 144, 13² = 169, 14² = 196, 15² = 225, 16² = 256, 17² = 289, 18² = 324, 19² = 361, 20² = 400, 25² = 625.\n" +
        "- Cubes to know at sight: 2³ = 8, 3³ = 27, 4³ = 64, 5³ = 125, 6³ = 216, 7³ = 343, 8³ = 512, 9³ = 729, 10³ = 1000.\n" +
        "- After the power, the other steps are read and tested as on any set.",
      formula: {
        label: "Power steps",
        latex: "a \\rightarrow a^2 \\qquad a \\rightarrow a^3",
      },
      authoredExample: {
        prompt:
          "Two sets of numbers follow the same operations: 6, 36, 30, 10 and 9, 81, 75, 25. Which option follows them? (a) 7, 49, 43, 14 (b) 12, 144, 138, 46 (c) 5, 25, 19, 6 (d) 4, 16, 10, 5",
        steps: [
          "6 to 36 could be ×6; 9 to 81 would then need ×9. The multiplier changes, so the step is a square.",
          "Then 36 to 30 is −6 and 30 to 10 is ÷3; the second set gives \\(81 - 6 = 75\\) and \\(75 \\div 3 = 25\\). Rule: square, −6, ÷3.",
          "Every option passes the square and the −6. At the ÷3 step: 43, 19 and 10 do not divide by 3, so (a), (c) and (d) go.",
          "(b): \\(12^2 = 144\\), \\(144 - 6 = 138\\), \\(138 \\div 3 = 46\\).",
        ],
        answer: "(b) 12, 144, 138, 46",
      },
      selfCheckExample: {
        prompt:
          "Two sets of numbers follow the same operations: 3, 27, 30, 10 and 6, 216, 219, 73. Which option follows them? (a) 4, 64, 67, 21 (b) 2, 8, 11, 4 (c) 5, 125, 128, 42 (d) 9, 729, 732, 244",
        steps: [
          "3 to 27 and 6 to 216 are both cubes. Then +3 and ÷3: \\(27 + 3 = 30\\), \\(30 \\div 3 = 10\\); \\(216 + 3 = 219\\), \\(219 \\div 3 = 73\\).",
          "67, 11 and 128 do not divide by 3, so (a), (b) and (c) fail at the last step.",
          "(d): \\(9^3 = 729\\), \\(729 + 3 = 732\\), \\(732 \\div 3 = 244\\).",
        ],
        answer: "(d) 9, 729, 732, 244",
      },
      practiceSet: [
        {
          prompt: "The sets 4, 16, 21, 42 and 7, 49, 54, 108 follow the same three steps. What is the first step?",
          answer: "Square the number",
          method: "4 to 16 could be ×4, but 7 to 49 would be ×7, so the step is a square. The other steps are +5 and ×2.",
        },
        {
          prompt: "Does the set 10, 100, 92, 46 follow the steps square, take away 8, divide by 2?",
          answer: "Yes",
          method: "\\(10^2 = 100\\), \\(100 - 8 = 92\\), \\(92 \\div 2 = 46\\).",
        },
        {
          prompt: "What are the squares of 13, 14 and 15?",
          answer: "169, 196 and 225",
          method: "\\(13 \\times 13 = 169\\), \\(14 \\times 14 = 196\\), \\(15 \\times 15 = 225\\).",
        },
      ],
      pyqExampleId: "8cceee1f-69b8-4714-9a1b-f1fdc232c741",
      traps: [
        {
          title: "Reading a square as a fixed product",
          body:
            "8 to 64 looks like ×8. If the other set goes 12 to 144, the step is a square, and an option that multiplies by 8 throughout is wrong.",
        },
        {
          title: "Squaring from a rough memory",
          body:
            "An option built on 14² = 186 or 17² = 279 is a planted trap. 14² is 196 and 17² is 289: learn the squares to 20 so a wrong one stands out.",
        },
      ],
    },
  ],
};
