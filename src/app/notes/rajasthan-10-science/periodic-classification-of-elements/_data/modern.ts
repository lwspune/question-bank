import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_PC_MODERN_NOTE: SubtopicNote = {
  subtopicName: "The Modern Periodic Table",
  title: "The Modern Periodic Law, Periods and Shells",
  oneLineDefinition:
    "The modern periodic table arranges elements by increasing atomic number in 18 groups and 7 periods; the number of shells an atom fills decides its period, and the electrons each shell can hold decide how many elements a period has.",
  whyItMatters:
    "4 questions, all one-mark items: the modern periodic law (2023), the number of elements in the third period (2023), the electrons in the M shell of phosphorus (2025) and the atomic number of hydrogen (2026). Write the law word for word and practise shell-by-shell electron counts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtspc-atomicno",
      name: "Atomic number and the modern periodic law",
      intuition:
        "Atomic mass was like sorting students by weight: mostly fine, but a few end up in odd places. Atomic number is like a roll number, one fixed whole number for each element, so every element gets exactly one place.",
      definition:
        "- The **atomic number (Z)** of an element is the **number of protons** in its nucleus. In a neutral atom it also equals the number of electrons.\n" +
        "- In **1913, Henry Moseley** showed that atomic number is a more basic property of an element than its atomic mass.\n" +
        "- **Modern periodic law:** the properties of elements are a **periodic function of their atomic numbers**.\n" +
        "- The modern table lists elements in order of **increasing atomic number**. It has **18 vertical columns (groups)** and **7 horizontal rows (periods)**.\n" +
        "- Because isotopes of an element have the same atomic number, they share **one place** in the table.",
      table: {
        columns: ["Element", "Protons", "Atomic number"],
        rows: [
          { cells: ["Hydrogen", "1", "1"] },
          { cells: ["Carbon", "6", "6"] },
          { cells: ["Neon", "10", "10"] },
          { cells: ["Sodium", "11", "11"] },
          { cells: ["Calcium", "20", "20"] },
        ],
      },
      practiceSet: [
        { prompt: "Who showed that atomic number is more basic than atomic mass?", answer: "Henry Moseley (1913)" },
        { prompt: "How many groups and how many periods does the modern periodic table have?", answer: "18 groups and 7 periods" },
        { prompt: "What does the atomic number of an element count?", answer: "The number of protons in the nucleus of its atom" },
      ],
      pyqExampleId: "d012e089-5aed-482f-971a-f6c0adf06c0e",
      traps: [
        {
          title: "Mass in the modern law",
          body: "Mendeleev's law used atomic MASS. The modern periodic law uses atomic NUMBER. Writing \"atomic mass\" in the modern law loses the mark.",
        },
        {
          title: "Groups and periods swapped",
          body: "Groups are the 18 vertical columns; periods are the 7 horizontal rows.",
        },
        {
          title: "Neutrons counted in the atomic number",
          body: "The atomic number counts protons only. Protons plus neutrons give the mass number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtspc-shells",
      name: "Shells, periods and electrons in each shell",
      intuition:
        "Shells are like the floors of a hostel, each with a fixed number of beds. The first floor (K) has 2 beds, the second (L) 8, and so on. An atom fills the lower floor before moving up, and the number of floors in use tells you its period.",
      definition:
        "- Electrons fill the shells **K, L, M, N** in order, the inner shell first.\n" +
        "- The most electrons a shell can hold is **2n²**, where n is the shell number: K (n = 1) holds 2, L (n = 2) holds 8, M (n = 3) holds 18. In elements up to calcium, the outermost shell holds at most 8.\n" +
        "- **Period number = number of shells** in use. Elements of one period have the same number of shells.\n" +
        "- **Elements in a period:** the first period has **2** (hydrogen and helium); the second and third have **8** each. The **third period** runs from sodium to argon.\n" +
        "- Elements in one **group** have the same number of **outer-shell (valence) electrons**.",
      formula: {
        label: "Most electrons a shell can hold",
        latex: "\\text{maximum electrons} = 2n^2",
        symbols: [
          { symbol: "\\(n\\)", meaning: "the shell number: 1 for K, 2 for L, 3 for M, 4 for N" },
        ],
      },
      authoredExample: {
        prompt: "Magnesium has atomic number 12. Write its electronic configuration, and find how many electrons are in its M shell and in which period it lies.",
        steps: [
          "K shell takes 2 electrons; 12 − 2 = 10 are left.",
          "L shell takes 8; 10 − 8 = 2 go into the M shell.",
          "Configuration 2, 8, 2. Three shells are in use, so the period is 3.",
        ],
        answer: "2, 8, 2; the M shell has 2 electrons; magnesium is in the third period",
      },
      selfCheckExample: {
        prompt: "An atom has the electronic configuration 2, 8, 4. Find its atomic number and name the element.",
        steps: [
          "Add the electrons: 2 + 8 + 4 = 14.",
          "A neutral atom has as many protons as electrons, so Z = 14.",
        ],
        answer: "Atomic number 14: silicon",
      },
      practiceSet: [
        { prompt: "What is the most electrons the N shell (n = 4) can hold?", answer: "32" },
        { prompt: "How many elements are there in the first period?", answer: "2 (hydrogen and helium)" },
        { prompt: "Sulphur has atomic number 16. How many electrons are in its outermost shell?", answer: "6 (configuration 2, 8, 6)" },
      ],
      pyqExampleId: "98635ff5-455c-4bb6-9bec-889bfceea84d",
      traps: [
        {
          title: "M shell filled to 18 too early",
          body: "The M shell can hold 18, but in small atoms it is the outermost shell and takes at most 8. Sodium to argon fill the M shell from 1 to 8 electrons.",
        },
        {
          title: "Shells and electrons mixed up",
          body: "The period is the number of SHELLS, not the number of outer electrons. A 2, 8, 2 atom is in period 3, not period 2.",
        },
        {
          title: "The total read as the M shell",
          body: "When asked for the electrons in one shell, give that shell's number alone, not the total electrons of the atom.",
        },
      ],
    },
  ],
};
