import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CC_HOMOLOGOUS_NOTE: SubtopicNote = {
  subtopicName: "Homologous Series and Nomenclature",
  title: "General Formulas, Functional Groups, Names and Isomerism",
  oneLineDefinition:
    "Members of a homologous series share a general formula and differ by CH₂; a functional group such as -OH or >C=O sets a compound's class and name ending; and isomers share a formula but not a structure.",
  whyItMatters:
    "6 questions, from 2024 to 2026. The MCQs asked the general formula of an alkene (2024), the name of the >CO group (2024), the IUPAC name of ethylene (2025), the number of isomers of butane (2025) and which class carries -OH (2026). A written answer in 2026 asked what isomerism is, with one example.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btscc-general-formula",
      name: "Homologous series, general formulas and IUPAC names",
      intuition:
        "A homologous series is a family where each child is the last one plus a CH₂. Because every step adds the same piece, one formula in n can describe the whole family, and the name only has to tell you how many carbons and which family.",
      definition:
        "- A **homologous series** is a family of carbon compounds with the **same functional group** (or the same type of bond) in which each member differs from the next by a **-CH₂- unit**, that is by 14 u in molecular mass.\n" +
        "- Members show the same chemical properties. Melting and boiling points rise as the molecular mass rises.\n" +
        "- **Alkanes:** \\(\\text{C}_n\\text{H}_{2n+2}\\), names end in **-ane**. **Alkenes:** \\(\\text{C}_n\\text{H}_{2n}\\), end in **-ene**. **Alkynes:** \\(\\text{C}_n\\text{H}_{2n-2}\\), end in **-yne**.\n" +
        "- The first part of the name counts the carbons: meth (1), eth (2), prop (3), but (4), pent (5).\n" +
        "- Old common names you must turn into IUPAC names: **ethylene** is **ethene**, \\(\\text{CH}_2=\\text{CH}_2\\); **acetylene** is **ethyne**, \\(\\text{HC}\\equiv\\text{CH}\\).",
      formula: {
        label: "General formulas of the three hydrocarbon families",
        latex: "\\text{alkane: } \\text{C}_n\\text{H}_{2n+2} \\qquad \\text{alkene: } \\text{C}_n\\text{H}_{2n} \\qquad \\text{alkyne: } \\text{C}_n\\text{H}_{2n-2}",
      },
      authoredExample: {
        prompt: "A hydrocarbon has the formula \\(\\text{C}_5\\text{H}_8\\) and an open chain. Find its family, its name and the formula of the next member of its series.",
        steps: [
          "Test each formula with \\(n = 5\\): alkane \\(2n + 2 = 12\\), alkene \\(2n = 10\\), alkyne \\(2n - 2 = 8\\).",
          "8 hydrogens fits the alkyne formula, so it has a triple bond.",
          "Five carbons is pent, and an alkyne ends in -yne: pentyne.",
          "The next member has one more CH₂: \\(\\text{C}_6\\text{H}_{10}\\) (hexyne). Check: \\(2 \\times 6 - 2 = 10\\).",
        ],
        answer: "An alkyne, pentyne; next member \\(\\text{C}_6\\text{H}_{10}\\)",
      },
      selfCheckExample: {
        prompt: "What is the difference in molecular mass between propane, \\(\\text{C}_3\\text{H}_8\\), and butane, \\(\\text{C}_4\\text{H}_{10}\\)? Take C = 12 u and H = 1 u.",
        steps: [
          "Propane: \\(3 \\times 12 + 8 \\times 1 = 44\\) u.",
          "Butane: \\(4 \\times 12 + 10 \\times 1 = 58\\) u.",
          "Difference: \\(58 - 44 = 14\\) u, the mass of one CH₂ unit.",
        ],
        answer: "14 u",
      },
      practiceSet: [
        { prompt: "Write the formula of the alkane with eight carbon atoms.", answer: "\\(\\text{C}_8\\text{H}_{18}\\) (octane)" },
        { prompt: "What is the IUPAC name of acetylene?", answer: "Ethyne" },
        { prompt: "By which unit do two neighbouring members of a homologous series differ?", answer: "A -CH₂- unit" },
      ],
      pyqExampleId: "a05677fb-2979-4d2b-850a-7fa77f0ec8c3",
      traps: [
        {
          title: "Ethylene taken to be ethane",
          body: "Ethylene has a double bond, so its IUPAC name is ethENE. Ethane is the saturated one, and acetylene is ethyne.",
        },
        {
          title: "Alkene and alkyne formulas swapped",
          body: "Alkenes are CₙH₂ₙ. Alkynes have two hydrogens fewer: CₙH₂ₙ₋₂. Put n = 2 to check: ethene C₂H₄, ethyne C₂H₂.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btscc-groups",
      name: "Functional groups",
      intuition:
        "Most of a carbon compound is a plain chain of carbons and hydrogens. A small group fixed on the chain, the functional group, decides how the compound behaves, so it also decides the family and the ending of the name.",
      definition:
        "- A **functional group** is an atom or group of atoms that replaces a hydrogen on a carbon chain and gives the compound its characteristic properties.\n" +
        "- **-OH**, the hydroxyl group, marks an **alcohol** (name ends in **-ol**).\n" +
        "- **>C=O**, the **carbonyl group**. When the C=O carbon sits between two carbons the compound is a **ketone** (-one). When it also carries a hydrogen, the group is written **-CHO** and the compound is an **aldehyde** (-al).\n" +
        "- **-COOH**, the carboxyl group, marks a **carboxylic acid** (-oic acid).\n" +
        "- **-Cl, -Br**: halo groups, named as a prefix (chloro-, bromo-).",
      table: {
        columns: ["Group", "Name of the group", "Class", "Example"],
        rows: [
          { cells: ["-OH", "Hydroxyl", "Alcohol", "Methanol, CH₃OH"] },
          {
            cells: [">C=O", "Carbonyl (ketone)", "Ketone", "Propanone, CH₃COCH₃"],
            noteAmber: "Board 2024 MCQ: the >CO group is called the carbonyl group.",
            pyqExampleId: "f33b2640-68eb-4b83-b52f-eb6d8f1c7f0f",
          },
          { cells: ["-CHO", "Aldehyde", "Aldehyde", "Ethanal, CH₃CHO"] },
          { cells: ["-COOH", "Carboxyl", "Carboxylic acid", "Methanoic acid, HCOOH"] },
          { cells: ["-Cl", "Chloro", "Haloalkane", "Chloromethane, CH₃Cl"] },
        ],
      },
      practiceSet: [
        { prompt: "Which functional group is present in butanol?", answer: "-OH (an alcohol)" },
        { prompt: "To which class does \\(\\text{CH}_3\\text{CH}_2\\text{CHO}\\) belong?", answer: "Aldehyde (propanal)" },
        { prompt: "What ending does the name of a ketone take?", answer: "-one (as in propanone)" },
      ],
      pyqExampleId: "59086131-f5b2-4367-9b54-d2bf3e3ae0d2",
      traps: [
        {
          title: "-ol and -al confused",
          body: "Methanol (-ol) is an alcohol with -OH. Methanal (-al) is an aldehyde with -CHO. One letter changes the whole class.",
        },
        {
          title: "Every C=O called an aldehyde",
          body: "The C=O group as a whole is the carbonyl group. It is an aldehyde only when its carbon also holds a hydrogen at the end of the chain; inside the chain it is a ketone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btscc-isomerism",
      name: "Isomerism",
      intuition:
        "Give two children the same set of blocks and they can build two different towers. Isomers are like that: the same atoms, the same molecular formula, but built into different structures, so they are different compounds.",
      definition:
        "- **Isomers** are compounds with the **same molecular formula** but **different structures**. The property is called **isomerism** (in this chapter, structural isomerism).\n" +
        "- Isomers are different compounds: they can have different boiling points.\n" +
        "- The first alkane to show isomerism is **butane**, C₄H₁₀, with **two** isomers: a straight chain and a branched chain. Methane, ethane and propane have none.\n" +
        "- A full written answer gives the definition, then one example with both structures (condensed formulas are enough) and their names.",
      table: {
        columns: ["Formula", "Isomer", "Condensed structure", "Chain"],
        rows: [
          {
            cells: ["C₄H₁₀", "n-Butane", "CH₃CH₂CH₂CH₃", "Straight"],
            noteAmber: "Board 2025 MCQ: butane has two isomers.",
            pyqExampleId: "0ffd11ad-7844-4314-a14e-0e539af0642a",
          },
          { cells: ["C₄H₁₀", "Isobutane (2-methylpropane)", "CH₃CH(CH₃)CH₃", "Branched"] },
          { cells: ["C₃H₈", "Propane only", "CH₃CH₂CH₃", "No isomer possible"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the smallest alkane that shows structural isomerism?", answer: "Butane, C₄H₁₀" },
        { prompt: "Do two isomers have the same molecular formula?", answer: "Yes; only their structures differ" },
        { prompt: "Are \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}\\) and \\(\\text{CH}_3\\text{CH(OH)CH}_3\\) isomers?", answer: "Yes: both are \\(\\text{C}_3\\text{H}_8\\text{O}\\), with the -OH on a different carbon" },
      ],
      pyqExampleId: "e7ea0ecd-2565-4c10-8c32-f0f1010a740e",
      traps: [
        {
          title: "Isomers given different formulas",
          body: "Butane C₄H₁₀ and butene C₄H₈ are NOT isomers: their formulas differ. Isomers must have exactly the same molecular formula.",
        },
        {
          title: "Definition with no example",
          body: "A two-mark \"what is isomerism\" answer needs both halves: the definition and one example with its two structures. The definition alone gets half.",
        },
      ],
    },
  ],
};
