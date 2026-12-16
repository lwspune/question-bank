import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_MA_SYMBOLS_NOTE: SubtopicNote = {
  subtopicName: "Symbols and Number Puzzles",
  title: "Symbols and Number Puzzles",
  oneLineDefinition:
    "Some questions change what the signs mean, some hide a number behind a set of clues, and some ask for a proportion; in each, rewrite the question in plain arithmetic first and then work it out step by step.",
  whyItMatters:
    "Eight of the twenty questions, six EASY and two MODERATE. Two replace the signs with letters, four are clue puzzles (steps up and down a staircase, prices that lead from one to the next, a number between two limits, a 4-digit number built from clues), and two are a fourth proportional and two equations added together.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9masy-swap",
      name: "Letters that stand for signs",
      intuition:
        "The question gives you a code: P means multiply, T means subtract, and so on. Rewrite the whole sum with the real signs first, without working anything out. Only then calculate, doing division and multiplication before addition and subtraction.",
      definition:
        "- **Step 1:** rewrite the sum with the **real** signs. Change each sign **once**.\n" +
        "- **Step 2:** work it out in order: **brackets** first, then **÷ and ×** from left to right, then **+ and −** from left to right.\n" +
        "- In a \"which one is correct\" question, rewrite and work out **every** option; only one side will equal the other.",
      formula: {
        label: "Order of working",
        latex: "\\text{brackets} \\;\\to\\; \\div \\text{ and } \\times \\;\\to\\; + \\text{ and } -",
        symbols: [{ symbol: "÷ and ×", meaning: "done from left to right, before any + or −" }],
      },
      authoredExample: {
        prompt: "If A means \\(+\\), B means \\(-\\), C means \\(\\times\\) and D means \\(\\div\\), find 48 D 6 C 5 A 9 B 4.",
        steps: [
          "Rewrite: \\(48 \\div 6 \\times 5 + 9 - 4\\).",
          "Divide and multiply from the left: \\(48 \\div 6 = 8\\), then \\(8 \\times 5 = 40\\).",
          "Then add and subtract: \\(40 + 9 - 4 = 45\\).",
        ],
        answer: "45",
      },
      selfCheckExample: {
        prompt: "If \\(\\times\\) means \\(+\\), \\(+\\) means \\(\\times\\), \\(-\\) means \\(\\div\\) and \\(\\div\\) means \\(-\\), find \\(6 + 4 \\times 20 - 5 \\div 3\\).",
        steps: ["Rewrite as \\(6 \\times 4 + 20 \\div 5 - 3\\), then \\(24 + 4 - 3\\)."],
        answer: "25",
      },
      practiceSet: [
        { prompt: "If P means \\(\\times\\), Q means \\(\\div\\), R means \\(+\\) and S means \\(-\\), find 18 Q 3 P 4 R 5.", answer: "29", method: "\\(18 \\div 3 \\times 4 + 5 = 24 + 5\\)." },
        { prompt: "If L means \\(\\div\\), M means \\(\\times\\), N means \\(+\\) and O means \\(-\\), find 9 M 4 O 30 L 6 N 2.", answer: "33", method: "\\(36 - 5 + 2\\)." },
        { prompt: "If P means \\(\\times\\), Q means \\(\\div\\), R means \\(+\\) and S means \\(-\\), is 10 R 6 Q 2 S 4 = 9 true?", answer: "Yes", method: "\\(10 + 6 \\div 2 - 4 = 10 + 3 - 4 = 9\\)." },
        { prompt: "If \\(+\\) means \\(-\\), \\(-\\) means \\(+\\), \\(\\times\\) means \\(\\div\\) and \\(\\div\\) means \\(\\times\\), find \\(20 \\times 4 + 3 - 7 \\div 2\\).", answer: "16", method: "\\(20 \\div 4 - 3 + 7 \\times 2 = 5 - 3 + 14\\)." },
      ],
      pyqExampleId: "1c24f0e7-3b9e-46ce-9357-8f12d9ef060c",
      traps: [
        {
          title: "Working straight from left to right",
          body: "In \\(30 - 12 \\div 3\\), divide first: \\(30 - 4 = 26\\). Working left to right gives \\(18 \\div 3 = 6\\), which is wrong.",
        },
        {
          title: "Multiplying before dividing every time",
          body: "÷ and × have equal rank, so take them from left to right. \\(12 \\div 3 \\times 2 = 4 \\times 2 = 8\\), not \\(12 \\div 6 = 2\\).",
        },
        {
          title: "Working out a step before every sign is changed",
          body: "Rewrite the whole line with the real signs first. Changing one sign, calculating, then changing the next mixes the code with the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9masy-puzzles",
      name: "Clues and step-by-step sums",
      intuition:
        "A clue puzzle hands you facts one at a time. Find the clue that gives a number straight away, use it to unlock the next clue, and keep going. Turn words into signs: up is plus, down is minus, \"less than\" is take away.",
      definition:
        "- **Up and down:** count up as \\(+\\) and down as \\(-\\), add them all, and read the sign of the total (plus is above the start).\n" +
        "- **Chain of prices:** start with the item that appears **alone** (3 erasers cost ₹ 9), find one of it, then use it in the next clue.\n" +
        "- **Two limits:** list the numbers each clue allows and keep only those on **both** lists.\n" +
        "- **Digit clues:** fill the digit that is given outright first, then the ones that depend on it. Check the finished number against every clue.",
      formula: {
        label: "Cost of one",
        latex: "\\text{cost of one} = \\frac{\\text{cost of the group}}{\\text{number in the group}}",
      },
      authoredExample: {
        prompt: "2 pens and 1 notebook cost ₹ 50, 3 notebooks and 2 rulers cost ₹ 100, and 4 rulers cost ₹ 20. Find the cost of one pen.",
        steps: [
          "Rulers appear alone: 4 rulers cost ₹ 20, so one ruler costs ₹ 5.",
          "3 notebooks + ₹ 10 = ₹ 100, so 3 notebooks cost ₹ 90 and one costs ₹ 30.",
          "2 pens + ₹ 30 = ₹ 50, so 2 pens cost ₹ 20 and one pen costs ₹ 10.",
        ],
        answer: "₹ 10",
      },
      selfCheckExample: {
        prompt: "A 3-digit number has 6 in its ones place. Its tens digit is 4 less than its ones digit, and its hundreds digit is 1 more than its tens digit. Find the number.",
        steps: ["Ones = 6, tens = 6 − 4 = 2, hundreds = 2 + 1 = 3."],
        answer: "326",
      },
      practiceSet: [
        { prompt: "A lift goes up 5 floors, down 2, up 4 and then down 6. Where is it compared with the floor it started on?", answer: "1 floor above", method: "\\(5 - 2 + 4 - 6 = 1\\)." },
        { prompt: "A number is more than 10 but less than 16. It is also more than 13 but less than 20, and it is odd. What is the number?", answer: "15", method: "Both clues allow 14 and 15; the odd one is 15." },
        { prompt: "3 apples and 1 mango cost ₹ 40, and 2 mangoes cost ₹ 20. Find the cost of one apple.", answer: "₹ 10", method: "One mango is ₹ 10, so 3 apples cost ₹ 30." },
        { prompt: "A 4-digit number has 4 in its ones place. Its tens digit is twice its ones digit, its hundreds digit is 3 less than its tens digit, and its thousands digit is 3 less than its ones digit. Find the number.", answer: "1584" },
      ],
      pyqExampleId: "9a64d084-9921-4f6f-a98c-581a8645ec92",
      traps: [
        {
          title: "Stopping at the group's cost",
          body: "If 3 pencils cost ₹ 21, one pencil costs ₹ 7. Read whether the question asks for one item or the whole group.",
        },
        {
          title: "Mixing up up and down",
          body: "Write every move with its sign before adding. A total of +2 means 2 steps above the start, and −2 means 2 below.",
        },
        {
          title: "Using only one of two limits",
          body: "A number more than 3 and less than 8 could be 4, 5, 6 or 7. A second clue, more than 6 and less than 10, leaves only 7.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9masy-proportion",
      name: "Proportion and equations",
      intuition:
        "Four numbers are in proportion when the first is to the second as the third is to the fourth, like 2 : 3 = 4 : 6. And when two equations share letters, adding them often makes the letters you do not want cancel out.",
      definition:
        "- **Fourth proportional** of \\(a, b, c\\) is \\(d\\) with \\(a : b = c : d\\), so \\(d = \\frac{b \\times c}{a}\\).\n" +
        "- **Third proportional** of \\(a, b\\) is \\(c\\) with \\(a : b = b : c\\), so \\(c = \\frac{b^2}{a}\\).\n" +
        "- Keep the numbers **in the order given**.\n" +
        "- **Two equations:** add (or subtract) them, then take the same terms from both sides; test what is left against each option.",
      formula: {
        label: "Fourth and third proportional",
        latex: "d = \\frac{b \\times c}{a}, \\qquad c = \\frac{b^2}{a}",
        symbols: [
          { symbol: "a, b, c", meaning: "the numbers given, in order" },
          { symbol: "d", meaning: "the fourth proportional" },
        ],
      },
      authoredExample: {
        prompt: "Find the fourth proportional to 6, 9 and 14.",
        steps: [
          "\\(6 : 9 = 14 : d\\), so \\(6 \\times d = 9 \\times 14 = 126\\).",
          "\\(d = 126 \\div 6 = 21\\). Check: \\(6 : 9\\) and \\(14 : 21\\) are both \\(2 : 3\\).",
        ],
        answer: "21",
      },
      selfCheckExample: {
        prompt: "If \\(x + y = 10\\), \\(y + z = 14\\) and \\(z + x = 12\\), find \\(x + y + z\\).",
        steps: ["Add all three: \\(2x + 2y + 2z = 36\\), so \\(x + y + z = 18\\)."],
        answer: "18",
      },
      practiceSet: [
        { prompt: "Find the fourth proportional to 2, 7 and 10.", answer: "35", method: "\\(\\frac{7 \\times 10}{2}\\)." },
        { prompt: "Find the third proportional to 4 and 6.", answer: "9", method: "\\(\\frac{6^2}{4} = \\frac{36}{4}\\)." },
        { prompt: "If \\(A + B = 12\\) and \\(A - B = 4\\), find \\(A\\).", answer: "8", method: "Add: \\(2A = 16\\)." },
        { prompt: "If \\(M + N = 2K\\) and \\(K = 7\\), find \\(M + N\\).", answer: "14" },
      ],
      pyqExampleId: "42087dab-caca-4986-aec2-b43da2593538",
      traps: [
        {
          title: "Changing the order of the numbers",
          body: "The fourth proportional to 6, 9 and 14 comes from \\(6 : 9 = 14 : d\\), giving 21. Writing \\(9 : 6 = 14 : d\\) gives a different, wrong number.",
        },
        {
          title: "Solving for each letter when you need a sum",
          body: "When the options compare sums such as \\(P + Q\\) and \\(R + S\\), add the equations and cancel. There is no need to find each letter.",
        },
      ],
    },
  ],
};
