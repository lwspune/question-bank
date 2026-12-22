import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RMO_VALUE_NOTE: SubtopicNote = {
  subtopicName: "Value After an Interchange",
  title: "Value After an Interchange",
  oneLineDefinition:
    "Two signs, or two numbers, trade places in the row. Make the swap on a fresh line, then work out the new row in BODMAS order.",
  whyItMatters:
    "Seventeen questions in the bank, every one EASY, 12 of them from the 2024 shifts: thirteen swap signs and four swap numbers. These are quick marks as long as the swap goes both ways and touches nothing else.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrmova-signs",
      name: "Interchanging signs",
      intuition:
        "‘+ and − are interchanged’ means every + in the row turns into −, and every − turns into +. A swap works in both directions, which is what makes it different from a one-way key.",
      definition:
        "- Write each named pair as a two-way arrow, for example \\(+ \\leftrightarrow -\\) and \\(\\times \\leftrightarrow \\div\\).\n" +
        "- Go along the printed row. A sign in a pair becomes its partner. A sign in no pair stays as it is.\n" +
        "- Copy the pairs from the stem every time. In the bank, seven questions swap + with − and × with ÷, but six use other pairs, such as + with ÷, or − alone with ÷.\n" +
        "- Then work the new row in BODMAS order.\n" +
        "- Fast route: SSC builds the printed row so that the swap makes it clean. \\(333 \\times 3\\) is awkward, \\(333 \\div 3 = 111\\) is not. If a division in your new row does not come out whole, check the swap before you go on. Treat this as a check, not a proof: a few rows do end in a fraction.",
      authoredExample: {
        prompt:
          "If ‘+’ and ‘−’ are interchanged and ‘×’ and ‘÷’ are interchanged, find the value of \\(144 \\times 12 - 9 + 7 \\div 3\\).",
        steps: [
          "Swap both pairs: \\(144 \\div 12 + 9 - 7 \\times 3\\).",
          "Blocks: \\(144 \\div 12 = 12\\) and \\(7 \\times 3 = 21\\).",
          "Then \\(12 + 9 - 21 = 0\\).",
        ],
        answer: "0",
      },
      selfCheckExample: {
        prompt:
          "If ‘+’ and ‘×’ are interchanged and ‘−’ and ‘÷’ are interchanged, find the value of \\(17 \\times 56 - 7 + 4 \\div 9\\).",
        steps: [
          "Swap both pairs: \\(17 + 56 \\div 7 \\times 4 - 9\\).",
          "Block from the left: \\(56 \\div 7 = 8\\), then \\(8 \\times 4 = 32\\).",
          "Then \\(17 + 32 - 9 = 40\\).",
        ],
        answer: "40",
      },
      practiceSet: [
        { prompt: "If ‘+’ and ‘−’ are interchanged, find \\(25 + 9 - 4\\).", answer: "20", method: "\\(25 - 9 + 4\\)." },
        { prompt: "If ‘×’ and ‘÷’ are interchanged, find \\(72 \\times 6 \\div 3\\).", answer: "36", method: "\\(72 \\div 6 \\times 3 = 12 \\times 3\\)." },
        { prompt: "If ‘+’ and ‘÷’ are interchanged, find \\(50 + 5 \\div 8\\).", answer: "18", method: "\\(50 \\div 5 + 8 = 10 + 8\\)." },
        { prompt: "If ‘−’ and ‘×’ are interchanged, find \\(9 - 7 \\times 3\\).", answer: "60", method: "\\(9 \\times 7 - 3 = 63 - 3\\)." },
      ],
      pyqExampleId: "c5011761-862c-4719-a14c-a9925fa05483",
      traps: [
        {
          title: "Changing only one sign of a pair",
          body:
            "An interchange goes both ways. With + and − interchanged, every − becomes + as well as every + becoming −.",
        },
        {
          title: "Swapping a sign the stem did not name",
          body:
            "When only − and ÷ are interchanged, the + and × signs stay exactly as printed.",
        },
        {
          title: "Assuming the usual pairs",
          body:
            "The pairs change from question to question: + may go with ÷, and × with −. Take the pairs from the stem, not from the last question you solved.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmova-numbers",
      name: "Interchanging two numbers",
      intuition:
        "Now the signs stay put and two numbers trade places. The 2 goes where the 7 was, and the 7 goes where the 2 was.",
      definition:
        "- Swap whole numbers, never digits. Interchanging 1 and 6 leaves 16 as it is.\n" +
        "- The signs do not move.\n" +
        "- Then work the new row in BODMAS order.\n" +
        "- Fast route: only the blocks that hold the two numbers change. Work those again and keep the rest from the printed row.",
      authoredExample: {
        prompt:
          "After interchanging the numbers 3 and 8, what is the value of \\(3 \\times 6 + 8 - 12 \\div 4\\)?",
        steps: [
          "Swap the two numbers: \\(8 \\times 6 + 3 - 12 \\div 4\\).",
          "Blocks: \\(8 \\times 6 = 48\\) and \\(12 \\div 4 = 3\\).",
          "Then \\(48 + 3 - 3 = 48\\).",
        ],
        answer: "48",
      },
      selfCheckExample: {
        prompt:
          "After interchanging the numbers 6 and 2, what is the value of \\(18 \\div 2 + 6 \\times 3 - 5\\)?",
        steps: [
          "Swap: \\(18 \\div 6 + 2 \\times 3 - 5\\).",
          "Blocks: \\(18 \\div 6 = 3\\) and \\(2 \\times 3 = 6\\).",
          "Then \\(3 + 6 - 5 = 4\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "After interchanging the numbers 5 and 9, find \\(5 \\times 2 + 9\\).", answer: "23", method: "\\(9 \\times 2 + 5\\)." },
        { prompt: "After interchanging the numbers 4 and 12, find \\(4 \\div 2 + 12\\).", answer: "10", method: "\\(12 \\div 2 + 4\\)." },
        { prompt: "After interchanging the numbers 3 and 7, find \\(7 - 3 \\times 2\\).", answer: "\\(-11\\)", method: "\\(3 - 7 \\times 2 = 3 - 14\\)." },
        { prompt: "After interchanging the numbers 1 and 6, find \\(16 + 1 \\times 6\\).", answer: "22", method: "16 is not touched: \\(16 + 6 \\times 1\\)." },
      ],
      pyqExampleId: "872a6417-3ac1-46f2-8d7c-9cae418e645f",
      traps: [
        {
          title: "Swapping digits inside a bigger number",
          body:
            "With 2 and 5 interchanged, 25 stays 25 and 52 stays 52. Only a 2 or a 5 standing alone moves.",
        },
        {
          title: "Moving the signs with the numbers",
          body:
            "A number swap leaves every sign in its place. \\(4 \\times 3 + 8\\) with 4 and 8 swapped is \\(8 \\times 3 + 4\\), not \\(8 + 3 \\times 4\\).",
        },
      ],
    },
  ],
};
