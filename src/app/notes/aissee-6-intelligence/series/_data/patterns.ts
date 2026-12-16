import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SE_PATTERNS_NOTE: SubtopicNote = {
  subtopicName: "Patterns and Figure Series",
  title: "Patterns and Figure Series",
  oneLineDefinition:
    "Some series repeat a short block of letters or grow by one letter at a time, and a figure series changes a picture by the same step each time; find the block or the step and carry it on.",
  whyItMatters:
    "Six of the twenty-six questions, all MODERATE. Two fill blanks in a block that repeats (ab, xyz), one grows by one letter each time, and three are figure series: a dot going round the corners while a small line turns, a bent arrow turning a quarter turn, and an arrow turning by turns of 90° and 45°.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6sepa-repeat",
      name: "Blocks that repeat or grow",
      intuition:
        "Many letter puzzles are one short block written again and again, like abc abc abc. Read the letters you can see, guess the block, and write the whole series under the blanks. The letters that land in the blanks are the answer. In a growing series, one letter is added each time in a fixed order.",
      definition:
        "- Look for the **block**: the shortest group of letters that repeats (ab, xyz, aab).\n" +
        "- The **length** of the whole series is usually a whole number of blocks.\n" +
        "- Write the block **under the series** and read off the letters in the blanks, in order.\n" +
        "- In a **growing** series, find which letter is added each time and in what order.\n" +
        "- Check: the filled series must repeat (or grow) with **no break**.",
      formula: {
        label: "Repeating block",
        latex: "\\text{series} = \\text{block} + \\text{block} + \\text{block} + \\dots",
        symbols: [{ symbol: "block", meaning: "the shortest group of letters that repeats" }],
      },
      authoredExample: {
        prompt: "Fill the blanks: m_om_o_no",
        steps: [
          "The letters m, o and n suggest the block mno.",
          "Written out: mno mno mno, which is m n o m n o m n o.",
          "The blanks are the 2nd, 5th and 7th letters: n, n, m.",
        ],
        answer: "nnm",
      },
      selfCheckExample: {
        prompt: "Fill the blanks: a_ca_c",
        steps: ["The block is abc written twice: a b c a b c."],
        answer: "bb",
      },
      practiceSet: [
        { prompt: "Fill the blanks: ab_ab_ab_", answer: "ccc", method: "The block abc, three times." },
        { prompt: "Fill the blanks: _abaa_aa_", answer: "abb", method: "The block aab, three times: aab aab aab." },
        { prompt: "a, ab, abc, abcd, ?", answer: "abcde", method: "The next letter of the alphabet is added each time." },
        { prompt: "Fill the blanks: p_rpq_pqr", answer: "qr", method: "The block pqr, three times." },
      ],
      pyqExampleId: "ecfdcec5-899e-4f0a-b5d4-ff80afdd5cee",
      traps: [
        {
          title: "Choosing a block that is too short or too long",
          body: "Try the block on the whole series, not just the start. A block that fits the first few letters but breaks later is wrong.",
        },
        {
          title: "Reading the blanks out of order",
          body: "The answer lists the missing letters from left to right. Fill the blanks one by one in that order.",
        },
        {
          title: "Adding letters in the wrong order in a growing series",
          body: "In abc, abcc, abbcc the added letters go c, then b, so a comes next: aabbcc. Follow the order of the added letters.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6sepa-figures",
      name: "Figure series",
      intuition:
        "In a figure series the picture changes by the same step each time. Follow one part at a time: where is the dot, which way does the arrow point, how many lines are there? Often two parts change at once, each with its own step.",
      definition:
        "- Follow **one part** across all the figures, then the next part.\n" +
        "- A part may **move round** the corners (clockwise or anticlockwise).\n" +
        "- A part may **turn** by the same amount each step, or by two amounts taking turns (90° one way, then 45° back).\n" +
        "- Four quarter turns make a **full turn**, so the 5th figure can match the 1st.\n" +
        "- The answer must get **every** part right.",
      table: {
        columns: ["Kind of change", "What to look for"],
        rows: [
          { cells: ["Moving round", "a dot or mark goes corner to corner in one direction"] },
          { cells: ["Turning", "an arrow or line points a new way by the same angle each step"] },
          { cells: ["Turns taking turns", "two different turns follow each other, such as 90° clockwise then 45° anticlockwise"] },
          { cells: ["Adding", "one more line, dot or shape each step"] },
          { cells: ["Two changes at once", "for example a dot moving round while a small line turns"] },
        ],
        caption: "Clockwise means the way a clock's hands move: up, right, down, left.",
      },
      selfCheckExample: {
        prompt: "An arrow points up, then right, then down. Which way does it point next?",
        steps: ["It turns a quarter turn clockwise each step."],
        answer: "Left",
      },
      practiceSet: [
        { prompt: "A dot moves round the corners of a square: top left, top right, bottom right. Where is it next?", answer: "Bottom left" },
        { prompt: "A figure turns 90° clockwise at every step. After 4 steps, how does it look?", answer: "The same as at the start (a full turn)" },
        { prompt: "An arrow starts pointing up and turns 45° clockwise at each step. Which way does it point after 2 steps?", answer: "Right" },
        { prompt: "A square has 1 line inside it, then 2 lines, then 3 lines. How many lines are in the 6th square?", answer: "6" },
      ],
      pyqExampleId: "523b3ab4-60a3-4678-a074-41e0ee63465e",
      traps: [
        {
          title: "Following only one part",
          body: "When a dot moves round and a small line turns at the same time, two options may have the dot right. Only one has the line right too.",
        },
        {
          title: "Assuming every turn is the same",
          body: "A dot can move one corner, then two corners, then one corner again. Check each step, not just the first.",
        },
      ],
    },
  ],
};
