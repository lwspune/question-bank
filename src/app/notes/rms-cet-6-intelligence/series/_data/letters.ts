import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_SE_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter and Figure Series",
  title: "Letter and Figure Series",
  oneLineDefinition:
    "In a letter series each position moves by a fixed number of steps along the alphabet; turning letters into their numbers (A 1 to Z 26) shows the pattern; in a figure series each figure changes from the last by the same move.",
  whyItMatters:
    "Fifteen of the twenty-nine questions: eight EASY, six MODERATE and the chapter's HARD question. Eleven move letters in groups or pairs (three-letter groups and letter pairs), two use letter positions as numbers, and two are figure series from 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6sele-steps",
      name: "Letter steps",
      intuition:
        "In a group like ROD, SPE, TQF, look at each position on its own: the first letters run R, S, T; the second O, P, Q; the third D, E, F. Each position is a tiny series of its own, usually moving by 1, 2 or 3.",
      definition:
        "- Follow **each position** separately (first letters, second letters...).\n" +
        "- Each position moves by its own **fixed step**, forward or back.\n" +
        "- Numbers mixed in (B3D, E6G) follow their **own** series.\n" +
        "- After Z comes A again.",
      formula: {
        label: "Each position",
        latex: "\\text{next letter} = \\text{letter} \\pm \\text{its step}",
        symbols: [
          { symbol: "step", meaning: "the same for every term in that position" },
        ],
      },
      authoredExample: {
        prompt: "BDF, HJL, NPR, ?",
        steps: [
          "First letters B, H, N move 6 on; so do D, J, P and F, L, R.",
          "N + 6 = T, P + 6 = V, R + 6 = X.",
        ],
        answer: "TVX",
      },
      selfCheckExample: {
        prompt: "A, D, G, J, ?",
        steps: ["3 steps each time."],
        answer: "M",
      },
      practiceSet: [
        { prompt: "Z, W, T, Q, ?", answer: "N" },
        { prompt: "AB, DE, GH, ?", answer: "JK" },
        { prompt: "B2D, E5G, H8J, ?", answer: "K11M" },
        { prompt: "XA, VC, TE, ?", answer: "RG" },
      ],
      pyqExampleId: "88710825-af06-45c9-b666-9ced7c7ad252",
      traps: [
        {
          title: "Reading a group as one word",
          body: "Do not look for meaning in SPE or TQF; follow each position on its own.",
        },
        {
          title: "Assuming all positions move the same way",
          body: "In KZ, JX, IV the first letters go back 1 and the second letters back 2.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6sele-positions",
      name: "Letters as numbers",
      intuition:
        "Some letter series hide a number series. Write each letter's place in the alphabet, find the number pattern, then turn the next number back into a letter.",
      definition:
        "- Turn letters into **positions**: A 1, E 5, J 10, O 15, T 20, Y 25, Z 26.\n" +
        "- Find the **number series** (gaps 2, 4, 6 or 3, 4, 5).\n" +
        "- Turn the next number **back into a letter**.",
      table: {
        columns: ["Letter", "Position"],
        rows: [
          { cells: ["E", "5"] },
          { cells: ["J", "10"] },
          { cells: ["O", "15"] },
          { cells: ["T", "20"] },
          { cells: ["Y", "25"] },
        ],
        caption: "EJOTY: count on from these to find any letter quickly.",
      },
      selfCheckExample: {
        prompt: "B, D, F, H, ?",
        steps: ["2, 4, 6, 8, then 10."],
        answer: "J",
      },
      practiceSet: [
        { prompt: "A, C, F, J, ?", answer: "O (1, 3, 6, 10, 15)" },
        { prompt: "Y, U, Q, M, ?", answer: "I (taking 4 each time)" },
        { prompt: "E, J, O, T, ?", answer: "Y" },
        { prompt: "D-4, H-8, L-12, ?", answer: "P-16" },
      ],
      pyqExampleId: "c0441846-17e4-444a-bb01-85afb39c5f19",
      traps: [
        {
          title: "Counting positions on fingers",
          body: "Count from the nearest EJOTY letter: R is two before T, so 18.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6sele-figures",
      name: "Figure series",
      intuition:
        "Each figure in the row changes from the one before in the same way: shapes move down one place, shading swaps between inside and outside, or a shape gains a side. Find the change between two neighbours, check it on the next pair, and apply it once more.",
      definition:
        "- Compare **neighbouring figures**, one feature at a time.\n" +
        "- Common moves: shapes **move one place** (and the last comes back to the start), shading **swaps**, a part **turns**, a shape **gains or loses a side**.\n" +
        "- Some series **take turns** between two kinds of figure.\n" +
        "- Apply the change to the **last** figure to get the next.",
      table: {
        columns: ["Move", "What to look for"],
        rows: [
          { cells: ["Shift", "every shape one place down, the bottom one to the top"] },
          { cells: ["Swap", "outside shaded, then inside shaded, in turns"] },
          { cells: ["Turn", "an arrow or line turning a fixed amount each time"] },
          { cells: ["Count", "sides, dots or lines going up or down by one"] },
        ],
        caption: "Often two moves happen together; check both.",
      },
      selfCheckExample: {
        prompt: "An arrow points up, then right, then down. Where does it point next?",
        steps: ["A quarter turn clockwise each time."],
        answer: "Left",
      },
      practiceSet: [
        { prompt: "A square has 1 dot, then 2, then 3. How many dots next?", answer: "4" },
        { prompt: "A column reads circle, square, triangle; next, triangle, circle, square. What comes next?", answer: "Square, triangle, circle" },
        { prompt: "Figures go shaded, white, shaded, white. What is the fifth?", answer: "Shaded" },
        { prompt: "Shapes go triangle, square, pentagon. What comes next?", answer: "Hexagon" },
      ],
      pyqExampleId: "3f172f76-64e5-4ba2-b974-ef3ce69e56b8",
      traps: [
        {
          title: "Following one change only",
          body: "If the shading swaps and the inner shape changes too, an option with only one of those is wrong.",
        },
      ],
    },
  ],
};
