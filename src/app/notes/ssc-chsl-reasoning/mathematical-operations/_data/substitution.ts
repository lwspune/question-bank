import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RMO_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Symbol Substitution",
  title: "Symbol Substitution",
  oneLineDefinition:
    "The stem gives each letter, mark or sign a meaning. Put the real signs into the row first, and only then calculate, in BODMAS order.",
  whyItMatters:
    "Twenty-seven questions in the bank, 20 EASY and 7 MODERATE, 16 of them from the 2025 shifts. The arithmetic is never hard: the marks go to a sign copied wrongly or a row worked from left to right, so a clean rewrite is worth more than fast sums.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrmosu-order",
      name: "The order you work a row in",
      intuition:
        "A row such as \\(56 \\div 8 \\times 3 - 4\\) is printed on one line, but it is not read like a sentence. Some signs are stronger than others, and the strong ones are worked out first.",
      definition:
        "- **Brackets** come first. With brackets inside brackets, start with the innermost: ( ) inside { } inside [ ].\n" +
        "- **Division and multiplication** come next. They are equally strong, so take them in the order they appear, from left to right.\n" +
        "- **Addition and subtraction** come last, again from left to right.\n" +
        "- The answer may be a fraction or a negative number. SSC prints options like these, so keep the exact fraction until the last step.\n" +
        "- Fast route: work out every division and multiplication block first. Those blocks are the big numbers; what is left is quick adding and taking away.",
      formula: {
        label: "Order of operations",
        latex:
          "\\text{brackets} \\;\\to\\; \\div \\text{ and } \\times \\text{ (left to right)} \\;\\to\\; + \\text{ and }-\\text{ (left to right)}",
      },
      authoredExample: {
        prompt: "Work out \\(56 \\div 8 \\times 3 - 4 + 18 \\div 6\\).",
        steps: [
          "First block, from the left: \\(56 \\div 8 = 7\\), then \\(7 \\times 3 = 21\\).",
          "Second block: \\(18 \\div 6 = 3\\).",
          "What is left: \\(21 - 4 + 3 = 20\\).",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt: "Work out \\(\\{(9 + 6) \\times 2 - 10\\} \\div 4\\).",
        steps: [
          "Innermost bracket: \\(9 + 6 = 15\\).",
          "Inside the curly bracket: \\(15 \\times 2 - 10 = 30 - 10 = 20\\).",
          "Then \\(20 \\div 4 = 5\\).",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "Work out \\(45 \\div 9 \\times 4 + 7\\).", answer: "27", method: "\\(5 \\times 4 = 20\\), then \\(20 + 7\\)." },
        { prompt: "Work out \\(30 - 12 \\div 4 \\times 5\\).", answer: "15", method: "\\(12 \\div 4 \\times 5 = 15\\), then \\(30 - 15\\)." },
        { prompt: "Work out \\(8 - 20 \\div 5 - 9\\).", answer: "\\(-5\\)", method: "\\(20 \\div 5 = 4\\), then \\(8 - 4 - 9\\)." },
        { prompt: "Work out \\(11 + 10 \\div 4\\).", answer: "13.5", method: "\\(10 \\div 4 = 2.5\\), then \\(11 + 2.5\\)." },
      ],
      traps: [
        {
          title: "Working the row from left to right",
          body:
            "Plus does not wait its turn just because it comes first. \\(6 + 4 \\times 3\\) is \\(6 + 12 = 18\\), not \\(10 \\times 3 = 30\\).",
        },
        {
          title: "Multiplying before an earlier division",
          body:
            "Division and multiplication are equally strong, so the one on the left goes first. \\(36 \\div 6 \\times 2\\) is \\(6 \\times 2 = 12\\), not \\(36 \\div 12 = 3\\).",
        },
        {
          title: "Taking away a whole group",
          body:
            "In \\(40 - 10 + 5\\) the 5 is added after the subtraction: the value is 35. Reading it as \\(40 - 15 = 25\\) is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmosu-letters",
      name: "Letters and marks in place of signs",
      intuition:
        "The row holds letters such as A and D, or marks such as % and #, where the signs should be. Each one is a sign in disguise. Replace them all and you are left with an ordinary sum.",
      definition:
        "- Copy the key as a short list before you look at the row, for example A is ÷, B is ×, C is +, D is −.\n" +
        "- Replace the letters one by one. The numbers do not move. A row of five numbers has four signs, so check you wrote four.\n" +
        "- Marks such as %, #, @, ! and ~ work the same way. The key may list a mark the row never uses; ignore it.\n" +
        "- Two marks may stand for the same sign (both ! and * meaning +). That is allowed.\n" +
        "- Then work the new row in BODMAS order.\n" +
        "- Fast route: when the options are far apart (8008 against 987), the biggest block alone tells you the option. When they are close (82, 83, 84), work the row out in full.",
      authoredExample: {
        prompt:
          "If ‘P’ stands for ‘×’, ‘Q’ stands for ‘−’, ‘R’ stands for ‘÷’ and ‘S’ stands for ‘+’, find the value of 26 P 3 Q 84 R 7 S 19.",
        steps: [
          "Replace each letter: \\(26 \\times 3 - 84 \\div 7 + 19\\).",
          "Blocks first: \\(26 \\times 3 = 78\\) and \\(84 \\div 7 = 12\\).",
          "Then \\(78 - 12 + 19 = 85\\).",
        ],
        answer: "85",
      },
      selfCheckExample: {
        prompt:
          "If ‘@’ stands for ‘+’, ‘#’ stands for ‘÷’, ‘&’ stands for ‘×’ and ‘%’ stands for ‘−’, find the value of 7 & 8 % 63 # 9 @ 5.",
        steps: [
          "Replace each mark: \\(7 \\times 8 - 63 \\div 9 + 5\\).",
          "Blocks: \\(7 \\times 8 = 56\\) and \\(63 \\div 9 = 7\\).",
          "Then \\(56 - 7 + 5 = 54\\).",
        ],
        answer: "54",
      },
      practiceSet: [
        { prompt: "If ‘K’ stands for ‘+’ and ‘L’ stands for ‘×’, find 9 K 6 L 3.", answer: "27", method: "\\(9 + 6 \\times 3 = 9 + 18\\)." },
        { prompt: "If ‘#’ stands for ‘÷’ and ‘%’ stands for ‘−’, find 100 % 48 # 6.", answer: "92", method: "\\(100 - 48 \\div 6 = 100 - 8\\)." },
        { prompt: "If ‘M’ stands for ‘−’ and ‘N’ stands for ‘÷’, find 15 M 21 N 7.", answer: "12", method: "\\(15 - 21 \\div 7 = 15 - 3\\)." },
        { prompt: "If ‘~’ stands for ‘×’ and ‘!’ stands for ‘+’, find 4 ~ 25 ! 13.", answer: "113", method: "\\(4 \\times 25 + 13 = 100 + 13\\)." },
      ],
      pyqExampleId: "b16b90c6-2392-424d-b7a9-71bffd5a6aa0",
      traps: [
        {
          title: "Carrying a key over from the last question",
          body:
            "The same letters get different meanings in different questions: A is ÷ in one and + in another. Read the key printed with this question every time.",
        },
        {
          title: "Working in the order the key lists the letters",
          body:
            "The key may list A, B, C, D, but that is not the order you calculate in. Once the signs are in, BODMAS decides the order.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmosu-signs",
      name: "One sign standing for another",
      intuition:
        "When the key says ‘+’ means ‘×’, the row already looks like a normal sum, and that is the danger: your eye reads the printed signs. Write a fresh row with the new signs before you do any arithmetic.",
      definition:
        "- Write the key as arrows, for example \\(+ \\to \\times\\), \\(\\times \\to -\\), \\(- \\to \\div\\), \\(\\div \\to +\\).\n" +
        "- Go along the **printed** row and, on a new line, write the new sign for each printed one. Never read a sign from the line you are writing.\n" +
        "- Brackets stay exactly where they are. Only the signs inside and between them change.\n" +
        "- The key may write / for ÷. They are the same sign. A sign the key leaves alone (/ to /) keeps its meaning.\n" +
        "- Then work the new row in BODMAS order. These rows often end in a decimal such as 33.6, so keep fractions exact until the end.\n" +
        "- Fast route: when the options share a whole number part (22, 22.23, 22.67), only the fraction decides it. Work that part as a fraction: \\(\\frac{80}{3}\\) is \\(26\\frac{2}{3}\\), which ends in .67.",
      authoredExample: {
        prompt:
          "If ‘+’ means ‘×’, ‘×’ means ‘−’, ‘−’ means ‘÷’ and ‘÷’ means ‘+’, find the value of \\((7 + 6) \\times 30 - 5 \\div 4\\).",
        steps: [
          "Rewrite sign by sign from the printed row: \\((7 \\times 6) - 30 \\div 5 + 4\\).",
          "Bracket: \\(7 \\times 6 = 42\\). Division: \\(30 \\div 5 = 6\\).",
          "Then \\(42 - 6 + 4 = 40\\).",
        ],
        answer: "40",
      },
      selfCheckExample: {
        prompt:
          "If ‘−’ means ‘+’, ‘+’ means ‘−’, ‘×’ means ‘÷’ and ‘÷’ means ‘×’, find the value of \\(\\{(16 - 8) \\times 4\\} + 2 \\div 5\\).",
        steps: [
          "Rewrite: \\(\\{(16 + 8) \\div 4\\} - 2 \\times 5\\).",
          "Bracket: \\(24 \\div 4 = 6\\). Block: \\(2 \\times 5 = 10\\).",
          "Then \\(6 - 10 = -4\\).",
        ],
        answer: "\\(-4\\)",
      },
      practiceSet: [
        { prompt: "If ‘+’ means ‘×’ and ‘×’ means ‘+’, find \\((3 + 5) \\times 4\\).", answer: "19", method: "\\((3 \\times 5) + 4 = 15 + 4\\)." },
        { prompt: "If ‘−’ means ‘÷’ and ‘÷’ means ‘−’, find \\(64 - 8 \\div 2\\).", answer: "6", method: "\\(64 \\div 8 - 2 = 8 - 2\\)." },
        { prompt: "If ‘÷’ means ‘+’ and ‘+’ means ‘÷’, find \\(10 + 4 \\div 1\\).", answer: "3.5", method: "\\(10 \\div 4 + 1 = 2.5 + 1\\)." },
        { prompt: "If ‘×’ means ‘−’ and ‘−’ means ‘×’, find \\(20 \\times 3 - 4\\).", answer: "8", method: "\\(20 - 3 \\times 4 = 20 - 12\\)." },
      ],
      pyqExampleId: "37dd57ca-3652-4c67-8d44-cca58482032d",
      traps: [
        {
          title: "Writing the new signs over the old ones",
          body:
            "Changing signs on the printed line makes it easy to apply the key twice and undo it. Copy the row onto a fresh line and take every sign from the printed row.",
        },
        {
          title: "Moving the brackets",
          body:
            "The key changes signs, never brackets. \\((5 + 2)\\) with + meaning × becomes \\((5 \\times 2)\\), and that bracket is still worked first.",
        },
        {
          title: "Rounding in the middle",
          body:
            "\\(9 \\div 4\\) is exactly 2.25. Rounding it to 2 halfway through can land you on a printed wrong option that differs by a fraction.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmosu-options",
      name: "Which option or equation fits",
      intuition:
        "Sometimes the value is given and you choose the row: four coded rows, or two equations marked I and II. Rewrite each with the key, work it out and keep the one that matches.",
      definition:
        "- Rewrite every option with the key, on both sides of any = sign. The numbers do not change.\n" +
        "- For an I and II question, test **both** equations. ‘Both I and II’ is a common answer.\n" +
        "- Fast route: the four rows usually share their numbers and differ only in where × and ÷ sit. Test first the row whose × block lands near the target, and leave rows whose big block is far away.\n" +
        "- A row whose division does not come out whole can usually be dropped when the target is a whole number. This is safe only when nothing later multiplies the fraction back into a whole number: \\(13 \\div 2 \\times 4 = 26\\).",
      authoredExample: {
        prompt:
          "If ‘A’ stands for ‘+’, ‘B’ stands for ‘×’, ‘C’ stands for ‘−’ and ‘D’ stands for ‘÷’, which of these equals 50? (a) 12 B 5 C 30 D 3 (b) 12 A 5 B 30 D 3 (c) 12 D 5 A 30 B 3",
        steps: [
          "(a) becomes \\(12 \\times 5 - 30 \\div 3 = 60 - 10 = 50\\). It matches.",
          "(b) becomes \\(12 + 5 \\times 30 \\div 3 = 12 + 50 = 62\\).",
          "(c) becomes \\(12 \\div 5 + 30 \\times 3 = 2.4 + 90 = 92.4\\).",
        ],
        answer: "(a)",
      },
      selfCheckExample: {
        prompt:
          "If ‘#’ stands for ‘−’, ‘@’ stands for ‘×’ and ‘&’ stands for ‘+’, which equation is correct? I. 9 @ 4 # 6 & 2 = 32 II. 15 # 3 @ 4 & 1 = 2",
        steps: [
          "I becomes \\(9 \\times 4 - 6 + 2 = 36 - 6 + 2 = 32\\). Correct.",
          "II becomes \\(15 - 3 \\times 4 + 1 = 15 - 12 + 1 = 4\\), not 2.",
        ],
        answer: "Only I",
      },
      practiceSet: [
        { prompt: "If ‘P’ stands for ‘+’ and ‘Q’ stands for ‘×’, which equals 26: 4 Q 5 P 6 or 4 P 5 Q 6?", answer: "4 Q 5 P 6", method: "\\(4 \\times 5 + 6 = 26\\), while \\(4 + 5 \\times 6 = 34\\)." },
        { prompt: "If ‘%’ stands for ‘÷’ and ‘~’ stands for ‘−’, is 40 % 8 ~ 2 = 3 correct?", answer: "Yes", method: "\\(40 \\div 8 - 2 = 5 - 2 = 3\\)." },
        { prompt: "If ‘A’ stands for ‘−’ and ‘B’ stands for ‘×’, which equation is correct? I. 20 A 3 B 4 = 8 II. 7 B 2 A 5 = 9", answer: "Both I and II", method: "\\(20 - 12 = 8\\) and \\(14 - 5 = 9\\)." },
        { prompt: "If ‘D’ stands for ‘÷’ and ‘C’ stands for ‘+’, what right side makes 63 D 7 C 11 a correct equation?", answer: "20", method: "\\(63 \\div 7 + 11 = 9 + 11\\)." },
      ],
      pyqExampleId: "2d13e444-53be-4a3f-87dc-df458e81a0ba",
      traps: [
        {
          title: "Stopping once equation I works",
          body:
            "In an I and II question, a correct I does not make II wrong. Test II as well before you choose between ‘Only I’ and ‘Both I and II’.",
        },
        {
          title: "Dropping a fraction too soon",
          body:
            "A fraction can turn whole again: \\(13 \\div 2 \\times 4\\) is \\(6.5 \\times 4 = 26\\). Drop a row only if its fraction is still there at the end.",
        },
      ],
    },
  ],
};
