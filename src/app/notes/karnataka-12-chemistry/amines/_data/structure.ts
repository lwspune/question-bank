import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AM_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Structure of Amines",
  title: "Inside an Amine: sp³ Nitrogen, a Lone Pair and a Pyramid",
  oneLineDefinition:
    "The nitrogen of every amine is sp³ hybridised: three orbitals bond to hydrogen or carbon and the fourth holds an unshared pair, so the molecule is pyramidal with bond angles a little under 109.5°.",
  whyItMatters:
    "1 question, a 2025 MCQ on the hybridisation of nitrogen in trimethylamine. The same unshared pair is the reason amines are bases, which the 2025 and 2026 papers also asked, and the long answers expect IUPAC names, so this page also teaches how amines are classified and named.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacam-sp3-pyramid",
      name: "sp³ nitrogen and the pyramidal shape",
      intuition:
        "Think of ammonia with one or more of its hydrogens swapped for carbon groups. Nitrogen still makes three bonds and still keeps one pair of electrons to itself. Four electron pairs point to the corners of a tetrahedron, but only three of them hold atoms, so the atoms form a pyramid with nitrogen at the top.",
      definition:
        "- Nitrogen in an amine is **trivalent** and carries **one unshared pair** of electrons, just as in ammonia.\n" +
        "- Its orbitals are **sp³ hybridised**: three sp³ orbitals overlap with orbitals of hydrogen or carbon, and the **fourth sp³ orbital holds the lone pair**.\n" +
        "- So the geometry of amines is **pyramidal**.\n" +
        "- The lone pair repels the bonding pairs more strongly than they repel each other, so the C-N-E angle (E is C or H) is **less than 109.5°**: in trimethylamine it is **108°**.\n" +
        "- That same lone pair is what a proton takes when an amine acts as a base.",
      table: {
        columns: ["Feature", "In an amine", "Reason"],
        rows: [
          { cells: ["Bonds on nitrogen", "Three σ bonds", "Nitrogen is trivalent"] },
          { cells: ["Fourth orbital", "Holds the unshared pair", "No atom is bonded there"] },
          { cells: ["Hybridisation", "sp³", "Three bond pairs and one lone pair"] },
          { cells: ["Shape", "Pyramidal", "Only three corners of the tetrahedron carry atoms"] },
          { cells: ["C-N-C angle in (CH₃)₃N", "108°", "The lone pair pushes the bonds closer together"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the shape of the N-methylmethanamine molecule, (CH₃)₂NH?", answer: "Pyramidal, with nitrogen at the top" },
        { prompt: "How many σ bonds does the nitrogen atom of ethanamine form, and what fills its fourth orbital?", answer: "Three σ bonds; the fourth sp³ orbital holds an unshared pair of electrons" },
        { prompt: "Why is the bond angle at nitrogen in an amine below 109.5°?", answer: "The unshared pair repels the bonding pairs more strongly and squeezes them together" },
      ],
      pyqExampleId: "de0e6c8c-edb9-4f7a-b0c2-49b45cc61cce",
      traps: [
        {
          title: "Three bonds read as sp²",
          body: "Count the lone pair too. Three σ bonds and one unshared pair make four electron pairs, so nitrogen is sp³, exactly as in ammonia.",
        },
        {
          title: "Tetrahedral for the shape",
          body: "The four electron pairs point to the corners of a tetrahedron, but the shape is named from the atoms only. Three atoms round nitrogen give a pyramidal shape, with an angle of 108° rather than 109.5°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacam-classify-name",
      name: "Primary, secondary, tertiary and their IUPAC names",
      intuition:
        "Start from ammonia, NH₃, and count how many of its hydrogens have been replaced by carbon groups. One replaced gives a primary amine, two a secondary amine, three a tertiary amine. The name then follows the carbon chain on the nitrogen, with every other group on the nitrogen written as an N- prefix.",
      definition:
        "- **Primary (1°):** RNH₂, one hydrogen of NH₃ replaced. **Secondary (2°):** R₂NH. **Tertiary (3°):** R₃N.\n" +
        "- The class depends on **how many groups sit on nitrogen**, not on the kind of carbon that carries the nitrogen.\n" +
        "- **IUPAC name of a primary amine:** the alkane name with its last e replaced by **amine**, and a number for the carbon that holds NH₂: CH₃CH₂CH₂CH₂NH₂ is butan-1-amine.\n" +
        "- **Secondary and tertiary amines:** the longest group on nitrogen gives the parent name; each other group becomes an **N-** prefix, so (CH₃)₂NCH₂CH₃ is named as an ethanamine with two N-methyl groups.\n" +
        "- **Common names:** the alkyl groups then amine, as one word (ethylamine, triethylamine). C₆H₅NH₂ is aniline, which IUPAC also accepts (benzenamine).",
      formula: {
        label: "The three classes of amine",
        latex: "\\text{RNH}_2\\ (1^\\circ) \\qquad \\text{R}_2\\text{NH}\\ (2^\\circ) \\qquad \\text{R}_3\\text{N}\\ (3^\\circ)",
        symbols: [{ symbol: "\\(\\text{R}\\)", meaning: "an alkyl or aryl group; the groups may be the same or different" }],
      },
      authoredExample: {
        prompt:
          "Classify each amine as primary, secondary or tertiary and give its IUPAC name: (i) CH₃CH₂NHCH₂CH₂CH₃ (ii) (C₂H₅)₂NCH₃ (iii) CH₃CH₂CH(NH₂)CH₃",
        steps: [
          "(i) Nitrogen carries two groups and one H, so it is secondary. The longer group is propyl, so the parent is propan-1-amine and the ethyl group is an N- prefix: N-ethylpropan-1-amine.",
          "(ii) Nitrogen carries three groups and no H, so it is tertiary. The longest group is ethyl, so the parent is ethanamine; the other ethyl and the methyl are N- prefixes: N-ethyl-N-methylethanamine.",
          "(iii) Nitrogen carries one group and two H, so it is primary. The chain has four carbons and NH₂ is on carbon 2 counting from the nearer end: butan-2-amine.",
        ],
        answer: "(i) secondary, N-ethylpropan-1-amine; (ii) tertiary, N-ethyl-N-methylethanamine; (iii) primary, butan-2-amine",
      },
      selfCheckExample: {
        prompt: "Is propan-2-amine, (CH₃)₂CHNH₂, a primary or a secondary amine?",
        steps: [
          "The class of an amine counts the groups on nitrogen, not on carbon.",
          "Nitrogen here carries one carbon group and two hydrogens.",
        ],
        answer: "Primary, even though the NH₂ sits on a secondary carbon",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of (CH₃CH₂CH₂)₂NH and its class.", answer: "N-Propylpropan-1-amine, a secondary amine" },
        { prompt: "Write the structure of N,N-diethylpropan-1-amine.", answer: "CH₃CH₂CH₂N(CH₂CH₃)₂, a tertiary amine" },
        { prompt: "Give the IUPAC name of C₆H₅NHCH₃.", answer: "N-Methylaniline (N-methylbenzenamine), a secondary amine" },
      ],
      traps: [
        {
          title: "Classing an amine like an alcohol",
          body: "For alcohols the carbon decides the class; for amines the nitrogen does. (CH₃)₃CNH₂ is a primary amine because nitrogen holds one group.",
        },
        {
          title: "A number for a group on nitrogen",
          body: "A group on nitrogen gets the letter N, not a number. Write N-methylbutan-1-amine, never 1-methylbutanamine for CH₃NHCH₂CH₂CH₂CH₃.",
        },
      ],
    },
  ],
};
