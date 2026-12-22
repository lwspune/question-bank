import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CC_SERIES_NOTE: SubtopicNote = {
  subtopicName: "Homologous Series and Nomenclature",
  title: "Homologous Series and Naming Carbon Compounds",
  oneLineDefinition:
    "A homologous series is a family of compounds with the same functional group in which each member differs from the next by a CH₂ unit; a compound's name is built from its carbon chain plus a prefix or suffix for its functional group.",
  whyItMatters:
    "2 questions. In 2023 the paper gave the general formula of cycloalkanes and asked the fourth member of the series. In 2026 it asked the name, molecular formula and structural formula of the compound made when a CHO group takes the place of one hydrogen of ethane.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktscc-homologous",
      name: "Members of a homologous series",
      intuition:
        "A homologous series is like a staircase: each step adds the same CH₂ unit. Once you know the first step and the general formula, you can walk to any member.",
      definition:
        "- **Homologous series:** compounds in which the **same functional group** takes the place of hydrogen in a carbon chain, and successive members differ by a **CH₂ unit**.\n" +
        "- Successive members differ in molecular mass by **14 u** (C = 12 u, H₂ = 2 u).\n" +
        "- **Chemical properties** stay similar, because they depend on the functional group.\n" +
        "- **Physical properties** change step by step: melting and boiling points rise as the molecular mass rises.\n" +
        "- To find the nth member, start the count at the **first member's carbon number**, not at 1. In a series whose first member has two carbons, the third member has 2 + 2 = 4 carbons.",
      formula: {
        label: "General formulas",
        latex: "\\text{alkanes } \\text{C}_n\\text{H}_{2n+2} \\qquad \\text{alkenes } \\text{C}_n\\text{H}_{2n} \\qquad \\text{alkynes } \\text{C}_n\\text{H}_{2n-2}",
      },
      authoredExample: {
        prompt: "The first member of the alkyne series is ethyne, C₂H₂. Write the molecular formula of the third member and find the difference in molecular mass between the first and the third member.",
        steps: [
          "The first member has n = 2. The second has n = 3, the third has n = 4.",
          "Alkynes are \\(\\text{C}_n\\text{H}_{2n-2}\\): for n = 4, \\(2 \\times 4 - 2 = 6\\), so the third member is C₄H₆ (butyne).",
          "Mass of C₂H₂ = 2 × 12 + 2 × 1 = 26 u. Mass of C₄H₆ = 4 × 12 + 6 × 1 = 54 u.",
          "Difference: \\(54 - 26 = 28\\) u, which is two CH₂ steps of 14 u each.",
        ],
        answer: "C₄H₆ (butyne); the masses differ by 28 u",
      },
      practiceSet: [
        { prompt: "Write the molecular formula of the alkane with five carbon atoms.", answer: "C₅H₁₂ (pentane)" },
        { prompt: "By how much does the molecular mass change from one member of a homologous series to the next?", answer: "14 u (one CH₂ unit)" },
        { prompt: "Name the second member of the alkene series.", answer: "Propene, C₃H₆" },
      ],
      pyqExampleId: "8e3e2836-eae0-4bc8-a2f9-2a71fbc2f3fd",
      traps: [
        {
          title: "Counting from n = 1",
          body: "Alkenes and alkynes start at two carbons, cycloalkanes at three. Count members from the first member's carbon number, or you land one or two members short.",
        },
        {
          title: "Saying all properties are the same",
          body: "Only the chemical properties stay similar. Boiling point, melting point and solubility change gradually along the series.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktscc-naming",
      name: "Naming with prefixes and suffixes",
      intuition:
        "A name has two parts: a stem that counts the carbons (meth, eth, prop, but) and an ending that tells you the functional group. Read the stem first, then the ending.",
      definition:
        "- **Step 1:** count the carbon atoms in the chain, **including** the carbon of a CHO or COOH group. One carbon is meth, two eth, three prop, four but.\n" +
        "- **Step 2:** add the functional group as a **prefix** (chloro, bromo) or a **suffix** (ol, al, one, oic acid).\n" +
        "- **Step 3:** if the suffix starts with a vowel, drop the final e of the chain name: butane + ol = butanol.\n" +
        "- **Step 4:** for a double bond change ane to **ene**; for a triple bond change ane to **yne**.",
      table: {
        columns: ["Functional group", "Formula", "Prefix or suffix", "Four-carbon example"],
        rows: [
          { cells: ["Halogen", "-Cl, -Br", "Prefix chloro, bromo", "Chlorobutane, CH₃CH₂CH₂CH₂Cl"] },
          { cells: ["Alcohol", "-OH", "Suffix ol", "Butanol, CH₃CH₂CH₂CH₂OH"] },
          { cells: ["Aldehyde", "-CHO", "Suffix al", "Butanal, CH₃CH₂CH₂CHO"] },
          { cells: ["Ketone", "-CO-", "Suffix one", "Butanone, CH₃COCH₂CH₃"] },
          { cells: ["Carboxylic acid", "-COOH", "Suffix oic acid", "Butanoic acid, CH₃CH₂CH₂COOH"] },
        ],
      },
      practiceSet: [
        { prompt: "Name CH₃COCH₃.", answer: "Propanone" },
        { prompt: "What is the name of a two-carbon chain with a triple bond?", answer: "Ethyne" },
        { prompt: "Write the condensed formula of ethanal.", answer: "CH₃CHO" },
      ],
      pyqExampleId: "788a222a-ef7d-4ef1-a0af-5f362e314afb",
      traps: [
        {
          title: "The group's own carbon left out of the count",
          body: "The carbon in a CHO or COOH group is part of the chain. CH₃COOH has two carbons, so it is ethanoic acid, not methanoic acid.",
        },
        {
          title: "Only one of the three answers given",
          body: "When a question asks the name, the molecular formula and the structural formula, write all three. The structural formula must show every bond, with four on each carbon.",
        },
      ],
    },
  ],
};
