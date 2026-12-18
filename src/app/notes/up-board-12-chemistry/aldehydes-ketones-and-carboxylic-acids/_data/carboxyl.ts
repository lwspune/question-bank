import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AK_CARBOXYL_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature and Structure of Carboxyl Group",
  title: "Naming Carboxylic Acids and the Carboxyl Group",
  oneLineDefinition:
    "Carboxylic acids are named by changing the alkane's -e to -oic acid with the -COOH carbon as C-1; two end -COOH groups give -dioic acid, and the flat carboxyl carbon is less electrophilic than a carbonyl carbon.",
  whyItMatters:
    "2 questions, both from the 2025 UP Board paper, as parts of one IUPAC-naming question: the names of HOOC-(CH₂)₄-COOH and C₆H₅CH₂COOH. Acid names also come up inside conversion questions on the next two pages, so learn the common and IUPAC names together.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcak-acidnames",
      name: "IUPAC and common names of monocarboxylic acids",
      intuition:
        "The -COOH carbon is part of the chain and always comes first: it is C-1. Count the longest chain that includes it, name it as the alkane, and change the ending to -oic acid. Common names are older and come from where the acid was first found.",
      definition:
        "- **IUPAC:** replace the **-e** of the alkane name by **-oic acid** (propane, propanoic acid).\n" +
        "- The **carboxyl carbon is C-1**, so no position number is written for it; branches are numbered from it (2-methylpropanoic acid).\n" +
        "- **Benzene ring:** C₆H₅COOH is **benzoic acid** (benzenecarboxylic acid); a ring hanging on a chain is a **phenyl** prefix (2-phenylethanoic acid).\n" +
        "- **Common names** end in **-ic acid** and come from Latin or Greek names of the source: formic acid (red ants), acetic acid (vinegar), butyric acid (rancid butter).\n" +
        "- **The carboxyl group:** the bonds to the carboxyl carbon lie in **one plane, about 120° apart**. A lone pair of the -OH oxygen is shared with the C=O by resonance, so the carboxyl carbon is **less electrophilic** than the carbonyl carbon of an aldehyde or ketone.",
      formula: {
        label: "From the alkane name to the acid name",
        latex: "\\text{alkane} \\;\\rightarrow\\; \\text{alkan}\\mathbf{oic\\ acid} \\quad (\\text{-COOH carbon} = \\text{C-1})",
      },
      authoredExample: {
        prompt: "Write the IUPAC name of \\((\\text{CH}_3)_2\\text{CHCH}_2\\text{CH}_2\\text{COOH}\\).",
        steps: [
          "Start at the -COOH carbon: C-1 is COOH, C-2 is CH₂, C-3 is CH₂, C-4 is the CH carrying a methyl, C-5 is CH₃.",
          "The chain has five carbons: pentanoic acid.",
          "The branch is a methyl on C-4.",
        ],
        answer: "4-Methylpentanoic acid",
      },
      selfCheckExample: {
        prompt: "Write the IUPAC name of \\(\\text{CH}_3\\text{CH}_2\\text{CHBrCOOH}\\).",
        steps: [
          "The -COOH carbon is C-1; the carbon carrying Br is next to it, C-2.",
          "Four carbons in the chain: butanoic acid.",
          "Bromine on C-2.",
        ],
        answer: "2-Bromobutanoic acid",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of (CH₃)₂CHCOOH and its common name.", answer: "2-Methylpropanoic acid (isobutyric acid)" },
        { prompt: "Give the IUPAC name of benzoic acid.", answer: "Benzenecarboxylic acid" },
        { prompt: "Butyric acid was first obtained from which source?", answer: "Rancid butter (Latin butyrum, butter); IUPAC name butanoic acid" },
      ],
      pyqExampleId: "e5714fbd-73cf-4e44-9e13-7daaccae3a57",
      traps: [
        {
          title: "Leaving the -COOH carbon out of the count",
          body: "In an aliphatic acid name the carboxyl carbon is part of the chain and is C-1. CH₃CH₂COOH has three carbons: propanoic acid, not ethanoic acid.",
        },
        {
          title: "Calling the carboxyl carbon more reactive than a carbonyl carbon",
          body: "Resonance with the -OH lone pair lowers the positive charge on the carboxyl carbon, so it is less electrophilic, a weaker target for a nucleophile than the carbon of C=O in an aldehyde or ketone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcak-diacid",
      name: "Dicarboxylic acids and their names",
      intuition:
        "With a -COOH at each end of a chain, both carboxyl carbons are counted in the chain, the -e of the alkane stays, and -dioic acid is added. When the -COOH groups hang on a ring, the ring is named and -carboxylic acid is added with the positions.",
      definition:
        "- **Two -COOH at the ends of a chain:** count both carboxyl carbons, keep the **-e**, and add **-dioic acid** (hexanedioic acid).\n" +
        "- **-COOH groups not counted in the chain** (three or more on a chain, or on a ring): name the chain or ring and add **-carboxylic acid** with a multiplying prefix and positions (propane-1,2,3-tricarboxylic acid, benzene-1,2-dicarboxylic acid).\n" +
        "- Hexanedioic acid (adipic acid) is used to make **nylon-6,6**.",
      table: {
        columns: ["Structure", "Common name", "IUPAC name"],
        rows: [
          { cells: ["HOOC-COOH", "Oxalic acid", "Ethanedioic acid"] },
          { cells: ["HOOC-CH₂-COOH", "Malonic acid", "Propanedioic acid"] },
          { cells: ["HOOC-(CH₂)₂-COOH", "Succinic acid", "Butanedioic acid"] },
          { cells: ["HOOC-(CH₂)₃-COOH", "Glutaric acid", "Pentanedioic acid"] },
          {
            cells: ["HOOC-(CH₂)₄-COOH", "Adipic acid", "Hexanedioic acid"],
            pyqExampleId: "93c2d2cd-1531-4a1a-a731-1f0beeecbba3",
            noteAmber: "UP Board 2025 asked this name: six carbons counting both -COOH carbons.",
          },
          { cells: ["C₆H₄(COOH)₂, the two groups side by side", "Phthalic acid", "Benzene-1,2-dicarboxylic acid"] },
          { cells: ["HOOC-CH₂-CH(COOH)-CH₂-COOH", "Tricarballylic acid", "Propane-1,2,3-tricarboxylic acid"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the IUPAC name of HOOC-CH₂-CH₂-COOH and give its common name.",
        steps: [
          "Both -COOH carbons are at the chain ends, so count them: four carbons in all.",
          "Butane, keep the -e, add -dioic acid.",
        ],
        answer: "Butanedioic acid (succinic acid)",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of HOOC-COOH.", answer: "Ethanedioic acid (oxalic acid)" },
        { prompt: "Write the structure of pentanedioic acid.", answer: "HOOC-CH₂-CH₂-CH₂-COOH (glutaric acid)" },
        { prompt: "Which dicarboxylic acid is used to make nylon-6,6?", answer: "Hexanedioic acid (adipic acid)" },
      ],
      pyqExampleId: "93c2d2cd-1531-4a1a-a731-1f0beeecbba3",
      traps: [
        {
          title: "Counting only the CH₂ groups",
          body: "HOOC-(CH₂)₄-COOH has six carbons, because both carboxyl carbons belong to the chain. Naming it from the four CH₂ groups (butanedioic acid) is wrong.",
        },
      ],
    },
  ],
};
