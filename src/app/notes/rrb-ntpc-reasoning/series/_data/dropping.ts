import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RSE_DROPPING_NOTE: SubtopicNote = {
  subtopicName: "Positions After Dropping Terms",
  title: "Positions After Dropping Terms",
  oneLineDefinition:
    "In a printed row of letters, numbers and symbols, strike out the kind of term the question drops, then count to the asked place from the asked end.",
  whyItMatters:
    "Thirteen questions, twelve of them EASY: eight count from the left and five from the right. No rule has to be found, only careful counting, so these are the quickest marks in the chapter as long as you do not slip by one place.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrsedr-left",
      name: "Drop one kind, then count from the left",
      intuition:
        "The question removes every letter, every number or every symbol. What is left closes up, so the places change. Count the kept terms only.",
      definition:
        "- Know the three kinds. **Letters** are A to Z. **Numbers** are digits; these rows say every number is a single digit, so 5 7 is two numbers. **Symbols** are everything else: @, #, %, &, = and the rest.\n" +
        "- Fast route: do not copy the row out. Run along it from the left, counting only the kinds you keep, and stop at the asked place.\n" +
        "- Slow route, for a long count: write the kept terms in a line first, then count.",
      authoredExample: {
        prompt: "In the row K 4 # P 7 @ M Q 2 & R 9, all the numbers are dropped. Which term is sixth from the left?",
        steps: [
          "Dropping 4, 7, 2 and 9 leaves K # P @ M Q & R.",
          "Count from the left: K 1, # 2, P 3, @ 4, M 5, Q 6.",
        ],
        answer: "Q",
      },
      selfCheckExample: {
        prompt: "In the row 3 A % 8 B = 6 C D 1 & E, all the symbols are dropped. Which term is fifth from the left?",
        steps: ["Dropping %, = and & leaves 3 A 8 B 6 C D 1 E.", "The fifth term is 6."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "In the row M 2 @ 5 N # T 8 &, all the letters are dropped. Which term is fourth from the left?", answer: "# (the kept terms are 2 @ 5 # 8 &)" },
        { prompt: "In the row 9 Z 1 Y 4 X, all the numbers are dropped. Which term is second from the left?", answer: "Y" },
      ],
      pyqExampleId: "da185efd-243b-428f-a1c4-2b7954bbe96a",
      traps: [
        {
          title: "Counting the dropped terms",
          body:
            "Once a kind is dropped it takes up no place. Counting along the original row without skipping gives the place in the old row, which is not what the question asks.",
        },
        {
          title: "Reading two digits as one number",
          body:
            "These rows state that every number is a single digit. In 3 6 there are two numbers, and both are dropped or kept on their own.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsedr-right",
      name: "Counting from the right end",
      intuition:
        "From the right, the last kept term is number 1. Count backwards along the row, skipping the dropped kind, or turn the place into one counted from the left.",
      definition:
        "- Start at the right end, call the last kept term 1, and move left.\n" +
        "- Shortcut when the place is near the middle: if \\(n\\) terms are kept, the \\(k\\)th from the right is the \\((n - k + 1)\\)th from the left.",
      formula: {
        label: "From the right to from the left",
        latex: "k\\text{th from the right} = (n - k + 1)\\text{th from the left}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "the number of terms left after the drop" },
          { symbol: "\\(k\\)", meaning: "the place counted from the right" },
        ],
      },
      authoredExample: {
        prompt: "In the row B 7 + D 2 % F G 5 = H, all the symbols are dropped. Which term is fourth from the right?",
        steps: [
          "Dropping +, % and = leaves B 7 D 2 F G 5 H, eight terms.",
          "From the right: H 1, 5 2, G 3, F 4.",
          "Check with the shortcut: \\(8 - 4 + 1 = 5\\), and the fifth from the left is F.",
        ],
        answer: "F",
      },
      selfCheckExample: {
        prompt: "In the row @ P 3 Q # 6 R % S 1, all the letters are dropped. Which term is third from the right?",
        steps: ["Dropping P, Q, R and S leaves @ 3 # 6 % 1.", "From the right: 1, then %, then 6."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Nine terms are left after a drop. The fourth from the right is which place from the left?", answer: "Sixth (9 minus 4 plus 1)" },
        { prompt: "In the row 2 L 8 & W 4 = V, all the numbers are dropped. Which term is second from the right?", answer: "The symbol = (the kept terms are L & W = V)" },
      ],
      pyqExampleId: "2654278b-4a2d-41d7-b384-66e14ae7b5dd",
      traps: [
        {
          title: "Forgetting the plus 1",
          body:
            "With 10 terms kept, the third from the right is the 8th from the left (10 minus 3 plus 1), not the 7th.",
        },
      ],
    },
  ],
};
