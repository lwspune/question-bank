import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_PC_TRENDS_NOTE: SubtopicNote = {
  subtopicName: "Trends in the Modern Periodic Table",
  title: "Trends: Atomic Size and Metallic Character",
  oneLineDefinition:
    "Moving right along a period, a stronger nucleus pulls the shells in, so atoms shrink and lose metallic character; moving down a group, each added shell makes atoms bigger and more metallic.",
  whyItMatters:
    "2 questions, both written. In 2023 the paper gave part of the table and asked which element is more electropositive, which has the smallest atoms, and the period and group of atomic number 19. In 2024 it gave four electronic configurations to arrange by atomic size.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktspc-size",
      name: "Arranging atoms by size",
      intuition:
        "More shells make a bigger atom, like adding layers to an onion. In the same period the number of layers is fixed, but the nucleus grows stronger and pulls the layers in tighter.",
      definition:
        "- **Atomic radius** is the distance from the centre of the nucleus to the outermost shell.\n" +
        "- **Down a group** the size **increases**: a new shell is added at each step.\n" +
        "- **Across a period** (left to right) the size **decreases**: the nuclear charge increases and pulls the electrons closer, while the number of shells stays the same.\n" +
        "- **Method for an \"arrange\" question:** count the shells of each element first (more shells, bigger). For elements with the same number of shells, the one with fewer valence electrons is bigger.",
      formula: {
        label: "Two rules for size",
        latex: "\\text{more shells} \\Rightarrow \\text{larger}; \\quad \\text{same shells, more electrons} \\Rightarrow \\text{smaller}",
      },
      authoredExample: {
        prompt: "Arrange these in decreasing order of atomic size: P (2, 8, 5), Na (2, 8, 1), O (2, 6) and Si (2, 8, 4).",
        steps: [
          "Shells: Na, Si and P have three; O has two, so O is the smallest.",
          "Among the three-shell atoms, size falls as the outer electrons rise: Na (1) > Si (4) > P (5).",
          "Put them together, largest first.",
        ],
        answer: "Na > Si > P > O",
      },
      selfCheckExample: {
        prompt: "Which atom is larger: boron (2, 3) or aluminium (2, 8, 3)? Give the reason.",
        steps: [
          "Both are in group 13, with 3 outer electrons.",
          "Aluminium has one more shell.",
        ],
        answer: "Aluminium, because size increases down a group as a shell is added",
      },
      practiceSet: [
        { prompt: "Which is larger, a lithium atom or a sodium atom?", answer: "Sodium (one more shell)" },
        { prompt: "In period 3, which element has the largest atoms?", answer: "Sodium, at the left end" },
        { prompt: "Why do atoms get smaller across a period?", answer: "The nuclear charge increases and pulls the electrons closer" },
      ],
      pyqExampleId: "29f8521a-2b7f-4a05-8279-6a2525bf6b03",
      traps: [
        {
          title: "More electrons taken as a bigger atom",
          body: "Across a period more electrons means a SMALLER atom, because the stronger nucleus pulls the shells in. Only more shells make an atom bigger.",
        },
        {
          title: "Increasing order when decreasing is asked",
          body: "Read the word: \"decreasing order\" starts with the largest atom. Write the elements with > signs so the direction is clear.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktspc-metallic",
      name: "Metallic character, and finding period and group",
      intuition:
        "A metal atom is one that gives away its outer electrons easily. A big atom holds its outer electrons loosely, far from the nucleus, so it lets them go and behaves as a strong metal.",
      definition:
        "- **Metallic (electropositive) character:** how easily an atom **loses** electrons.\n" +
        "- **Across a period** it **decreases**: the nucleus holds the electrons more tightly. Metals sit on the left, non-metals on the right.\n" +
        "- **Down a group** it **increases**: the outer electrons are farther from the nucleus.\n" +
        "- **Non-metallic character** (how easily an atom gains electrons) runs the other way.\n" +
        "- **Period and group from atomic number:** write the configuration. The number of shells is the period; 1 or 2 outer electrons give group 1 or 2, and 3 to 8 outer electrons give group 10 more than that number (7 gives group 17).",
      table: {
        columns: ["Property", "Across a period (left to right)", "Down a group"],
        rows: [
          { cells: ["Atomic size", "Decreases", "Increases"] },
          { cells: ["Metallic (electropositive) character", "Decreases", "Increases"], pyqExampleId: "66d369fe-aa91-40b8-9f8a-dde18288b104", noteAmber: "Board 2023 asked: the more electropositive element and the smallest atom in a part of the table" },
          { cells: ["Non-metallic character", "Increases", "Decreases"] },
          { cells: ["Valence electrons", "Increase from 1 to 8", "Stay the same"] },
        ],
      },
      practiceSet: [
        { prompt: "Which is more metallic, magnesium or aluminium?", answer: "Magnesium (it is to the left in period 3)" },
        { prompt: "Give the period and group of the element with atomic number 17.", answer: "Configuration 2, 8, 7: period 3, group 17 (chlorine)" },
        { prompt: "Which is the most non-metallic element of period 2?", answer: "Fluorine" },
      ],
      pyqExampleId: "66d369fe-aa91-40b8-9f8a-dde18288b104",
      traps: [
        {
          title: "Electropositive taken as gaining electrons",
          body: "Electropositive means ready to LOSE electrons and form a positive ion. That is metallic character, strongest at the left of a period.",
        },
        {
          title: "Group equal to the outer electrons in the p-block",
          body: "An element with 5 outer electrons is in group 15, not group 5. For 3 to 8 outer electrons add 10 to get the group.",
        },
        {
          title: "A reason left out",
          body: "\"Why?\" carries a mark of its own. Name the trend and its cause: for example, size falls across a period because the nuclear charge rises.",
        },
      ],
    },
  ],
};
