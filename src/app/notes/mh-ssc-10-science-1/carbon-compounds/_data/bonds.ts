import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_CC_BONDS_NOTE: SubtopicNote = {
  subtopicName: "Bonds in Carbon Compounds",
  title: "Covalent Bonds, Electron-dot Structures and Why Carbon Is Versatile",
  oneLineDefinition:
    "Carbon has four valence electrons and reaches the neon configuration by sharing them, so its compounds are held together by covalent bonds, each bond being one shared pair of electrons.",
  whyItMatters:
    "10 questions, four of them from board papers. The board asked the electron-dot structures of ethane and ethene (2022), to identify ethane from its electron-dot structure (2024), the electron-dot structures of methane and ethane (2025), and the configuration, bond and electron-dot structure of a chlorine molecule (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-cc-covalent",
      name: "Why carbon shares electrons: the covalent bond",
      intuition:
        "Carbon is stuck in the middle: it has four electrons, too many to give away and too few to grab easily. So it shares them with other atoms, and both atoms end up with a full outer shell.",
      definition:
        "- Carbon (atomic number 6) has the configuration **2, 4**: four electrons in the valence shell, so its valency is four.\n" +
        "- **Losing four electrons** would give \\(\\text{C}^{4+}\\) with the helium configuration, but each electron is harder to remove and the small, highly charged ion would be unstable. Carbon does not take this route.\n" +
        "- **Gaining four electrons** would give \\(\\text{C}^{4-}\\) with the neon configuration, but a nucleus of charge +6 cannot hold 10 electrons well. Carbon does not take this route either.\n" +
        "- **Sharing four electrons** with other atoms gives the neon configuration with no charge on either atom. Carbon takes this route.\n" +
        "- **Covalent bond:** the chemical bond formed by sharing of two valence electrons between two atoms. One shared pair is one covalent bond, also drawn as a short line between the two symbols (the line structure, or structural formula).\n" +
        "- Two atoms can share one, two or three pairs: a **single**, **double** or **triple** bond.\n" +
        "- Carbon compounds have no ions, so most of them are bad conductors of electricity and have low melting and boiling points (generally below 300 °C), because the forces between their molecules are weak.",
      table: {
        columns: ["Molecule", "Electrons each atom has to share", "Bond formed"],
        rows: [
          { cells: ["Hydrogen, H₂", "1 each (needs one more to complete the K shell like helium)", "Single bond, one shared pair"] },
          {
            cells: ["Chlorine, Cl₂", "7 valence electrons each (configuration 2, 8, 7); each needs one more", "Single bond, one shared pair, with three unshared pairs left on each atom"],
            pyqExampleId: "b35897d5-8292-41a0-b01a-9f7bd57e62e1",
            noteAmber: "Board 2025 asked the configuration, valence electrons, molecular formula, bond type and electron-dot structure of chlorine.",
          },
          { cells: ["Oxygen, O₂", "6 valence electrons each; each needs two more", "Double bond, two shared pairs"] },
          { cells: ["Nitrogen, N₂", "5 valence electrons each; each needs three more", "Triple bond, three shared pairs"] },
          { cells: ["Methane, CH₄", "Carbon 4, each hydrogen 1", "Four C-H single bonds"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does a carbon atom not gain four electrons to reach the configuration of neon?",
        steps: [
          "Each electron added makes the atom more negative, so the next one is repelled more and needs more energy.",
          "The \\(\\text{C}^{4-}\\) ion would be small with a high charge, and the nuclear charge of +6 cannot hold 10 electrons around it.",
          "So the ion would be unstable, and carbon shares electrons instead.",
        ],
        answer: "Because the C⁴⁻ ion would be unstable; carbon reaches a stable configuration by sharing electrons",
      },
      practiceSet: [
        { prompt: "Define a covalent bond.", answer: "The chemical bond formed by sharing of two valence electrons between two atoms" },
        { prompt: "How many covalent bonds join the two atoms in an oxygen molecule?", answer: "Two (a double bond)" },
        { prompt: "Why are most carbon compounds bad conductors of electricity?", answer: "Their bonds are covalent and do not produce ions" },
      ],
      pyqExampleId: "b35897d5-8292-41a0-b01a-9f7bd57e62e1",
      traps: [
        {
          title: "Saying carbon forms ions",
          body: "Carbon neither loses nor gains four electrons. It shares them, so its compounds are covalent and stay electrically neutral.",
        },
        {
          title: "Counting a bond as one electron",
          body: "One covalent bond is one shared PAIR, that is, two electrons. A double bond is two pairs (four electrons).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-cc-electrondot",
      name: "Drawing electron-dot structures",
      intuition:
        "An electron-dot structure is a head count of outer electrons. Every pair between two atoms is a bond, and every electron an atom does not use must still be shown on it.",
      definition:
        "- Write the symbols and show each valence electron as a **dot** or a **cross** (electrons of different atoms are told apart this way). The book also draws a circle around each atom; draw it without circles when the question says so.\n" +
        "- Each shared pair sits between the two atoms and is one covalent bond.\n" +
        "- **Show all the valence electrons.** Unshared (lone) pairs on oxygen, nitrogen or chlorine must be drawn too.\n" +
        "- **Steps for a hydrocarbon:** (1) join the carbon atoms with single bonds; (2) use the hydrogen atoms of the molecular formula to fill the remaining valencies; (3) if a carbon still has a valency left, make the bond between the carbons double (or triple).\n" +
        "- Check: every carbon has **four** shared pairs around it (an octet) and every hydrogen has **one** pair (a duplet).",
      table: {
        columns: ["Molecule", "Shared pairs", "Bonds", "Unshared pairs"],
        rows: [
          { cells: ["Methane, CH₄", "4", "Four C-H single bonds", "None"] },
          {
            cells: ["Ethane, C₂H₆", "7", "One C-C and six C-H single bonds", "None"],
            pyqExampleId: "28eefffe-3ca1-4616-ac82-66732ffeac4b",
            noteAmber: "Board 2025 asked the structures of methane and ethane; Board 2024 asked to identify ethane from its electron-dot structure.",
          },
          {
            cells: ["Ethene, C₂H₄", "6", "A C=C double bond (two pairs) and four C-H bonds", "None"],
            pyqExampleId: "2ddfa043-41c6-4df6-ba68-8f2a2242d3ae",
            noteAmber: "Board 2022 asked the electron-dot structures of ethane and ethene.",
          },
          { cells: ["Ethyne, C₂H₂", "5", "A C≡C triple bond (three pairs) and two C-H bonds", "None"] },
          { cells: ["Water, H₂O", "2", "Two O-H single bonds", "Two, on the oxygen"] },
          { cells: ["Methanol, CH₃OH", "5", "Three C-H, one C-O and one O-H bond", "Two, on the oxygen"] },
        ],
      },
      selfCheckExample: {
        prompt: "Nitrogen has 5 valence electrons. Describe the electron-dot structure of ammonia, NH₃.",
        steps: [
          "Nitrogen needs three more electrons, so it shares one pair with each of three hydrogen atoms: three N-H single bonds.",
          "It uses 3 of its 5 valence electrons in bonds, so 2 are left as one unshared pair on the nitrogen.",
          "Nitrogen now has 8 electrons around it and each hydrogen has 2.",
        ],
        answer: "Three shared pairs (N-H bonds) and one unshared pair on the nitrogen",
      },
      practiceSet: [
        { prompt: "How many shared pairs of electrons are there in a molecule of propane, C₃H₈?", answer: "10 (two C-C and eight C-H bonds)" },
        { prompt: "How many shared pairs join the carbon atom to each oxygen atom in CO₂?", answer: "Two (a double bond to each oxygen)" },
        { prompt: "A molecule has two carbon atoms sharing three pairs, and each carbon shares one pair with a hydrogen atom. Name it.", answer: "Ethyne, C₂H₂" },
      ],
      pyqExampleId: "2ddfa043-41c6-4df6-ba68-8f2a2242d3ae",
      traps: [
        {
          title: "Leaving out the lone pairs",
          body: "In water and methanol the oxygen keeps two unshared pairs. A structure that shows only the shared pairs loses the mark.",
        },
        {
          title: "Ethene drawn with a single bond",
          body: "With a single C-C bond and four hydrogens, each carbon has only three bonds. The carbons must share two pairs.",
        },
        {
          title: "Describing instead of drawing",
          body: "A 'draw the electron-dot structure' question is marked on the drawing: put every dot and cross in place, and draw the line structure beside it if asked.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-cc-versatile",
      name: "Carbon, a versatile element: why there are so many carbon compounds",
      intuition:
        "Carbon can link to itself in long chains and rings, use single, double or triple bonds, and attach four different partners. Every new arrangement is a new compound.",
      definition:
        "- **Organic compounds** are all compounds with carbon as a constituent element, except carbon dioxide, carbon monoxide, carbides, carbonates and bicarbonates, which are inorganic compounds of carbon. The synthesis of urea in a laboratory gave organic compounds the new identity of carbon compounds.\n" +
        "- About **10 million** carbon compounds are known, more than all the compounds of all the other elements together. Their molecular masses range from 10 to \\(10^{12}\\) (methane 16, D.N.A. about \\(10^{12}\\)).\n" +
        "- The book gives **four characteristics** of carbon behind this large number; a full answer names all four with an example each.",
      table: {
        columns: ["Characteristic", "What it means", "Example from the book"],
        rows: [
          {
            cells: ["Catenation", "Carbon forms strong, stable covalent bonds with other carbon atoms, giving open chains (straight or branched) and closed chains (rings)", "Big molecules such as starch, proteins and D.N.A."],
            pyqExampleId: "cc841286-c90d-4203-a783-c5f5f38d1a85",
          },
          { cells: ["Multiple bonds", "Two carbon atoms can be joined by a single, double or triple bond", "Ethane CH₃-CH₃, ethene CH₂=CH₂ and ethyne CH≡CH, all with two carbons"] },
          { cells: ["Tetravalency", "One carbon atom bonds with four other atoms, and the properties change with the atoms attached", "Five compounds from one carbon with hydrogen and chlorine: CH₄, CH₃Cl, CH₂Cl₂, CHCl₃, CCl₄"] },
          { cells: ["Isomerism", "Different structural formulae can have the same molecular formula", "n-butane and isobutane, both C₄H₁₀"] },
        ],
      },
      selfCheckExample: {
        prompt: "Hydrogen peroxide decomposes on its own: H-O-O-H gives water and oxygen. What does this tell you about the O-O bond, and does oxygen have catenation power?",
        steps: [
          "The molecule breaks at the O-O bond without any help, so that bond is weak.",
          "Catenation needs strong, stable bonds between atoms of the same element.",
          "So oxygen does not have catenation power the way carbon does.",
        ],
        answer: "The O-O bond is weak, so oxygen has no catenation power",
      },
      practiceSet: [
        { prompt: "What is the property of carbon to form strong bonds with other carbon atoms called?", answer: "Catenation power" },
        { prompt: "Is baking soda (sodium bicarbonate) an organic compound?", answer: "No; bicarbonates are inorganic compounds of carbon" },
        { prompt: "Name the three kinds of carbon chains.", answer: "Straight chains, branched chains and closed chains (rings)" },
      ],
      pyqExampleId: "cc841286-c90d-4203-a783-c5f5f38d1a85",
      traps: [
        {
          title: "Naming only catenation",
          body: "Catenation alone earns part of the marks. Add multiple bonds, tetravalency and isomerism, each with its example.",
        },
        {
          title: "Calling CO₂ an organic compound",
          body: "It contains carbon, but carbon dioxide, carbon monoxide, carbides, carbonates and bicarbonates are inorganic compounds of carbon.",
        },
      ],
    },
  ],
};
