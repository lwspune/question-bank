import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AK_CARBONYL_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature and Structure of Carbonyl Group",
  title: "Naming Aldehydes and Ketones, and the Shape of C=O",
  oneLineDefinition:
    "An aldehyde is named from its longest chain with the CHO carbon as C-1 and the ending -al; a ketone takes -one, numbered from the end nearer the C=O; common names mark positions with Greek letters α, β, γ instead of numbers.",
  whyItMatters:
    "1 question, a 2025 Part A MCQ asking the IUPAC name of an aldehyde with a bromine on its chain. Two of its wrong options mix a common name with a number and a third puts the bromine on the wrong carbon, so the mark goes to the student who counts the CHO carbon as C-1.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacak-iupac",
      name: "IUPAC and common names of carbonyl compounds",
      intuition:
        "Find the C=O first. In an aldehyde the CHO carbon always sits at the end of the chain, so it is always C-1 and its number is never written. In a ketone the C=O lies inside the chain, so you number from the end that gives it the smaller number, and you do write that number.",
      definition:
        "- **Shape of C=O:** the carbonyl carbon is **sp² hybridised**. Its three σ bonds lie in one plane about 120° apart, and its unused p orbital makes a π bond with oxygen.\n" +
        "- **Polarity:** oxygen pulls the shared electrons towards itself, so the carbon is the **electrophilic** end and the oxygen the **nucleophilic** end.\n" +
        "- **Aldehydes (IUPAC):** take the longest chain that contains the CHO carbon, number it from that carbon, and change the alkane's final e to **al** (butane gives butanal).\n" +
        "- **Ketones (IUPAC):** change the final e to **one** and number from the end nearer the C=O (pentan-2-one).\n" +
        "- **Substituents** are written in front in alphabetical order, each with the number of its carbon.\n" +
        "- **Common names** end in aldehyde (from the acid's common name) and show positions by **Greek letters**: the α-carbon is the one joined to the CHO, then β, then γ. So C-2 is α and C-3 is β.",
      table: {
        columns: ["Structure", "Common name", "IUPAC name"],
        rows: [
          { cells: ["CH₃CH(Cl)CHO", "α-Chloropropionaldehyde", "2-Chloropropanal"] },
          { cells: ["(CH₃)₂CHCHO", "Isobutyraldehyde", "2-Methylpropanal"] },
          { cells: ["CH₃CH=CHCHO", "Crotonaldehyde", "But-2-enal"] },
          { cells: ["CH₃COCH₂CH₂CH₃", "Methyl n-propyl ketone", "Pentan-2-one"] },
          { cells: ["C₆H₅COCH₃", "Acetophenone", "1-Phenylethanone"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the IUPAC name of CH₃CH₂CH(CH₃)CH₂CHO.",
        steps: [
          "The CHO carbon is C-1. Counting along the chain: CHO (C-1), CH₂ (C-2), CH(CH₃) (C-3), CH₂ (C-4), CH₃ (C-5).",
          "Five carbons in the chain make the parent pentanal.",
          "The methyl branch sits on C-3.",
        ],
        answer: "3-Methylpentanal",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of CH₃COCH(CH₃)CH₃.", answer: "3-Methylbutan-2-one" },
        { prompt: "Write the condensed formula of 4-chloropentan-2-one.", answer: "CH₃COCH₂CH(Cl)CH₃" },
        { prompt: "In butanal, which carbon is the β-carbon?", answer: "C-3, the second carbon away from the CHO carbon" },
      ],
      pyqExampleId: "51647c3d-58e9-4dae-9a43-9b3f9468780c",
      traps: [
        {
          title: "Leaving the CHO carbon out of the chain count",
          body: "The CHO carbon is part of the parent chain and is C-1. CH₃CH₂CH₂CHO has four chain carbons, so it is butanal, not propanal.",
        },
        {
          title: "Mixing the two naming systems",
          body: "Numbers go with the IUPAC ending al; Greek letters go with the common ending aldehyde. A name such as 2-bromobutyraldehyde belongs to neither system and is marked wrong.",
        },
        {
          title: "Numbering an aldehyde from the branch end",
          body: "For a ketone you choose the end nearer the C=O. For an aldehyde there is no choice: numbering always starts at the CHO carbon, even if a substituent then gets a larger number.",
        },
      ],
    },
  ],
};
