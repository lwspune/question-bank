import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LR_RANKING_NOTE: SubtopicNote = {
  subtopicName: "Ranking, Order and Seating",
  title: "Ranking, Order and Seating",
  oneLineDefinition:
    "Find a place in a row from both ends, join comparisons into one order from highest to lowest, and seat people in a row or round a table from a set of clues.",
  whyItMatters:
    "Nineteen questions in the bank: nine seat people in a row or a circle, seven join comparisons of height, marks or weight into one order, and three ask for a place in a row.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscglrra-rank",
      name: "A place in a row, from both ends",
      intuition: "Your place from the left and your place from the right overlap at one person: you. That is the whole formula.",
      definition:
        "- Total = place from the left + place from the right − 1.\n" +
        "- Place from the right = total − place from the left + 1.\n" +
        "- People between two persons = the difference of their places from the same end − 1.\n" +
        "- 'Leaving 3, there are 8 more' means 3 + 8 = 11 people on that side.\n" +
        "- Moving a person k places to the right raises their place from the left by k.",
      authoredExample: {
        prompt: "In a row of 30 students, Ravi is 12th from the left. What is his place from the right?",
        steps: ["Place from the right = total − place from the left + 1.", "30 − 12 + 1 = 19."],
        answer: "19th",
      },
      selfCheckExample: {
        prompt: "Asha is 9th from the front and 14th from the back of a queue. How many people are in the queue?",
        steps: ["Asha is counted in both places.", "9 + 14 − 1 = 22."],
        answer: "22",
      },
      practiceSet: [
        { prompt: "Sumit ranks 7th from the top and 26th from the bottom of his class. How many students are in the class?", answer: "32", method: "7 + 26 − 1." },
        { prompt: "In a row of 40 boys, A is 10th from the left and B is 15th from the right. How many boys stand between them?", answer: "15", method: "B is 26th from the left, and 26 − 10 − 1 = 15." },
      ],
      pyqExampleId: "9a9fb823-175f-4a34-a285-77ce58ecfa1f",
      traps: [
        {
          title: "Forgetting the minus one",
          body: "A person counted from both ends is counted twice. Add the two places and subtract 1 for the total.",
        },
        {
          title: "Places from opposite ends",
          body: "Before finding the people between two persons, turn both places into places from the same end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrra-compare",
      name: "Comparisons: one order from many clues",
      intuition: "Write every clue as a small chain with '>' and join the chains where they share a person.",
      definition:
        "1. Turn each clue into a chain: 'A is taller than B but not as tall as C' is C > A > B.\n" +
        "2. Join chains at a shared person.\n" +
        "3. Read the answer off the joined chain.\n" +
        "- If two chains share no person, their members cannot be compared: the answer may be 'cannot be determined'.\n" +
        "- Keep different qualities (height, weight) in separate chains.",
      authoredExample: {
        prompt: "P is heavier than Q but lighter than R. S is lighter than Q. Who is the lightest?",
        steps: ["The first clue gives R > P > Q.", "S is lighter than Q, so R > P > Q > S."],
        answer: "S",
      },
      selfCheckExample: {
        prompt: "A is older than B. C is younger than B. D is older than A. Who is the second oldest?",
        steps: ["A > B and B > C give A > B > C.", "D > A puts D on top: D > A > B > C."],
        answer: "A",
      },
      practiceSet: [
        { prompt: "X scored more than Y, and Z scored less than Y. Who scored the least?", answer: "Z", method: "X > Y > Z." },
      ],
      pyqExampleId: "0647b66a-3fda-441e-b56a-8d51357b1d8e",
      traps: [
        {
          title: "'Not as tall as' turned the wrong way",
          body: "'A is not as tall as C' means C is taller: C > A. Write each chain before joining.",
        },
        {
          title: "Joining chains with no shared person",
          body: "P > Q and R > S say nothing about P and R. Do not invent an order the clues do not give.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrra-seating",
      name: "Seating in a row or round a table",
      intuition: "Draw the seats first and place the most fixed clue first: an end seat, the middle, or two people side by side.",
      definition:
        "1. Draw the row or circle with numbered seats. Note which way people face.\n" +
        "2. Place the surest clue first (an end, the middle, 'immediate left of').\n" +
        "3. Add clues that link to people already placed. Draw two cases side by side when a clue allows two places.\n" +
        "4. Strike out a case as soon as a clue breaks it.\n" +
        "- **Facing north** in a row: your left is the left of the page. **Facing south:** left and right swap.\n" +
        "- **In a circle facing the centre,** your right is anticlockwise and your left is clockwise.",
      authoredExample: {
        prompt: "Five friends sit in a row facing north. B is at the left end. D is to the immediate right of B. E sits in the middle. A is not at an end. Who sits at the right end?",
        steps: ["Number the seats 1 to 5 from the left. B is in seat 1 and D in seat 2.", "E is in the middle, seat 3.", "A is not at an end, so A takes seat 4, and C is left with seat 5."],
        answer: "C",
      },
      selfCheckExample: {
        prompt: "P, Q, R and S sit round a square table, facing the centre. P is opposite R, and Q is to the immediate left of P. Who is to the immediate right of P?",
        steps: ["P's two neighbours are the two people who are not opposite P: Q and S.", "Q is on P's left, so S is on P's right."],
        answer: "S",
      },
      practiceSet: [
        { prompt: "In a row of six people facing north, F is third from the left and G is second to the right of F. What is G's place from the left?", answer: "5th", method: "Two seats to the right of the 3rd seat is the 5th." },
      ],
      pyqExampleId: "5184a19a-43d9-497f-bb0a-29fb39bdfd1d",
      traps: [
        {
          title: "Ignoring the way people face",
          body: "For people facing south, or facing out of a circle, left and right are reversed. Mark the facing before placing anyone.",
        },
        {
          title: "Dropping the second case",
          body: "A clue such as 'next to' allows two places. Keep both until a later clue rules one out.",
        },
      ],
    },
  ],
};
