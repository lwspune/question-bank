import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_CD_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Coding",
  title: "Letter Coding",
  oneLineDefinition:
    "In letter coding each letter is either moved the same number of steps along the alphabet or the letters of the word are rearranged; compare the word and its code letter by letter to see which.",
  whyItMatters:
    "Six of the twenty-three questions, all EASY. Three move every letter one step (HAND to IBOE, CBE for BAD) or match two runs of letters, and three rearrange the letters: reversed, the first and last swapped, or a fixed new order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6cdle-shift",
      name: "Moving letters along the alphabet",
      intuition:
        "Write the word above its code and count the steps from each letter to its code letter. If every step is the same, say +2, the rule is move each letter two places on. After Z the alphabet starts again at A.",
      definition:
        "- Count the **steps** from each letter to its code letter.\n" +
        "- **Same step for all letters**: apply it to the new word.\n" +
        "- After **Z comes A** again (Y + 3 = B).\n" +
        "- **Opposite letters** (A and Z, B and Y) add to **27** in position.",
      formula: {
        label: "Shift",
        latex: "\\text{code letter} = \\text{letter} + k",
        symbols: [
          { symbol: "k", meaning: "the same number of steps for every letter (can be negative)" },
        ],
      },
      authoredExample: {
        prompt: "If COLD is written as EQNF, how is WARM written?",
        steps: [
          "C to E, O to Q, L to N, D to F: each letter moves 2 steps on.",
          "W + 2 = Y, A + 2 = C, R + 2 = T, M + 2 = O.",
        ],
        answer: "YCTO",
      },
      selfCheckExample: {
        prompt: "If CAT is written DBU, how is DOG written?",
        steps: ["Each letter moves 1 step on."],
        answer: "EPH",
      },
      practiceSet: [
        { prompt: "If FISH is written EHRG, how is BIRD written?", answer: "AHQC" },
        { prompt: "If ABC is written ZYX, how is DEF written?", answer: "WVU (opposite letters)" },
        { prompt: "If PEN is written RGP, how is INK written?", answer: "KPM" },
        { prompt: "Which letter is 3 steps after Y?", answer: "B" },
      ],
      pyqExampleId: "ce8d3727-c2d8-4f10-a388-719a3ff845d5",
      traps: [
        {
          title: "Stopping at Z",
          body: "The alphabet wraps round: two steps after Y is A.",
        },
        {
          title: "Checking only the first letter",
          body: "A shift must work for every letter. If one letter moves by a different amount, the rule is something else.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6cdle-order",
      name: "Rearranged letters",
      intuition:
        "If the code uses the same letters as the word, the letters have only been moved. Number the letters of the word and see where each one went: reversed, ends swapped, or a fixed new order like 3rd, 2nd, 4th, 1st.",
      definition:
        "- Same letters in the code means a **rearrangement**.\n" +
        "- Common rules: **reverse** the word, **swap** the first and last letters, **swap** each pair of letters.\n" +
        "- Otherwise write the **positions**: GIVE to VIEG takes letters 3, 2, 4, 1.\n" +
        "- Use the same positions for the new word.",
      formula: {
        label: "Position order",
        latex: "\\text{code} = \\text{letters in the order } (3, 2, 4, 1) \\text{ and so on}",
        symbols: [
          { symbol: "order", meaning: "found from the example word" },
        ],
      },
      authoredExample: {
        prompt: "If LAMP is written as PMAL, how is DOOR written?",
        steps: [
          "PMAL is LAMP backwards.",
          "DOOR backwards is ROOD.",
        ],
        answer: "ROOD",
      },
      selfCheckExample: {
        prompt: "If SALT is written TALS, how is MILK written?",
        steps: ["The first and last letters swap."],
        answer: "KILM",
      },
      practiceSet: [
        { prompt: "If BEAD is written DAEB, how is COAL written?", answer: "LAOC" },
        { prompt: "If NOTE is written ONET, how is BIRD written?", answer: "IBDR (each pair swapped)" },
        { prompt: "If STAR is written RATS, how is POTS written?", answer: "STOP" },
        { prompt: "If FARM is written AFMR, how is LIME written?", answer: "ILEM" },
      ],
      pyqExampleId: "9ed80f8b-53be-4ec4-b606-a87d58ff27ac",
      traps: [
        {
          title: "Guessing the rule from a double letter",
          body: "A repeated letter, like the two L's in a word, hides where each one went. Use a letter that appears once to fix the order.",
        },
      ],
    },
  ],
};
