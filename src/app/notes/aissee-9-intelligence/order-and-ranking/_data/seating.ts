import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_OR_SEATING_NOTE: SubtopicNote = {
  subtopicName: "Seating and Word Order",
  title: "Seating and Word Order",
  oneLineDefinition:
    "In a seating question draw the row and place people one clue at a time, in a sorting question list who has each property and keep only those on every list, and in a word-order question put the steps in the order they happen or by size.",
  whyItMatters:
    "Six of the thirteen questions, five EASY and one MODERATE. Two seat five people in a row, one picks out books that have three properties at once, and three put words in a logical order (the events of a life, units of time, the steps from illness to recovery).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9orse-seating",
      name: "Rows and sorting by facts",
      intuition:
        "Draw a row of empty seats and fill it as you read. Start with a clue that fixes a seat (an end, the middle), then add people beside those already placed. For sorting by facts, make one list for each property and see who is on every list.",
      definition:
        "- Draw the seats and mark **left** and **right** (facing you, unless the question says otherwise).\n" +
        "- Place **fixed** clues first: an end seat, the middle seat, \"second from the left\".\n" +
        "- \"**To the left of**\" means somewhere on the left; \"**immediately** to the left of\" means the next seat.\n" +
        "- If a clue does not fit yet, **come back** to it after placing others.\n" +
        "- **Sorting:** write a list for each property (\"only S and P are new\" means all the others are old) and keep the names that are on **every** list.",
      table: {
        columns: ["Clue", "What it means"],
        rows: [
          { cells: ["A is to the left of B", "A is somewhere left of B, not always next to B"] },
          { cells: ["A is immediately left of B", "A sits in the seat just left of B"] },
          { cells: ["A is right of B but left of C", "B, then A, then C, from left to right"] },
          { cells: ["A is second from the left end", "A is in seat 2, counted from the left"] },
          { cells: ["A sits in the middle of five", "A is in seat 3"] },
          { cells: ["Only S and P are new", "every other item is old"] },
        ],
        caption: "Check the finished row against every clue once more before choosing.",
      },
      selfCheckExample: {
        prompt: "Four girls sit in a row. Pinky is to the right of Ruby. Sita is to the left of Ruby. Tina is to the right of Pinky. Who is at the left end?",
        steps: ["From left to right: Sita, Ruby, Pinky, Tina."],
        answer: "Sita",
      },
      practiceSet: [
        { prompt: "Five boys sit in a row. K is in the middle. L is immediately right of K. M is at the left end, and N is immediately left of K. Where does O sit?", answer: "At the right end", method: "M, N, K, L, O." },
        { prompt: "Of four bags W, X, Y and Z, only X and Y are red, and only Y and Z are heavy. Which bag is red and heavy?", answer: "Y" },
        { prompt: "Asha, Binu and Chitra sit in a row. Binu is to the right of Chitra and Asha is to the right of Binu. Who sits in the middle?", answer: "Binu" },
        { prompt: "Six books stand in a row. P, Q and R are maths books and the rest are science books. Only Q, S and T have hard covers. Which maths book has a hard cover?", answer: "Q" },
      ],
      pyqExampleId: "c0e69633-d9cf-425c-8dd6-fdd1b6463432",
      traps: [
        {
          title: "Reading \"left of\" as \"next to\"",
          body: "\"E is to the left of B\" does not put E in the seat beside B unless the word immediately is there. Leave room for others between them.",
        },
        {
          title: "Using only two of three lists",
          body: "Books that are blue and old may still be law reports. Keep only the names that appear on every list the question asks for.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9orse-words",
      name: "Putting words in a logical order",
      intuition:
        "Ask what has to happen first. A seed comes before a plant, a foundation before the walls. For sizes, start from the smallest (for increasing order) or the largest (for decreasing order). Then match your order to the options.",
      definition:
        "- Decide the **kind of order**: steps in time, or size from small to large.\n" +
        "- Find the **first** and the **last** word; that often leaves only one option.\n" +
        "- Check **pairs**: is each word really before the next?\n" +
        "- Read whether the question asks for **increasing** or **decreasing** order.",
      table: {
        columns: ["Kind of order", "Words in order"],
        rows: [
          { cells: ["A life", "Birth, Education, Marriage, Death, Funeral"] },
          { cells: ["Units of time", "Second, Minute, Hour, Day, Week, Month, Year"] },
          { cells: ["Units of length", "Millimetre, Centimetre, Metre, Kilometre"] },
          { cells: ["A plant's life", "Seed, Plant, Flower, Fruit"] },
          { cells: ["Building a house", "Foundation, Walls, Roof, Painting"] },
          { cells: ["Places, small to large", "Village, District, State, Country"] },
        ],
        caption: "A week is 7 days, a minute 60 seconds and an hour 60 minutes; a kilometre is 1000 metres.",
      },
      selfCheckExample: {
        prompt: "Arrange in increasing order: (A) Year (B) Day (C) Month (D) Week",
        steps: ["Day, Week, Month, Year."],
        answer: "B, D, C, A",
      },
      practiceSet: [
        { prompt: "Arrange in a logical order: (A) Fruit (B) Seed (C) Flower (D) Plant", answer: "B, D, C, A" },
        { prompt: "Arrange from the smallest: (A) Kilometre (B) Centimetre (C) Metre (D) Millimetre", answer: "D, B, C, A" },
        { prompt: "Arrange in a logical order: (A) Roof (B) Foundation (C) Walls (D) Painting", answer: "B, C, A, D" },
        { prompt: "Arrange from the smallest: (A) State (B) District (C) Country (D) Village", answer: "D, B, A, C" },
      ],
      pyqExampleId: "95ba8409-1fa0-4610-acf0-28452ebf8041",
      traps: [
        {
          title: "Swapping two close steps",
          body: "A death comes before the funeral. Two options often differ only in such a pair, so check each neighbouring pair.",
        },
        {
          title: "Going the wrong way",
          body: "If the question asks for increasing order, start with the smallest: a second, not a week.",
        },
      ],
    },
  ],
};
