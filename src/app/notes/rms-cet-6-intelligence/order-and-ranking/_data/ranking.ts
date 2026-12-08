import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_OR_RANKING_NOTE: SubtopicNote = {
  subtopicName: "Ranking and Arrangement",
  title: "Ranking and Arrangement",
  oneLineDefinition:
    "A position from one end becomes a position from the other end by total minus position plus 1; for comparisons, write the people in one line from highest to lowest as you read each clue.",
  whyItMatters:
    "Ten of the eighteen questions, eight EASY and two MODERATE. Three use the position formula (a girl's place from the left, a class size, a rank from the bottom) and seven rank people from clues: heights, marks, competition ranks and four children sitting in a row.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6orra-position",
      name: "Positions from both ends",
      intuition:
        "If you are 3rd from the left in a row of 10, there are 2 people to your left and 7 to your right, so you are 8th from the right. Adding your two positions counts you twice, which is why the formula has a 1 in it.",
      definition:
        "- **Position from the other end = total − position + 1.**\n" +
        "- **Total = position from one end + position from the other − 1.**\n" +
        "- People **between** two others: count the places between them, not including either.",
      formula: {
        label: "Both ends",
        latex: "\\text{total} = \\text{left} + \\text{right} - 1",
        symbols: [
          { symbol: "left, right", meaning: "the same person's position from each end" },
        ],
      },
      authoredExample: {
        prompt: "In a row of 30 boys, Ajay is 12th from the left. What is his position from the right?",
        steps: [
          "\\(30 - 12 + 1 = 19\\).",
        ],
        answer: "19th",
      },
      selfCheckExample: {
        prompt: "Priya is 5th from the top and 16th from the bottom. How many students are in the class?",
        steps: ["5 + 16 − 1."],
        answer: "20",
      },
      practiceSet: [
        { prompt: "In a queue of 25, Raj is 7th from the front. What is his place from the back?", answer: "19th" },
        { prompt: "Sita is 10th from both ends of a row. How many are in the row?", answer: "19" },
        { prompt: "In a row of 20, A is 4th from the left and B is 6th from the right. How many sit between them?", answer: "10 (B is 15th from the left)" },
        { prompt: "A boy ranks 1st from the top and 1st from the bottom. How many students are there?", answer: "1" },
      ],
      pyqExampleId: "8dad7b60-23f0-4d53-b62d-e5e78ab0aeaa",
      traps: [
        {
          title: "Forgetting the 1",
          body: "5th from the top and 16th from the bottom is 20 students, not 21: the student is counted in both.",
        },
        {
          title: "Subtracting without adding 1",
          body: "12th from the left in a row of 30 is 19th from the right, not 18th.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6orra-compare",
      name: "Ranking from comparisons",
      intuition:
        "Clues like taller than and shorter than are pieces of one line. Write the first clue as a line, then fit each new person in as you read. By the last clue the whole order is in front of you.",
      definition:
        "- Use **>** for taller, higher or more: A > B means A is above B.\n" +
        "- Rewrite every clue in the **same direction** (shorter than means the other person is taller).\n" +
        "- Build **one line** from top to bottom; add each person where the clues put them.\n" +
        "- If two people cannot be placed against each other, the answer cannot depend on them.\n" +
        "- For seats in a row, put the person with **two neighbours named** in the middle first.",
      formula: {
        label: "One line",
        latex: "A > B > C > \\cdots",
        symbols: [
          { symbol: ">", meaning: "taller, higher or more than" },
        ],
      },
      authoredExample: {
        prompt: "Ravi is taller than Sam but shorter than Tom. Uma is shorter than Sam. Who is the shortest?",
        steps: [
          "Tom > Ravi > Sam.",
          "Uma is below Sam: Tom > Ravi > Sam > Uma.",
        ],
        answer: "Uma",
      },
      selfCheckExample: {
        prompt: "A scored more than B, and C scored more than A. Who scored the most?",
        steps: ["C > A > B."],
        answer: "C",
      },
      practiceSet: [
        { prompt: "P is older than Q, R is younger than Q, and S is older than P. Who is the youngest?", answer: "R" },
        { prompt: "In the same group, who is second oldest?", answer: "P (S > P > Q > R)" },
        { prompt: "Four children sit in a row. B sits between A and C, and C sits between B and D. Who sits at the ends?", answer: "A and D" },
        { prompt: "X ranks above Y, Z ranks below Y, and W ranks between X and Y. Who ranks third?", answer: "Y (X, W, Y, Z)" },
      ],
      pyqExampleId: "5b27b732-3619-4b96-a4b2-e251f111e87e",
      traps: [
        {
          title: "Mixing the directions of clues",
          body: "\"A is shorter than B\" puts B above A. Turn every clue into the same direction before writing the line.",
        },
        {
          title: "Placing someone the clues do not fix",
          body: "If Kiran is only known to be taller than Neel, she could be anywhere above Neel; do not give him a fixed place.",
        },
      ],
    },
  ],
};
