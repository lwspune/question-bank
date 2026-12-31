import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_SE_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Number Series",
  title: "Number Series",
  oneLineDefinition:
    "Finding the missing number from gaps or multipliers.",
  whyItMatters:
    "6 questions, 6 of them EASY. Write the differences under the terms first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrse-gaps",
      name: "Squares and differences",
      intuition:
        "If the gaps between terms are not equal, the gaps themselves usually follow a pattern. Go down one level.",
      definition:
        "- **Squares and cubes**: 1, 4, 9, 16, 25, 36, 49, 64 and 1, 8, 27, 64, 125.\n" +
        "- **Steady gap**: the same number is added or removed.\n" +
        "- **Growing gaps**: take the gaps of the gaps.\n" +
        "- **Gap times a factor**: each gap may be the last one times 1, 2, 3 and so on.\n" +
        "- **Check all terms**: the rule must give every number shown.",
      visualizationSlug: "ssc-difference-ladder",
      formula: {
        label: "Second level of differences",
        latex: "d_n=a_{n+1}-a_n,\\quad e_n=d_{n+1}-d_n",
      },
      authoredExample: {
        prompt: "Find the next term: \\(5, 9, 17, 29, ?\\)",
        steps: [
          "Gaps: \\(4, 8, 12\\).",
          "Next gap \\(16\\), so \\(29+16=45\\).",
        ],
        answer: "\\(45\\)",
      },
      selfCheckExample: {
        prompt: "Find the next term: \\(2, 4, 8, 20, 68, ?\\)",
        steps: [
          "Gaps: \\(2, 4, 12, 48\\).",
          "Each gap is the last times \\(2, 3, 4\\), so the next is \\(48\\times5=240\\).",
          "\\(68+240=308\\).",
        ],
        answer: "\\(308\\)",
      },
      practiceSet: [
        { prompt: "\\(3, 8, 15, 24, ?\\)", answer: "\\(35\\)" },
        { prompt: "\\(8, 27, 64, 125, ?\\)", answer: "\\(216\\)" },
        { prompt: "\\(90, 77, 64, 51, ?\\)", answer: "\\(38\\)" },
        { prompt: "\\(1, 4, 10, 19, ?\\)", answer: "\\(31\\)" },
      ],
      pyqExampleId: "12e828c3-eeeb-4992-b183-7df15fc7af07",
      traps: [
        {
          title: "Stopping at the first gaps",
          body: "If the first gaps are uneven, do not guess. Find how the gaps grow.",
        },
        {
          title: "Gap added wrongly",
          body: "Options near the answer come from adding the last gap again instead of the next gap.",
        },
        {
          title: "Missing term in the middle",
          body: "When the blank is inside the series, check your number against the term that follows it.",
        },
        {
          title: "Stopping one term early",
          body: "Count which place the blank is in. An option can be the next term of the right rule but for the wrong place.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrse-mixed",
      name: "Alternating steps and multipliers",
      intuition:
        "Some series switch between two operations. If the terms go down and up, or grow fast, look at every second step.",
      definition:
        "- **Alternating gaps**: such as add, subtract, add, subtract.\n" +
        "- **Alternating multipliers**: such as times 2, times 3, times 2.\n" +
        "- **Two series in one**: odd places and even places may each follow a rule.\n" +
        "- **Ratio test**: divide each term by the one before it.",
      formula: {
        label: "Ratio of neighbours",
        latex: "r_n=\\dfrac{a_{n+1}}{a_n}",
      },
      authoredExample: {
        prompt: "Find the next term: \\(3, 6, 18, 36, 108, ?\\)",
        steps: [
          "Multipliers: \\(2, 3, 2, 3\\).",
          "Next is \\(\\times2\\): \\(216\\).",
        ],
        answer: "\\(216\\)",
      },
      selfCheckExample: {
        prompt: "Find the next term: \\(7, 10, 8, 11, 9, ?\\)",
        steps: [
          "Steps: \\(+3, -2, +3, -2\\).",
          "Next \\(+3\\).",
        ],
        answer: "\\(12\\)",
      },
      practiceSet: [
        { prompt: "\\(20, 18, 21, 19, 22, ?\\)", answer: "\\(20\\)" },
        { prompt: "\\(1, 5, 10, 50, 100, ?\\)", answer: "\\(500\\)" },
        { prompt: "\\(2, 10, 3, 20, 4, ?\\)", answer: "\\(30\\)" },
        { prompt: "\\(64, 32, 96, 48, 144, ?\\)", answer: "\\(72\\)" },
      ],
      pyqExampleId: "91d752ee-2f93-4e94-b52c-a06f40daf4f4",
      traps: [
        {
          title: "Using the wrong turn",
          body: "In an alternating series, apply the operation that is due next, not the one used last.",
        },
        {
          title: "Only one operation tried",
          body: "A single multiplier rarely fits all terms. List the ratios one by one and see if two of them repeat.",
        },
        {
          title: "Taking two terms as proof",
          body: "A guess built on the first two numbers can fail at the third. Check at least three steps.",
        },
        {
          title: "Arithmetic slip in big terms",
          body: "Options are often close to each other. Multiply again before you mark.",
        },
      ],
    },
  ],
};
