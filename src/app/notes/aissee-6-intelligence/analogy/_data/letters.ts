import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_AN_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Analogies",
  title: "Letter Analogies",
  oneLineDefinition:
    "In a letter analogy each letter of the first group moves a fixed number of places, a number beside the letters follows its own rule, or the same letters are put in a new order; do exactly the same to the third group.",
  whyItMatters:
    "Eight of the thirty-six questions, three EASY and five MODERATE. Four move every letter forward (by 3, 5 or 10 places, or by +5, +3, +5), two mix letters with a number that grows by a fixed amount, and two take the letters of a word in a new order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6anle-shift",
      name: "Moving letters forward or back",
      intuition:
        "Write the alphabet with its place numbers: A is 1, B is 2, and so on to Z, which is 26. Put the first group above the second and count how many places each letter has moved. Then move each letter of the third group by the same number of places.",
      definition:
        "- Every letter has a **place number**: A = 1, B = 2, ..., Z = 26.\n" +
        "- Remember **E = 5, J = 10, O = 15, T = 20, Y = 25** to find any place fast.\n" +
        "- Find the **step for each letter** separately: it may be the same for all, or a small pattern like +5, +3, +5.\n" +
        "- **Forward** adds to the place number; **back** takes away.\n" +
        "- Going past Z, **start again at A** (Y + 3 = B).",
      formula: {
        label: "Moving a letter",
        latex: "\\text{new place} = \\text{old place} + \\text{step}",
        symbols: [
          { symbol: "place", meaning: "the letter's number in the alphabet, A = 1 to Z = 26" },
          { symbol: "step", meaning: "how far the matching letter of the first pair moved (back is a minus step)" },
        ],
      },
      authoredExample: {
        prompt: "CFH : FIK :: MPR : ?",
        steps: [
          "C (3) to F (6) is +3, F (6) to I (9) is +3, H (8) to K (11) is +3.",
          "Move each letter of MPR 3 places forward: M (13) to P (16), P (16) to S (19), R (18) to U (21).",
        ],
        answer: "PSU",
      },
      selfCheckExample: {
        prompt: "DEF : JKL :: PQR : ?",
        steps: ["D to J is 6 places forward, and so are E to K and F to L. Move P, Q and R 6 places forward."],
        answer: "VWX",
      },
      practiceSet: [
        { prompt: "HJL : FHJ :: TVX : ?", answer: "RTV", method: "Each letter moves 2 places back." },
        { prompt: "BEH : CGK :: DFH : ?", answer: "EHK", method: "The steps are +1, +2, +3." },
        { prompt: "XYZ : ABC :: UVW : ?", answer: "XYZ", method: "Each letter moves 3 places forward; after Z comes A." },
        { prompt: "GO : JR :: MA : ?", answer: "PD", method: "Each letter moves 3 places forward." },
      ],
      pyqExampleId: "8f61da86-9ac7-4b43-b92b-7cab6017e754",
      traps: [
        {
          title: "Assuming every letter moves the same",
          body: "Check each letter on its own. In ADE to FGJ the steps are +5, +3 and +5, not +5 for all three.",
        },
        {
          title: "Counting the starting letter as a step",
          body: "From B to G is 5 steps (C, D, E, F, G), not 6. Subtract the place numbers, 7 − 2 = 5, to be sure.",
        },
        {
          title: "Going the wrong way",
          body: "Work out the step from the first term to the second, in the order printed. From EPV to HSY each letter moves 3 forward; read the other way, from HSY to EPV, each moves 3 back.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6anle-mixed",
      name: "Letters with numbers",
      intuition:
        "Some terms mix letters and a number, like K3M. Treat each part as its own little puzzle: the first letter has its step, the number has its step, and the last letter has its step. Then do each step to the third term.",
      definition:
        "- Split each term into its **parts**: letter, number, letter (or letter, letter, number).\n" +
        "- Find the rule for **each part separately**: a letter step, and a number that goes up or down by a fixed amount.\n" +
        "- The number is sometimes also the **sum of the letters' place numbers**. If both rules give the same answer, you can be extra sure.",
      formula: {
        label: "Part by part",
        latex: "\\text{new number} = \\text{old number} + \\text{its step}",
        symbols: [
          { symbol: "its step", meaning: "how much the number changed in the first pair" },
        ],
      },
      authoredExample: {
        prompt: "A2Z : C5X :: E8V : ?",
        steps: [
          "First letter: A to C is 2 places forward.",
          "Number: 2 to 5 is +3. Last letter: Z to X is 2 places back.",
          "So E becomes G, 8 becomes 11, and V becomes T.",
        ],
        answer: "G11T",
      },
      selfCheckExample: {
        prompt: "K3M : L5N :: P6R : ?",
        steps: ["Both letters move 1 place forward and the number goes up by 2."],
        answer: "Q8S",
      },
      practiceSet: [
        { prompt: "D1A : F4B :: H7C : ?", answer: "J10D", method: "First letter +2, number +3, last letter +1." },
        { prompt: "Z5Y : X7W :: V9U : ?", answer: "T11S", method: "Letters 2 places back, number +2." },
        { prompt: "AB2 : CD4 :: EF6 : ?", answer: "GH8", method: "Letters 2 places forward, number +2." },
        { prompt: "M10 : P13 :: S16 : ?", answer: "V19", method: "Letter 3 places forward, number +3." },
      ],
      pyqExampleId: "8b164434-a1a9-4dc9-9281-ce41d5a2412f",
      traps: [
        {
          title: "Giving the number the letters' step",
          body: "The number follows its own rule. If the letters move 2 places but the number grows by 4, add 4 to the number.",
        },
        {
          title: "Moving both letters the same way",
          body: "One letter can go forward while the other goes back. Check the direction of each letter in the first pair.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6anle-order",
      name: "Letters in a new order",
      intuition:
        "Sometimes no letter changes at all: the same letters just sit in a new order. Number the letters of the first word 1, 2, 3, 4, read off the order in which they appear in the second word, and pick the letters of the third word in that same order.",
      definition:
        "- If the second group has **the same letters** as the first, it is a **rearrangement**.\n" +
        "- Write **1, 2, 3, 4** under the first word's letters.\n" +
        "- Read the **order of numbers** in the second word (for example 2, 3, 4, 1).\n" +
        "- Take the third word's letters in **that order**.",
      formula: {
        label: "Rearranging",
        latex: "\\text{new word} = \\text{letters taken in the same order of places}",
      },
      authoredExample: {
        prompt: "WORD : ORDW :: LAMP : ?",
        steps: [
          "Number WORD: W1, O2, R3, D4. ORDW is letters 2, 3, 4, 1.",
          "Take LAMP in the order 2, 3, 4, 1: A, M, P, L.",
        ],
        answer: "AMPL",
      },
      selfCheckExample: {
        prompt: "BOAT : TAOB :: CART : ?",
        steps: ["TAOB is BOAT written backwards, letters 4, 3, 2, 1."],
        answer: "TRAC",
      },
      practiceSet: [
        { prompt: "STOP : TOPS :: SLAM : ?", answer: "LAMS", method: "Order 2, 3, 4, 1." },
        { prompt: "NEAR : ARNE :: BOLT : ?", answer: "LTBO", method: "Order 3, 4, 1, 2." },
        { prompt: "MOTH : OMHT :: PINK : ?", answer: "IPKN", method: "Order 2, 1, 4, 3: swap each pair." },
        { prompt: "CAKE : EKAC :: ROSE : ?", answer: "ESOR", method: "Order 4, 3, 2, 1: written backwards." },
      ],
      pyqExampleId: "7c3f35dc-ed73-4321-9f8a-3999985e4fc9",
      traps: [
        {
          title: "Looking at letters instead of places",
          body: "Copy the order of places (1st, 2nd, 3rd, 4th), not the letters themselves. The third word has different letters, so only the places carry over.",
        },
        {
          title: "Checking only the first letter",
          body: "Several options can start with the right letter. Build the whole answer from the place order and then match all four letters.",
        },
      ],
    },
  ],
};
