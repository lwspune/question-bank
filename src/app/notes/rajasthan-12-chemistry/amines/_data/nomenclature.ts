import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AM_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature",
  title: "Naming Amines: Alkanamines and the N Prefix",
  oneLineDefinition:
    "In the IUPAC system a primary amine is an alkanamine (the e of the alkane becomes amine), and in secondary and tertiary amines every group on nitrogen other than the parent is written with the locant N.",
  whyItMatters:
    "1 question, a 2025 MCQ asking the IUPAC name of a secondary amine that carries one methyl and one ethyl group on nitrogen.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcam-alkanamine",
      name: "Parent chain, position number and the N locant",
      intuition:
        "Pick the longest carbon group joined to the nitrogen and name it as an alkane, swapping its final e for amine. Every other group on that nitrogen is not part of the chain, so it cannot get a number. It gets the letter N instead, which says it sits on the nitrogen.",
      definition:
        "- **Common names:** alkyl group + amine as one word (n-butylamine). For two or three identical groups add di or tri (diethylamine).\n" +
        "- **IUPAC, primary:** replace the e of the alkane by **amine**: CH₃CH₂CH₂CH₂NH₂ is butan-1-amine.\n" +
        "- **Position:** number the chain from the end nearer NH₂: CH₃CH₂CH(NH₂)CH₃ is butan-2-amine.\n" +
        "- **Secondary and tertiary:** the longest group gives the parent amine; each other group on nitrogen is an **N-** prefix: (CH₃)₂NCH₂CH₃ is N,N-dimethylethanamine.\n" +
        "- **Diamines:** keep the e of the alkane and add **diamine**: H₂NCH₂CH₂NH₂ is ethane-1,2-diamine.\n" +
        "- **Arylamines:** C₆H₅NH₂ is aniline, an accepted IUPAC name, or benzenamine (the e of the arene replaced by amine).",
      table: {
        columns: ["Structure", "Common name", "IUPAC name"],
        rows: [
          { cells: ["CH₃CH₂CH₂CH₂NH₂", "n-Butylamine", "Butan-1-amine"] },
          { cells: ["CH₃CH₂CH(NH₂)CH₃", "sec-Butylamine", "Butan-2-amine"] },
          { cells: ["(CH₃)₂NCH₂CH₃", "Ethyldimethylamine", "N,N-Dimethylethanamine"] },
          { cells: ["CH₃CH₂NHCH₂CH₂CH₃", "Ethyl-n-propylamine", "N-Ethylpropan-1-amine"] },
          { cells: ["H₂NCH₂CH₂NH₂", "Ethylenediamine", "Ethane-1,2-diamine"] },
          { cells: ["C₆H₅N(CH₃)₂", "N,N-Dimethylaniline", "N,N-Dimethylbenzenamine"] },
          { cells: ["p-BrC₆H₄NH₂", "p-Bromoaniline", "4-Bromobenzenamine or 4-bromoaniline"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the IUPAC name of (CH₃)₂CHCH₂NH₂.",
        steps: [
          "The NH₂ group sits on a CH₂, so this is a primary amine.",
          "The longest chain through that carbon has three carbons: propane, so the parent is propanamine.",
          "Number from the NH₂ end: NH₂ on carbon 1, a methyl branch on carbon 2.",
        ],
        answer: "2-Methylpropan-1-amine",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of (CH₃CH₂)₂NH.", answer: "N-Ethylethanamine" },
        { prompt: "Write the structure of N,N-diethylpropan-1-amine.", answer: "CH₃CH₂CH₂N(CH₂CH₃)₂" },
        { prompt: "Give the IUPAC name of CH₃(CH₂)₅NH₂.", answer: "Hexan-1-amine" },
      ],
      pyqExampleId: "a8461716-9405-4ae3-befb-362d9a9f4f46",
      traps: [
        {
          title: "Taking the shorter group as the parent",
          body: "In CH₃CH₂NHCH₂CH₂CH₃ the propyl group is the longer one, so the parent is propan-1-amine and the name is N-ethylpropan-1-amine, not N-propylethanamine.",
        },
        {
          title: "Giving a number to a group on nitrogen",
          body: "A group bonded to nitrogen is marked with the letter N, never with a carbon number: N-methyl, not 1-methyl.",
        },
        {
          title: "Dropping the e before diamine",
          body: "The e of the alkane goes before amine (ethanamine) but stays before diamine: ethane-1,2-diamine, not ethan-1,2-diamine.",
        },
      ],
    },
  ],
};
