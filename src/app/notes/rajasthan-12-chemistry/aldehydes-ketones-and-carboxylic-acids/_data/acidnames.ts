import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AK_ACIDNAMES_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature and Structure of Carboxyl Group",
  title: "Naming Carboxylic Acids: Common Names, IUPAC Names and Diacids",
  oneLineDefinition:
    "An acid's IUPAC name replaces the final e of the alkane by oic acid, counting the COOH carbon as C1; acids with two COOH groups take dioic acid, so succinic acid is butanedioic acid and phthalic acid is benzene-1,2-dicarboxylic acid.",
  whyItMatters:
    "2 questions, both on succinic acid: its IUPAC name in 2020 and its structural formula, with phthalic acid's, in 2026. The 2025 paper also asked the IUPAC names of glutaric and adipic acid inside longer questions, so the common names of the dicarboxylic acids are a reliable one-mark part here.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcak-diacid-names",
      name: "Common and IUPAC names of carboxylic acids",
      intuition:
        "The old names come from where each acid was first found (formic acid from ants, acetic acid from vinegar), so they have to be learnt. The IUPAC name is built by counting carbons, and for a diacid both COOH carbons are counted in the chain.",
      definition:
        "- **One COOH:** replace the final **e** of the alkane by **oic acid**; the COOH carbon is **C1**. CH₃CH₂COOH is propanoic acid.\n" +
        "- **Two COOH groups:** keep the e and add **dioic acid**, counting both COOH carbons: HOOC-(CH₂)₂-COOH is butane + dioic acid, **butanedioic acid**.\n" +
        "- **COOH on a ring:** the ring name plus **carboxylic acid**; two COOH groups on adjacent ring carbons give **benzene-1,2-dicarboxylic acid** (phthalic acid).\n" +
        "- **Structure:** the bonds to the carboxyl carbon lie in one plane, about 120° apart. Resonance with the OH makes the carboxyl carbon **less electrophilic** than a carbonyl carbon.",
      table: {
        columns: ["Common name", "Structure", "IUPAC name"],
        rows: [
          { cells: ["Oxalic acid", "HOOC-COOH", "Ethanedioic acid"] },
          { cells: ["Malonic acid", "HOOC-CH₂-COOH", "Propanedioic acid"] },
          {
            cells: ["Succinic acid", "HOOC-(CH₂)₂-COOH", "Butanedioic acid"],
            pyqExampleId: "29b4cf7c-50fa-4b4e-8f57-a9a02f805043",
            noteAmber: "Board 2020 asked the IUPAC name of succinic acid.",
          },
          { cells: ["Glutaric acid", "HOOC-(CH₂)₃-COOH", "Pentanedioic acid"] },
          { cells: ["Adipic acid", "HOOC-(CH₂)₄-COOH", "Hexanedioic acid"] },
          { cells: ["Phthalic acid", "C₆H₄(COOH)₂, the two COOH on adjacent ring carbons", "Benzene-1,2-dicarboxylic acid"] },
          { cells: ["Isobutyric acid", "(CH₃)₂CHCOOH", "2-Methylpropanoic acid"] },
          { cells: ["Phenylacetic acid", "C₆H₅CH₂COOH", "2-Phenylethanoic acid"] },
        ],
      },
      selfCheckExample: {
        prompt: "Tricarballylic acid is HOOC-CH₂-CH(COOH)-CH₂-COOH. Give its IUPAC name.",
        steps: [
          "The chain without the COOH carbons is three carbons long: propane.",
          "One COOH hangs from each of C1, C2 and C3.",
          "When the COOH carbons are not all in the chain, the ending is carboxylic acid with each position numbered.",
        ],
        answer: "Propane-1,2,3-tricarboxylic acid",
      },
      practiceSet: [
        { prompt: "What is the common name of propanedioic acid?", answer: "Malonic acid" },
        { prompt: "Write the structural formula of pentanedioic acid.", answer: "HOOC-CH₂-CH₂-CH₂-COOH (glutaric acid)" },
        { prompt: "Give the IUPAC name of isobutyric acid, (CH₃)₂CHCOOH.", answer: "2-Methylpropanoic acid" },
      ],
      pyqExampleId: "6265ff72-9521-4cbe-9641-563a8c39a448",
      traps: [
        {
          title: "Counting only the CH₂ groups",
          body: "In a diacid both COOH carbons belong to the chain. Succinic acid has four carbons in all, so it is BUTANEdioic acid, not ethanedioic acid.",
        },
        {
          title: "Dropping the e before dioic",
          body: "One COOH drops the e (propanoic acid); two keep it (propanedioic acid, hexanedioic acid).",
        },
        {
          title: "Putting phthalic acid's COOH groups far apart",
          body: "Phthalic acid has its two COOH groups on NEIGHBOURING ring carbons, positions 1 and 2. Draw them side by side on the ring.",
        },
      ],
    },
  ],
};
