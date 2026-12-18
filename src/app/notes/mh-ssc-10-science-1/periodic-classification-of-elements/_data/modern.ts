import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_PC_MODERN_NOTE: SubtopicNote = {
  subtopicName: "Modern Periodic Table",
  title: "The Modern Periodic Table: Law, Structure, Blocks and Families",
  oneLineDefinition:
    "The modern periodic table arranges elements in increasing order of atomic number in 7 periods and 18 groups, split into s, p, d and f blocks, with a zig-zag line separating metals from nonmetals.",
  whyItMatters:
    "25 questions, seventeen of them from board papers. The board asked the modern periodic law with the number of periods and groups (2016, 2023, 2025), the merits of the modern table (2018), the blocks in a fill-in paragraph (2024) and as an MCQ on where the nonmetals are (2024, 2026), the families (group 17 halogens in 2022, group 2 in 2025, same valency in a group in 2023), the atomic number, period and group from an electronic configuration (2023, 2025, 2026), and the metalloids and nonmetals of a period (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1pc-modernlaw",
      name: "Modern periodic law and the structure of the table",
      intuition:
        "Moseley showed that every element has its own whole-number atomic number, the count of protons. Line the elements up by that number and the old puzzles of Mendeleev's table mostly disappear.",
      definition:
        "- In **1913** the English scientist **Henry Moseley**, using an X-ray tube, showed that the **atomic number (Z)** equals the **positive charge on the nucleus**, the number of **protons**. Atomic number is a **more fundamental property** than atomic mass.\n" +
        "- **Modern periodic law:** properties of elements are a periodic function of their **atomic numbers**.\n" +
        "- The modern table, also called the **long form** of the periodic table, has **7 horizontal rows (periods 1 to 7)** and **18 vertical columns (groups 1 to 18)**.\n" +
        "- Two rows at the bottom are the **lanthanide series** and the **actinide series**. With them there are **118 boxes**, and all **118 elements** are now discovered.\n" +
        "- Elements beyond **uranium (atomic number 92)** are man-made, radioactive and short-lived.\n" +
        "- **Merits over Mendeleev's table:** cobalt and nickel fall in order of atomic number; isotopes have the same atomic number and so one place. The position of **hydrogen** is still not settled.",
      table: {
        columns: ["Feature", "Modern periodic table"],
        rows: [
          {
            cells: ["Basis", "Increasing atomic number"],
            pyqExampleId: "f5ef8267-c566-4645-a90d-32073510f619",
            noteAmber: "Board 2018 asked for the merits of the modern table over Mendeleev's.",
          },
          {
            cells: ["Periods", "7 horizontal rows; properties change slowly from one end to the other"],
            pyqExampleId: "bed8a158-552e-4c81-854b-14dd7e2ec645",
            noteAmber: "Board 2025 asked the law and the numbers of periods and groups; 2016 asked the number of periods.",
          },
          { cells: ["Groups", "18 vertical columns; elements show similarity and gradation in properties"] },
          { cells: ["Boxes", "118, including the lanthanide and actinide series"] },
          { cells: ["Lightest element", "Hydrogen, at the start of period 1"] },
        ],
      },
      selfCheckExample: {
        prompt: "How does the modern periodic table settle the place of the isotopes Cl-35 and Cl-37?",
        steps: [
          "The modern table is arranged by atomic number.",
          "Both isotopes of chlorine have atomic number 17.",
          "So both take the same box, number 17.",
        ],
        answer: "Both have atomic number 17, so they share one place",
      },
      practiceSet: [
        { prompt: "Who showed that the atomic number equals the number of protons in the nucleus, and when?", answer: "Henry Moseley, in 1913" },
        { prompt: "How many boxes does the modern periodic table have, including the two series?", answer: "118" },
        { prompt: "Which problem of Mendeleev's table remains even in the modern table?", answer: "The position of hydrogen" },
      ],
      pyqExampleId: "bed8a158-552e-4c81-854b-14dd7e2ec645",
      traps: [
        {
          title: "Swapping periods and groups",
          body: "Periods are the 7 horizontal rows; groups are the 18 vertical columns. Mendeleev's table also calls columns groups and rows periods.",
        },
        {
          title: "Saying the modern table fixed hydrogen",
          body: "Most of Mendeleev's drawbacks are removed, but the ambiguity about hydrogen's position remains in the modern table.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1pc-blocks",
      name: "Blocks and the zig-zag line",
      intuition:
        "Think of the table as four neighbourhoods. The metals live on the left and in the middle, the nonmetals on the top right, and a zig-zag border runs through the right-hand block with the metalloids sitting on it.",
      definition:
        "- **s-block:** groups **1 and 2** (metals, except hydrogen).\n" +
        "- **p-block:** groups **13 to 18**; it holds **metals, nonmetals and metalloids**.\n" +
        "- **d-block:** groups **3 to 12**; these are the **transition elements**, all metals.\n" +
        "- **f-block:** the **lanthanide and actinide series** at the bottom; all metals.\n" +
        "- A **zig-zag line** can be drawn in the **p-block**. **Metals** lie to its **left**, **nonmetals** to its **right**, and **metalloids** along its border.\n" +
        "- In period 3, sodium, magnesium and aluminium are metals, **silicon** is the metalloid, and phosphorus, sulphur and chlorine are nonmetals. In period 2 the metalloid is **boron**.",
      table: {
        columns: ["Block", "Groups", "Kind of elements"],
        rows: [
          { cells: ["s-block", "1 and 2", "Metals (except hydrogen)"] },
          {
            cells: ["p-block", "13 to 18", "Metals, nonmetals and metalloids"],
            pyqExampleId: "a1ba3365-4342-4ace-b8c2-5e8bb0114e77",
            noteAmber: "Board 2024 asked these blocks as a fill-in paragraph; 2024 and 2026 asked in which block nonmetals are found (p-block).",
          },
          { cells: ["d-block", "3 to 12", "Transition elements, all metals"] },
          { cells: ["f-block", "Lanthanide and actinide series", "All metals"] },
          {
            cells: ["Metalloids", "On the zig-zag line", "Boron in period 2, silicon in period 3"],
            pyqExampleId: "9a077617-55a5-471e-89c1-f4cd9f575698",
            noteAmber: "Board 2026 asked the metalloids of periods 2 and 3 and the nonmetals of period 3.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name the nonmetals of the third period and the metalloid between them and the metals.",
        steps: [
          "Period 3 is Na, Mg, Al, Si, P, S, Cl, Ar.",
          "Metals on the left: Na, Mg, Al. Metalloid on the zig-zag line: Si.",
          "Nonmetals on the right: P, S, Cl (argon is the noble gas).",
        ],
        answer: "Phosphorus, sulphur and chlorine; the metalloid is silicon",
      },
      practiceSet: [
        { prompt: "Which groups make up the d-block, and what are its elements called?", answer: "Groups 3 to 12; transition elements" },
        { prompt: "On which side of the zig-zag line are the metals?", answer: "The left side" },
        { prompt: "Which block is formed by the lanthanide and actinide series?", answer: "The f-block" },
      ],
      pyqExampleId: "a1ba3365-4342-4ace-b8c2-5e8bb0114e77",
      traps: [
        {
          title: "Nonmetals in the s-block",
          body: "Apart from hydrogen, the s-block holds only metals. Nonmetals are in the p-block, to the right of the zig-zag line.",
        },
        {
          title: "Calling the p-block all nonmetals",
          body: "The p-block contains metals (like aluminium), metalloids and nonmetals; the zig-zag line runs through it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1pc-families",
      name: "Families of elements and their valencies",
      intuition:
        "Elements in one column share the same number of outer electrons, so they behave like members of a family and combine in the same ratio.",
      definition:
        "- The number of **valence electrons** is the same for all elements of a group, so the elements of a group have the **same valency**.\n" +
        "- **Group 1, alkali metals** (Li, Na, K): **1** valence electron, valency **1**.\n" +
        "- **Group 2, alkaline earth metals** (Be, Mg, Ca): **2** valence electrons, valency **2**.\n" +
        "- **Group 17, halogens** (F, Cl): **7** valence electrons, needing one more for an octet, valency **1**. They are nonmetals with formula X₂.\n" +
        "- **Group 18, noble (inert) gases**: complete outer shell, valency **zero**.",
      table: {
        columns: ["Group", "Family", "Valence electrons", "Valency"],
        rows: [
          {
            cells: ["1", "Alkali metals", "1", "1"],
            pyqExampleId: "70f77735-a26a-4324-a0ca-70e391afe004",
            noteAmber: "Board 2022: Group 1 : alkali metals :: Group 17 : halogens.",
          },
          {
            cells: ["2", "Alkaline earth metals", "2", "2"],
            pyqExampleId: "d6554e89-14f0-4220-a8cd-a265ccac5697",
            noteAmber: "Board 2025 MCQ: valency 2 means group 2.",
          },
          { cells: ["17", "Halogens (nonmetals)", "7", "1"] },
          { cells: ["18", "Noble gases", "8 (helium 2)", "0"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do the elements of one group have the same valency?",
        steps: [
          "Valency is decided by the number of valence electrons.",
          "All the elements of a group have the same number of valence electrons.",
          "So they all have the same valency.",
        ],
        answer: "They have the same number of valence electrons, which decides valency",
      },
      practiceSet: [
        { prompt: "Name the family of nonmetals having valency one.", answer: "The halogens (group 17)" },
        { prompt: "Name the family of metals having valency two.", answer: "The alkaline earth metals (group 2)" },
        { prompt: "How many electrons are in the outermost shell of an alkali metal?", answer: "1" },
      ],
      pyqExampleId: "d6554e89-14f0-4220-a8cd-a265ccac5697",
      traps: [
        {
          title: "Valency of halogens as 7",
          body: "Halogens have 7 valence electrons but need only one more to complete the octet, so their valency is 1.",
        },
        {
          title: "Valency 2 means period 2",
          body: "Valency is decided by the outer electrons, which fix the GROUP. Valency 2 points to group 2, not period 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1pc-locate",
      name: "Finding atomic number, period and group from a configuration",
      intuition:
        "An electronic configuration is an address. Add the electrons for the atomic number, count the shells for the period, and read the last shell for the group.",
      definition:
        "- **Atomic number** = total number of electrons in the atom (add the numbers of the configuration).\n" +
        "- **Period** = number of shells occupied by electrons.\n" +
        "- **Group:** 1 or 2 valence electrons give **group 1 or 2**. In the p-block (3 to 8 valence electrons) the group is **10 more** than the number of valence electrons: 3 gives group 13, 7 gives group 17, 8 gives group 18.\n" +
        "- Shells fill in the order K, L, M with 2, 8 and then up to 8 electrons for the first 20 elements: aluminium (13) is 2, 8, 3.",
      formula: {
        label: "Reading a configuration",
        latex: "Z = \\text{sum of electrons}; \\quad \\text{period} = \\text{number of shells}",
      },
      authoredExample: {
        prompt: "An element has the electronic configuration 2, 8, 6. Find its atomic number, period and group, and name it.",
        steps: [
          "Atomic number \\(= 2 + 8 + 6 = 16\\).",
          "Three shells are occupied, so it is in period 3.",
          "It has 6 valence electrons, so it is in group \\(10 + 6 = 16\\).",
          "The element with atomic number 16 is sulphur.",
        ],
        answer: "Atomic number 16, period 3, group 16: sulphur",
      },
      selfCheckExample: {
        prompt: "An element has the electronic configuration 2, 8, 8, 2. Find its atomic number, period and group.",
        steps: [
          "Atomic number \\(= 2 + 8 + 8 + 2 = 20\\).",
          "Four shells, so period 4.",
          "Two valence electrons, so group 2. It is calcium.",
        ],
        answer: "20, period 4, group 2 (calcium)",
      },
      practiceSet: [
        { prompt: "Write the electronic configuration of chlorine (atomic number 17).", answer: "2, 8, 7" },
        { prompt: "An element is 2, 5. Give its period and group.", answer: "Period 2, group 15 (nitrogen)" },
        { prompt: "An element is 2, 8, 1. Name its group.", answer: "Group 1 (it is sodium)" },
      ],
      pyqExampleId: "6316eb93-1a86-46a8-a068-c35d01a22a28",
      traps: [
        {
          title: "Group 3 for three valence electrons",
          body: "An element with 3 valence electrons is in the p-block, group 13, not group 3. Group 3 is in the d-block.",
        },
        {
          title: "Period from the outer electrons",
          body: "The period is the NUMBER OF SHELLS, not the number of electrons in the last shell.",
        },
      ],
    },
  ],
};
