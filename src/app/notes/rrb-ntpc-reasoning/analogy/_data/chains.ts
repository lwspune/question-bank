import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RAN_CHAINS_NOTE: SubtopicNote = {
  subtopicName: "Number Chains",
  title: "Number Chains",
  oneLineDefinition:
    "A number chain such as 8-16-26-13 is built by one operation at each step, and the option you want is the chain built by the same operations in the same order.",
  whyItMatters:
    "Sixteen questions in the bank from 12 of the 24 shifts, all EASY but one. Each gives two chains of three or four numbers and asks which option follows the same steps. The marks come from reading every step, not only the first, because the wrong options are built to fail late.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbranch-adds",
      name: "Chains that add or take away at every step",
      intuition:
        "Write the differences under each chain. If every step is an addition or a take-away, the two given chains will show the same row of differences, either the same each time or growing by a fixed amount.",
      definition:
        "1. Under each given chain, write the gap from each number to the next.\n" +
        "2. The two rows of gaps must match. Typical rows: **+2, +2**; **\\(-120\\), \\(-60\\)**; **+15, +25, +35** (the gaps themselves climb by 10).\n" +
        "3. Write the gaps of each option and pick the one with the same row.\n" +
        "- A chain such as 5-7-9 asks for the same gaps, not the same numbers: 21-23-25 follows it.",
      authoredExample: {
        prompt:
          "The chains 12-20-34-54 and 31-39-53-73 follow one rule. Which option follows it? (a) 40-48-62-82 (b) 40-48-60-80 (c) 40-50-64-84 (d) 40-48-62-80",
        steps: [
          "Gaps of 12-20-34-54: +8, +14, +20. Gaps of 31-39-53-73: +8, +14, +20. They match.",
          "(a) +8, +14, +20. (b) +8, +12, +20. (c) +10, +14, +20. (d) +8, +14, +18.",
          "Only (a) has the same row.",
        ],
        answer: "(a) 40-48-62-82",
      },
      selfCheckExample: {
        prompt: "The chains 210-175-140 and 96-61-26 follow one rule. Which follows it: 150-115-80 or 150-120-90?",
        steps: ["Both given chains take away 35 at each step.", "150-115-80 takes away 35 twice; the other takes away 30."],
        answer: "150-115-80",
      },
      practiceSet: [
        { prompt: "Write the gaps of the chain 7-16-30-49.", answer: "+9, +14, +19" },
        { prompt: "A chain adds 6, then 12, then 18. Write it starting from 25.", answer: "25-31-43-61" },
        { prompt: "Do the chains 44-52-60 and 70-78-87 follow the same rule?", answer: "No: +8, +8 against +8, +9" },
      ],
      pyqExampleId: "3a6d2790-5f67-468b-a16d-27b3c98ba2e1",
      traps: [
        {
          title: "Checking only the first gap",
          body:
            "Wrong options usually copy the first gap and break a later one. A chain is right only if every gap in its row matches.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbranch-mixed",
      name: "Mixed operations in a fixed order",
      intuition:
        "Most chains mix operations: multiply by 5, add 7, then double. Name each step on the first chain, confirm the same steps on the second, then run every option through them one step at a time.",
      definition:
        "1. Take one step of the first chain at a time. Ask in this order: is the next number a whole multiple (multiply), a whole part (divide), the square, or a fixed gap (add or take away)?\n" +
        "2. A step that fits two ways (4 to 12 is \\(\\times 3\\) or +8) is settled by the same step of the second chain.\n" +
        "3. Run all four options through step 1 and cross out the failures. Run the rest through step 2, then step 3.\n" +
        "- Operations act on whole numbers. You may not split 37 into 3 and 7.",
      authoredExample: {
        prompt:
          "The chains 6-30-37-74 and 11-55-62-124 follow one set of operations. Which option follows them? (a) 9-45-52-104 (b) 9-45-54-108 (c) 8-40-47-96 (d) 7-35-42-82",
        steps: [
          "6 to 30 is \\(\\times 5\\), 30 to 37 is +7, 37 to 74 is \\(\\times 2\\). The second chain: \\(11 \\times 5 = 55\\), \\(55 + 7 = 62\\), \\(62 \\times 2 = 124\\).",
          "Step 1 (\\(\\times 5\\)): all four pass. Step 2 (+7): (b) fails, since \\(45 + 7 = 52\\), not 54.",
          "Step 3 (\\(\\times 2\\)): (c) gives 94, not 96, and (d) gives 84, not 82. (a) gives \\(52 \\times 2 = 104\\).",
        ],
        answer: "(a) 9-45-52-104",
      },
      selfCheckExample: {
        prompt:
          "The chains 4-16-26-13 and 10-100-110-55 follow one set of operations. Which follows them: 6-36-46-23 or 6-36-46-92?",
        steps: [
          "The steps are: square, add 10, halve. \\(4^2 = 16\\), \\(16 + 10 = 26\\), \\(26 \\div 2 = 13\\); \\(10^2 = 100\\), 110, 55.",
          "\\(6^2 = 36\\), \\(36 + 10 = 46\\), \\(46 \\div 2 = 23\\).",
        ],
        answer: "6-36-46-23",
      },
      practiceSet: [
        { prompt: "Apply \\(\\times 3\\), then \\(-4\\), then \\(\\times 2\\), starting from 9. Write the chain.", answer: "9-27-23-46" },
        {
          prompt: "The chains 35-7-15-30 and 60-12-20-40 follow one set of operations. Name the three steps.",
          answer: "\\(\\div 5\\), then +8, then \\(\\times 2\\)",
        },
        { prompt: "Square, then add 5, then take away 30. Write the chain starting from 7.", answer: "7-49-54-24" },
        { prompt: "Does the chain 13-26-36-18 follow \\(\\times 2\\), then +10, then \\(\\div 2\\)?", answer: "Yes" },
      ],
      pyqExampleId: "9b6ec29a-e09e-4056-8a4e-525b26168167",
      traps: [
        {
          title: "Settling a step from one chain",
          body:
            "In 3-9 the step could be \\(\\times 3\\) or +6. If the second chain has 5-15, it is \\(\\times 3\\); if it has 5-11, it is +6. Always read the same step on both chains.",
        },
        {
          title: "Reading the steps in the wrong order",
          body:
            "'Add 10, then double' and 'double, then add 10' give different chains: from 8 they give 36 and 26. Keep the steps in the order the chain uses them.",
        },
      ],
    },
  ],
};
