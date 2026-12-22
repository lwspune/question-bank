import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AK_CARBOXYL_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature and Structure of Carboxyl Group",
  title: "Naming Carboxylic Acids and Where the Old Names Come From",
  oneLineDefinition:
    "The carboxyl group, COOH, is a carbonyl group joined to a hydroxyl group; IUPAC names end in -oic acid with the COOH carbon as C-1, while common names recall the natural source: formic acid from ants, acetic acid from vinegar, butyric acid from butter.",
  whyItMatters:
    "1 question, a 2026 Exam 1 Part A MCQ asking the main natural source of acetic acid. Its wrong options (milk, red ant, butter) are the sources of other compounds, so the mark goes to the student who knows which acid each source named.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacak-acid-names",
      name: "Common names, sources and IUPAC names of acids",
      intuition:
        "Carboxylic acids were among the first organic compounds taken from nature, so many still carry names that point to where they were found. Learn the Latin word and the source comes with it: formica is ant, acetum is vinegar, butyrum is butter.",
      definition:
        "- **Carboxyl group:** a carbonyl group joined to a hydroxyl group, written COOH. Acids may be aliphatic (RCOOH) or aromatic (ArCOOH).\n" +
        "- **Common names** end in **ic acid** and come from the Latin or Greek name of the source: formic acid (HCOOH) from **red ants**, acetic acid (CH₃COOH) from **vinegar**, butyric acid from **rancid butter**.\n" +
        "- **IUPAC names:** change the final e of the alkane to **oic acid**. The COOH carbon is **C-1**, and branches are numbered from it.\n" +
        "- **Structure:** the bonds to the carboxyl carbon lie in one plane, about 120° apart. The carboxyl carbon is **less electrophilic** than the carbonyl carbon of an aldehyde or ketone, because the OH shares its lone pair through resonance.\n" +
        "- **Use:** ethanoic acid is used as a solvent and as vinegar in the food industry.",
      table: {
        columns: ["Formula", "Common name", "Named after", "IUPAC name"],
        rows: [
          { cells: ["HCOOH", "Formic acid", "Red ants (Latin formica)", "Methanoic acid"] },
          { cells: ["CH₃COOH", "Acetic acid", "Vinegar (Latin acetum)", "Ethanoic acid"] },
          { cells: ["CH₃CH₂CH₂COOH", "Butyric acid", "Rancid butter (Latin butyrum)", "Butanoic acid"] },
          { cells: ["HOOC-COOH", "Oxalic acid", "A dicarboxylic acid", "Ethanedioic acid"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the IUPAC name of CH₃CH₂CH(CH₃)COOH.",
        steps: [
          "The COOH carbon is C-1; the chain then runs CH(CH₃) (C-2), CH₂ (C-3), CH₃ (C-4).",
          "Four chain carbons make the parent butanoic acid.",
          "The methyl branch is on C-2.",
        ],
        answer: "2-Methylbutanoic acid",
      },
      practiceSet: [
        { prompt: "Why is the carboxyl carbon of ethanoic acid less electrophilic than the carbonyl carbon of ethanal?", answer: "The lone pair on the OH oxygen is shared with the C=O through resonance, which lowers the positive charge on the carbon" },
        { prompt: "Write the IUPAC name of butyric acid.", answer: "Butanoic acid" },
        { prompt: "What is the bond angle around the carboxyl carbon?", answer: "About 120°, with all three bonds in one plane" },
      ],
      pyqExampleId: "54bc4015-5346-4446-a24d-3303cc82a465",
      traps: [
        {
          title: "Matching acetic acid to red ants",
          body: "Red ants gave formic acid and rancid butter gave butyric acid. Acetic acid takes its name from vinegar.",
        },
        {
          title: "Numbering the acid chain from the far end",
          body: "The COOH carbon is always C-1. A methyl on the carbon next to COOH is on C-2, never on the last carbon of the chain.",
        },
      ],
    },
  ],
};
