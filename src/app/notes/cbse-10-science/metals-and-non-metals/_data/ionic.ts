import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_MN_IONIC_NOTE: SubtopicNote = {
  subtopicName: "Ionic Compounds and their Properties",
  title: "Ionic Compounds: Formation and Properties",
  oneLineDefinition:
    "A metal atom gives its outer electrons to a non-metal atom so that both reach a stable octet; the oppositely charged ions that result attract strongly, which explains the high melting points and the conduction of ionic compounds when molten or dissolved.",
  whyItMatters:
    "23 questions, nineteen of them from the board papers. Showing the formation of an ionic compound by electron transfer is asked every year: sodium chloride, magnesium chloride, calcium chloride, sodium oxide, magnesium oxide, and in 2025 aluminium nitride. The board also asks why solid sodium chloride does not conduct and why ionic compounds have high melting points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsmn-electron-transfer",
      name: "Formation by electron transfer",
      intuition:
        "Sodium has one electron more than a stable octet and chlorine one fewer. Sodium hands its electron over: sodium becomes a positive ion, chlorine a negative ion, and both now have a noble gas configuration. The two ions hold together by electrostatic attraction.",
      definition:
        "- Atoms react to reach a **completely filled outer shell** (an octet, like a noble gas).\n" +
        "- **Metals** have 1, 2 or 3 outer electrons and **lose** them to form **cations**; **non-metals** have 5, 6 or 7 and **gain** electrons to form **anions**.\n" +
        "- Compounds formed by this **transfer of electrons** are **ionic (electrovalent) compounds**.\n" +
        "- Write the electronic configurations first: Na 2, 8, 1; Mg 2, 8, 2; Ca 2, 8, 8, 2; Al 2, 8, 3; N 2, 5; O 2, 6; Cl 2, 8, 7.\n" +
        "- Electron-dot (Lewis) structures show only the outer electrons; arrows show each transferred electron, and the ions are written with their charges in brackets.",
      formula: {
        label: "Sodium chloride",
        latex: "\\text{Na} \\rightarrow \\text{Na}^+ + e^-\\ (2,8,1 \\rightarrow 2,8);\\quad \\text{Cl} + e^- \\rightarrow \\text{Cl}^-\\ (2,8,7 \\rightarrow 2,8,8)",
      },
      authoredExample: {
        prompt: "Show the formation of magnesium chloride by the transfer of electrons. Name the cation and the anion. (Mg = 12, Cl = 17)",
        steps: [
          "Configurations: Mg 2, 8, 2; Cl 2, 8, 7.",
          "Magnesium loses its two outer electrons: \\(\\text{Mg} \\rightarrow \\text{Mg}^{2+} + 2e^-\\), giving 2, 8.",
          "Each of two chlorine atoms gains one electron: \\(\\text{Cl} + e^- \\rightarrow \\text{Cl}^-\\), giving 2, 8, 8.",
          "The ions combine: \\(\\text{Mg}^{2+} + 2\\text{Cl}^- \\rightarrow \\text{MgCl}_2\\).",
        ],
        answer: "MgCl₂: cation Mg²⁺ (magnesium ion), anion Cl⁻ (chloride ion)",
      },
      selfCheckExample: {
        prompt: "Show the formation of sodium oxide, Na₂O. (Na = 11, O = 8)",
        steps: [
          "Na 2, 8, 1 and O 2, 6: oxygen needs two electrons.",
          "Two sodium atoms each give one electron: \\(2\\text{Na} \\rightarrow 2\\text{Na}^+ + 2e^-\\).",
          "Oxygen takes both: \\(\\text{O} + 2e^- \\rightarrow \\text{O}^{2-}\\). So \\(2\\text{Na}^+ + \\text{O}^{2-} \\rightarrow \\text{Na}_2\\text{O}\\).",
        ],
        answer: "Two Na atoms each transfer one electron to one O atom",
      },
      practiceSet: [
        { prompt: "Show the formation of magnesium oxide by the transfer of electrons.", answer: "Mg (2, 8, 2) gives two electrons to O (2, 6): Mg²⁺ and O²⁻ form MgO" },
        { prompt: "How many shells does potassium (atomic number 19) use?", answer: "Four: 2, 8, 8, 1" },
        { prompt: "An element has 25% as many electrons in its third shell as in its full second shell. Name it.", answer: "Magnesium, 2, 8, 2" },
      ],
      pyqExampleId: "139a2710-c831-4aa0-a579-f672fa04c932",
      traps: [
        {
          title: "Transferring the wrong number of electrons",
          body: "Count what each atom needs. Magnesium oxide moves two electrons from one Mg to one O; magnesium chloride sends one electron to each of two Cl atoms; aluminium nitride moves three from Al to N.",
        },
        {
          title: "Leaving the charges off the ions",
          body: "Marks go to the ions written with their charges, such as [Na]⁺ and [:Cl:]⁻, after the arrows.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsmn-ionic-properties",
      name: "Properties of ionic compounds",
      intuition:
        "The ions of an ionic compound are locked in a rigid lattice by strong attraction. Breaking that lattice takes a lot of heat, which is why salt melts at about 800 °C. Melt it or dissolve it and the ions can move, and moving ions carry current.",
      definition:
        "- **Physical nature:** solid and hard, because of the strong force of attraction between ions; generally **brittle**, breaking into pieces under pressure.\n" +
        "- **Melting and boiling points:** **high**, because a lot of energy is needed to break the strong inter-ionic attraction.\n" +
        "- **Solubility:** generally soluble in **water**, insoluble in kerosene and petrol.\n" +
        "- **Conduction:** they conduct in the **molten state and in solution**, where the ions can move, but **not as solids**, where the ions are fixed in place.",
      table: {
        columns: ["Compound", "Melting point (K)", "Boiling point (K)"],
        rows: [
          { cells: ["NaCl", "1074", "1686"] },
          { cells: ["LiCl", "887", "1600"] },
          { cells: ["CaCl₂", "1045", "1900"] },
          { cells: ["CaO", "2850", "3120"] },
          {
            cells: ["MgCl₂", "981", "1685"],
            noteAmber: "Board 2023: ethanol, a covalent compound, melts and boils far lower than sodium chloride, and the strong attraction between ions is the correct explanation.",
            pyqExampleId: "624c4d57-358e-4309-9a79-67db397552af",
          },
        ],
      },
      practiceSet: [
        { prompt: "Why do ionic compounds have high melting points?", answer: "A large amount of energy is needed to overcome the strong attraction between the ions" },
        { prompt: "Why does solid sodium chloride not conduct electricity?", answer: "Its ions are held in a rigid structure and cannot move" },
        { prompt: "Name two properties of ionic compounds other than high melting and boiling points.", answer: "Hard and brittle solids; soluble in water (they also conduct when molten or dissolved)" },
      ],
      pyqExampleId: "8edfd356-f1f7-42cb-b698-127b1b1ca04b",
      traps: [
        {
          title: "Saying solid ionic compounds conduct",
          body: "Only molten or dissolved ionic compounds conduct. In the solid the ions cannot move.",
        },
        {
          title: "Calling the forces between ions weak",
          body: "The electrostatic forces between oppositely charged ions are strong; that is the reason for every property in the table (board 2025).",
        },
      ],
    },
  ],
};
