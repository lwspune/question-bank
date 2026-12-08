import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_CD_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Number Coding",
  title: "Number Coding",
  oneLineDefinition:
    "Some codes give each letter its own digit, read from the example words; others build a number from the letters' positions in the alphabet or from the number of letters.",
  whyItMatters:
    "The largest page: eleven of the twenty-three questions, six EASY and five MODERATE. Six give each letter a digit (PAINT and SHIRT, TREE and FROG, EAT and CHAIR), four use alphabet positions or word length (RAJ is 29, F is 6) and one changes each digit of a number.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6cdnu-substitute",
      name: "A digit for each letter",
      intuition:
        "If PAINT is 63257, then P is 6, A is 3, I is 2, N is 5 and T is 7. Make a little key of letters and digits from the examples, and the new word is just read off the key.",
      definition:
        "- Write the example word over its code and pair **letter with digit**, in order.\n" +
        "- A letter keeps the **same digit** in every example: use that to check.\n" +
        "- Build the new word **letter by letter** from your key.\n" +
        "- Eliminate options early: if the first letter's digit is wrong, drop the option.",
      formula: {
        label: "Key",
        latex: "\\text{letter} \\leftrightarrow \\text{digit, in the same position}",
        symbols: [
          { symbol: "key", meaning: "the letter-digit pairs from all examples" },
        ],
      },
      authoredExample: {
        prompt: "If MILK is written 2491 and SALT is written 6358, how is MAST written?",
        steps: [
          "M = 2 (from MILK); A = 3, S = 6, T = 8 (from SALT).",
          "MAST = 2, 3, 6, 8.",
        ],
        answer: "2368",
      },
      selfCheckExample: {
        prompt: "If DOG is 347, what is GOD?",
        steps: ["D 3, O 4, G 7."],
        answer: "743",
      },
      practiceSet: [
        { prompt: "If RAIN is 5821 and TEN is 961, what is TRAIN?", answer: "95821" },
        { prompt: "If CAP is 472 and PIN is 285, what is NIP?", answer: "582" },
        { prompt: "If HOT is 619 and TOP is 913, what is HOP?", answer: "613" },
        { prompt: "If BEST is 7234, what is TEST?", answer: "4234" },
      ],
      pyqExampleId: "f0186509-203e-4fd3-972a-e9090b25a4df",
      traps: [
        {
          title: "Taking a digit from the wrong position",
          body: "Pair the letters and digits in order. In MILK = 2491, L is the 3rd letter, so L = 9, not 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6cdnu-positions",
      name: "Codes from alphabet positions",
      intuition:
        "When a word becomes a single number, try the simplest ideas: add the letters' positions (A 1 to Z 26), or count the letters. Test your idea on both examples; a rule like half the sum, or one less than the length, will fit both.",
      definition:
        "- **Sum of positions**: DOG = 4 + 15 + 7 = 26.\n" +
        "- **A change of the sum**: half of it, or the sum plus a fixed number.\n" +
        "- **Count of letters**, or that count plus or minus a fixed number.\n" +
        "- For a **number coded as a number**, compare digit by digit (each digit minus 2).\n" +
        "- The rule must fit **every** example.",
      formula: {
        label: "Sum of positions",
        latex: "\\text{code} = \\text{sum of letter positions (A} = 1, \\ldots, \\text{Z} = 26)",
        symbols: [
          { symbol: "positions", meaning: "E 5, J 10, O 15, T 20, Y 25 help count fast" },
        ],
      },
      authoredExample: {
        prompt: "If BAD is coded 7, what is BED?",
        steps: [
          "BAD: \\(2 + 1 + 4 = 7\\), the sum of positions.",
          "BED: \\(2 + 5 + 4 = 11\\).",
        ],
        answer: "11",
      },
      selfCheckExample: {
        prompt: "If A = 1 and B = 2, what is ACE?",
        steps: ["1 + 3 + 5."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "If CAB is 6, what is DAD?", answer: "9" },
        { prompt: "If SUN is 54, what is MOON?", answer: "57" },
        { prompt: "If TREE is 4 and HOUSE is 5, what is GARDEN?", answer: "6 (the number of letters)" },
        { prompt: "If 4823 is written 6045, how is 3517 written?", answer: "5739 (each digit + 2)" },
      ],
      pyqExampleId: "976d2564-8fe7-412c-8d62-ba29febd834d",
      traps: [
        {
          title: "Testing the rule on one example only",
          body: "DOG is 26 by positions, so a code of 13 means half the sum; check that against the second word before answering.",
        },
        {
          title: "Miscounting a position",
          body: "Use E 5, J 10, O 15, T 20, Y 25 as landmarks: R is T minus 2, so 18.",
        },
      ],
    },
  ],
};
