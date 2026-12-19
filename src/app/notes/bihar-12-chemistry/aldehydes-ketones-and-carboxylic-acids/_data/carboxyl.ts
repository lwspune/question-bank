import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AK_CARBOXYL_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature and Structure of Carboxyl Group",
  title: "Naming Carboxylic Acids and Esters",
  oneLineDefinition:
    "A carboxylic acid is named alkanoic acid with the COOH carbon as C-1; an ester RCOOR′ is named alkyl alkanoate; saturated monocarboxylic acids have the formula CₙH₂ₙO₂.",
  whyItMatters:
    "6 questions: one from 2023, two from 2024, one from 2025 and two from 2026. Short answers ask five IUPAC names of acids (2024) and the names of lactic and tartaric acid (2026); the MCQs ask the name of lactic acid (2023), the general formula (2024), the name of ethyl acetate (2025) and which structure is tartaric acid (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcak-acid-names",
      name: "IUPAC and common names of acids",
      intuition:
        "Like CHO, the COOH group sits at the end of a chain, so its carbon is C-1 and every other group is counted from it. A hydroxy acid is still named as an acid because COOH outranks OH.",
      definition:
        "- Replace the -e of the alkane by **-oic acid**; the COOH carbon is C-1.\n" +
        "- Two COOH groups: keep the -e and add **-dioic acid**: butanedioic acid.\n" +
        "- OH, Cl and C=O on the chain become prefixes: hydroxy, chloro, oxo.\n" +
        "- A C=C is shown in the stem: CH₃CH=CHCOOH is but-2-enoic acid.\n" +
        "- Learn the named acids below: the paper asks lactic and tartaric acid every few years.",
      table: {
        columns: ["Common name", "Structure", "IUPAC name"],
        rows: [
          { cells: ["Lactic acid", "CH₃CH(OH)COOH", "2-Hydroxypropanoic acid"] },
          { cells: ["Tartaric acid", "HOOC-CH(OH)-CH(OH)-COOH", "2,3-Dihydroxybutanedioic acid"] },
          { cells: ["Succinic acid", "HOOC-CH₂-CH₂-COOH", "Butanedioic acid"] },
          { cells: ["Citric acid", "HOOC-CH₂-C(OH)(COOH)-CH₂-COOH", "2-Hydroxypropane-1,2,3-tricarboxylic acid"] },
          { cells: ["Oxalic acid", "HOOC-COOH", "Ethanedioic acid"] },
        ],
      },
      practiceSet: [
        { prompt: "Name CH₃CH₂COOH by the IUPAC system.", answer: "Propanoic acid" },
        { prompt: "Name (CH₃)₂CHCOOH by the IUPAC system.", answer: "2-Methylpropanoic acid" },
        { prompt: "Name HOOC-COOH by the IUPAC system.", answer: "Ethanedioic acid (oxalic acid)" },
      ],
      pyqExampleId: "b70a1a3c-e677-45f2-afe8-0f66cf429be3",
      traps: [
        {
          title: "Lactic acid as the IUPAC answer",
          body: "Lactic acid is the common name. The IUPAC name is 2-hydroxypropanoic acid.",
        },
        {
          title: "Mixing up tartaric, succinic and citric acid",
          body: "Tartaric has two OH on a four-carbon diacid; succinic has none; citric has three COOH groups.",
        },
        {
          title: "Naming a hydroxy acid as an alcohol",
          body: "COOH ranks above OH, so CH₃CH(OH)COOH is a hydroxy ACID, not a propanol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcak-acid-formula",
      name: "General formula and naming esters",
      intuition:
        "An ester is an acid whose acidic H has been replaced by an alkyl group. The alkyl group from the alcohol is named first, then the acid part with -ate.",
      definition:
        "- Saturated monocarboxylic acids: **CₙH₂ₙO₂** (HCOOH, n = 1; CH₃COOH, n = 2).\n" +
        "- Esters RCOOR′ have the same general formula and are isomers of the acids.\n" +
        "- Ester name: **alkyl** (from the alcohol, R′) + **alkanoate** (from the acid, RCOO).\n" +
        "- CH₃COOC₂H₅: ethyl ethanoate (ethyl acetate). HCOOCH₃: methyl methanoate.",
      table: {
        columns: ["Ester", "From acid", "From alcohol", "Name"],
        rows: [
          { cells: ["HCOOCH₃", "Methanoic acid", "Methanol", "Methyl methanoate"] },
          { cells: ["CH₃COOCH₃", "Ethanoic acid", "Methanol", "Methyl ethanoate"] },
          { cells: ["CH₃COOC₂H₅", "Ethanoic acid", "Ethanol", "Ethyl ethanoate"] },
        ],
      },
      practiceSet: [
        { prompt: "Name CH₃CH₂COOCH₃.", answer: "Methyl propanoate" },
        { prompt: "Which acid is an isomer of methyl acetate (C₃H₆O₂)?", answer: "Propanoic acid" },
        { prompt: "What is the molecular formula of butanoic acid?", answer: "C₄H₈O₂" },
      ],
      pyqExampleId: "6fcfb475-d0f3-452a-95a5-175616162874",
      traps: [
        {
          title: "Naming the ester in the wrong order",
          body: "CH₃COOC₂H₅ is ETHYL ethanoate: the alcohol part (ethyl) comes first. Methyl propanoate is CH₃CH₂COOCH₃, a different ester.",
        },
        {
          title: "CₙH₂ₙO for acids",
          body: "CₙH₂ₙO is the aldehyde and ketone formula. Acids carry a second oxygen: CₙH₂ₙO₂.",
        },
      ],
    },
  ],
};
