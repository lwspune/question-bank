import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RAN_REARRANGEMENT_NOTE: SubtopicNote = {
  subtopicName: "Letter Rearrangement",
  title: "Letter Rearrangement",
  oneLineDefinition:
    "In a rearrangement analogy the letters of a word change places instead of changing value: the word is written backwards, a letter is carried to the other end, or pairs swap, sometimes followed by a shift.",
  whyItMatters:
    "Seven questions in the bank, four EASY and three MODERATE, six of them from the 2025 shifts. The test is to notice a move before you start counting gaps: if the second term holds the same letters as the first, no arithmetic is needed at all.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslranre-reverse",
      name: "Writing a word backwards",
      intuition:
        "The simplest move is a full reversal: the last letter comes first and the first comes last. SPOT becomes TOPS. Once you see that the given pair is a reversal, the answer is the new word read from right to left.",
      definition:
        "1. Compare the two given terms. If they have the **same letters** and the same length, the rule is a move, not a shift.\n" +
        "2. Read the second term from right to left. If it spells the first term, the rule is a reversal.\n" +
        "3. Write the new word backwards **in small groups** from the right (two or three letters at a time), so a long word cannot lose or swap a letter.\n" +
        "4. Compare with the options group by group. The wrong options usually differ from the answer by one swapped pair in the middle.",
      authoredExample: {
        prompt: "SPOT : TOPS :: DRAWER : ?",
        steps: [
          "TOPS has the same four letters as SPOT. Read from the right, TOPS is S, P, O, T: SPOT. So the rule is a reversal.",
          "DRAWER from the right: R, E, W, A, R, D.",
        ],
        answer: "REWARD",
      },
      selfCheckExample: {
        prompt: "LIVE : EVIL :: STRESSED : ?",
        steps: [
          "EVIL is LIVE written backwards.",
          "STRESSED from the right, in pairs: DE, SS, ER, TS.",
        ],
        answer: "DESSERTS",
      },
      practiceSet: [
        { prompt: "Write PLANET backwards.", answer: "TENALP" },
        { prompt: "KOLKATA : ATAKLOK :: MUMBAI : ?", answer: "IABMUM" },
        { prompt: "What is NAGPUR written in reverse order?", answer: "RUPGAN" },
        { prompt: "A word written backwards reads REVIR. What is the word?", answer: "RIVER" },
      ],
      pyqExampleId: "526f8f08-2b9b-45dd-a9fd-b722496bb028",
      traps: [
        {
          title: "Reversing a long word by eye",
          body:
            "A nine-letter word reversed in one glance often comes out with two middle letters in the wrong order, and that is exactly how the wrong options are built. Write it backwards in pairs from the right.",
        },
        {
          title: "Choosing the real word",
          body:
            "An option that is a real word or place name is often bait. The answer is whatever the rule produces, even when it is not a word.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslranre-move",
      name: "Moving, swapping, then shifting",
      intuition:
        "Other moves keep most of the word in order: the last letter jumps to the front, the two halves change places, or neighbouring letters swap. Harder rows do a move and then shift every letter, so you look for the move first and the shift second.",
      definition:
        "Try these moves in turn on the given pair:\n" +
        "1. **One letter carried to the other end**: PENCIL to LPENCI (the last letter to the front).\n" +
        "2. **Neighbours swap** in pairs: GARDEN to AGDRNE (GA, RD, EN each turned round).\n" +
        "3. **Halves swap**: CARPET to PETCAR.\n" +
        "4. **Reverse, then shift**: write the word backwards, then move every letter by the same number.\n" +
        "5. **Swap, then shift**: in a two-letter cluster such as LW, the letters change places and each then moves.\n\n" +
        "If the letters of the second term are not the same as the first, look for a move followed by a shift: compare the first letter of the answer with the last letter of the question, and so on.",
      authoredExample: {
        prompt: "GARDEN : AGDRNE :: FOREST : ?",
        steps: [
          "AGDRNE has the same six letters as GARDEN, so this is a move.",
          "Split GARDEN into pairs: GA, RD, EN. Each pair turned round gives AG, DR, NE: AGDRNE.",
          "FOREST in pairs: FO, RE, ST. Turned round: OF, ER, TS.",
        ],
        answer: "OFERTS",
      },
      selfCheckExample: {
        prompt: "BDFH : GECA :: KMOQ : ?",
        steps: [
          "BDFH backwards is HFDB. Each letter moved 1 back gives G, E, C, A: GECA.",
          "KMOQ backwards is QOMK. Each letter 1 back: P, N, L, J.",
        ],
        answer: "PNLJ",
      },
      practiceSet: [
        { prompt: "The last letter of a word moves to the front. What does BRANCH become?", answer: "HBRANC" },
        { prompt: "The first letter of a word moves to the end. What does ORANGE become?", answer: "RANGEO" },
        { prompt: "The two halves of the six-letter word SUNDAY change places. What do you get?", answer: "DAYSUN" },
        {
          prompt: "A word is written backwards and each letter then moves 1 place forward. What does ACE become?",
          answer: "FDB",
          method: "ACE backwards is ECA; one forward gives F, D, B.",
        },
        {
          prompt: "In a two-letter cluster the letters swap places and each then moves 1 place back. What does HQ become?",
          answer: "PG",
        },
      ],
      pyqExampleId: "ee1a117d-746f-4deb-8e40-cd003fa1548c",
      traps: [
        {
          title: "Counting gaps in a moved word",
          body:
            "Working out letter gaps for a word whose letters have only changed places gives nonsense numbers. Check first whether both terms use the same letters; if they do, look for the move.",
        },
        {
          title: "Does the order of move and shift matter?",
          body:
            "When every letter moves by the same number, reversing first or shifting first gives the same answer. When the shift changes from place to place (+1, +2, +3), the order matters, so test it on the given pair.",
        },
      ],
    },
  ],
};
