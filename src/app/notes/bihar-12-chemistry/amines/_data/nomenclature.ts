import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AM_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature",
  title: "Naming Amines",
  oneLineDefinition:
    "IUPAC names an amine as alkanamine with the NH₂ carbon numbered lowest; extra groups on nitrogen get an N- prefix; common names put the alkyl group before 'amine'.",
  whyItMatters:
    "3 questions: one from 2023 and two from 2026. The 2023 MCQ asks the IUPAC name of isopropylamine, a 2026 MCQ asks which structure is isopropylamine, and a 2026 short answer asks the structures of 2-aminoethanol and N-ethylethanamine.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcam-names",
      name: "IUPAC and common names",
      intuition:
        "Take the longest chain on the nitrogen as the parent alkane and change -e to -amine. Any other group on the nitrogen is not on the chain, so it is marked N- instead of a number.",
      definition:
        "- **Primary:** alkane -e → **-amine**, with a number for the NH₂ carbon: CH₃CH(NH₂)CH₃ is propan-2-amine.\n" +
        "- **Secondary and tertiary:** the longest group is the parent; the others are **N-alkyl**: (C₂H₅)₂NH is N-ethylethanamine; (CH₃)₂NC₂H₅ is N,N-dimethylethanamine.\n" +
        "- When OH is also present, the alcohol is named and NH₂ is a prefix **amino**: HOCH₂CH₂NH₂ is 2-aminoethanol.\n" +
        "- **Common names:** alkyl + amine: isopropylamine, diethylamine. C₆H₅NH₂ is aniline (benzenamine).",
      table: {
        columns: ["Structure", "Common name", "IUPAC name"],
        rows: [
          { cells: ["CH₃CH₂CH₂NH₂", "n-Propylamine", "Propan-1-amine"] },
          { cells: ["(CH₃)₂CHNH₂", "Isopropylamine", "Propan-2-amine"] },
          { cells: ["(C₂H₅)₂NH", "Diethylamine", "N-Ethylethanamine"] },
          { cells: ["(CH₃)₃N", "Trimethylamine", "N,N-Dimethylmethanamine"] },
          { cells: ["C₆H₅NH₂", "Aniline", "Benzenamine"] },
        ],
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of CH₃NHC₂H₅.", answer: "N-Methylethanamine" },
        { prompt: "Write the structure of butan-2-amine.", answer: "CH₃CH(NH₂)CH₂CH₃" },
        { prompt: "What is the IUPAC name of aniline?", answer: "Benzenamine" },
      ],
      pyqExampleId: "c3223e5f-cb66-4660-a947-bfdc346b85d1",
      traps: [
        {
          title: "Numbering a group on nitrogen",
          body: "A group on the nitrogen is not on the chain, so it gets N-, not a number: N-ethylethanamine, not 1-ethylethanamine.",
        },
        {
          title: "Isopropylamine as the IUPAC answer",
          body: "Isopropylamine is the common name. The IUPAC name is propan-2-amine.",
        },
      ],
    },
  ],
};
