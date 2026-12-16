import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_AL_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Dictionary Order and Word Making",
  title: "Dictionary Order and Word Making",
  oneLineDefinition:
    "Words go into dictionary order by the first letter where they differ, a shorter word that starts a longer one coming first, and a new word can be made from a given word only if each of its letters is there often enough.",
  whyItMatters:
    "Eight of the twelve questions, six EASY and two MODERATE. Five put four or five words in dictionary order (most of them share their first three or four letters), and three ask which word can or cannot be made from a word's letters, or which jumble makes a word.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9alwo-dictionary",
      name: "Dictionary order",
      intuition:
        "Read two words side by side, letter by letter, until they differ. The word whose letter comes earlier in the alphabet comes first. If one word runs out first, like Moth inside Mother, the shorter word comes first.",
      definition:
        "- Compare the words **letter by letter** from the left.\n" +
        "- At the **first letter that differs**, the earlier letter in the alphabet wins.\n" +
        "- If one word is the **start** of the other (Moth, Mother), the **shorter** word comes first.\n" +
        "- With many words sharing a start, sort them in **groups** by the next letter, then sort inside each group.",
      table: {
        columns: ["Words", "First letter that differs", "Dictionary order"],
        rows: [
          { cells: ["Quilt, Queen", "3rd letter: e before i", "Queen, Quilt"] },
          { cells: ["Litter, Literacy", "4th letter: e before t", "Literacy, Litter"] },
          { cells: ["Stand, Stamp", "4th letter: m before n", "Stamp, Stand"] },
          { cells: ["Conscious, Conscience", "7th letter: e before o", "Conscience, Conscious"] },
          { cells: ["Mother, Moth", "Moth ends first", "Moth, Mother"] },
        ],
        caption: "Capital letters make no difference to dictionary order.",
      },
      selfCheckExample: {
        prompt: "Arrange in dictionary order: (A) Garden (B) Garage (C) Gather (D) Garland",
        steps: ["Gara, Gard, Garl all come before Gat. Inside the GAR group: a, d, l."],
        answer: "B, A, D, C",
      },
      practiceSet: [
        { prompt: "Arrange in dictionary order: (A) Stand (B) Stamp (C) Star (D) Stack", answer: "D, B, A, C", method: "Stac, Stam, Stan, Star." },
        { prompt: "Which comes first in a dictionary, Mother or Moth?", answer: "Moth", method: "Moth is the start of Mother." },
        { prompt: "Arrange in dictionary order: (A) Pencil (B) Penalty (C) Pen (D) Pendant", answer: "C, B, A, D", method: "Pen, then Pena, Penc, Pend." },
        { prompt: "Arrange in dictionary order: (A) Drink (B) Dream (C) Dress (D) Drive", answer: "B, C, A, D", method: "Drea, Dres, Drin, Driv." },
      ],
      pyqExampleId: "f86f9403-f547-4e52-9bf3-6f30ff3c150c",
      traps: [
        {
          title: "Stopping at the first few letters",
          body: "When all the words start CONS, the order is decided by the 5th letter, or later. Keep comparing until the letters differ.",
        },
        {
          title: "Putting the longer word first",
          body: "Plane comes before Planet, because Plane ends while the letters still match.",
        },
        {
          title: "Sorting the whole list at once",
          body: "Split the words into groups by the first letter that differs, sort the groups, then sort inside each group. It is easy to lose one word when sorting five at a time.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9alwo-making",
      name: "Making words from letters",
      intuition:
        "A word gives you a bag of letters. A new word can be made only if every letter it needs is in the bag, and as many times as it needs it. Count the letters of the given word first, especially the ones that repeat.",
      definition:
        "- Write the given word's letters with **how many times** each appears.\n" +
        "- A new word **cannot** be made if it needs a letter the word does not have, or needs a letter **more times** than it appears.\n" +
        "- To make a word from a **jumble**, the jumble must have **exactly** the word's letters, no more and no fewer.",
      table: {
        columns: ["Word to make", "From EXAMINATION?", "Why"],
        rows: [
          { cells: ["NATION", "Yes", "N twice, A, T, I, O are all there"] },
          { cells: ["MINE", "Yes", "M, I, N, E are all there"] },
          { cells: ["ANIMAL", "No", "there is no L"] },
          { cells: ["TOMATO", "No", "it needs two Ts and two Os; there is one of each"] },
        ],
        caption: "EXAMINATION has E, X, M, T and O once each, and A, I and N twice each.",
      },
      selfCheckExample: {
        prompt: "Which word cannot be made from the letters of CONSTITUTION: TUITION, UNIT or NOTICE?",
        steps: ["CONSTITUTION has no E, so NOTICE cannot be made."],
        answer: "NOTICE",
      },
      practiceSet: [
        { prompt: "Can RATE be made from the letters of TEACHER?", answer: "Yes", method: "R, A, T and E are all in TEACHER." },
        { prompt: "Can TREAT be made from the letters of TEACHER?", answer: "No", method: "TREAT needs two Ts; TEACHER has one." },
        { prompt: "Which group of letters can be arranged to make MANGO: O G M N A, M A N G E, or N O M A G O?", answer: "O G M N A", method: "Exactly M, A, N, G, O." },
        { prompt: "Can MASTER be made from the letters of MATHEMATICS?", answer: "No", method: "MATHEMATICS has no R." },
      ],
      pyqExampleId: "71331a77-a69a-49e7-87d0-7be15de56837",
      traps: [
        {
          title: "Forgetting how many times a letter appears",
          body: "PREPARATION has only one T and one I, so PARTITION, which needs two of each, cannot be made from it.",
        },
        {
          title: "A jumble with one extra letter",
          body: "For a jumble to make a word, it must not have an extra letter or a letter twice that the word uses once. Check the count of every letter.",
        },
      ],
    },
  ],
};
