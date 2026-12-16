import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_NN_DIGITS_NOTE: SubtopicNote = {
  subtopicName: "Greatest and Smallest Numbers",
  title: "Greatest and Smallest Numbers",
  oneLineDefinition:
    "The greatest number from some digits puts them in decreasing order and the smallest puts them in increasing order, but a number never starts with 0.",
  whyItMatters:
    "Seven questions, three EASY and four MODERATE. Four make the greatest and smallest numbers from given digits and then add or subtract them, and three ask for a number with an exact count of different digits, where some digit must repeat.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6nndi-form",
      name: "Greatest and smallest from given digits",
      intuition:
        "The leftmost digit is worth the most. So for the greatest number put the biggest digit first, then the next biggest, and so on. For the smallest, put the smallest digit first, except that 0 cannot lead: start with the smallest digit that is not 0 and put the 0 straight after it.",
      definition:
        "- **Greatest number**: the digits in **decreasing** order (from 2, 8, 5: 852).\n" +
        "- **Smallest number**: the digits in **increasing** order (258).\n" +
        "- If one digit is **0**, the smallest number starts with the smallest non-zero digit, then 0, then the rest in increasing order (from 3, 0, 6: 306).\n" +
        "- The greatest n-digit number is all 9s; the smallest is 1 followed by zeros.\n" +
        "- \"Each digit only once\" means no digit may repeat.",
      formula: {
        label: "Greatest and smallest four-digit numbers",
        latex: "\\text{greatest 4-digit} = 9999, \\qquad \\text{smallest 4-digit} = 1000",
        symbols: [
          { symbol: "greatest", meaning: "every place holds 9" },
          { symbol: "smallest", meaning: "1 followed by zeros" },
        ],
      },
      authoredExample: {
        prompt: "Find the difference between the greatest and the smallest five-digit numbers made from the digits 4, 0, 7, 2 and 9, each used once.",
        steps: [
          "Greatest: digits in decreasing order, \\(97420\\).",
          "Smallest: 0 cannot come first, so start with 2, then 0, then 4, 7, 9: \\(20479\\).",
          "Difference: \\(97420 - 20479 = 76941\\).",
        ],
        answer: "76941",
      },
      selfCheckExample: {
        prompt: "Find the sum of the greatest and the smallest four-digit numbers made from the digits 3, 8, 1 and 6, each used once.",
        steps: ["Greatest 8631, smallest 1368: \\(8631 + 1368\\)."],
        answer: "9999",
      },
      practiceSet: [
        { prompt: "Write the smallest five-digit number using the digits 6, 0, 4, 9 and 2 once each.", answer: "20469" },
        { prompt: "Write the greatest four-digit number using the digits 5, 0, 7 and 3 once each.", answer: "7530" },
        { prompt: "Find the difference between the smallest five-digit number and the greatest four-digit number.", answer: "10000 − 9999 = 1" },
        { prompt: "Find the difference between the greatest and the smallest three-digit numbers made from the digits 4, 1 and 8, each used once.", answer: "841 − 148 = 693" },
      ],
      pyqExampleId: "8f9a855f-0b70-4821-bce4-7e0adf9342bf",
      traps: [
        {
          title: "Putting 0 first in the smallest number",
          body: "A number cannot start with 0. From 5, 0, 2 the smallest three-digit number is 205, not 025.",
        },
        {
          title: "Putting the 0 at the end of the smallest number",
          body: "After the first digit, 0 is the smallest digit left, so it comes next: from 3, 0, 6 the smallest is 306, not 360.",
        },
        {
          title: "Taking away the wrong way round",
          body: "The difference is the greatest number minus the smallest. Find both numbers before you subtract.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6nndi-repeat",
      name: "Numbers with an exact count of different digits",
      intuition:
        "Sometimes a number must be longer than the digits you are given, so some digits must repeat. To keep the number as small as possible, repeat 0 (after a non-zero first digit). To make it as big as possible, repeat 9. Put the extra digits you are forced to use at the end for the smallest number.",
      definition:
        "- \"**Three different digits**\" means exactly three: 10000 has only two different digits (1 and 0).\n" +
        "- **Smallest**: start with 1, fill with 0s, and put the other forced digits at the right end, smallest first.\n" +
        "- **Greatest**: fill with 9s from the left, and put the other forced digits at the right end, largest first.\n" +
        "- A number starting with 0 is not counted as having that many digits: 0045 is a two-digit number.",
      formula: {
        label: "Greatest five-digit number, all digits different",
        latex: "98765",
        symbols: [{ symbol: "98765", meaning: "the five largest digits in decreasing order" }],
      },
      authoredExample: {
        prompt: "Find the greatest five-digit number with exactly two different digits, and the smallest five-digit number with exactly four different digits.",
        steps: [
          "Greatest with two different digits: use 9 as much as possible and one 8 at the end: \\(99998\\).",
          "Smallest with four different digits: start with 1, then 0, then the next two smallest digits 2 and 3 at the end: \\(10023\\).",
          "Check: 99998 uses 9 and 8; 10023 uses 1, 0, 2 and 3.",
        ],
        answer: "99998 and 10023",
      },
      selfCheckExample: {
        prompt: "What is the smallest four-digit number with exactly three different digits?",
        steps: ["Start with 1, use a 0, and put 2 at the end."],
        answer: "1002",
      },
      practiceSet: [
        { prompt: "What is the greatest three-digit number with exactly two different digits?", answer: "998" },
        { prompt: "What is the smallest six-digit number with exactly two different digits?", answer: "100000 (digits 1 and 0)" },
        { prompt: "Using only the digits 7, 0 and 4, each at least once, write the smallest six-digit number.", answer: "400007" },
        { prompt: "What is the greatest five-digit number with all its digits different?", answer: "98765" },
      ],
      pyqExampleId: "d39c411d-f7b1-4abe-8612-b04b463e3891",
      traps: [
        {
          title: "Counting digits, not different digits",
          body: "10000 has five digits but only two different digits. A question asking for three different digits needs a third digit, such as 10002.",
        },
        {
          title: "Starting with 0 to make a number small",
          body: "00021 is not a five-digit number. The first digit of the smallest number is the smallest non-zero digit allowed.",
        },
        {
          title: "Putting the forced digit too far left",
          body: "For the smallest six-digit number using 1, 0 and 5, the 5 goes last: 100005, not 105000.",
        },
      ],
    },
  ],
};
