import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_OR_RANKS_NOTE: SubtopicNote = {
  subtopicName: "Positions and Comparisons",
  title: "Positions and Comparisons",
  oneLineDefinition:
    "A person's place from one end of a row and from the other end together give the total, and a set of comparisons (taller, older, faster) can always be written as one line from the most to the least.",
  whyItMatters:
    "Seven of the thirteen questions, six EASY and one MODERATE. Three work with a place in a row or list (the total from both ends, the place from the other end), and four compare five or four people by height, age or speed to find the shortest, the fastest or the one in the middle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9orra-rank",
      name: "Place from each end",
      intuition:
        "If you are 3rd from the left in a row and 5th from the right, count everyone: 2 people on your left, you, and 4 people on your right. That is 2 + 1 + 4 = 7, which is 3 + 5 − 1. You were counted in both places, so take away 1.",
      definition:
        "- **Total = place from one end + place from the other end − 1.**\n" +
        "- **Place from the other end = total − place from this end + 1.**\n" +
        "- **People between two people** (both counted from the same end) = the difference of their places − 1.\n" +
        "- Left and right, top and bottom, first and last all work the same way.",
      formula: {
        label: "Total from both ends",
        latex: "N = L + R - 1, \\qquad R = N - L + 1",
        symbols: [
          { symbol: "N", meaning: "the total number in the row" },
          { symbol: "L, R", meaning: "the person's place from the left and from the right" },
        ],
      },
      authoredExample: {
        prompt: "In a row of 35 students, Ravi is 12th from the left. What is his place from the right?",
        steps: [
          "Place from the right \\(= 35 - 12 + 1\\).",
          "\\(= 24\\). Check: \\(12 + 24 - 1 = 35\\).",
        ],
        answer: "24th",
      },
      selfCheckExample: {
        prompt: "Meena is 9th from the top and 16th from the bottom of a class list. How many names are in the list?",
        steps: ["\\(9 + 16 - 1 = 24\\)."],
        answer: "24",
      },
      practiceSet: [
        { prompt: "Ajay is 20th from the left in a row of 50 boys. What is his place from the right?", answer: "31st", method: "\\(50 - 20 + 1\\)." },
        { prompt: "A girl is 11th from either end of a row. How many girls are in the row?", answer: "21", method: "\\(11 + 11 - 1\\)." },
        { prompt: "In a row of 30 children, Kiran is 10th from the right. What is her place from the left?", answer: "21st", method: "\\(30 - 10 + 1\\)." },
        { prompt: "In a row of 25 people, A is 6th from the left and B is 9th from the right. How many people stand between A and B?", answer: "10", method: "B is \\(25 - 9 + 1 = 17\\)th from the left, and \\(17 - 6 - 1 = 10\\)." },
      ],
      pyqExampleId: "c6cd691f-46c8-4db7-8eb1-ccfdb0847ebf",
      traps: [
        {
          title: "Forgetting to take away 1",
          body: "15th from the top and 17th from the bottom makes 31 in all, not 32. The person is counted in both places.",
        },
        {
          title: "Forgetting to add 1",
          body: "14th from the left in a row of 40 is 27th from the right: \\(40 - 14 + 1\\). Leaving out the +1 gives 26.",
        },
        {
          title: "Counting between from different ends",
          body: "Before finding how many stand between two people, change both places to the same end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9orra-compare",
      name: "Comparing heights, ages and speeds",
      intuition:
        "Each clue compares two people. Write the clues one by one on a single line, the tallest (or oldest, or fastest) on the left. Every new person slots in beside the ones you already have. When the line is complete, read off whoever the question asks for.",
      definition:
        "- Turn each clue into a sign: **A > B** means A is taller, older or faster.\n" +
        "- \"A is **not as tall as** B\" means A < B.\n" +
        "- \"A is taller than B **but** shorter than C\" puts A **between**: C > A > B.\n" +
        "- Join all the clues into **one line** from the most to the least.\n" +
        "- With 5 people the **middle** one is the **3rd** from either end.",
      formula: {
        label: "The middle place",
        latex: "\\text{middle of } n \\text{ people} = \\frac{n + 1}{2}\\text{th}",
      },
      authoredExample: {
        prompt: "Five friends: P is older than Q. R is younger than Q but older than S. T is older than P. Who is the youngest, and who is in the middle by age?",
        steps: [
          "P > Q, Q > R > S, and T > P.",
          "One line from oldest: T > P > Q > R > S.",
          "Youngest is S; the 3rd of 5 is Q.",
        ],
        answer: "S is the youngest; Q is in the middle",
      },
      selfCheckExample: {
        prompt: "Ravi runs faster than Sunil but slower than Tarun. Who is the slowest of the three?",
        steps: ["Tarun > Ravi > Sunil."],
        answer: "Sunil",
      },
      practiceSet: [
        { prompt: "Mohan is taller than Rohan. Sohan is shorter than Rohan. Who is the tallest?", answer: "Mohan" },
        { prompt: "Of five boxes, A is heavier than B, C is lighter than B but heavier than D, and E is the heaviest. Which box is in the middle by weight?", answer: "B", method: "E > A > B > C > D." },
        { prompt: "Asha is older than Bina but younger than Charu. Deepa is younger than Bina. Who is the second oldest?", answer: "Asha", method: "Charu > Asha > Bina > Deepa." },
        { prompt: "X scored more than Y, Z scored less than Y, and W scored less than Z. Who scored the least?", answer: "W", method: "X > Y > Z > W." },
      ],
      pyqExampleId: "57832834-97b6-4bf6-8f52-356efc90a701",
      traps: [
        {
          title: "Reading \"not as tall as\" the wrong way",
          body: "\"Prabhat is not as tall as Sameer\" means Sameer is taller. Write it as Sameer > Prabhat before going on.",
        },
        {
          title: "Taking the middle from the wrong count",
          body: "The middle of five is the 3rd, and it is the same from the top or the bottom of the line. Count all five before choosing.",
        },
      ],
    },
  ],
};
