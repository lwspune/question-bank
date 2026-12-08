import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_CD_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Word Codes",
  title: "Word Codes",
  oneLineDefinition:
    "When sentences are coded word by word, a word found in two sentences has the code found in both; when things are renamed, answer with the new name of the real answer.",
  whyItMatters:
    "Six of the twenty-three questions, three EASY and three MODERATE. Four find a word's code from sentences that share words (pen and pencil, run very fast, give me more, and a code made of a first letter, last letter and length), and two rename things: the colour of milk, and what we write with.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6cdwo-common",
      name: "The common word and the common code",
      intuition:
        "If 'red ball' is 'ka ti' and 'blue ball' is 'mo ka', the only word in both sentences is 'ball' and the only code in both is 'ka'. So ball is ka, and the rest falls into place.",
      definition:
        "- A word in **two sentences** has the code that is in **both** codes.\n" +
        "- Once a word is fixed, **cross it out** everywhere and repeat.\n" +
        "- The codes need **not** be in the same order as the words.\n" +
        "- Some codes are built from the word itself, such as **first letter, last letter, number of letters**.",
      formula: {
        label: "Common to two",
        latex: "\\text{word in both sentences} \\leftrightarrow \\text{code in both codes}",
        symbols: [
          { symbol: "both", meaning: "found in each of the two" },
        ],
      },
      authoredExample: {
        prompt: "'red ball' is 'ka ti' and 'blue ball' is 'mo ka'. What is the code for 'red'?",
        steps: [
          "'ball' is in both, and 'ka' is in both, so ball = ka.",
          "In 'red ball' = 'ka ti', red = ti.",
        ],
        answer: "ti",
      },
      selfCheckExample: {
        prompt: "'sun is hot' is '4 7 1' and 'sun is bright' is '7 1 9'. What is the code for 'hot'?",
        steps: ["sun and is share 7 and 1."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "'big cat' is 'xa po' and 'big dog' is 'po ru'. What is the code for 'dog'?", answer: "ru" },
        { prompt: "'I like tea' is '3 8 5', 'they like milk' is '8 2 6' and 'tea is hot' is '5 9 1'. What is the code for 'I'?", answer: "3" },
        { prompt: "In the same code, can you tell the code for 'milk'?", answer: "No: it is 2 or 6" },
        { prompt: "Each word is coded by its first letter and its length, so 'tree' is 't4'. What is 'house'?", answer: "h5" },
      ],
      pyqExampleId: "d0cad36c-ade5-47a8-9f15-4d74892fbe35",
      traps: [
        {
          title: "Matching codes by position",
          body: "'red ball' = 'ka ti' does not mean red = ka. The order of the codes may be mixed; use the common word.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6cdwo-renamed",
      name: "Renamed words",
      intuition:
        "If white is called orange, then milk, which is white, is orange in this code. Answer the real question first, then replace the answer with its code name.",
      definition:
        "- Answer the **real question** first (milk is white; we write with a pencil).\n" +
        "- Then use the code: what is that answer **called**?\n" +
        "- Read each line as **X is called Y**: the code name is the second word.",
      formula: {
        label: "Two steps",
        latex: "\\text{real answer} \\to \\text{its code name}",
        symbols: [
          { symbol: "code name", meaning: "the word it is called in the question" },
        ],
      },
      authoredExample: {
        prompt: "If sky is called sea, sea is called road and road is called grass, on what do cars run?",
        steps: [
          "Cars run on a road.",
          "Road is called grass.",
        ],
        answer: "Grass",
      },
      selfCheckExample: {
        prompt: "If water is called milk and milk is called tea, what do cows give?",
        steps: ["Cows give milk; milk is called tea."],
        answer: "Tea",
      },
      practiceSet: [
        { prompt: "If chair is called table and table is called bed, what do you sit on?", answer: "Table" },
        { prompt: "If red means blue, blue means green and green means yellow, what is the colour of the sky?", answer: "Green" },
        { prompt: "In the same code, what is the colour of leaves?", answer: "Yellow" },
        { prompt: "If doctor is called teacher and teacher is called driver, who teaches in a school?", answer: "Driver" },
      ],
      pyqExampleId: "d99faa7e-d0ef-4809-9fbd-44753b034e64",
      traps: [
        {
          title: "Giving the real word",
          body: "The question asks in the code language. Cows give milk, but the answer is milk's code name.",
        },
        {
          title: "Reading the rename backwards",
          body: "\"Chair is called table\" means the code name of chair is table, not that table is called chair.",
        },
      ],
    },
  ],
};
