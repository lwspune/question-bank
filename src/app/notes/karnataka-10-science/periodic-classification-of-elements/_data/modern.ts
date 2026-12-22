import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_PC_MODERN_NOTE: SubtopicNote = {
  subtopicName: "The Modern Periodic Table",
  title: "The Modern Periodic Table: Periods, Groups and Valency",
  oneLineDefinition:
    "The modern periodic table arranges elements by increasing atomic number in 7 horizontal periods and 18 vertical groups; an element's shells give its period, and its valence electrons give its group and valency.",
  whyItMatters:
    "2 questions, both short: a 2023 MCQ on which of three elements, given by atomic number, have zero valency, and a 2024 question asking what periods and groups are.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktspc-layout",
      name: "Modern periodic law, periods and groups",
      intuition:
        "The table works like seats in a cinema hall. The row (period) tells how many shells an atom has; the column (group) tells how many electrons sit in its outermost shell, and that decides how it behaves.",
      definition:
        "- **Modern periodic law** (Henry Moseley): the properties of elements are a **periodic function of their atomic number**.\n" +
        "- **Periods:** the **7 horizontal rows**. All elements of one period have the **same number of shells**, and the period number equals that number.\n" +
        "- **Groups:** the **18 vertical columns**. All elements of one group have the **same number of valence electrons**, so they behave alike.\n" +
        "- Along a period the atomic number rises by one at each step, and one more electron enters the same outer shell.\n" +
        "- The first period has 2 elements, the second and third have 8 each, and the fourth has 18.",
      table: {
        columns: ["Part of the table", "Runs", "How many", "What its members share"],
        rows: [
          { cells: ["Period", "Across (horizontal row)", "7", "The same number of shells"], pyqExampleId: "c5066da3-78a4-44e2-88f7-360f2287e7ab", noteAmber: "Board 2024 asked: what periods and groups are" },
          { cells: ["Group", "Down (vertical column)", "18", "The same number of valence electrons"] },
        ],
      },
      practiceSet: [
        { prompt: "On what does the modern periodic law base the arrangement of elements?", answer: "Atomic number" },
        { prompt: "How many elements are there in the second period?", answer: "Eight" },
        { prompt: "What do lithium, sodium and potassium share that puts them in one group?", answer: "One valence electron each" },
      ],
      pyqExampleId: "c5066da3-78a4-44e2-88f7-360f2287e7ab",
      traps: [
        {
          title: "Rows and columns swapped",
          body: "Periods are the horizontal rows (7); groups are the vertical columns (18). Write the number with each.",
        },
        {
          title: "Period read from the outer electrons",
          body: "Count the shells to get the period. The electrons in the outermost shell point to the group instead.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktspc-valency",
      name: "Valency from the electronic configuration",
      intuition:
        "An atom wants a full outer shell. It either gives away a few electrons or takes in a few, whichever is fewer. That small number is its valency. An atom that is already full wants nothing, so its valency is zero.",
      definition:
        "- Write the **electronic configuration**: shells K, L, M take up to 2, 8 and 8 electrons for the first 20 elements.\n" +
        "- If the outer shell has **1 to 4** electrons, the valency is **that number**.\n" +
        "- If it has **5 to 7**, the valency is **8 minus that number**.\n" +
        "- A **full** outer shell (2 in helium, 8 in the others) gives valency **0**: these are the **noble gases** of group 18.",
      formula: {
        label: "Valency",
        latex: "\\text{valency} = \\begin{cases} v & v \\le 4 \\\\ 8 - v & v \\ge 5 \\end{cases}",
        symbols: [
          { symbol: "\\(v\\)", meaning: "number of electrons in the outermost shell" },
        ],
      },
      authoredExample: {
        prompt: "Find the valency of the elements with atomic numbers 13, 15 and 18.",
        steps: [
          "13: configuration 2, 8, 3. Three outer electrons, so valency 3 (aluminium).",
          "15: configuration 2, 8, 5. Five outer electrons, so valency \\(8 - 5 = 3\\) (phosphorus).",
          "18: configuration 2, 8, 8. The outer shell is full, so valency 0 (argon).",
        ],
        answer: "Valency 3, 3 and 0",
      },
      selfCheckExample: {
        prompt: "An element has atomic number 9. What is its valency?",
        steps: [
          "Configuration: 2, 7.",
          "Seven outer electrons, so valency \\(8 - 7 = 1\\).",
        ],
        answer: "1 (it is fluorine)",
      },
      practiceSet: [
        { prompt: "What is the valency of the element with atomic number 12?", answer: "2 (configuration 2, 8, 2: magnesium)" },
        { prompt: "Why is the valency of argon zero?", answer: "Its outer shell is full with 8 electrons" },
        { prompt: "What is the valency of the element with configuration 2, 8, 6?", answer: "\\(8 - 6 = 2\\) (sulphur)" },
      ],
      pyqExampleId: "34f317b5-440b-4989-94b4-c3a64132aa2c",
      traps: [
        {
          title: "Helium counted as needing six",
          body: "Helium has only one shell, which is full with 2 electrons. Its valency is 0, like the other noble gases.",
        },
        {
          title: "Valency written as the outer electrons for 5 to 7",
          body: "Chlorine has 7 outer electrons but needs only 1 more, so its valency is 1, not 7.",
        },
      ],
    },
  ],
};
