import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RSE_POWERS_NOTE: SubtopicNote = {
  subtopicName: "Squares, Cubes and Primes",
  title: "Squares, Cubes and Primes",
  oneLineDefinition:
    "When the gaps of a number series are not a fixed step, test them against three lists: the primes 2, 3, 5, 7, 11, the squares 1, 4, 9, 16, 25 and the cubes 1, 8, 27, 64, 125.",
  whyItMatters:
    "Thirty-six questions, a quarter of the chapter and all EASY. In 19 the gaps are 2, 3, 5, 7, added or taken away; in 14 they are squares; in three they are cubes. The series 89, 87, 84, 79, 72 was set in two shifts. Know the three lists by heart and each question becomes one addition or subtraction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrsepo-primes",
      name: "Gaps that are the prime numbers",
      intuition:
        "A prime has exactly two factors, 1 and itself. In order the primes are 2, 3, 5, 7, 11, 13. The most common series in this bank adds or subtracts them in turn, so the gaps read 2, 3, 5, 7 and the next gap is 11.",
      definition:
        "- Primes up to 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.\n" +
        "- 1 is not a prime, and 9 is not either (it is \\(3 \\times 3\\)). After 7 the next prime is 11.\n" +
        "- Rising series: add the next prime. Falling series: subtract it.\n" +
        "- The gaps 2, 3, 5, 7 differ by 1, 2, 2, which is not a fixed second difference. When you see that, think of primes before anything else.",
      formula: {
        label: "The first primes",
        latex: "2,\\ 3,\\ 5,\\ 7,\\ 11,\\ 13,\\ 17,\\ 19,\\ 23,\\ 29",
      },
      authoredExample: {
        prompt: "What should come in place of ? in the series 40, 42, 45, 50, 57, ?",
        steps: [
          "The gaps are 2, 3, 5, 7: the primes in order.",
          "The next prime is 11.",
          "\\(57 + 11 = 68\\).",
        ],
        answer: "68",
      },
      selfCheckExample: {
        prompt: "What should come in place of ? in the series 100, 98, 95, 90, 83, ?",
        steps: ["The gaps are \\(-2, -3, -5, -7\\).", "Subtract the next prime, 11: \\(83 - 11 = 72\\)."],
        answer: "72",
      },
      practiceSet: [
        { prompt: "What should come in place of ? in the series 6, 8, 11, 16, 23, 34, ?", answer: "47 (gaps 2, 3, 5, 7, 11, then 13)" },
        { prompt: "What should come in place of ? in the series 60, 58, 55, 50, 43, ?", answer: "32 (subtract 2, 3, 5, 7, then 11)" },
        { prompt: "What should come in place of ? in the series 1, 3, 6, 11, 18, ?", answer: "29 (gaps 2, 3, 5, 7, then 11)" },
        { prompt: "Which prime comes straight after 13?", answer: "17" },
      ],
      pyqExampleId: "891c10c0-0f60-44cf-9104-fc33b27e6031",
      traps: [
        {
          title: "Taking 9 as the gap after 7",
          body:
            "9 is \\(3 \\times 3\\), so it is not a prime. After gaps of 2, 3, 5, 7 the next gap is 11, so the answer is 11 more than the last term, not 9 more.",
        },
        {
          title: "Forcing a second difference on prime gaps",
          body:
            "The gaps 2, 3, 5, 7 differ by 1, 2, 2. Guessing that the next difference is 2 or 3 gives a gap of 9 or 10. Read the gaps as primes instead.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsepo-squares",
      name: "Gaps that are perfect squares",
      intuition:
        "The squares are 1, 4, 9, 16, 25, 36. If the gaps match them, the next gap is the next square. The bank also prints them backwards, 25, 16, 9, 4, and then the next gap is 1.",
      definition:
        "- Squares of 1 to 15: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225.\n" +
        "- Rising gaps 1, 4, 9, 16: the next gap is 25. Falling gaps 25, 16, 9, 4: the next gap is 1.\n" +
        "- The gaps can be added (the series rises) or taken away (the series falls). The bank has all four mixes.\n" +
        "- A quick sign: square gaps differ from each other by the odd numbers 3, 5, 7, 9.",
      formula: {
        label: "The first squares",
        latex: "1^2, 2^2, 3^2, 4^2, 5^2, 6^2 = 1, 4, 9, 16, 25, 36",
      },
      authoredExample: {
        prompt: "What should come in place of ? in the series 12, 13, 17, 26, 42, ?",
        steps: [
          "The gaps are 1, 4, 9, 16: the squares of 1, 2, 3, 4.",
          "The next gap is \\(5^2 = 25\\).",
          "\\(42 + 25 = 67\\).",
        ],
        answer: "67",
      },
      selfCheckExample: {
        prompt: "What should come in place of ? in the series 150, 114, 89, 73, 64, ?",
        steps: ["The terms fall by 36, 25, 16, 9: squares of 6, 5, 4, 3.", "The next fall is \\(2^2 = 4\\), so \\(64 - 4 = 60\\)."],
        answer: "60",
      },
      practiceSet: [
        { prompt: "What should come in place of ? in the series 70, 69, 65, 56, 40, ?", answer: "15 (subtract 1, 4, 9, 16, then 25)" },
        { prompt: "What should come in place of ? in the series 3, 39, 64, 80, 89, ?", answer: "93 (gaps 36, 25, 16, 9, then 4)" },
        { prompt: "What should come in place of ? in the series 8, 12, 21, 37, 62, ?", answer: "98 (gaps 4, 9, 16, 25, then 36)" },
      ],
      pyqExampleId: "b2ea8149-076c-41b6-94db-727d83bde124",
      traps: [
        {
          title: "Missing a list printed backwards",
          body:
            "Gaps of 36, 25, 16, 9 shrink, so the next gap is 4. Reading them as squares that keep growing gives 49 and a far wrong answer.",
        },
        {
          title: "Reusing the last growth of the gaps",
          body:
            "Gaps 1, 4, 9, 16 grow by 3, 5, 7. The next growth is 9, giving 25; growing by 7 again gives 23, which is not a square.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsepo-cubes",
      name: "Gaps that are perfect cubes",
      intuition:
        "Cubes grow fast: 1, 8, 27, 64, 125, 216. Gaps that start small and are already in the sixties by the fourth step are usually cubes.",
      definition:
        "- Cubes of 1 to 10: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000.\n" +
        "- Rising gaps 1, 8, 27, 64: the next gap is 125. Falling gaps 125, 64, 27, 8: the next gap is 1.\n" +
        "- Tell cubes from squares by the second gap: 8 means cubes, 4 means squares.",
      formula: {
        label: "The first cubes",
        latex: "1^3, 2^3, 3^3, 4^3, 5^3, 6^3 = 1, 8, 27, 64, 125, 216",
      },
      authoredExample: {
        prompt: "What should come in place of ? in the series 5, 6, 14, 41, 105, ?",
        steps: [
          "The gaps are 1, 8, 27, 64: the cubes of 1, 2, 3, 4.",
          "The next gap is \\(5^3 = 125\\).",
          "\\(105 + 125 = 230\\).",
        ],
        answer: "230",
      },
      selfCheckExample: {
        prompt: "What should come in place of ? in the series 500, 284, 159, 95, 68, ?",
        steps: ["The terms fall by 216, 125, 64, 27: cubes of 6, 5, 4, 3.", "The next fall is \\(2^3 = 8\\), so \\(68 - 8 = 60\\)."],
        answer: "60",
      },
      practiceSet: [
        { prompt: "What should come in place of ? in the series 10, 18, 45, 109, ?", answer: "234 (gaps 8, 27, 64, then 125)" },
        { prompt: "What should come in place of ? in the series 2, 3, 11, 38, 102, ?", answer: "227 (gaps 1, 8, 27, 64, then 125)" },
      ],
      pyqExampleId: "9c76af58-1945-4488-8183-5769e627c4e1",
      traps: [
        {
          title: "Reading 1 and 8 as a fixed step of 7",
          body:
            "Gaps that begin 1, 8 are cubes when the next gap is 27. Treating them as a step growing by 7 gives a next gap of 15 and a wrong answer.",
        },
      ],
    },
  ],
};
