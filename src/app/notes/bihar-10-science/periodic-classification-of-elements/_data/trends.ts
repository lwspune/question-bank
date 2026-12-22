import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_PC_TRENDS_NOTE: SubtopicNote = {
  subtopicName: "Trends in the Modern Periodic Table",
  title: "Trends in the Modern Periodic Table",
  oneLineDefinition:
    "Across a period from left to right the atoms get smaller and less metallic as the nuclear charge grows; down a group they get bigger and more metallic as shells are added; valency comes from the outer electrons.",
  whyItMatters:
    "2 questions, both 2024 MCQs: the valency of magnesium from its atomic number, and how atomic size changes from right to left across a period. Learn each trend with its reason, and read the direction in the question twice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btspc-size-metal",
      name: "Atomic size and metallic character",
      intuition:
        "Across a period the shells stay the same but the nucleus gets more positive, so it pulls the electrons in tighter. Down a group a whole new shell is added each time, so the atom swells.",
      definition:
        "- **Atomic size** means the atomic radius, the distance from the centre of the nucleus to the outermost shell.\n" +
        "- **Across a period (left to right):** size **decreases**. The nuclear charge rises, the electrons are pulled closer, and no new shell is added.\n" +
        "- So from **right to left** across a period, the size **increases**.\n" +
        "- **Down a group:** size **increases**, because a new shell is added at each step.\n" +
        "- **Metallic character** (the tendency to lose electrons) **decreases** across a period and **increases** down a group. Metals are on the left, non-metals on the right, and metalloids such as silicon in between.",
      table: {
        columns: ["Property", "Left to right across a period", "Top to bottom in a group"],
        rows: [
          { cells: ["Atomic size", "Decreases", "Increases"] },
          { cells: ["Metallic character", "Decreases", "Increases"] },
          { cells: ["Non-metallic character", "Increases", "Decreases"] },
        ],
      },
      practiceSet: [
        { prompt: "Which is bigger, a potassium atom or a sodium atom?", answer: "Potassium: it is below sodium in group 1 and has one more shell" },
        { prompt: "Which is more metallic, sodium or chlorine?", answer: "Sodium, which is on the left of period 3" },
        { prompt: "Why does atomic size fall from left to right across a period?", answer: "The nuclear charge rises and pulls the electrons closer, while the number of shells stays the same" },
      ],
      pyqExampleId: "eb8454a4-a99f-49f9-b599-17f0bb4445fe",
      traps: [
        {
          title: "Reading the direction backwards",
          body: "Size DECREASES from left to right, so it INCREASES from right to left. Check which way the question moves before you choose.",
        },
        {
          title: "More electrons means a bigger atom",
          body: "Across a period the electrons go into the SAME shell, and the stronger nucleus pulls them in. The atom gets smaller, not bigger.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btspc-combining",
      name: "Valency from the outer electrons",
      intuition:
        "An atom wants a full outer shell of 8 (2 for the first shell). It either gives away its few outer electrons or takes in the few it lacks, whichever is the smaller number.",
      definition:
        "- **Valency** is the combining capacity of an atom, set by the electrons in its **outer shell**.\n" +
        "- With **1 to 4** outer electrons, valency = number of outer electrons.\n" +
        "- With **5 to 8** outer electrons, valency = 8 minus the outer electrons.\n" +
        "- **Across period 3** the valency goes 1, 2, 3, 4, then 3, 2, 1, and 0 for argon.\n" +
        "- **Down a group** the valency stays the **same**, because the outer electrons are the same.",
      formula: {
        label: "Valency for 5 or more outer electrons",
        latex: "\\text{valency} = 8 - \\text{outer electrons}",
      },
      authoredExample: {
        prompt: "The atomic number of phosphorus is 15. Find its valency.",
        steps: [
          "Configuration: 2, 8, 5. Check: 2 + 8 + 5 = 15.",
          "It has 5 outer electrons, which is more than 4.",
          "Valency = 8 − 5 = 3.",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "The atomic number of chlorine is 17. Find its valency.",
        steps: [
          "Configuration: 2, 8, 7.",
          "7 outer electrons, more than 4, so the valency is 8 − 7 = 1.",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find the valency of aluminium (atomic number 13).", answer: "3 (2, 8, 3: three outer electrons)" },
        { prompt: "Find the valency of potassium (atomic number 19).", answer: "1 (2, 8, 8, 1)" },
        { prompt: "What is the valency of argon (atomic number 18)?", answer: "0 (2, 8, 8: the outer shell is full)" },
      ],
      pyqExampleId: "d627c674-337d-4fce-9b84-b2913eb1aaaf",
      traps: [
        {
          title: "Valency equal to the outer electrons for every element",
          body: "Fluorine has 7 outer electrons but valency 1, because it gains one electron (8 − 7). Subtract from 8 when there are 5 or more.",
        },
      ],
    },
  ],
};
