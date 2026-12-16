import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_AT_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Dictionary Order and Letters",
  title: "Dictionary Order and Letters",
  oneLineDefinition:
    "Dictionary order compares words letter by letter until two letters differ; other questions ask which word can be made from given letters, or which letter sits at a counted place in a row.",
  whyItMatters:
    "All ten questions of the chapter are on this page. Five put words in dictionary order (or ask which comes last), three make words from the letters of a word (one finds a month), and two count places: a letter from the right end of a row, and how many letters come before O when INTERNATIONAL is sorted.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6atle-dictionary",
      name: "Dictionary order",
      intuition:
        "A dictionary sorts words by their first letter. When the first letters are the same, it looks at the second letter, then the third, and so on. The first place where two words differ decides which comes first.",
      definition:
        "- Compare the words **letter by letter** from the left.\n" +
        "- The **first letter that differs** decides the order: the word with the earlier letter comes first.\n" +
        "- If one word is the **start of the other** (CAR, CART), the shorter word comes first.\n" +
        "- With five words, sort them in **groups**: first by the first letter that differs, then inside each group.",
      formula: {
        label: "Which word comes first",
        latex: "\\text{the first letter that differs decides the order}",
      },
      authoredExample: {
        prompt: "Arrange in dictionary order: BRIGHT, BRING, BREAD, BROWN, BRICK.",
        steps: [
          "All start with BR. The third letters are I, I, E, O, I, so BREAD comes first and BROWN last.",
          "Among BRICK, BRIGHT, BRING the fourth letters are C, G, N.",
          "Order: BREAD, BRICK, BRIGHT, BRING, BROWN.",
        ],
        answer: "BREAD, BRICK, BRIGHT, BRING, BROWN",
      },
      selfCheckExample: {
        prompt: "Which comes first in a dictionary: STAMP or STAND?",
        steps: ["STA is the same; the fourth letters are M and N, and M comes first."],
        answer: "STAMP",
      },
      practiceSet: [
        { prompt: "Which word comes last in a dictionary: GARDEN, GATE, GAME, GALLERY?", answer: "GATE", method: "Third letters L, M, R, T." },
        { prompt: "Arrange in dictionary order: TRAIN, TREE, TRUCK, TRICK.", answer: "TRAIN, TREE, TRICK, TRUCK" },
        { prompt: "Which comes first in a dictionary: CAR or CART?", answer: "CAR", method: "It is the start of CART." },
        { prompt: "Arrange in dictionary order: MOTHER, MONEY, MORNING, MOUSE.", answer: "MONEY, MORNING, MOTHER, MOUSE", method: "Third letters N, R, T, U." },
      ],
      pyqExampleId: "646f5a3f-be9f-4054-996b-26702ca29fb0",
      traps: [
        {
          title: "Looking only at the first letter",
          body: "When several words share their first letters, keep going. LETTER and LEMON both start LE; the third letters T and M decide that LEMON comes first.",
        },
        {
          title: "Missing a difference deep in the word",
          body: "LITTER and LITTLE agree for four letters (LITT). The fifth letters E and L decide: LITTER comes first.",
        },
        {
          title: "Matching the option too quickly",
          body: "Write the whole order first, then find the option. Two options often share their first two places and differ only later.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6atle-words",
      name: "Making words from letters",
      intuition:
        "To check whether a word can be made from a given word, take its letters one by one and tick them off in the given word. Each letter can be used only as many times as it appears. One letter that is missing is enough to say no.",
      definition:
        "- List the letters of the given word, **with repeats** (INTEREST has two T's and two E's).\n" +
        "- Tick off the letters of the new word one by one.\n" +
        "- A letter that is **not there**, or is needed **more times** than it appears, means the word **cannot** be made.\n" +
        "- To make a word from **jumbled letters**, try common endings and starts, and use every letter **once**.",
      formula: {
        label: "Can the word be made?",
        latex: "\\text{each letter needed} \\le \\text{times it appears in the given word}",
      },
      authoredExample: {
        prompt: "Which word cannot be made from the letters of MATERIAL: TRAIL, MEAT, TRAMP, REAL?",
        steps: [
          "MATERIAL has M, A, T, E, R, I, A, L.",
          "TRAIL, MEAT and REAL use only these letters.",
          "TRAMP needs a P, which MATERIAL does not have.",
        ],
        answer: "TRAMP",
      },
      selfCheckExample: {
        prompt: "Arrange the letters E, L, P, P, A to make the name of a fruit.",
        steps: ["Use every letter once: A, P, P, L, E."],
        answer: "APPLE",
      },
      practiceSet: [
        { prompt: "Which word cannot be made from the letters of TEACHER: CHEAT, REACH, TEACH, CHAIR?", answer: "CHAIR", method: "TEACHER has no I." },
        { prompt: "Arrange the letters R, A, M, C, H to make the name of a month.", answer: "MARCH" },
        { prompt: "Can the word BELL be made from the letters of BALLOON?", answer: "No", method: "BALLOON has no E." },
        { prompt: "Which word can be made from the letters of GARDEN: GREEN, GRAND, GROUND?", answer: "GRAND", method: "GREEN needs two E's; GROUND needs O and U." },
      ],
      pyqExampleId: "2a447815-75a3-4618-91a0-8723155b65c4",
      traps: [
        {
          title: "Using a letter twice when it appears once",
          body: "GARDEN has one E, so GREEN (two E's) cannot be made from it, even though every letter of GREEN is in GARDEN.",
        },
        {
          title: "Missing one small letter",
          body: "COUNTED looks close to CONDUCT, but it needs an E. One missing letter is enough to rule a word out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6atle-places",
      name: "Counting places in a row of letters",
      intuition:
        "Some questions give a row of letters and ask for a letter at a counted place, such as \"second to the right of the seventh from the right end\". Do it in two steps: first find the letter the question starts from, then move from it. Writing small numbers under the letters helps.",
      definition:
        "- \"**Seventh from the right end**\": count 1, 2, 3 ... starting at the right end.\n" +
        "- \"**Second to the right of** P\": start at P and move 2 letters to the right; P itself is not counted.\n" +
        "- Place from the right = **total + 1 − place from the left**.\n" +
        "- When letters are **sorted**, repeated letters each take a place (A, A counts as two).",
      formula: {
        label: "Place from the other end",
        latex: "\\text{place from right} = \\text{total} + 1 - \\text{place from left}",
        symbols: [{ symbol: "total", meaning: "how many letters are in the row" }],
      },
      authoredExample: {
        prompt: "In the row D K S A M R T W, which letter is third to the left of the second letter from the right end?",
        steps: [
          "From the right end: W is 1st, T is 2nd.",
          "Move 3 letters to the left of T: R, M, A.",
        ],
        answer: "A",
      },
      selfCheckExample: {
        prompt: "When the letters of SUNDAY are put in alphabetical order, how many letters come before N?",
        steps: ["In order: A, D, N, S, U, Y."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "In the row P Q R S T U V, which letter is fifth from the left?", answer: "T" },
        { prompt: "In the row B F H K M Q, which letter is second to the right of the third letter from the left?", answer: "M", method: "Third from the left is H; two to its right are K, then M." },
        { prompt: "A row has 9 letters. A letter is 3rd from the left. What is its place from the right?", answer: "7th", method: "9 + 1 − 3 = 7." },
        { prompt: "When the letters of PENCIL are put in alphabetical order, which letter comes third?", answer: "I", method: "C, E, I, L, N, P." },
      ],
      pyqExampleId: "7dcc833c-5b8a-4bb3-9e63-ccd701dfaee4",
      traps: [
        {
          title: "Counting the starting letter",
          body: "\"Two to the right of K\" means the second letter after K. Do not count K itself as one.",
        },
        {
          title: "Mixing up \"from the right end\" and \"to the right of\"",
          body: "\"From the right end\" counts from the last letter of the row. \"To the right of\" moves away from a given letter.",
        },
        {
          title: "Dropping repeated letters when sorting",
          body: "INTERNATIONAL has 13 letters, with A, I and T twice and N three times. Keep every copy when you sort.",
        },
      ],
    },
  ],
};
