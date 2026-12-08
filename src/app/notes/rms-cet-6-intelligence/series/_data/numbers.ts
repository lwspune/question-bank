import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_SE_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Number Series",
  title: "Number Series",
  oneLineDefinition:
    "A number series follows one rule from term to term: a gap that stays the same or grows steadily, a multiplication, or two series taking turns; write the gaps under the terms to find it.",
  whyItMatters:
    "Fourteen of the twenty-nine questions, nine EASY and five MODERATE. Six grow by gaps (equal, or growing by 1 or 2 each time), four multiply or halve, and four mix two series in turns, including a chain of numbered links.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6senu-gaps",
      name: "Series by gaps",
      intuition:
        "Write the difference between each pair of neighbours underneath. If the gaps are equal, keep adding that gap. If the gaps themselves go up by the same amount, the next gap grows by that amount too.",
      definition:
        "- **Equal gaps**: add the same number each time (4, 8, 12, 16).\n" +
        "- **Growing gaps**: the gaps form their own series (gaps 3, 4, 5, 6).\n" +
        "- **Falling series**: the gaps are taken away (60, 55, 45 falls by 5, 10).\n" +
        "- **Squares** (1, 4, 9, 16) have gaps 3, 5, 7, 9.",
      formula: {
        label: "Next term",
        latex: "\\text{next} = \\text{last} + \\text{next gap}",
        symbols: [
          { symbol: "gap", meaning: "the difference between neighbouring terms" },
        ],
      },
      authoredExample: {
        prompt: "3, 5, 9, 15, 23, ?",
        steps: [
          "Gaps: 2, 4, 6, 8, growing by 2.",
          "Next gap 10: \\(23 + 10 = 33\\).",
        ],
        answer: "33",
      },
      selfCheckExample: {
        prompt: "7, 12, 17, 22, ?",
        steps: ["Gap 5 each time."],
        answer: "27",
      },
      practiceSet: [
        { prompt: "1, 4, 9, 16, 25, ?", answer: "36" },
        { prompt: "50, 45, 39, 32, ?", answer: "24 (taking 5, 6, 7, 8)" },
        { prompt: "2, 3, 5, 8, 12, ?", answer: "17" },
        { prompt: "100, 89, 78, 67, ?", answer: "56" },
      ],
      pyqExampleId: "502b1574-3084-4245-8080-9d991f787b7b",
      traps: [
        {
          title: "Using the last gap again",
          body: "If the gaps are 4, 6, 8, the next gap is 10, not 8.",
        },
        {
          title: "Missing a falling gap pattern",
          body: "Falls of 3, 6, 9 are multiples of 3; the next fall is 12.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6senu-multiply",
      name: "Series by multiplying",
      intuition:
        "When the terms grow fast, adding cannot keep up: try multiplying. Divide each term by the one before. If the answer is the same each time, that is the rule; if not, try 'times a number, then add a little'.",
      definition:
        "- **Same multiplier**: 3, 9, 27, 81 (× 3).\n" +
        "- **Halving**: 2, 1, ½, ¼ (÷ 2).\n" +
        "- **Times and add**: each term × 3 + 1.\n" +
        "- Squares and cubes can also **take turns**: \\(1^2, 1^3, 2^2, 2^3\\).",
      formula: {
        label: "Times and add",
        latex: "\\text{next} = \\text{last} \\times m + c",
        symbols: [
          { symbol: "m", meaning: "the multiplier" },
          { symbol: "c", meaning: "a small number added (often 0)" },
        ],
      },
      authoredExample: {
        prompt: "3, 7, 15, 31, ?",
        steps: [
          "\\(3 \\times 2 + 1 = 7\\), \\(7 \\times 2 + 1 = 15\\), \\(15 \\times 2 + 1 = 31\\).",
          "\\(31 \\times 2 + 1 = 63\\).",
        ],
        answer: "63",
      },
      selfCheckExample: {
        prompt: "5, 10, 20, 40, ?",
        steps: ["× 2."],
        answer: "80",
      },
      practiceSet: [
        { prompt: "1, 3, 9, 27, ?", answer: "81" },
        { prompt: "64, 32, 16, 8, ?", answer: "4" },
        { prompt: "2, 5, 11, 23, ?", answer: "47 (× 2 + 1)" },
        { prompt: "1, 8, 27, 64, ?", answer: "125 (cubes)" },
      ],
      pyqExampleId: "449f26c9-5579-484b-868a-135fb0d7010d",
      traps: [
        {
          title: "Looking for gaps in a fast-growing series",
          body: "Gaps of 4, 8, 16 double each time: that is a sign of multiplying by 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6senu-mixed",
      name: "Two series taking turns",
      intuition:
        "If the numbers go up and down, two series may be woven together. Take the 1st, 3rd, 5th terms as one series and the 2nd, 4th, 6th as another. Each is simple on its own.",
      definition:
        "- A series that **rises and falls** in turns is often **two series**.\n" +
        "- Split it: **odd places** and **even places**.\n" +
        "- Find the rule of each, then work out **which one** the missing place belongs to.",
      formula: {
        label: "Split by place",
        latex: "\\text{places } 1, 3, 5, \\ldots \\quad \\text{and} \\quad 2, 4, 6, \\ldots",
        symbols: [
          { symbol: "places", meaning: "positions in the series" },
        ],
      },
      authoredExample: {
        prompt: "10, 3, 12, 6, 14, 9, ?",
        steps: [
          "Odd places: 10, 12, 14 (+2). Even places: 3, 6, 9 (+3).",
          "The 7th place is odd: \\(14 + 2 = 16\\).",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "1, 20, 2, 18, 3, 16, ?",
        steps: ["Odd places: 1, 2, 3."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "5, 50, 10, 45, 15, 40, ?", answer: "20" },
        { prompt: "2, 30, 4, 27, 6, 24, ?", answer: "8" },
        { prompt: "11, 2, 13, 4, 15, 6, ?", answer: "17" },
        { prompt: "40, 1, 35, 3, 30, 5, ?", answer: "25" },
      ],
      pyqExampleId: "3518009a-3628-4637-9a5a-9d238b926f86",
      traps: [
        {
          title: "Continuing the wrong series",
          body: "Count the place of the missing term first; it belongs to the series of that place.",
        },
      ],
    },
  ],
};
