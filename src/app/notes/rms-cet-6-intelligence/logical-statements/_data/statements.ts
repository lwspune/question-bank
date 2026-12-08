import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_LS_STATEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Statements and Arrangements",
  title: "Statements and Arrangements",
  oneLineDefinition:
    "A sentence must be true only if the given statements leave no other possibility; clues about several people are easiest to sort in a table with a tick for each fact.",
  whyItMatters:
    "All six questions are here: two EASY, three MODERATE and one HARD. Three give a few statements (a cinema's film times, a cat's kittens, a leader compared with Mahesh) and ask what must be true; three ask you to sort clues, two about four friends and their games and one about trees at the corners of a plot.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6lsst-must",
      name: "What must be true",
      intuition:
        "The statements are a small world of their own. An option must be true only if it holds in every version of that world. If you can picture one case where all the statements hold but the option fails, the option is only possible, not certain.",
      definition:
        "- Use **only what the statements say**, not what usually happens in real life.\n" +
        "- **Must be true**: follows every time. **Could be true** is not enough.\n" +
        "- Test each option: can the statements hold while the option is false? Then reject it.\n" +
        "- Small words decide the answer: **all, some, at least, only, every**.",
      table: {
        columns: ["Statement says", "You can be sure that"],
        rows: [
          { cells: ["All A are B", "every A is B (but not that every B is A)"] },
          { cells: ["Some A are B", "at least one A is B (not that most are)"] },
          { cells: ["No A is B", "not even one A is B"] },
          { cells: ["At least 2", "2 or more"] },
          { cells: ["Every hour from 7 pm", "7, 8, 9 and so on are all start times"] },
        ],
        caption: "Anything the statements do not mention is unknown, not false.",
      },
      selfCheckExample: {
        prompt: "All the pens in a box are blue. There are 6 pens in the box. Must it be true that the box has 6 blue pens?",
        steps: ["Every pen is blue, and there are 6 pens."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "The shop is closed every Sunday. Today the shop is closed. Must today be Sunday?", answer: "No; it may be closed for another reason" },
        { prompt: "Some boys in a class play chess. Ravi is in the class. Does Ravi play chess?", answer: "Cannot say" },
        { prompt: "A bus leaves every 20 minutes from 6:00 am. Must a bus leave at 7:00 am?", answer: "Yes: 6:00, 6:20, 6:40, 7:00" },
        { prompt: "3 of Meena's 4 pencils are red. Must it be true that none of her pencils is green?", answer: "No; the fourth pencil's colour is unknown" },
      ],
      pyqExampleId: "5e19a66e-4a30-421e-960c-890b111374aa",
      traps: [
        {
          title: "Choosing what is likely instead of what is certain",
          body: "If the statements leave one thing unknown, an option about that thing cannot be the answer, however likely it sounds.",
        },
        {
          title: "Reading some as most",
          body: "Some leaders means at least one, not most of them.",
        },
        {
          title: "Bringing in outside knowledge",
          body: "Judge only by the statements. If they say a library opens at 8 am, do not decide it opens later on holidays because most libraries do.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6lsst-arrange",
      name: "Sorting clues in a table",
      intuition:
        "Clues about four friends and four games are hard to hold in your head. Draw a small grid, names down the side and games across the top, and tick a box for every fact. The answer is then read straight off a row.",
      definition:
        "- Draw a **grid**: people in rows, things in columns.\n" +
        "- **Tick** every fact a clue gives. One clue often names two people: tick both rows.\n" +
        "- A name usually appears in **two clues**; combine them before answering.\n" +
        "- For places (corners, seats in a row), **draw the picture** and place the fixed things first.\n" +
        "- For **definitely false**, find the option the clues rule out in every arrangement.",
      formula: {
        label: "The grid",
        latex: "\\text{people (rows)} \\times \\text{things (columns)}",
        symbols: [
          { symbol: "tick", meaning: "a fact the clues give" },
        ],
      },
      authoredExample: {
        prompt: "Ria, Sam and Tara each like two drinks. Ria and Sam like tea. Sam and Tara like coffee. Ria and Tara like milk. Who likes tea and milk?",
        steps: [
          "Ria: tea, milk. Sam: tea, coffee. Tara: coffee, milk.",
          "Tea and milk is Ria's row.",
        ],
        answer: "Ria",
      },
      selfCheckExample: {
        prompt: "In the same grid, who likes coffee and milk?",
        steps: ["Read the rows."],
        answer: "Tara",
      },
      practiceSet: [
        { prompt: "P, Q, R and S sit in a row. P is at the left end, S is next to P and R is at the right end. Who is third from the left?", answer: "Q (P, S, Q, R)" },
        { prompt: "A, B and C have a dog, a cat and a fish, one each. A does not have the dog and B has the fish. Who has the dog?", answer: "C" },
        { prompt: "A well is at one corner of a square field and a tree at the opposite corner. How many corners are next to the well?", answer: "2" },
        { prompt: "X is taller than Y and Z is taller than X. Who is the tallest?", answer: "Z" },
      ],
      pyqExampleId: "ffbafd06-4f28-4c28-9b8a-f3a761e42897",
      traps: [
        {
          title: "Answering from one clue",
          body: "A person named in one clue usually appears in another: tick both before reading a row.",
        },
        {
          title: "Placing the flexible things first",
          body: "In a picture puzzle, fix what the clues pin down (a gate in the middle of a side, a well at a corner) before the rest.",
        },
      ],
    },
  ],
};
