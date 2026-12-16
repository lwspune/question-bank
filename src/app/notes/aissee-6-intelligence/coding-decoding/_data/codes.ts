import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_CD_CODES_NOTE: SubtopicNote = {
  subtopicName: "Letter, Number and Word Codes",
  title: "Letter, Number and Word Codes",
  oneLineDefinition:
    "A code changes a word by one fixed rule: each letter moves along the alphabet, the letters are reversed or rearranged, each letter gets a fixed digit, or one name is used for another thing.",
  whyItMatters:
    "All six questions of the chapter are on this page, five EASY and one MODERATE. Three are letter codes (every letter 2 places on, a word written backwards, letters taken in a new order), two give each letter a digit (IDEAL, ROAST), and one swaps the names of things.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6cdco-letters",
      name: "Letter codes",
      intuition:
        "Write the word above its code and compare letter by letter. If every letter has moved the same number of places, it is a shift code. If the code has the same letters in a new order, it is a rearrangement, and writing it backwards is the simplest rearrangement of all.",
      definition:
        "- **Shift:** each letter moves the same number of places (M to O is +2). Use place numbers, A = 1 to Z = 26.\n" +
        "- **Reverse:** the word is written backwards.\n" +
        "- **Rearrange:** the same letters in a new order. Number the places 1, 2, 3 ... and copy the order of places, not the letters.\n" +
        "- Check your rule on **every** letter of the example before using it.",
      formula: {
        label: "Shift code",
        latex: "\\text{code letter place} = \\text{letter place} + \\text{step}",
        symbols: [{ symbol: "step", meaning: "how far each letter moved in the example (minus for back)" }],
      },
      authoredExample: {
        prompt: "If CAT is coded as FDW, how is DOG coded?",
        steps: [
          "C to F, A to D, T to W: each letter moves 3 places forward.",
          "D to G, O to R, G to J.",
        ],
        answer: "GRJ",
      },
      selfCheckExample: {
        prompt: "If GARDEN is coded as NEDRAG, how is FLOWER coded?",
        steps: ["NEDRAG is GARDEN written backwards."],
        answer: "REWOLF",
      },
      practiceSet: [
        { prompt: "If ROAD is coded as URDG, how is SHIP coded?", answer: "VKLS", method: "Each letter moves 3 places forward." },
        { prompt: "If TEN is coded as SDM, how is CUP coded?", answer: "BTO", method: "Each letter moves 1 place back." },
        { prompt: "If LEMON is written as EMLNO, how is TABLE written?", answer: "ABTEL", method: "Places in the order 2, 3, 1, 5, 4." },
        { prompt: "If MANGO is coded as OGNAM, how is PLANT coded?", answer: "TNALP", method: "Written backwards." },
      ],
      pyqExampleId: "5e5c65d7-5012-44f9-854e-d15d6c9b6407",
      traps: [
        {
          title: "Copying letters instead of places",
          body: "In a rearrangement, copy the order of places (5th, 3rd, 4th, 1st, 2nd). When a word has a repeated letter, like the two P's in PAPER, only the places tell you which one goes where.",
        },
        {
          title: "Checking only the first letter",
          body: "Options often start with the right letter and go wrong later. Build the whole code, then match every letter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6cdco-numbers",
      name: "Number codes",
      intuition:
        "When words are written as numbers, each letter has its own digit. Line up each word with its code and write down which digit belongs to which letter. Then read the new word letter by letter and write its digits in the same order.",
      definition:
        "- Each letter stands for **one fixed digit**: the same letter always gets the same digit.\n" +
        "- Line up the word and its code **letter under digit**.\n" +
        "- A **repeated letter** gives a **repeated digit** (RR is 33).\n" +
        "- Use the second example for any letter the first does not give.",
      formula: {
        label: "Letter to digit",
        latex: "\\text{same letter} \\Rightarrow \\text{same digit}",
      },
      authoredExample: {
        prompt: "If MAT is written as 482 and TAN as 289, how is MAN written?",
        steps: [
          "From MAT = 482: M = 4, A = 8, T = 2.",
          "From TAN = 289: N = 9 (T = 2 and A = 8 agree).",
          "MAN = 4, 8, 9.",
        ],
        answer: "489",
      },
      selfCheckExample: {
        prompt: "If CAB is written as 312 and BAD as 214, how is DAB written?",
        steps: ["C = 3, A = 1, B = 2 and D = 4."],
        answer: "412",
      },
      practiceSet: [
        { prompt: "If PIG is written as 579 and GAP as 925, how is GIP written?", answer: "975" },
        { prompt: "If LAMP is written as 3164 and PALM as 4136, how is MAP written?", answer: "614" },
        { prompt: "If each letter is written as its place in the alphabet, how is BAD written?", answer: "214" },
        { prompt: "If each letter is written as its place in the alphabet, RAT is 18120. What is CAT?", answer: "3120" },
      ],
      pyqExampleId: "b9835262-0ab6-46b9-944f-1e395afb18f4",
      traps: [
        {
          title: "Dropping a repeated digit",
          body: "PARROT has two R's, so its code 123345 has two 3's. Line up all six letters before reading off the digits.",
        },
        {
          title: "Writing the digits in the wrong order",
          body: "Write the digits in the order of the letters of the new word, one by one. Two options often use the same digits in a different order.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6cdco-names",
      name: "One name for another thing",
      intuition:
        "Here things get new names: a ball is called a cap, a cap is called a pencil, and so on. First answer the question in real life (what do you wear on a hot day?), then give that thing's code name.",
      definition:
        "- Answer the question with the **real** thing first.\n" +
        "- Then find what that real thing is **called** in the code.\n" +
        "- Use the code **once**: do not follow the chain on to the next name.",
      table: {
        columns: ["Real thing", "Called in the code"],
        rows: [
          { cells: ["Book", "Pen"] },
          { cells: ["Pen", "Bag"] },
          { cells: ["Bag", "Chair"] },
          { cells: ["Chair", "Table"] },
        ],
        caption: "With this code: you write with a pen, so the answer is Bag; you read a book, so the answer is Pen.",
      },
      selfCheckExample: {
        prompt: "Book is called Pen, Pen is called Bag, Bag is called Chair and Chair is called Table. What do you carry your books in?",
        steps: ["In real life you carry books in a bag, and a bag is called Chair."],
        answer: "Chair",
      },
      practiceSet: [
        { prompt: "Book is called Pen, Pen is called Bag, Bag is called Chair and Chair is called Table. What do you sit on?", answer: "Table" },
        { prompt: "Sky is called Sea, Sea is called Water and Water is called Air. Where do fish live?", answer: "Water", method: "Fish live in the sea, and the sea is called Water." },
        { prompt: "Sky is called Sea, Sea is called Water and Water is called Air. What do we drink?", answer: "Air" },
        { prompt: "Red is called Blue, Blue is called Green and Green is called Yellow. What is the colour of grass?", answer: "Yellow" },
      ],
      pyqExampleId: "68d5de63-4b4c-46d9-a0bc-7f4a05459647",
      traps: [
        {
          title: "Answering with the real name",
          body: "If you write with a pen and a pen is called a bag, the answer is Bag, not Pen.",
        },
        {
          title: "Following the chain too far",
          body: "Use the code once. If a pen is called a bag and a bag is called a chair, the pen is still a bag, not a chair.",
        },
      ],
    },
  ],
};
