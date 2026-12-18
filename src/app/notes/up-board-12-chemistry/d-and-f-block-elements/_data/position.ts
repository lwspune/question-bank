import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_DF_POSITION_NOTE: SubtopicNote = {
  subtopicName: "Position in the Periodic Table",
  title: "Where the d-Block and f-Block Sit in the Periodic Table",
  oneLineDefinition:
    "The d-block in the middle of the table and the f-block in the separate panel below it, the subshell that receives the last electron in each, and how to tell the block of an element from its configuration.",
  whyItMatters:
    "3 questions. The 2024 paper asked what d-block and f-block elements are, and set a one-mark MCQ on the block that iron belongs to. The 2026 paper set an MCQ asking which of copper, chromium, iron and sodium is not a transition metal.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcdf-blocks",
      name: "d-block and f-block elements",
      intuition:
        "Think of the periodic table as filling seats. In the d-block the new electron does not sit in the outermost shell but one shell further in, in the d orbitals. In the f-block it goes two shells in, into the f orbitals. That is why the two blocks are called transition and inner transition elements.",
      definition:
        "- **d-block elements:** the elements in which the last electron enters the d orbitals of the penultimate shell, \\((n-1)d\\). They fill the large middle part of the table, groups 3 to 12, between the s-block and the p-block, in four rows: the 3d, 4d, 5d and 6d series. They are also called **transition elements**.\n" +
        "- **f-block elements:** the elements in which the last electron enters the f orbitals of the anti-penultimate shell, \\((n-2)f\\). They are the **lanthanoids** (4f, cerium 58 to lutetium 71) and the **actinoids** (5f, thorium 90 to lawrencium 103), printed in a separate panel at the foot of the table. They are also called **inner transition elements**.\n" +
        "- A full answer to \"what are d-block and f-block elements\" gives, for each block, the orbital being filled, the place in the table, one example and the other name.",
      table: {
        columns: ["Block", "Orbital receiving the last electron", "Place in the table", "Other name"],
        rows: [
          {
            cells: ["d-block", "(n−1)d", "Groups 3 to 12, the middle of the table", "Transition elements"],
            noteAmber: "Board 2024 asked what d-block and f-block elements are, as one short answer.",
            pyqExampleId: "41300376-7859-48b3-a6e1-dbb1edbabc39",
          },
          { cells: ["f-block: lanthanoids", "4f, that is (n−2)f with n = 6", "Separate row below the table, after lanthanum", "Inner transition elements"] },
          { cells: ["f-block: actinoids", "5f, that is (n−2)f with n = 7", "Separate row below the table, after actinium", "Inner transition elements"] },
        ],
        caption: "Lanthanum (57) and actinium (89) head the 5d and 6d series; they are studied with the f-block because their chemistry is so close to it.",
      },
      selfCheckExample: {
        prompt: "Where in the periodic table are the actinoids placed, and which orbitals are filled along them?",
        steps: [
          "The actinoids come after actinium, from thorium (90) to lawrencium (103).",
          "They are printed in a separate row at the foot of the table, and their 5f orbitals are filled.",
        ],
        answer: "In the separate panel below the table; the 5f orbitals are filled",
      },
      practiceSet: [
        { prompt: "Which groups of the periodic table form the d-block?", answer: "Groups 3 to 12" },
        { prompt: "Write the four series of the d-block.", answer: "The 3d, 4d, 5d and 6d series" },
        { prompt: "Why are the f-block elements called inner transition elements?", answer: "Their last electron enters the (n−2)f orbitals, a shell further inside than the d orbitals of the transition elements" },
      ],
      pyqExampleId: "41300376-7859-48b3-a6e1-dbb1edbabc39",
      traps: [
        {
          title: "Writing (n−1)f for the f-block",
          body: "The f orbitals being filled lie two shells inside the outermost one: \\((n-2)f\\). The \\((n-1)\\) shell is the d shell of the transition elements.",
        },
        {
          title: "Defining one block only",
          body: "\"What are d-block and f-block elements\" has two halves. Each half needs the orbital filled and where the block sits; an answer that defines only the d-block gets half the marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcdf-whichblock",
      name: "Finding the block of an element",
      intuition:
        "The block of an element is named after the orbital that takes its last electron when the atom is built up in the usual filling order. Write the configuration, look at the last orbital being filled, and the block follows.",
      definition:
        "- Write the configuration in filling order (1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, ...).\n" +
        "- The orbital that receives the last electron names the block: s, p, d or f.\n" +
        "- **Every transition metal is a d-block element, but not every d-block element is a transition metal.** Zinc, cadmium and mercury are in the d-block but have a full d subshell in the atom and in their ions.\n" +
        "- Alkali and alkaline earth metals such as sodium, potassium and calcium are s-block metals: they have no d electrons at all.",
      formula: {
        label: "The rule for the block",
        latex: "\\text{block} = \\text{type of orbital that receives the last electron}",
      },
      authoredExample: {
        prompt: "Find the block of potassium (Z = 19), manganese (Z = 25) and gallium (Z = 31).",
        steps: [
          "Potassium: \\([\\text{Ar}]4s^1\\). The last electron enters 4s, so it is an s-block element.",
          "Manganese: \\([\\text{Ar}]3d^54s^2\\). After 4s fills, the last five electrons enter 3d, so it is a d-block element.",
          "Gallium: \\([\\text{Ar}]3d^{10}4s^24p^1\\). The last electron enters 4p, so it is a p-block element.",
        ],
        answer: "Potassium: s-block; manganese: d-block; gallium: p-block",
      },
      selfCheckExample: {
        prompt: "Nickel (Z = 28) is [Ar]3d⁸4s². Which block is it in, and is it a transition metal?",
        steps: [
          "The last electrons fill the 3d orbitals, so nickel is in the d-block.",
          "Its 3d subshell holds 8 of a possible 10 electrons: it is incompletely filled.",
        ],
        answer: "d-block; yes, it is a transition metal",
      },
      practiceSet: [
        { prompt: "To which block does calcium (Z = 20) belong?", answer: "The s-block (its last electron enters 4s)" },
        { prompt: "Cerium has atomic number 58. To which block does it belong?", answer: "The f-block (it is the first lanthanoid)" },
        { prompt: "Zinc (Z = 30) is in the d-block. Is it a transition metal?", answer: "No: its 3d subshell is full in the atom and in Zn²⁺" },
      ],
      pyqExampleId: "50fa6210-0299-442c-a95f-f1d769cb58b4",
      traps: [
        {
          title: "Using the outermost shell to name the block",
          body: "In a transition metal the outermost electrons are in ns, but the last electron to be filled goes into \\((n-1)d\\). The block follows the last electron filled, so manganese is d-block, not s-block.",
        },
        {
          title: "Treating d-block and transition metal as the same",
          body: "In an MCQ asking which metal is not a transition metal, an s-block metal is the plain answer; if all the choices are d-block, look for zinc, cadmium or mercury.",
        },
      ],
    },
  ],
};
