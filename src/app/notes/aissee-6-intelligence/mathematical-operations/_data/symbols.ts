import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_MO_SYMBOLS_NOTE: SubtopicNote = {
  subtopicName: "Symbols and Signs",
  title: "Symbols and Signs",
  oneLineDefinition:
    "In these questions letters or signs stand for other operations, or you choose the signs that make a sum true; change every sign first, then work it out in the right order (divide and multiply before add and subtract).",
  whyItMatters:
    "Seven of the fifteen questions, three EASY and four MODERATE. Three replace letters or signs with other operations, two ask which signs or pictures balance a sum, and two are everyday sums (the breadth of a rectangle from its area, and the time from a bus timetable).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6mosy-swap",
      name: "Letters and signs that mean something else",
      intuition:
        "The question gives you a code: A means add, + means minus, and so on. Rewrite the whole sum with the real signs first, without working anything out. Only then calculate, doing division and multiplication before addition and subtraction.",
      definition:
        "- **Step 1:** rewrite the sum with the **real** signs. Change each sign **once**.\n" +
        "- **Step 2:** work it out in order: **brackets** first, then **÷ and ×** from left to right, then **+ and −** from left to right.\n" +
        "- Never work out a step before every sign has been changed.",
      formula: {
        label: "Order of working",
        latex: "\\text{brackets} \\;\\to\\; \\div \\text{ and } \\times \\;\\to\\; + \\text{ and } -",
        symbols: [{ symbol: "÷ and ×", meaning: "done from left to right, before any + or −" }],
      },
      authoredExample: {
        prompt: "If P means \\(\\times\\), Q means \\(+\\), R means \\(\\div\\) and S means \\(-\\), find 20 R 4 P 3 Q 6 S 2.",
        steps: [
          "Rewrite: \\(20 \\div 4 \\times 3 + 6 - 2\\).",
          "Divide and multiply from the left: \\(20 \\div 4 = 5\\), then \\(5 \\times 3 = 15\\).",
          "Then add and subtract: \\(15 + 6 - 2 = 19\\).",
        ],
        answer: "19",
      },
      selfCheckExample: {
        prompt: "If \\(+\\) means \\(\\times\\) and \\(\\times\\) means \\(+\\), find \\(6 + 3 \\times 2\\).",
        steps: ["Rewrite as \\(6 \\times 3 + 2\\), then multiply first: \\(18 + 2\\)."],
        answer: "20",
      },
      practiceSet: [
        { prompt: "If A means \\(+\\), B means \\(-\\), C means \\(\\times\\) and D means \\(\\div\\), find 24 D 6 A 5 C 2.", answer: "14", method: "\\(24 \\div 6 + 5 \\times 2 = 4 + 10\\)." },
        { prompt: "If \\(-\\) means \\(+\\) and \\(+\\) means \\(-\\), find \\(18 - 7 + 5\\).", answer: "20", method: "\\(18 + 7 - 5\\)." },
        { prompt: "If \\(\\times\\) means \\(\\div\\) and \\(\\div\\) means \\(\\times\\), find \\(36 \\times 4 \\div 3\\).", answer: "27", method: "\\(36 \\div 4 \\times 3 = 9 \\times 3\\)." },
        { prompt: "Work out \\(8 + 12 \\div 4 \\times 2 - 5\\).", answer: "9", method: "\\(12 \\div 4 = 3\\), \\(3 \\times 2 = 6\\), then \\(8 + 6 - 5\\)." },
      ],
      pyqExampleId: "8a95dc31-d16a-48f8-b039-2409765f16ce",
      traps: [
        {
          title: "Working from left to right",
          body: "In \\(16 + 64 \\div 4 - 4 \\times 3\\) do \\(64 \\div 4\\) and \\(4 \\times 3\\) first. Going left to right, \\(16 + 64 = 80\\) first, gives a wrong answer.",
        },
        {
          title: "Changing a sign twice",
          body: "If + means − and − means ×, rewrite each sign once from the original sum. Do not change the new − again into ×.",
        },
        {
          title: "Calculating before rewriting",
          body: "Rewrite the whole sum with real signs before working out any part. Mixing old and new signs is the most common slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6mosy-balance",
      name: "Signs and pictures that balance a sum",
      intuition:
        "When you must choose the signs, put each option into the sum and work it out, divide and multiply first. Only one option makes both sides equal. When pictures stand for numbers, find what one picture is worth from the lines you are given, then use it.",
      definition:
        "- **Choosing signs:** put each option in **in order** and work out the left side.\n" +
        "- Use the **same order of working** (÷ and × first).\n" +
        "- The right option makes the left side **equal** the right side.\n" +
        "- **Pictures for numbers:** find each picture's value from a line where it is the only unknown, then substitute.",
      formula: {
        label: "A balanced sum",
        latex: "\\text{left side} = \\text{right side}",
        symbols: [{ symbol: "left side", meaning: "the numbers with the chosen signs, worked out in order" }],
      },
      authoredExample: {
        prompt: "Which signs replace * to make 9 * 3 * 2 * 4 = 11? Options: (a) \\(+, -, \\times\\) (b) \\(\\div, +, \\times\\) (c) \\(\\times, \\div, +\\) (d) \\(-, \\times, +\\)",
        steps: [
          "(a) \\(9 + 3 - 2 \\times 4 = 12 - 8 = 4\\).",
          "(b) \\(9 \\div 3 + 2 \\times 4 = 3 + 8 = 11\\). This balances.",
          "Check the rest: (c) \\(9 \\times 3 \\div 2 + 4 = 17.5\\) and (d) \\(9 - 3 \\times 2 + 4 = 7\\).",
        ],
        answer: "(b)",
      },
      selfCheckExample: {
        prompt: "Which sign makes 8 * 2 = 4 true: \\(+\\), \\(-\\), \\(\\times\\) or \\(\\div\\)?",
        steps: ["Only \\(8 \\div 2\\) gives 4."],
        answer: "\\(\\div\\)",
      },
      practiceSet: [
        { prompt: "Which pair of signs makes 6 * 2 * 3 = 6 true: \\((\\times, \\div)\\), \\((+, \\times)\\) or \\((\\div, +)\\)?", answer: "\\((\\div, +)\\)", method: "\\(6 \\div 2 + 3 = 6\\); the others give 4 and 12." },
        { prompt: "If 5 + 3 = 8 and 50 + 30 = 80, what is 500 + 300?", answer: "800" },
        { prompt: "A star plus a star is 18. What is one star worth?", answer: "9" },
        { prompt: "A circle plus 20 is 50, and a square plus a square is 40. What is a circle plus a square?", answer: "50", method: "The circle is 30 and the square is 20." },
      ],
      pyqExampleId: "c703bb25-2e8a-4edd-a6ab-10de10eb6bd4",
      traps: [
        {
          title: "Forgetting the order of working",
          body: "In \\(5 + 6 - 4 \\times 2\\) multiply first: \\(4 \\times 2 = 8\\), then \\(11 - 8 = 3\\).",
        },
        {
          title: "Counting two pictures as one",
          body: "If two sad faces and 2000 make 6000, the two faces together are 4000, so one face is 2000.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6mosy-sums",
      name: "Everyday sums: area and timetables",
      intuition:
        "Some questions here are short word problems. For a rectangle, area is length times breadth, so if you know the area and one side, divide to get the other. For a timetable, buses leave at equal gaps, so step back or forward by the gap.",
      definition:
        "- **Area of a rectangle = length × breadth**, so **breadth = area ÷ length**.\n" +
        "- Area is in **square units** (m², cm²); length and breadth in plain units (m, cm).\n" +
        "- **Timetable:** the bus before the next one left **one gap earlier**.\n" +
        "- \"10 minutes ago\" means the time now is the departure time **plus** 10 minutes.\n" +
        "- 60 minutes make an hour: 9:50 plus 20 minutes is 10:10.",
      formula: {
        label: "Area of a rectangle",
        latex: "\\text{Area} = \\text{length} \\times \\text{breadth}",
        symbols: [{ symbol: "Area", meaning: "in square units, such as m²" }],
      },
      authoredExample: {
        prompt: "A train leaves every 20 minutes. One left 5 minutes ago, and the next leaves at 10:40 am. What time is it now?",
        steps: [
          "The train before the 10:40 one left 20 minutes earlier, at 10:20 am.",
          "That train left 5 minutes ago, so now it is 10:20 + 5 minutes.",
        ],
        answer: "10:25 am",
      },
      selfCheckExample: {
        prompt: "The area of a rectangle is 35 cm² and its length is 7 cm. Find its breadth.",
        steps: ["Breadth = area ÷ length = 35 ÷ 7."],
        answer: "5 cm",
      },
      practiceSet: [
        { prompt: "A rectangle is 9 m long and 4 m wide. Find its area.", answer: "36 m²" },
        { prompt: "A rectangle has area 60 m² and breadth 5 m. Find its length.", answer: "12 m" },
        { prompt: "A bus leaves every 15 minutes. One leaves at 8:10 am. When do the next two leave?", answer: "8:25 am and 8:40 am" },
        { prompt: "It is 7:50 am. A bus left 5 minutes ago, and buses run every 25 minutes. When does the next bus leave?", answer: "8:10 am", method: "The last bus left at 7:45 am; 7:45 + 25 minutes." },
      ],
      pyqExampleId: "7f57c899-60fa-47e8-8a10-d73b999e56db",
      traps: [
        {
          title: "Writing 70 minutes past the hour",
          body: "9:50 am plus 20 minutes is 10:10 am, not 9:70. Carry 60 minutes over into the next hour.",
        },
        {
          title: "Using the next bus instead of the last one",
          body: "\"Left 5 minutes ago\" is about the bus that has gone. Find its time first (one gap before the next bus), then add the 5 minutes.",
        },
      ],
    },
  ],
};
