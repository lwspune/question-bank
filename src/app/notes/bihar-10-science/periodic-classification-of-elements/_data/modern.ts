import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_PC_MODERN_NOTE: SubtopicNote = {
  subtopicName: "The Modern Periodic Table",
  title: "The Modern Periodic Table",
  oneLineDefinition:
    "The modern table arranges elements by increasing atomic number in 7 periods and 18 groups; the number of shells gives the period and the number of outer electrons fixes the group.",
  whyItMatters:
    "9 questions. Seven are MCQs: the atomic number of sodium (2024), the group of magnesium (2025), how many periods there are (2025 and 2026), the group of carbon, a group 18 element and the outer electrons of helium (all 2026). Two are short written answers: short and long periods (2025) and the modern periodic law (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btspc-modern-law",
      name: "Modern periodic law and the shape of the table",
      intuition:
        "Moseley showed that the atomic number, not the mass, is an element's true identity card. Sort by it and Mendeleev's misfits fall into place, isotopes included.",
      definition:
        "- **Modern periodic law** (Henry Moseley, 1913): the properties of elements are a periodic function of their **atomic numbers**.\n" +
        "- The table has **7 periods** (horizontal rows) and **18 groups** (vertical columns).\n" +
        "- **Short periods:** periods 1, 2 and 3. **Long periods:** periods 4, 5, 6 and 7. See the table for how many elements each holds.\n" +
        "- Isotopes have the same atomic number, so they share one place without any problem.\n" +
        "- A \"short and long periods\" answer names the periods of each kind and gives their element counts.",
      table: {
        columns: ["Period", "Number of elements", "Kind"],
        rows: [
          { cells: ["1", "2", "Shortest period"] },
          { cells: ["2 and 3", "8 each", "Short periods"] },
          { cells: ["4 and 5", "18 each", "Long periods"] },
          { cells: ["6 and 7", "32 each", "Longest periods"] },
        ],
      },
      practiceSet: [
        { prompt: "Who gave the modern periodic law?", answer: "Henry Moseley" },
        { prompt: "How many groups does the modern periodic table have?", answer: "18" },
        { prompt: "Why do the isotopes of chlorine need no separate places in the modern table?", answer: "They have the same atomic number" },
      ],
      pyqExampleId: "d32e83a1-9c21-443e-b079-cf0074a3b039",
      traps: [
        {
          title: "Periods and groups swapped",
          body: "PERIODS are the horizontal ROWS (seven of them). GROUPS are the vertical COLUMNS (eighteen).",
        },
        {
          title: "Atomic mass in the modern law",
          body: "The modern law is built on ATOMIC NUMBER. Writing atomic mass gives Mendeleev's law and loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btspc-families",
      name: "Groups and their families",
      intuition:
        "Elements in one group are like members of one family: same number of outer electrons, so they behave alike.",
      definition:
        "- **Group 1:** the alkali metals (lithium, sodium, potassium), one outer electron. Hydrogen is also placed at the top of group 1.\n" +
        "- **Group 2:** the alkaline earth metals (beryllium, magnesium, calcium), two outer electrons.\n" +
        "- **Group 17:** the halogens (fluorine, chlorine, bromine, iodine), seven outer electrons.\n" +
        "- **Group 18:** the noble gases (helium, neon, argon), with a full outer shell; they hardly react.\n" +
        "- Elements of a group have the **same number of valence electrons** and similar properties.",
      table: {
        columns: ["Group", "Family", "Members"],
        rows: [
          { cells: ["1", "Alkali metals", "Li, Na, K"] },
          { cells: ["2", "Alkaline earth metals", "Be, Mg, Ca"] },
          { cells: ["17", "Halogens", "F, Cl, Br, I"] },
          { cells: ["18", "Noble gases", "He, Ne, Ar"] },
        ],
      },
      practiceSet: [
        { prompt: "To which group does calcium belong?", answer: "Group 2, the alkaline earth metals" },
        { prompt: "Name the family of elements in group 17.", answer: "Halogens" },
        { prompt: "Why do noble gases hardly take part in reactions?", answer: "Their outer shell is already full" },
      ],
      pyqExampleId: "8ec87606-fd22-4830-b91b-cedf6d99908f",
      traps: [
        {
          title: "Chlorine with the noble gases",
          body: "Chlorine has seven outer electrons, so it is a halogen. The noble gases begin with helium, whose shell is full.",
        },
        {
          title: "Gold as a noble gas",
          body: "Gold is sometimes called a noble METAL, but it is not a noble GAS. It sits in the middle of the table, far from the noble gases.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btspc-address",
      name: "Reading the period and group from the electrons",
      intuition:
        "An atom's electron arrangement works like a postal address: the number of shells is the street, and the electrons in the last shell give the house number.",
      definition:
        "- **Atomic number** = number of protons = number of electrons in a neutral atom.\n" +
        "- Shells fill as K (up to 2), L (up to 8), M (up to 8 for the first 20 elements).\n" +
        "- **Period** = number of shells that hold electrons.\n" +
        "- **Group:** 1 or 2 outer electrons give group 1 or 2; 3 to 8 outer electrons give group 10 + that number (5 gives 15, 7 gives 17). Helium, with 2 in its only shell, is the exception: it is in group 18.",
      formula: {
        label: "Group for 3 or more outer electrons",
        latex: "\\text{group} = 10 + \\text{number of outer electrons}",
      },
      authoredExample: {
        prompt: "Potassium has atomic number 19. Write its electronic configuration and find its period and group.",
        steps: [
          "Fill the shells: K takes 2, L takes 8, M takes 8, and 1 is left for the N shell.",
          "Configuration: 2, 8, 8, 1. Check: 2 + 8 + 8 + 1 = 19.",
          "Four shells hold electrons, so it is in period 4.",
          "It has 1 outer electron, so it is in group 1.",
        ],
        answer: "2, 8, 8, 1; period 4, group 1",
      },
      selfCheckExample: {
        prompt: "Fluorine has atomic number 9. Find its period and group.",
        steps: [
          "Configuration: 2, 7.",
          "Two shells, so period 2.",
          "7 outer electrons, so group 10 + 7 = 17.",
        ],
        answer: "Period 2, group 17",
      },
      practiceSet: [
        { prompt: "An element has the configuration 2, 8, 5. What is its atomic number and group?", answer: "Atomic number 15, group 15 (phosphorus)" },
        { prompt: "How many electrons does the outer shell of neon (atomic number 10) hold?", answer: "8 (configuration 2, 8)" },
        { prompt: "Calcium is 2, 8, 8, 2. In which period is it?", answer: "Period 4 (four shells)" },
      ],
      pyqExampleId: "b4e99e2b-292b-47a3-81c7-98445262ec93",
      traps: [
        {
          title: "Group equal to the outer electrons",
          body: "For 3 to 8 outer electrons, add 10: seven outer electrons put an element in group 17, not group 7.",
        },
        {
          title: "Period from the outer electrons",
          body: "The PERIOD is the number of SHELLS. The outer electrons decide the GROUP.",
        },
      ],
    },
  ],
};
