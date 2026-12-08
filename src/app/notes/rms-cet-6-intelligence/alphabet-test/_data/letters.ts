import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_AT_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letters and Positions",
  title: "Letters and Positions",
  oneLineDefinition:
    "A word can be made from a longer word only if every letter it needs, as many times as it needs it, is there; each letter has a number in the alphabet, and its number from the end is 27 minus that.",
  whyItMatters:
    "Four of the ten questions, three EASY and one MODERATE. Two ask which word cannot be made from DISTRIBUTION or NATIONALISATION, one asks for the letter midway between L and R, and one counts the N's with an M on both sides in a letter series.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6atle-words",
      name: "Making words from a given word",
      intuition:
        "Think of the long word as a bag of letter tiles. A new word can be made only if every tile it needs is in the bag. If it needs two L's and the bag has one, it cannot be made.",
      definition:
        "- Check every letter of each option **against the given word**.\n" +
        "- **Count repeats**: a word needing two T's needs two T's in the given word.\n" +
        "- Look first for a letter the given word **does not have at all**: that option is the answer at once.",
      formula: {
        label: "The check",
        latex: "\\text{uses of each letter in the option} \\le \\text{uses in the given word}",
        symbols: [
          { symbol: "uses", meaning: "how many times a letter appears" },
        ],
      },
      authoredExample: {
        prompt: "Which word cannot be made from EDUCATION: CAUTION, NOTICE, AUDIT, DOCTOR?",
        steps: [
          "EDUCATION has each of E, D, U, C, A, T, I, O, N once, and no R.",
          "DOCTOR needs an R and two O's.",
        ],
        answer: "DOCTOR",
      },
      selfCheckExample: {
        prompt: "Can TEAM be made from MATERIAL?",
        steps: ["MATERIAL has T, E, A and M."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Can LETTER be made from TERMINAL?", answer: "No: it needs two T's and two E's" },
        { prompt: "Which cannot be made from TEACHER: CHEAT, REACH, TEETH?", answer: "TEETH (two T's)" },
        { prompt: "Can SPORT be made from PASSPORT?", answer: "Yes" },
        { prompt: "Which cannot be made from GENERATION: RATION, GREAT, TONGUE?", answer: "TONGUE (no U)" },
      ],
      pyqExampleId: "b6347c1f-4b95-4ffd-8854-15f878304d30",
      traps: [
        {
          title: "Ignoring repeated letters",
          body: "Every letter of LETTER is in TERMINAL, but LETTER needs two T's and two E's and TERMINAL has one of each.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6atle-positions",
      name: "Letter positions and letter series",
      intuition:
        "Give every letter its number: A is 1, Z is 26. Then the letter midway between two letters is the average of their numbers, and a letter's place counted from Z is 27 minus its number.",
      definition:
        "- **Position from the left**: A = 1, B = 2, ..., Z = 26.\n" +
        "- **Position from the right** = **27 − position from the left**.\n" +
        "- **Midway letter** between letters at p and q: position \\(\\frac{p + q}{2}\\).\n" +
        "- In a **letter series**, number the letters and check both neighbours of each one asked about.\n" +
        "- Memory aid **EJOTY**: E 5, J 10, O 15, T 20, Y 25.",
      table: {
        columns: ["Letter", "From the left", "From the right"],
        rows: [
          { cells: ["A", "1", "26"] },
          { cells: ["E", "5", "22"] },
          { cells: ["J", "10", "17"] },
          { cells: ["M", "13", "14"] },
          { cells: ["N", "14", "13"] },
          { cells: ["O", "15", "12"] },
          { cells: ["T", "20", "7"] },
          { cells: ["Y", "25", "2"] },
          { cells: ["Z", "26", "1"] },
        ],
        caption: "The two positions of any letter add to 27.",
      },
      selfCheckExample: {
        prompt: "Which letter is 8th from the right end of the alphabet?",
        steps: ["27 − 8 = 19."],
        answer: "S",
      },
      practiceSet: [
        { prompt: "Which letter is midway between C and K?", answer: "G (positions 3 and 11, average 7)" },
        { prompt: "What is the position of R counted from Z?", answer: "9" },
        { prompt: "In P Q P R P Q R P P, how many P's are immediately followed by Q?", answer: "2" },
        { prompt: "Which letter is 4th to the right of the 10th letter?", answer: "N (14th)" },
      ],
      pyqExampleId: "ce23ebcf-47ae-4252-a15b-0d8bd18a1cc4",
      traps: [
        {
          title: "Checking one neighbour only",
          body: "Preceded and followed by M means an M on both sides; a letter with M on one side only does not count.",
        },
        {
          title: "Counting from the wrong end",
          body: "8th from the right is S, not H. Use 27 minus the position to switch ends.",
        },
      ],
    },
  ],
};
