import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CC_COVALENT_NOTE: SubtopicNote = {
  subtopicName: "Covalent Bonding in Carbon",
  title: "Covalent Bonding in Carbon",
  oneLineDefinition:
    "Carbon has four valence electrons and can neither lose nor gain four easily, so it shares electron pairs: one shared pair is a single covalent bond, two a double bond and three a triple bond, as in methane, ethene and nitrogen.",
  whyItMatters:
    "5 questions. Three are one-mark parts: the electron dot structure of methane (2023), a blank on the number of covalent bonds in C₃H₈ (2024) and an MCQ on the bonds in methane (2025). The written ones ask for the electron dot structures of ethene (2024) and of the nitrogen molecule (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtscc-dot-structure",
      name: "Shared pairs and electron dot structures",
      intuition:
        "Two atoms that each need more electrons can agree to share. Every pair they share counts for both of them, so each one reaches a full outer shell without anyone giving anything away.",
      definition:
        "- Carbon (atomic number 6) has **4 valence electrons**. Losing four would need a lot of energy; gaining four is hard because a nucleus of six protons cannot hold ten electrons well.\n" +
        "- So carbon **shares** its valence electrons. A bond formed by sharing a pair of electrons is a **covalent bond**.\n" +
        "- **Single bond:** one shared pair. **Double bond:** two shared pairs. **Triple bond:** three shared pairs.\n" +
        "- **Dot structure method:** write the symbols, show each atom's outer electrons as dots or crosses, put the shared pairs between the two atoms they join, and check that every atom has 8 outer electrons (hydrogen 2).\n" +
        "- Covalent compounds are mostly poor conductors of electricity and have low melting and boiling points, because the forces between their molecules are weak.",
      table: {
        columns: ["Molecule", "Bonds", "Shared pairs between the main atoms"],
        rows: [
          { cells: ["Methane, CH₄", "Four C-H single bonds", "One pair with each H"] },
          { cells: ["Ethene, C₂H₄", "C=C double bond and four C-H bonds", "Two pairs between the carbons"] },
          { cells: ["Ethyne, C₂H₂", "C≡C triple bond and two C-H bonds", "Three pairs between the carbons"] },
          { cells: ["Oxygen, O₂", "O=O double bond", "Two pairs"] },
          { cells: ["Nitrogen, N₂", "N≡N triple bond", "Three pairs, one lone pair on each N"] },
        ],
      },
      practiceSet: [
        { prompt: "How many electron pairs are shared between the two oxygen atoms in an oxygen molecule?", answer: "Two (a double bond)" },
        { prompt: "How many electrons does each hydrogen atom have around it in a molecule of ethane?", answer: "Two" },
        { prompt: "Why are covalent compounds poor conductors of electricity?", answer: "Their bonds are formed by sharing electrons, so no ions are formed" },
      ],
      pyqExampleId: "16bdebae-4565-4315-888e-e29b625c0382",
      traps: [
        {
          title: "Nitrogen with a double bond",
          body: "Each nitrogen atom has 5 valence electrons and needs 3 more, so the atoms share THREE pairs (N≡N). Do not forget the lone pair left on each atom.",
        },
        {
          title: "Ethene drawn with single bonds",
          body: "Ethene has a DOUBLE bond: two shared pairs between the carbons. With only one pair, each carbon would be left short of 8 outer electrons.",
        },
        {
          title: "Carbon shown as an ion",
          body: "Carbon forms neither C⁴⁺ nor C⁴⁻ in its compounds here. It SHARES electrons, so a dot structure shows shared pairs, never a charge.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtscc-bond-count",
      name: "Counting covalent bonds in an alkane",
      intuition:
        "In a straight chain of carbon atoms, neighbouring carbons are joined by one bond each, and every hydrogen hangs on by one bond. Count the two kinds and add them.",
      definition:
        "- An alkane has the general formula CₙH₂ₙ₊₂ and only **single bonds**.\n" +
        "- A chain of **n** carbon atoms has **n − 1** C-C bonds.\n" +
        "- Each of the **2n + 2** hydrogen atoms makes **one** C-H bond.\n" +
        "- Total covalent bonds = (n − 1) + (2n + 2) = **3n + 1**.\n" +
        "- In a fill in the blank, write the total; in a written answer, show the C-C and C-H counts as well.",
      formula: {
        label: "Covalent bonds in an alkane with n carbon atoms",
        latex: "\\text{bonds} = (n - 1) + (2n + 2) = 3n + 1",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of carbon atoms in the alkane" },
        ],
      },
      authoredExample: {
        prompt: "How many covalent bonds are present in a molecule of hexane, \\(\\text{C}_6\\text{H}_{14}\\)?",
        steps: [
          "Given: \\(n = 6\\), hydrogen atoms \\(= 14\\).",
          "C-C bonds \\(= n - 1 = 6 - 1 = 5\\).",
          "C-H bonds \\(= 14\\), one for each hydrogen.",
          "Total \\(= 5 + 14 = 19\\). Check: \\(3n + 1 = 3 \\times 6 + 1 = 19\\).",
        ],
        answer: "19 covalent bonds",
      },
      selfCheckExample: {
        prompt: "How many covalent bonds are present in heptane, \\(\\text{C}_7\\text{H}_{16}\\)?",
        steps: [
          "C-C bonds \\(= 7 - 1 = 6\\); C-H bonds \\(= 16\\).",
          "Total \\(= 6 + 16 = 22\\) (and \\(3 \\times 7 + 1 = 22\\)).",
        ],
        answer: "22",
      },
      practiceSet: [
        { prompt: "How many C-C bonds are there in nonane, C₉H₂₀?", answer: "8" },
        { prompt: "How many covalent bonds in all are there in octane, C₈H₁₈?", answer: "25" },
        { prompt: "Write the general formula of an alkane.", answer: "CₙH₂ₙ₊₂" },
      ],
      pyqExampleId: "d6b5180d-6d92-45f9-bd08-09c1fcba9e02",
      traps: [
        {
          title: "Counting only the C-H bonds",
          body: "The bonds between the carbon atoms count too. For a chain of n carbons add n − 1 C-C bonds to the hydrogen count.",
        },
        {
          title: "n C-C bonds instead of n − 1",
          body: "Six carbons in a row have only FIVE links between them, like six beads on a string with five gaps.",
        },
      ],
    },
  ],
};
