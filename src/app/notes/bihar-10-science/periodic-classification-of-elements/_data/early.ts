import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_PC_EARLY_NOTE: SubtopicNote = {
  subtopicName: "Early Attempts at Classification",
  title: "Early Attempts at Classification",
  oneLineDefinition:
    "Before the modern table, chemists sorted elements by atomic mass: Döbereiner grouped them in threes (triads) and Newlands found that every eighth element was like the first (law of octaves); both worked for only a few elements.",
  whyItMatters:
    "2 questions, both MCQs: who gave the law of octaves (2025) and the atomic mass of boron (2026). Learn each early scientist with his rule, and the atomic masses of the first few elements.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btspc-triads",
      name: "Atomic mass and Döbereiner's triads",
      intuition:
        "The first chemists had only atomic masses to go on. Döbereiner noticed that in some groups of three similar elements, the middle one's mass sat right between the other two.",
      definition:
        "- Early classifications arranged elements by **atomic mass**, the mass of an atom in atomic mass units (u).\n" +
        "- Atomic masses to know: hydrogen 1, helium 4, lithium 7, **boron 11**, carbon 12, nitrogen 14, oxygen 16, sodium 23, potassium 39.\n" +
        "- **Döbereiner's triads** (1817): groups of three elements with similar properties. Arranged by increasing atomic mass, the **middle element's mass is about the average** of the other two.\n" +
        "- Examples: lithium, sodium, potassium; calcium, strontium, barium; chlorine, bromine, iodine.\n" +
        "- **Limit:** he could find only **three** such triads among the elements known then, so the idea did not cover most elements.",
      formula: {
        label: "Law of triads",
        latex: "\\text{mass of middle element} \\approx \\dfrac{\\text{mass of first} + \\text{mass of third}}{2}",
      },
      authoredExample: {
        prompt: "Lithium (7 u), sodium (23 u) and potassium (39 u) form a triad. Show that they obey the law of triads.",
        steps: [
          "Average of the first and third: \\(\\dfrac{7 + 39}{2} = \\dfrac{46}{2} = 23\\).",
          "The atomic mass of sodium, the middle element, is 23 u.",
          "The two match, so these three form a Döbereiner triad.",
        ],
        answer: "The mean of 7 and 39 is 23, the mass of sodium, so the triad holds",
      },
      selfCheckExample: {
        prompt: "Calcium (40 u), strontium (88 u) and barium (137 u) form a triad. Find the average of calcium and barium and compare it with strontium.",
        steps: [
          "\\(\\dfrac{40 + 137}{2} = \\dfrac{177}{2} = 88.5\\).",
          "Strontium is 88 u, very close to 88.5.",
        ],
        answer: "88.5, almost equal to the 88 u of strontium",
      },
      practiceSet: [
        { prompt: "Chlorine is 35.5 u and iodine is 127 u. Using the law of triads, what mass do you expect for bromine?", answer: "(35.5 + 127) ÷ 2 = 81.25 u (bromine is about 80 u)" },
        { prompt: "What is the atomic mass of oxygen?", answer: "16 u" },
        { prompt: "Why was Döbereiner's idea given up?", answer: "He could identify only three triads, so it could not classify most elements" },
      ],
      pyqExampleId: "fafeb39e-9100-4025-a663-7d454cc15e18",
      traps: [
        {
          title: "Atomic number and atomic mass mixed up",
          body: "Boron's ATOMIC NUMBER is 5, but its ATOMIC MASS is more than twice that. Read which one the question asks for.",
        },
        {
          title: "Triads in any three elements",
          body: "A triad must be three elements with SIMILAR properties, such as lithium, sodium and potassium. Three random elements do not make one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btspc-octaves",
      name: "Newlands' law of octaves",
      intuition:
        "In music the eighth note of a scale sounds like the first one. Newlands found the same pattern in elements: list them by atomic mass, and every eighth one behaves like the first.",
      definition:
        "- **John Newlands** (1866) arranged the elements known then in order of **increasing atomic mass**.\n" +
        "- **Law of octaves:** every **eighth element** has properties similar to the **first**, like the eighth note of a musical scale. Counting from lithium, the eighth element is sodium, and it behaves like lithium.\n" +
        "- **Limits:** it worked only up to **calcium**; he assumed only **56** elements existed and no new ones would be found; to fit his pattern he put two elements in one slot (cobalt and nickel) and placed some unlike elements together.\n" +
        "- So the law of octaves suited only the lighter elements.",
      table: {
        columns: ["Scientist", "Idea", "Main weakness"],
        rows: [
          { cells: ["Döbereiner", "Triads of similar elements", "Only three triads found"] },
          { cells: ["Newlands", "Law of octaves", "Worked only up to calcium"] },
          { cells: ["Mendeleev", "Periodic law based on atomic mass", "No fixed place for hydrogen or isotopes"] },
        ],
      },
      practiceSet: [
        { prompt: "Up to which element did Newlands' law of octaves work?", answer: "Calcium" },
        { prompt: "How many elements did Newlands think existed in nature?", answer: "56" },
        { prompt: "On what property did Newlands arrange the elements?", answer: "Increasing atomic mass" },
      ],
      pyqExampleId: "bb8c3eba-b224-44f1-9f3e-5e55b5c6f8b8",
      traps: [
        {
          title: "Octaves given to Mendeleev",
          body: "The law of OCTAVES is Newlands'. Döbereiner gave TRIADS and Mendeleev gave the periodic table based on atomic mass.",
        },
        {
          title: "Every seventh element",
          body: "Counting the starting element, it is the EIGHTH element that repeats the properties, as the eighth note does in music.",
        },
      ],
    },
  ],
};
