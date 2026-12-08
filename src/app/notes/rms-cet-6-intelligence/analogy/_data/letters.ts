import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_AN_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter and Figure Analogies",
  title: "Letter and Figure Analogies",
  oneLineDefinition:
    "In a letter analogy each letter of the first group moves a fixed number of steps, or the letters are rearranged; in a figure analogy the first figure changes into the second in one way, and the third changes the same way.",
  whyItMatters:
    "Five of the twenty-four questions, all MODERATE. Three shift letters (6 steps forward, 8 back, or two forward and two back), one swaps pairs of letters, and one asks for the figure that changes the way a pentagon does.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6anle-letters",
      name: "Letter analogies",
      intuition:
        "Write the first group above the second and count the steps for each letter. The steps may all be the same, or follow a small pattern (+2, +2, −2, −2). Apply exactly those steps to the third group.",
      definition:
        "- Count the **step for each letter** separately.\n" +
        "- The steps may be **all equal** or follow a pattern; both are fine.\n" +
        "- If the letters are the **same but moved**, it is a rearrangement: find the new order.\n" +
        "- Wrap round: after Z comes A.",
      formula: {
        label: "Letter by letter",
        latex: "\\text{new letter} = \\text{letter} + \\text{its own step}",
        symbols: [
          { symbol: "step", meaning: "found from the matching letter of the first pair" },
        ],
      },
      authoredExample: {
        prompt: "ACE : BDF :: GIK : ?",
        steps: [
          "A to B, C to D, E to F: each letter moves 1 step on.",
          "G, I, K each moved 1 step: H, J, L.",
        ],
        answer: "HJL",
      },
      selfCheckExample: {
        prompt: "AB : DE :: MN : ?",
        steps: ["Each letter moves 3 steps on."],
        answer: "PQ",
      },
      practiceSet: [
        { prompt: "PIT : QJU :: TOP : ?", answer: "UPQ" },
        { prompt: "XYZ : WXY :: LMN : ?", answer: "KLM" },
        { prompt: "AZ : BY :: CX : ?", answer: "DW" },
        { prompt: "ABCD : DCBA :: PQRS : ?", answer: "SRQP" },
      ],
      pyqExampleId: "f39f4a31-397e-4def-b085-435493cf2fbb",
      traps: [
        {
          title: "Assuming every letter moves the same",
          body: "Check each letter. Two may move forward while two move back.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6anle-figures",
      name: "Figure analogies",
      intuition:
        "Look at what happens from the first figure to the second: a turn, a flip, a shape getting smaller, a part being shaded or a line moving. Make the same changes, in the same way, to the third figure.",
      definition:
        "- List every **change** from the first figure to the second.\n" +
        "- Common changes: **turn** (by a quarter or half), **flip**, **size**, **shading**, **number of sides**, a part **moving**.\n" +
        "- Apply **all** the changes to the third figure.\n" +
        "- Rule out options that get even one change wrong.",
      table: {
        columns: ["Change", "What to check"],
        rows: [
          { cells: ["Turn", "which way and how far it points now"] },
          { cells: ["Flip", "is it a mirror image?"] },
          { cells: ["Size", "does an inner shape shrink or grow?"] },
          { cells: ["Shading", "which part becomes dark or light?"] },
          { cells: ["Small marks", "does a line or dot move with the shape?"] },
        ],
        caption: "Usually two or three changes happen at once.",
      },
      selfCheckExample: {
        prompt: "A big white square becomes a small black square. What does a big white circle become?",
        steps: ["Two changes: smaller, and shaded."],
        answer: "A small black circle",
      },
      practiceSet: [
        { prompt: "An arrow pointing up becomes an arrow pointing right. What does an arrow pointing left become?", answer: "An arrow pointing up (a quarter turn clockwise)" },
        { prompt: "A triangle with 1 dot becomes a triangle with 2 dots. What does a square with 3 dots become?", answer: "A square with 4 dots" },
        { prompt: "A pentagon becomes a hexagon. What does a square become?", answer: "A pentagon (one more side)" },
        { prompt: "A figure is flipped left to right. Does a shape on its left end up on the left or right?", answer: "On the right" },
      ],
      traps: [
        {
          title: "Copying one change and missing another",
          body: "If the shape turns and its inside shrinks, an option that only turns is wrong.",
        },
      ],
    },
  ],
};
