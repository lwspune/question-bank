import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CC_HOMOLOGOUS_NOTE: SubtopicNote = {
  subtopicName: "Homologous Series and Nomenclature",
  title: "Functional Groups, Homologous Series and Naming",
  oneLineDefinition:
    "A functional group gives a carbon compound its chemical properties; a homologous series is a family with the same functional group whose members differ by CH₂; and names are built from the number of carbons plus a prefix or suffix for the group.",
  whyItMatters:
    "36 questions, twenty-seven of them from the board papers. Defining a homologous series was asked in every year from 2022 to 2026, usually with the 14 u mass difference, the trend in melting point, or three successive members of a given series. The board also asks for the formula of a functional group (aldehyde, ketone, carboxylic acid) and the names and structures of simple compounds such as propanal, propyne and butanone.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctscc-functional-groups",
      name: "Functional groups",
      intuition:
        "Swap one hydrogen in a hydrocarbon for an –OH and the compound starts behaving like an alcohol, whatever the length of the chain. The swapped-in atom or group decides the chemistry; that is the functional group.",
      definition:
        "- A **heteroatom** is an atom other than carbon and hydrogen (O, N, S, Cl, Br) that replaces hydrogen in a hydrocarbon.\n" +
        "- The heteroatom, or the group containing it, is the **functional group**. It gives the compound its **specific chemical properties**, regardless of the length of the carbon chain.",
      table: {
        columns: ["Class", "Functional group", "Name ending", "Example"],
        rows: [
          { cells: ["Halo alkane", "–Cl, –Br", "prefix chloro-, bromo-", "CH₃Cl, chloromethane"] },
          { cells: ["Alcohol", "–OH", "-ol", "CH₃CH₂OH, ethanol"] },
          {
            cells: ["Aldehyde", "–CHO", "-al", "CH₃CHO, ethanal"],
            pyqExampleId: "927b2fe5-c747-4b21-b2a7-63a4c9129c41",
          },
          { cells: ["Ketone", "–CO–", "-one", "CH₃COCH₃, propanone"] },
          { cells: ["Carboxylic acid", "–COOH", "-oic acid", "CH₃COOH, ethanoic acid"] },
          { cells: ["Alkene", "C=C", "-ene", "CH₂=CH₂, ethene"] },
          { cells: ["Alkyne", "C≡C", "-yne", "CH≡CH, ethyne"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the functional groups –CHO and –CO–.", answer: "Aldehyde and ketone" },
        { prompt: "What is the functional group in butanone?", answer: "Ketone, –CO–" },
        { prompt: "Name the functional groups in CH₃COCH₃ and CH₃CH₂COOH.", answer: "Ketone; carboxylic acid" },
      ],
      pyqExampleId: "d712fc6e-101a-42a5-b158-cc3f708b3230",
      traps: [
        {
          title: "Mixing up –CHO and –CO–",
          body: "–CHO (aldehyde) sits at the end of a chain with a hydrogen on the carbon; –CO– (ketone) sits between two carbons.",
        },
        {
          title: "Writing –OH for an acid",
          body: "A carboxylic acid is –COOH. –OH alone is an alcohol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctscc-homologous",
      name: "Homologous series",
      intuition:
        "Methanol, ethanol, propanol, butanol: each is one CH₂ longer than the last and all carry –OH. They react alike, and their melting and boiling points climb steadily as the chain grows. Such a family is a homologous series.",
      definition:
        "- A **homologous series** is a series of compounds in which the **same functional group** substitutes for hydrogen in a carbon chain.\n" +
        "- Successive members differ by **–CH₂–**, so by **14 u** in molecular mass.\n" +
        "- All members share a **general formula** and have **similar chemical properties** (decided by the functional group).\n" +
        "- **Physical properties change gradually**: melting and boiling points **increase** with molecular mass; solubility in a particular solvent also shows a gradation.\n" +
        "- Two formulas are in the same series only if they fit the same general formula.",
      table: {
        columns: ["Series", "General formula", "First three members"],
        rows: [
          { cells: ["Alkanes", "CₙH₂ₙ₊₂", "CH₄, C₂H₆, C₃H₈"] },
          {
            cells: ["Alkenes", "CₙH₂ₙ", "C₂H₄, C₃H₆, C₄H₈"],
            pyqExampleId: "63e3cfda-9719-4137-8226-207c3a1d3b71",
          },
          {
            cells: ["Alkynes", "CₙH₂ₙ₋₂", "C₂H₂, C₃H₄, C₄H₆"],
            noteAmber: "Board 2024: the third alkyne is butyne, C₄H₆ (ethyne, propyne, butyne).",
            pyqExampleId: "8d09ccb3-9737-47c6-9f9a-c87172550faf",
          },
          { cells: ["Alcohols", "CₙH₂ₙ₊₁OH", "CH₃OH, C₂H₅OH, C₃H₇OH"] },
          { cells: ["Carboxylic acids", "CₙH₂ₙ₊₁COOH", "HCOOH, CH₃COOH, C₂H₅COOH"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the difference in molecular mass between two successive members of a homologous series?", answer: "14 u (one CH₂)" },
        { prompt: "Write the formula and molecular mass of the third member of the alcohols.", answer: "C₃H₇OH (propanol), 60 u" },
        { prompt: "Which pair is not in the same series: CH₄ and C₄H₁₀, C₂H₆ and C₃H₈, C₃H₈ and C₅H₁₂, C₄H₈ and C₅H₁₂?", answer: "C₄H₈ and C₅H₁₂" },
      ],
      pyqExampleId: "2080b056-71e4-4603-9075-c85c0a698765",
      traps: [
        {
          title: "Saying the mass difference is 16 u",
          body: "CH₂ is 12 + 2 = 14 u (board 2024).",
        },
        {
          title: "Expecting different chemical properties",
          body: "Members of a series have similar chemical properties; only physical properties such as melting point change along it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscc-nomenclature",
      name: "Naming carbon compounds",
      intuition:
        "A name is built like a short code: how many carbons (meth, eth, prop, but, pent, hex), then a prefix or an ending for the functional group. Bromo-pentane is five carbons with a bromine; hexanal is six carbons ending in an aldehyde.",
      definition:
        "- **Step 1:** count the carbon atoms in the chain: 1 meth-, 2 eth-, 3 prop-, 4 but-, 5 pent-, 6 hex-.\n" +
        "- **Step 2:** for a halogen, put a **prefix**: chloropropane, bromopentane.\n" +
        "- **Step 3:** for other groups, drop the final 'e' of the alkane name and add the **ending**: -ol (alcohol), -al (aldehyde), -one (ketone), -oic acid (carboxylic acid).\n" +
        "- **Step 4:** for a double bond use **-ene**, for a triple bond **-yne**: propene, butyne, hexyne.\n" +
        "- The carbon of –CHO, –CO– and –COOH counts in the chain: CH₃CH₂CHO is **propanal**, not ethanal.",
      formula: {
        label: "Building a name",
        latex: "\\text{name} = \\text{(prefix)} + \\text{chain root} + \\text{(ending)}",
      },
      authoredExample: {
        prompt: "Name CH₃–CH₂–Br, CH₃–C≡CH and CH₃–CH₂–CO–CH₃.",
        steps: [
          "CH₃–CH₂–Br: two carbons with bromine as a prefix: bromoethane.",
          "CH₃–C≡CH: three carbons with a triple bond: propyne.",
          "CH₃–CH₂–CO–CH₃: four carbons, ketone group: butanone.",
        ],
        answer: "Bromoethane, propyne, butanone",
      },
      selfCheckExample: {
        prompt: "Draw the structure of hexanal.",
        steps: [
          "Hex: six carbons; -al: aldehyde at the end of the chain.",
          "\\(\\text{CH}_3\\text{-CH}_2\\text{-CH}_2\\text{-CH}_2\\text{-CH}_2\\text{-CHO}\\)",
        ],
        answer: "CH₃(CH₂)₄CHO",
      },
      practiceSet: [
        { prompt: "Name HCHO.", answer: "Methanal" },
        { prompt: "Name CH₃–CH₂–CH₂–CH₂–C≡CH.", answer: "Hexyne (1-hexyne)" },
        { prompt: "Name the third member of the aldehydes.", answer: "Propanal, CH₃CH₂CHO" },
      ],
      pyqExampleId: "ddfa385a-d209-4071-801d-8dcf3f47ae37",
      traps: [
        {
          title: "Leaving the group's carbon out of the count",
          body: "The carbon of –CHO, –CO– or –COOH is part of the chain. CH₃COOH has two carbons: ethanoic acid.",
        },
        {
          title: "Using an ending for a halogen",
          body: "Halogens are prefixes: bromopentane, chloropropane. Endings are for –OH, –CHO, –CO– and –COOH.",
        },
      ],
    },
  ],
};
