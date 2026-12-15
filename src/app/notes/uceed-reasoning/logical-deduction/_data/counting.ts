import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_AL_LD_COUNTING_NOTE: SubtopicNote = {
  subtopicName: "Counting Puzzles",
  title: "Counting Puzzles",
  oneLineDefinition:
    "Puzzles that need a careful count: the worst case before you are sure, handshakes and pairs, trades and strength ratios, elimination in a circle, and reading charts.",
  whyItMatters:
    "This page has 8 questions, from 2015 to 2025, 7 of them MODERATE. Most are numerical answers where a quick guess is off by one, so set the count up carefully.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucald-counting",
      name: "Worst cases, pairs, trades and cycles",
      intuition:
        "Counting puzzles reward a clear setup. For a guarantee, imagine the unluckiest possible order. For trades and ratios, put everything into one unit. For cycles, find the repeat length.",
      definition:
        "- **Worst case (pigeonhole):** to be sure of a match, count the most items you could draw without one, then add 1. With k colours, k + 1 items guarantee two of a colour.\n" +
        "- **Pairs and handshakes:** each handshake involves two people, so people counted in handshakes are twice the handshakes. Among n people all shaking hands, there are n(n minus 1)/2 handshakes.\n" +
        "- **Trades and strengths:** convert everything to one unit (toffees, or a horse's strength) and compare.\n" +
        "- **Cycles:** things used in rotation repeat every n days; divide the days by n and use the remainder.\n" +
        "- **Counting in a circle:** when every k-th person leaves, simulate carefully, crossing names out.\n" +
        "- **Paths:** if each house can be reached from the one or two before it, the number of ways follows Fibonacci.",
      table: {
        columns: ["Puzzle", "Setup"],
        rows: [
          { cells: ["Be sure of two alike", "Unluckiest draws, then plus 1"] },
          { cells: ["Handshakes among n", "n(n minus 1)/2"] },
          { cells: ["Barter or strength", "One common unit"] },
          { cells: ["Rotation", "Days divided by cycle length"] },
        ],
      },
      selfCheckExample: {
        prompt: "A drawer has red, blue and black socks, many of each. How many must you take out in the dark to be sure of two the same colour?",
        steps: ["Unluckiest case: one of each colour, 3 socks, no match.", "The next sock must match one."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "How many handshakes when 6 people each shake hands once with every other?", answer: "15" },
        { prompt: "Four shirts are worn in rotation from day 1. Which shirt is worn on day 11?", answer: "The third (11 leaves remainder 3)" },
        { prompt: "1 apple = 3 pears, 1 pear = 2 plums. How many plums for 2 apples?", answer: "12" },
      ],
      pyqExampleId: "35818678-4b17-4bca-84c9-eaee2479885b",
      traps: [
        {
          title: "Forgetting the plus one",
          body: "The worst case is the largest number of draws with no match. The answer is one more than that.",
        },
        {
          title: "Handshakes count twice",
          body: "Each handshake is shared by two people. Adding up everyone's handshakes counts each one twice.",
        },
        {
          title: "Counting days",
          body: "Count days between dates carefully: include or exclude the start date as the question says, and use the right month lengths.",
        },
      ],
    },
  ],
};
