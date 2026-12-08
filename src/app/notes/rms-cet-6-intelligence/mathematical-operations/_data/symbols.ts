import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_MO_SYMBOLS_NOTE: SubtopicNote = {
  subtopicName: "Symbol Substitution",
  title: "Symbol Substitution",
  oneLineDefinition:
    "When the question gives each sign a new meaning, rewrite the whole sum with the real signs first, then work it out with BODMAS: division and multiplication before addition and subtraction.",
  whyItMatters:
    "Five of the fifteen questions, all MODERATE, one or two in every paper from 2022 to 2024. Four swap the four signs among themselves and one uses the letters A, B, C and D for them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6mosy-swap",
      name: "Swapping signs, then BODMAS",
      intuition:
        "The question is two small jobs. First translate: copy the numbers and write each new sign under the old one. Then it is an ordinary sum, and the usual order applies: divide and multiply first, then add and subtract from left to right.",
      definition:
        "- Write the **meaning list** clearly: + means ÷, × means −, and so on.\n" +
        "- Rewrite the **whole sum** with the real signs before doing anything.\n" +
        "- **BODMAS**: Brackets, Of, Division, Multiplication, Addition, Subtraction.\n" +
        "- Do ÷ and × first, left to right; then + and −, left to right.",
      formula: {
        label: "Order of working",
        latex: "\\text{brackets} \\to \\div, \\times \\to +, -",
        symbols: [
          { symbol: "left to right", meaning: "within the same level" },
        ],
      },
      authoredExample: {
        prompt: "If + means ×, × means −, − means ÷ and ÷ means +, find 6 + 4 × 12 − 3 ÷ 5.",
        steps: [
          "Rewrite: \\(6 \\times 4 - 12 \\div 3 + 5\\).",
          "\\(24 - 4 + 5 = 25\\).",
        ],
        answer: "25",
      },
      selfCheckExample: {
        prompt: "If × means + and + means ×, find 3 × 4 + 5.",
        steps: ["Rewrite: 3 + 4 × 5 = 3 + 20."],
        answer: "23",
      },
      practiceSet: [
        { prompt: "If − means + and + means −, find 20 − 6 + 4.", answer: "20 + 6 − 4 = 22" },
        { prompt: "If P means × and Q means +, find 7 P 3 Q 5.", answer: "21 + 5 = 26" },
        { prompt: "If ÷ means × and × means ÷, find 8 ÷ 6 × 4.", answer: "8 × 6 ÷ 4 = 12" },
        { prompt: "If + means −, − means ×, × means ÷ and ÷ means +, find 30 × 5 + 2 − 3 ÷ 4.", answer: "30 ÷ 5 − 2 × 3 + 4 = 4" },
      ],
      pyqExampleId: "a3083cff-5d34-4b99-bc3d-ea4ea546df46",
      traps: [
        {
          title: "Working left to right without BODMAS",
          body: "3 + 4 × 5 is 23, not 35: multiply before adding.",
        },
        {
          title: "Changing a sign twice",
          body: "If + means ÷ and ÷ means +, swap them in one pass. Writing the new sum on a fresh line stops a sign being changed back.",
        },
      ],
    },
  ],
};
