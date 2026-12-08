import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_SI_BODMAS_NOTE: SubtopicNote = {
  subtopicName: "Order of Operations (BODMAS)",
  title: "Order of Operations (BODMAS)",
  oneLineDefinition:
    "BODMAS fixes the order of working: Brackets, then Orders (powers and roots), then Division and Multiplication from left to right, then Addition and Subtraction from left to right.",
  whyItMatters:
    "Five of the thirteen questions are on this page, three EASY and two MODERATE. Four are plain BODMAS, two of them with decimals, and one first swaps the signs (+ means ×, × means −, and so on) and then asks for the value.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6sibo-order",
      name: "BODMAS",
      intuition:
        "50 − 20 ÷ 5 × 2 can give very different answers depending on what you do first. Everyone agrees on one order so that the answer is the same for all: division and multiplication before addition and subtraction, and each pair from left to right.",
      definition:
        "- **B**rackets first, innermost first.\n" +
        "- **O**rders: powers and square roots.\n" +
        "- **D**ivision and **M**ultiplication: equal rank, done **left to right** as they come.\n" +
        "- **A**ddition and **S**ubtraction: equal rank, done **left to right**.\n" +
        "- Dividing by a decimal: 2.5 ÷ 0.5 = 25 ÷ 5 = 5.",
      formula: {
        label: "Order",
        latex: "\\text{Brackets} \\to \\text{Orders} \\to \\div, \\times \\to +, -",
        symbols: [
          { symbol: "÷, ×", meaning: "same rank: left to right" },
          { symbol: "+, −", meaning: "same rank: left to right" },
        ],
      },
      authoredExample: {
        prompt: "Simplify \\(18 - 12 \\div 4 \\times 3 + 2\\).",
        steps: [
          "Division and multiplication, left to right: \\(12 \\div 4 = 3\\), then \\(3 \\times 3 = 9\\).",
          "Then left to right: \\(18 - 9 + 2 = 11\\).",
        ],
        answer: "11",
      },
      selfCheckExample: {
        prompt: "Simplify \\(10 + 6 \\times 2\\).",
        steps: ["Multiply first: 12; then add 10."],
        answer: "22",
      },
      practiceSet: [
        { prompt: "Simplify \\(7 + 3 \\times 4 - 5\\).", answer: "14" },
        { prompt: "Simplify \\((20 \\div 5) \\div 2\\).", answer: "2" },
        { prompt: "Simplify \\(1.5 + 1.5 \\div 0.5 \\times 2\\).", answer: "1.5 + 6 = 7.5" },
        { prompt: "Simplify \\(36 \\div 6 \\times 3\\).", answer: "18 (left to right: 6 × 3)" },
      ],
      pyqExampleId: "f4a013c2-ec0c-4fa3-869d-331bc22343f6",
      traps: [
        {
          title: "Working straight left to right",
          body: "50 − 20 ÷ 5 × 2 is not 30 ÷ 5 × 2. Divide and multiply first: 20 ÷ 5 × 2 = 8, so the answer is 42.",
        },
        {
          title: "Multiplying before dividing every time",
          body: "Division and multiplication have equal rank: do whichever comes first from the left. 2.5 ÷ 0.5 × 2 is 5 × 2 = 10, not 2.5 ÷ 1.",
        },
        {
          title: "Adding before subtracting every time",
          body: "Addition and subtraction also go left to right: 4 − 1 + 15 − 1 is 3 + 15 − 1 = 17.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6sibo-swap",
      name: "Questions with swapped signs",
      intuition:
        "Some questions give a code for the signs: \"+ means ×\" and so on. The trick is to rewrite the whole line with the real signs first, carefully, sign by sign, and only then use BODMAS.",
      definition:
        "- **Step 1**: rewrite the expression, replacing every sign by what it means. Do it once, from left to right, so no sign is changed twice.\n" +
        "- **Step 2**: simplify the new line by BODMAS.\n" +
        "- Write the code as a small table (+ → ×, × → −, ...) before you start.",
      formula: {
        label: "Two steps",
        latex: "\\text{rewrite every sign} \\to \\text{then BODMAS}",
        symbols: [
          { symbol: "code", meaning: "the meaning given for each sign" },
        ],
      },
      authoredExample: {
        prompt: "If × means +, + means ÷, ÷ means − and − means ×, find \\(20 + 4 \\times 3 - 2 \\div 5\\).",
        steps: [
          "Rewrite: \\(20 \\div 4 + 3 \\times 2 - 5\\).",
          "BODMAS: \\(5 + 6 - 5 = 6\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "If + means × and × means +, find \\(3 + 4 \\times 5\\).",
        steps: ["Rewrite: 3 × 4 + 5 = 12 + 5."],
        answer: "17",
      },
      practiceSet: [
        { prompt: "If − means + and + means −, find \\(10 - 6 + 4\\).", answer: "10 + 6 − 4 = 12" },
        { prompt: "If ÷ means × and × means ÷, find \\(8 \\div 3 \\times 6\\).", answer: "8 × 3 ÷ 6 = 4" },
        { prompt: "If + means ÷ and − means ×, find \\(12 + 4 - 5\\).", answer: "12 ÷ 4 × 5 = 15" },
        { prompt: "If × means − and − means ×, find \\(9 \\times 2 - 3\\).", answer: "9 − 2 × 3 = 3" },
      ],
      pyqExampleId: "7d135324-355c-4f25-8f19-b93c565093e7",
      traps: [
        {
          title: "Changing a sign twice",
          body: "Replace each sign once, as you read it. If you first turn every + into × and then every × into −, the new × signs get changed again.",
        },
        {
          title: "Forgetting BODMAS after rewriting",
          body: "After the rewrite, the usual order still holds: 216 ÷ 36 + 6 × 40 − 2 × 10 = 6 + 240 − 20 = 226.",
        },
      ],
    },
  ],
};
