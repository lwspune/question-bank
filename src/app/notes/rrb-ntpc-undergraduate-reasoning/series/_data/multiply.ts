import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RSE_MULTIPLY_NOTE: SubtopicNote = {
  subtopicName: "Multiplication Series",
  title: "Multiplication Series",
  oneLineDefinition:
    "When the terms grow or shrink much faster than any gap row explains, divide each term by the one before it and look for the multiplier, then for anything added or taken away.",
  whyItMatters:
    "Ten questions in the bank, five EASY and five MODERATE. Two keep one steady ratio, four multiply and then add or take away a number, and four change the multiplier or the amount taken away at every step. Five of the ten put the blank in the middle. The signal is the same in all of them: the gaps balloon, so the next check after differences is a division.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrursemu-ratio",
      name: "A steady ratio",
      intuition:
        "If every term is three times the one before it, the gaps triple too and never settle. One division shows the rule straight away.",
      definition:
        "- **Ratio check:** divide a term by the term before it. If every division gives the same number, that number is the multiplier.\n" +
        "- A ratio below 1 means the series shrinks: halving is multiplying by \\(\\frac{1}{2}\\).\n" +
        "- **Blank in the middle:** multiply forward from the term before it and divide back from the term after it; both must give the same value.\n" +
        "- **Speed move:** check the last digit. 126 × 3 ends in 8, so among close options only one ending in 8 can be right.",
      formula: {
        label: "Steady ratio",
        latex: "t_{n+1} = r \\times t_n",
        symbols: [
          { symbol: "\\(t_n\\)", meaning: "a term of the series" },
          { symbol: "\\(r\\)", meaning: "the steady multiplier" },
        ],
      },
      authoredExample: {
        prompt: "Find the missing term: 7, 21, 63, ?, 567",
        steps: [
          "\\(21 \\div 7 = 3\\) and \\(63 \\div 21 = 3\\): the ratio is 3.",
          "\\(63 \\times 3 = 189\\). Check from the right: \\(567 \\div 3 = 189\\).",
        ],
        answer: "189",
      },
      selfCheckExample: {
        prompt: "What comes next: 3072, 768, 192, 48, ?",
        steps: ["Each term is a quarter of the one before: \\(768 \\div 192 = 4\\). So \\(48 \\div 4 = 12\\)."],
        answer: "12",
      },
      practiceSet: [
        { prompt: "What comes next: 2, 10, 50, 250, ?", answer: "1250", method: "Multiply by 5." },
        { prompt: "What comes next: 5, 10, 20, 40, ?", answer: "80", method: "Multiply by 2." },
        { prompt: "Find the missing term: 729, ?, 81, 27", answer: "243", method: "Divide by 3." },
      ],
      pyqExampleId: "5cb19fbd-d70d-49e6-a8de-b82752b21254",
      traps: [
        {
          title: "Trusting one side of a middle blank",
          body:
            "Multiplying forward from the left gives a value; it must also divide back from the term on the right. If the two disagree, the ratio you found is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursemu-adjust",
      name: "Multiply, then add or take away",
      intuition:
        "Many series multiply and then nudge: times 3 and take away 1, or times 2 and add 2. The ratio is almost steady but not quite, and the leftover after multiplying is the nudge.",
      definition:
        "- **Signal:** the ratios are close to one number without equalling it (7 ÷ 3 is about 2.3, 15 ÷ 7 is about 2.1). Try the whole number just below as the multiplier.\n" +
        "- **Find the nudge:** multiply a term and compare with the next term. 3 × 2 = 6 against 7 leaves +1.\n" +
        "- The nudge may be fixed (\\(-1\\) every time) or take turns (+2, then \\(-2\\)).\n" +
        "- Two different operations may also take turns, such as add 4, then double and take away 2.\n" +
        "- **Test the rule on two steps** before you trust it.",
      formula: {
        label: "Multiply and nudge",
        latex: "t_{n+1} = a \\times t_n + b",
        symbols: [
          { symbol: "\\(a\\)", meaning: "the multiplier" },
          { symbol: "\\(b\\)", meaning: "the amount added (negative when taken away)" },
        ],
      },
      authoredExample: {
        prompt: "What comes next: 3, 7, 15, 31, ?",
        steps: [
          "Ratios are a little over 2. Try doubling: \\(3 \\times 2 = 6\\), and 7 is 1 more.",
          "Check: \\(7 \\times 2 + 1 = 15\\), \\(15 \\times 2 + 1 = 31\\).",
          "\\(31 \\times 2 + 1 = 63\\).",
        ],
        answer: "63",
      },
      selfCheckExample: {
        prompt: "What comes next: 2, 9, 30, 93, ?",
        steps: [
          "Try times 3: \\(2 \\times 3 = 6\\), and 9 is 3 more. Check: \\(9 \\times 3 + 3 = 30\\), \\(30 \\times 3 + 3 = 93\\).",
          "\\(93 \\times 3 + 3 = 282\\).",
        ],
        answer: "282",
      },
      practiceSet: [
        { prompt: "What comes next: 4, 11, 25, 53, ?", answer: "109", method: "Double and add 3." },
        { prompt: "What comes next: 6, 17, 50, 149, ?", answer: "446", method: "Multiply by 3 and take away 1." },
        { prompt: "What comes next: 5, 8, 16, 19, 38, ?", answer: "41", method: "Add 3 and double take turns." },
      ],
      pyqExampleId: "518075b1-d136-4b2d-bef7-85f94358fdcd",
      traps: [
        {
          title: "Settling on a rule after one step",
          body:
            "4 to 11 fits double and add 3, and also times 3 and take away 1. Only the next step (11 to 25) tells them apart, so always test two steps.",
        },
        {
          title: "Losing track of a turn-taking nudge",
          body:
            "With double, add 2, then double, take away 2, the step after a '+2' is a '\\(-2\\)'. Count which turn comes next before you calculate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursemu-changing",
      name: "A multiplier or amount that changes each step",
      intuition:
        "The cleverer series change the multiplier itself: times 1, times 2, times 3. Divide neighbours and the ratios rise or fall in a row, which is the rule written out.",
      definition:
        "- **Rising multipliers:** times 1, 2, 3, 4 (1, 2, 6, 24, 120).\n" +
        "- **Falling multipliers:** times 6, 5, 4, 3, 2, 1. A term repeated at the end means the multiplier has reached 1.\n" +
        "- **Changing nudge:** double, then take away 1, 2, 3, 4 in turn.\n" +
        "- **Both change:** times 1 minus 2, times 2 minus 3, times 3 minus 4.\n" +
        "- **Half steps:** times 0.5, 1, 1.5, 2, so a series can shrink first and then grow.\n" +
        "- Write the operation under each step; the row of operations always has a simple pattern.",
      formula: {
        label: "Changing multiplier",
        latex: "t_{n+1} = m_n \\times t_n \\pm c_n",
        symbols: [
          { symbol: "\\(m_n\\)", meaning: "the multiplier at that step, changing in a pattern" },
          { symbol: "\\(c_n\\)", meaning: "the amount added or taken away at that step" },
        ],
      },
      authoredExample: {
        prompt: "What comes next: 2, 2, 4, 12, 48, ?",
        steps: [
          "Ratios: 1, 2, 3, 4. The multiplier rises by 1 each step.",
          "Next multiplier 5: \\(48 \\times 5 = 240\\).",
        ],
        answer: "240",
      },
      selfCheckExample: {
        prompt: "What comes next: 5, 9, 16, 29, ?",
        steps: [
          "Double and take away 1, 2, 3: \\(5 \\times 2 - 1 = 9\\), \\(9 \\times 2 - 2 = 16\\), \\(16 \\times 2 - 3 = 29\\).",
          "\\(29 \\times 2 - 4 = 54\\).",
        ],
        answer: "54",
      },
      practiceSet: [
        { prompt: "What comes next: 1, 2, 6, 24, ?", answer: "120", method: "Times 2, 3, 4, then 5." },
        { prompt: "What comes next: 720, 360, 120, 30, ?", answer: "6", method: "Divide by 2, 3, 4, then 5." },
        { prompt: "What comes next: 3, 4, 9, 28, ?", answer: "113", method: "Times 1, 2, 3, 4, adding 1 each time." },
      ],
      pyqExampleId: "3c8e571c-016a-4d4b-a888-fd0d24012d04",
      traps: [
        {
          title: "Treating a repeated term as a misprint",
          body:
            "A series such as 30, 60, 60 is not broken: the multiplier fell from 2 to 1. Falling multipliers end with a term repeated.",
        },
        {
          title: "Ignoring multipliers below 1",
          body:
            "A series that drops and then rises (40, 18, 16, 22) can still be one rule: times 0.5, then times 1, then times 1.5, taking away 2 each time. Look at the operations, not only at whether the series goes up.",
        },
      ],
    },
  ],
};
