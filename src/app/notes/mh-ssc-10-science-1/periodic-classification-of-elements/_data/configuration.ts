import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_PC_CONFIGURATION_NOTE: SubtopicNote = {
  subtopicName: "Electronic Configuration, Position and Valency",
  title: "Shells, Periods, Relatives and Valency",
  oneLineDefinition:
    "The electronic configuration of an element fixes its place: the number of shells gives the period, the valence electrons give the group and the valency, and elements with the same outer electrons resemble each other.",
  whyItMatters:
    "15 questions, two of them from board papers: both in 2020, the atomic number, group and period of the element 2, 8, 2, and the reason why elements of one group have the same valency. The textbook items ask which period or group an element belongs to, which element it resembles, the group with valency zero, two elements of valency 4, and why the third period has only eight elements.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ss1pc-shells",
      name: "Shell capacity and the number of elements in a period",
      intuition:
        "Each new period starts a new shell. How many elements a period holds depends on how many electrons its outer shell takes before the next shell begins.",
      definition:
        "- The maximum number of electrons a shell can hold is \\(2n^2\\), where n is the shell number: K (n = 1) holds 2, L (n = 2) holds 8, M (n = 3) holds 18, N (n = 4) holds 32.\n" +
        "- Elements with the **same number of occupied shells** are in the **same period**. Period 2 (Li to Ne) has electrons in K and L; period 3 (Na to Ar) in K, L and M.\n" +
        "- Along a period, electrons fill the same shell from left to right; a **new shell** starts at the beginning of the next period.\n" +
        "- So the **first period has 2 elements** and the **second has 8**, by the capacity of the shells.\n" +
        "- The **third period also has only 8 elements**, though the M shell can hold 18, because of the **law of electron octet**: an outermost shell is complete with eight electrons.",
      formula: {
        label: "Electron capacity of a shell",
        latex: "\\text{Maximum electrons} = 2n^2",
        symbols: [{ symbol: "\\(n\\)", meaning: "shell number (K = 1, L = 2, M = 3, N = 4)" }],
      },
      authoredExample: {
        prompt: "Find the maximum number of electrons the N shell can hold.",
        steps: [
          "Given: for the N shell, \\(n = 4\\).",
          "Formula: maximum electrons \\(= 2n^2\\).",
          "Substitution: \\(2 \\times 4^2 = 2 \\times 16 = 32\\).",
        ],
        answer: "32 electrons",
      },
      selfCheckExample: {
        prompt: "How many elements are there in the first and second periods, and what decides these numbers?",
        steps: [
          "The K shell (n = 1) holds \\(2 \\times 1^2 = 2\\) electrons, so period 1 has 2 elements.",
          "The L shell (n = 2) holds \\(2 \\times 2^2 = 8\\) electrons, so period 2 has 8 elements.",
        ],
        answer: "2 and 8, decided by the electron capacity of the K and L shells",
      },
      practiceSet: [
        { prompt: "What are the values of n for the shells K, L and M?", answer: "1, 2 and 3" },
        { prompt: "Name the period whose elements have electrons in the shells K, L and M.", answer: "The third period" },
        { prompt: "Which of Li (3), Si (14), He (2), Na (11) belong to period 3?", answer: "Silicon and sodium (three shells each)" },
      ],
      pyqExampleId: "5c787d41-3772-46dd-a952-3c45918e11f4",
      traps: [
        {
          title: "Eighteen elements in period 3",
          body: "The M shell can hold 18 electrons, but the third period has only 8 elements because of the law of electron octet.",
        },
        {
          title: "Writing 2n instead of 2n squared",
          body: "The capacity is \\(2n^2\\): the M shell holds 18, not 6.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1pc-relatives",
      name: "Same outer electrons, same group: finding an element's relatives",
      intuition:
        "Two elements with the same number of outer electrons sit in the same column and behave alike, even if one of them has more shells.",
      definition:
        "- The electronic configuration of the **outermost shell** is characteristic of a group: all elements of a group have the same number of valence electrons.\n" +
        "- Going down a group, **one shell is added** at a time; the outer electrons stay the same.\n" +
        "- Elements in the same group show **similarity and gradation** in their properties.\n" +
        "- To find which element resembles a given one, write all the configurations and pick the one with the **same number of valence electrons**.\n" +
        "- From a compound's formula: in XCl, X has valency 1, so it is in group 1 with sodium; in MCl₂, M has valency 2, so it is in group 2.",
      table: {
        columns: ["Given element", "Outer electrons", "Group", "Relative"],
        rows: [
          {
            cells: ["2, 8, 2 (atomic number 12, period 3)", "2", "2", "Beryllium, 2, 2"],
            pyqExampleId: "16d57ed5-3cba-48a7-ac7a-3eafc5184242",
            noteAmber: "Board 2020 asked the atomic number, group and period of the element 2, 8, 2.",
          },
          { cells: ["X in XCl, a high-melting solid", "1", "1", "Sodium, 2, 8, 1"] },
          { cells: ["Calcium, 2, 8, 8, 2", "2", "2", "Beryllium, 2, 2"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which of N (7), Be (4), Ar (18) and Cl (17) resembles fluorine (9)?",
        steps: [
          "Fluorine is 2, 7: seven valence electrons.",
          "N is 2, 5; Be is 2, 2; Ar is 2, 8, 8; Cl is 2, 8, 7.",
          "Only chlorine has seven valence electrons, so it is in the same group.",
        ],
        answer: "Chlorine",
      },
      practiceSet: [
        { prompt: "Which of H (1), N (7), Ca (20), S (16), Be (4), Ar (18) belong to group 2?", answer: "Calcium (2, 8, 8, 2) and beryllium (2, 2)" },
        { prompt: "What changes and what stays the same as we go down a group?", answer: "One shell is added each time; the number of valence electrons stays the same" },
        { prompt: "The chloride of an element is YCl₂. In which group is Y?", answer: "Group 2" },
      ],
      pyqExampleId: "16d57ed5-3cba-48a7-ac7a-3eafc5184242",
      traps: [
        {
          title: "Matching by the number of shells",
          body: "Elements with the same number of shells are in the same PERIOD and differ in properties. Relatives share the number of OUTER electrons.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1pc-valency",
      name: "Valency from valence electrons",
      intuition:
        "An atom combines so as to reach a full outer shell. One with few outer electrons gives them away; one that is nearly full takes a few in; a full one combines with nothing.",
      definition:
        "- The **valency** of an element is determined by the number of **valence electrons** (electrons in the outermost shell).\n" +
        "- With 1, 2, 3 or 4 valence electrons, the valency equals that number.\n" +
        "- With 5, 6 or 7 valence electrons, the valency is the number needed to complete the octet: **8 minus** the valence electrons (oxygen, 2, 6: valency 2).\n" +
        "- With a complete outer shell (noble gases) the valency is **zero**.\n" +
        "- **Scientific reason:** elements of one group have the same number of valence electrons; valency depends on that number; so elements of one group have the same valency.",
      table: {
        columns: ["Element", "Configuration", "Valence electrons", "Valency"],
        rows: [
          { cells: ["Sodium (11)", "2, 8, 1", "1", "1"] },
          { cells: ["Beryllium (4)", "2, 2", "2", "2"] },
          { cells: ["Carbon (6) and silicon (14)", "2, 4 and 2, 8, 4", "4", "4"] },
          { cells: ["Oxygen (8)", "2, 6", "6", "2"] },
          { cells: ["Chlorine (17)", "2, 8, 7", "7", "1"] },
          {
            cells: ["Argon (18)", "2, 8, 8", "8", "0"],
            pyqExampleId: "e0358caa-9db4-469c-ade5-fd1d1a8ac820",
            noteAmber: "Board 2020 asked why elements of one group have the same valency.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "The atomic number of nitrogen is 7. Write its electronic configuration and find its valency.",
        steps: [
          "Nitrogen: 2, 5, so it has 5 valence electrons.",
          "It needs 3 more to complete the octet: \\(8 - 5 = 3\\).",
        ],
        answer: "2, 5; valency 3",
      },
      practiceSet: [
        { prompt: "Name the group with valency zero.", answer: "Group 18, the noble gases" },
        { prompt: "Name two elements having valency 4.", answer: "Carbon and silicon" },
        { prompt: "What is the valency of an element with configuration 2, 8, 3?", answer: "3 (it is aluminium)" },
      ],
      pyqExampleId: "e0358caa-9db4-469c-ade5-fd1d1a8ac820",
      traps: [
        {
          title: "Valency of oxygen as 6",
          body: "Oxygen has 6 valence electrons but needs only 2 more for an octet, so its valency is 2.",
        },
        {
          title: "A reason without the link",
          body: "Say both steps: same number of valence electrons in a group, and valency depends on that number. One step alone is a fact, not a reason.",
        },
      ],
    },
  ],
};
