import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_PC_EARLY_NOTE: SubtopicNote = {
  subtopicName: "Early Attempts at Classification",
  title: "Early Attempts: Newlands' Law of Octaves",
  oneLineDefinition:
    "Before the modern table, chemists grouped elements by atomic mass: Döbereiner made groups of three, Newlands saw every eighth element repeat the first, and Mendeleev built a full table, each a step towards the modern periodic table.",
  whyItMatters:
    "1 question: the 2023 paper asked you to explain Newlands' law of octaves. Learn what the law says, the music link, one pair of alike elements and where the law broke down.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtspc-octaves",
      name: "Newlands' law of octaves",
      intuition:
        "On a harmonium, count eight keys from Sa and you reach Sa again, a note that sounds like the first. Newlands lined up the elements by mass and found the same thing: count eight and the properties come round again.",
      definition:
        "- **John Newlands** (1866) arranged the elements known to him in order of **increasing atomic mass**.\n" +
        "- He found that **every eighth element had properties like the first**, just as the eighth note of a musical scale is like the first. He called this the **law of octaves**.\n" +
        "- **Example:** counting from lithium, the eighth element is sodium, and lithium and sodium are alike (both soft, reactive metals).\n" +
        "- **Where it failed:** it held only **up to calcium**. Beyond calcium every eighth element did not match the first.\n" +
        "- He thought only about 56 elements existed and left **no room for new ones**. To keep his pattern he sometimes put **two elements in one place** and placed **unlike elements together** (cobalt and nickel beside fluorine, chlorine and bromine).",
      table: {
        columns: ["Scientist", "How he grouped elements", "Where it fell short"],
        rows: [
          { cells: ["Döbereiner", "Triads: three alike elements, the middle mass about the average of the other two", "Only a few triads could be found"] },
          { cells: ["Newlands", "Octaves: every eighth element by atomic mass is like the first", "Worked only up to calcium; unlike elements put together"] },
          { cells: ["Mendeleev", "A table by increasing atomic mass, with gaps left for undiscovered elements", "No fixed place for hydrogen or for isotopes"] },
        ],
      },
      practiceSet: [
        { prompt: "In what order did Newlands arrange the elements?", answer: "In order of increasing atomic mass" },
        { prompt: "Up to which element did the law of octaves hold good?", answer: "Calcium" },
        { prompt: "Name two elements that Newlands placed in one slot.", answer: "Cobalt and nickel" },
      ],
      pyqExampleId: "90884487-3000-45f9-8c4e-8d30fb8f2a65",
      traps: [
        {
          title: "Atomic number for Newlands",
          body: "Newlands, Döbereiner and Mendeleev all used atomic MASS. Arranging by atomic number came later, with the modern periodic law.",
        },
        {
          title: "Every seventh element",
          body: "The law says the EIGHTH element is like the first, counting the first one as number one. Count lithium as the first; sodium is then the eighth.",
        },
        {
          title: "No limitation given",
          body: "\"Explain\" a law for more than one mark wants its limits too: it worked only up to calcium and it forced unlike elements together.",
        },
      ],
    },
  ],
};
