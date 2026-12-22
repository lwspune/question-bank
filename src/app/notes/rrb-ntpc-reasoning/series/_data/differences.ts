import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RSE_DIFFERENCES_NOTE: SubtopicNote = {
  subtopicName: "Difference Series",
  title: "Difference Series",
  oneLineDefinition:
    "Write the gap between each pair of neighbouring terms; when the gaps stay the same, or rise or fall by a fixed amount, the next gap and so the next term follow at once.",
  whyItMatters:
    "Twelve questions in the bank, all EASY. In nine the gaps grow by a fixed amount, such as 4, 8, 12, 16 or 7, 14, 21, 28, and in three the gaps shrink or are taken away. One series, 33, 40, 54, 75, 103, was set in two different shifts. Each needs one line of subtraction, so it should take well under the 54 seconds a question you have.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrsedi-gaps",
      name: "Write the gaps first",
      intuition:
        "Most number series in RRB NTPC are built by adding something to each term to get the next. Write the gaps under the series and the rule usually shows itself before you have to guess.",
      definition:
        "- Subtract each term from the one after it. For 12, 17, 22, 27 the gaps are 5, 5, 5.\n" +
        "- A gap that is the same every time is a **fixed step**: add it once more to the last term.\n" +
        "- If the gaps are not equal, write the gaps between the gaps (the **second differences**). If those are equal, the series is one level deeper but just as easy.\n" +
        "- Keep the sign. A falling series has negative gaps, and the next term must be smaller than the last.\n" +
        "- The order to try: gaps, then second differences, then the special gap lists of the next page, and only then anything harder.",
      formula: {
        label: "Next term from a fixed step",
        latex: "t_{n+1} = t_n + d",
        symbols: [
          { symbol: "\\(t_n\\)", meaning: "the last term written" },
          { symbol: "\\(d\\)", meaning: "the fixed gap, negative when the series falls" },
        ],
      },
      authoredExample: {
        prompt: "What should come in place of ? in the series 18, 25, 32, 39, ?",
        steps: ["The gaps are 7, 7, 7: a fixed step of 7.", "\\(39 + 7 = 46\\)."],
        answer: "46",
      },
      selfCheckExample: {
        prompt: "What should come in place of ? in the series 90, 81, 72, 63, ?",
        steps: ["The gaps are \\(-9, -9, -9\\).", "\\(63 - 9 = 54\\)."],
        answer: "54",
      },
      practiceSet: [
        { prompt: "What should come in place of ? in the series 4, 15, 26, 37, ?", answer: "48 (a fixed step of 11)" },
        { prompt: "What should come in place of ? in the series 100, 88, 76, 64, ?", answer: "52 (a fixed step of \\(-12\\))" },
        { prompt: "What should come in place of ? in the series 13, 31, 49, 67, ?", answer: "85 (a fixed step of 18)" },
      ],
      traps: [
        {
          title: "Dropping the minus sign",
          body:
            "In 90, 81, 72, 63 the gap is \\(-9\\). Adding 9 to the last term gives 72, which is already in the series. A falling series must give a smaller next term.",
        },
      ],
      tricks: [
        {
          title: "Test the rule on every gap",
          body:
            "A rule that fits the first two gaps can fail on the third. Check it on all the gaps you have before you add the next one; it costs a few seconds and saves a wrong answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsedi-growing",
      name: "Gaps that grow by a fixed amount",
      intuition:
        "When the gaps themselves climb steadily, the series curves upwards. Find how much each gap grows, add that to the last gap, and add the new gap to the last term.",
      definition:
        "- Write the gaps, then the gaps between the gaps.\n" +
        "- If each gap is \\(k\\) more than the one before, the next gap is the last gap plus \\(k\\).\n" +
        "- The common shape in the bank: gaps that are multiples of one number, such as 3, 6, 9, 12. Name the number and the next gap is its next multiple.\n" +
        "- Quick check on the options: the answer must be more than the last term plus the last gap.",
      formula: {
        label: "Next gap when the gaps grow by k",
        latex: "d_{n+1} = d_n + k, \\quad t_{n+1} = t_n + d_{n+1}",
      },
      authoredExample: {
        prompt: "What should come in place of ? in the series 11, 16, 26, 41, 61, ?",
        steps: [
          "The gaps are 5, 10, 15, 20: multiples of 5.",
          "The next gap is 25.",
          "\\(61 + 25 = 86\\).",
        ],
        answer: "86",
      },
      selfCheckExample: {
        prompt: "What should come in place of ? in the series 5, 13, 29, 53, 85, ?",
        steps: ["The gaps are 8, 16, 24, 32: multiples of 8.", "The next gap is 40, so \\(85 + 40 = 125\\)."],
        answer: "125",
      },
      practiceSet: [
        { prompt: "What should come in place of ? in the series 20, 22, 26, 32, 40, ?", answer: "50 (gaps 2, 4, 6, 8, then 10)" },
        { prompt: "What should come in place of ? in the series 9, 18, 36, 63, 99, ?", answer: "144 (gaps 9, 18, 27, 36, then 45)" },
        { prompt: "What should come in place of ? in the series 3, 13, 33, 63, 103, ?", answer: "153 (gaps 10, 20, 30, 40, then 50)" },
      ],
      pyqExampleId: "833566a8-4d18-4b07-a38d-16bb8d1d2073",
      traps: [
        {
          title: "Adding the last gap again",
          body:
            "In 11, 16, 26, 41, 61 the last gap is 20, but the gaps grow, so the next gap is 25. Adding 20 gives 81, the kind of number printed as a wrong option.",
        },
        {
          title: "Giving up when the gaps are unequal",
          body:
            "Unequal gaps do not mean there is no simple rule. Write the second differences before you try squares, primes or multiplying.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsedi-shrinking",
      name: "Gaps that shrink, and steps taken away",
      intuition:
        "The same idea runs the other way. Either the gaps get smaller, so the terms rise more and more slowly, or the steps grow but are subtracted, so the terms fall faster and faster.",
      definition:
        "- **Shrinking gaps:** the next gap is the last gap minus the fixed drop. After 30, 24, 18, 12 comes 6.\n" +
        "- **Growing steps taken away:** if 5, 10, 15, 20 are subtracted in turn, the next subtraction is 25.\n" +
        "- Write each gap with its sign, so the two cases cannot be mixed up.",
      formula: {
        label: "Next gap when the gaps shrink by k",
        latex: "d_{n+1} = d_n - k",
      },
      authoredExample: {
        prompt: "What should come in place of ? in the series 40, 70, 94, 112, 124, ?",
        steps: [
          "The gaps are 30, 24, 18, 12: each is 6 less than the one before.",
          "The next gap is 6.",
          "\\(124 + 6 = 130\\).",
        ],
        answer: "130",
      },
      selfCheckExample: {
        prompt: "What should come in place of ? in the series 200, 195, 185, 170, 150, ?",
        steps: ["The gaps are \\(-5, -10, -15, -20\\).", "The next gap is \\(-25\\), so \\(150 - 25 = 125\\)."],
        answer: "125",
      },
      practiceSet: [
        { prompt: "What should come in place of ? in the series 15, 45, 70, 90, 105, ?", answer: "115 (gaps 30, 25, 20, 15, then 10)" },
        { prompt: "What should come in place of ? in the series 300, 294, 282, 264, 240, ?", answer: "210 (subtract 6, 12, 18, 24, then 30)" },
        { prompt: "What should come in place of ? in the series 5, 23, 37, 47, 53, ?", answer: "55 (gaps 18, 14, 10, 6, then 2)" },
      ],
      pyqExampleId: "b2188fc7-d00b-4d56-ac0e-b073dcc144e5",
      traps: [
        {
          title: "Keeping a shrinking gap fixed",
          body:
            "After gaps of 30, 24, 18, 12 the next gap is 6, not 12 again. Read how the gaps move before you reuse one.",
        },
        {
          title: "Shrinking the subtraction",
          body:
            "In 200, 195, 185, 170, 150 the amounts taken away grow: 5, 10, 15, 20. The next term is 25 below 150, not 15 below it.",
        },
      ],
    },
  ],
};
