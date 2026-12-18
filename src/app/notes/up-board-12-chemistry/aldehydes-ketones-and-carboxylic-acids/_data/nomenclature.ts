import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AK_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature and Structure of Carbonyl Group",
  title: "The Carbonyl Group and Naming Aldehydes and Ketones",
  oneLineDefinition:
    "The C=O group is flat and polar, with an electron-poor carbon; aldehydes take the ending -al with the -CHO carbon as C-1, and ketones take -one numbered from the end nearer the C=O.",
  whyItMatters:
    "12 questions, all from UP Board papers of 2024, 2025 and 2026. Ten ask the IUPAC name of a given aldehyde or ketone (two in 2024, five in 2025, three in 2026), often as one part of a 2-mark or 5-mark question that then goes on to its reactions. 2025 also asked the nature of the carbonyl and carboxyl groups, and a 2026 MCQ asked which of four structures is an aldehyde.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcak-carbonyl",
      name: "The carbonyl group: shape, polarity and aldehyde or ketone",
      intuition:
        "Think of the carbonyl carbon as a flat triangle with oxygen at one corner. Oxygen is greedy for electrons, so it pulls the shared pair of the double bond towards itself. The carbon is left a little positive, and that positive carbon is the spot every reagent in this chapter aims at.",
      definition:
        "- The carbonyl carbon is **sp² hybridised**. Its three sigma bonds lie in **one plane**, about **120°** apart.\n" +
        "- The fourth electron of the carbon sits in a p orbital, which overlaps a p orbital of oxygen to make the **pi bond**. Oxygen also keeps **two lone pairs**.\n" +
        "- Oxygen is more electronegative, so the C=O bond is **polarised**: the carbon is an **electrophilic (Lewis acid)** centre and the oxygen a **nucleophilic (Lewis base)** centre. A resonance form with C⁺ and O⁻ explains this polarity.\n" +
        "- Carbonyl compounds have large **dipole moments** and are more polar than ethers.\n" +
        "- In an **aldehyde** the carbonyl carbon carries at least one **hydrogen** (the -CHO group). In a **ketone** it carries **two carbon groups**.\n" +
        "- In the **carboxyl group** -COOH the carbon is also sp² and its bonds lie in one plane at about 120°, but a lone pair of the -OH oxygen is shared with the C=O by resonance, so the carboxyl carbon is **less electrophilic** than a carbonyl carbon.",
      table: {
        columns: ["Point", "Carbonyl group (aldehydes, ketones)", "Carboxyl group (acids)"],
        rows: [
          {
            cells: ["Hybridisation of carbon", "sp², three sigma bonds in one plane", "sp², three sigma bonds in one plane"],
            pyqExampleId: "808db074-37d4-46c6-b3dc-5d1837799798",
            noteAmber: "UP Board 2025 asked to explain the nature of both groups in one 2-mark answer: give the hybridisation, the polarity and what each group does.",
          },
          { cells: ["Bond angle", "About 120°", "About 120°"] },
          { cells: ["What sits on the carbon", "H and R (aldehyde) or R and R' (ketone)", "R (or H) and an -OH group"] },
          { cells: ["Polarity", "Cδ⁺=Oδ⁻, the carbon is electrophilic", "Also polar, but the -OH lone pair lowers the positive charge on the carbon"] },
          { cells: ["Typical behaviour", "Nucleophilic addition to the C=O", "Loses H⁺ (acidic); the carbon is a weaker target for nucleophiles"] },
          {
            cells: ["Aldehyde or ketone", "-CHO means aldehyde; C=O between two carbons means ketone", "Not either: -COOH is its own group"],
            pyqExampleId: "853c7871-a12a-4bdc-9bd5-ba592317e91e",
            noteAmber: "UP Board 2026 MCQ: of four structures, only the one with H on the C=O carbon (ethanal) is an aldehyde.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In propanone, a cyanide ion attacks the carbon of the C=O group and not the oxygen. Explain why.",
        steps: [
          "Oxygen is more electronegative than carbon, so it draws the electrons of the C=O bond towards itself.",
          "The carbon is left with a partial positive charge: it is an electrophilic centre.",
          "CN⁻ is electron rich (a nucleophile), so it is attracted to the electron-poor carbon, not to the electron-rich oxygen.",
        ],
        answer: "The C=O bond is polarised (Cδ⁺, Oδ⁻); the nucleophile CN⁻ goes to the positive carbon",
      },
      practiceSet: [
        { prompt: "What is the hybridisation of the carbonyl carbon, and what shape is the group around it?", answer: "sp²; trigonal planar, bonds about 120° apart" },
        { prompt: "Which of CH₃CH₂CHO and CH₃COCH₃ is a ketone? Give the reason.", answer: "CH₃COCH₃ (propanone): its carbonyl carbon carries two carbon groups and no hydrogen" },
        { prompt: "Why is the carboxyl carbon of ethanoic acid less electrophilic than the carbonyl carbon of ethanal?", answer: "A lone pair of the -OH oxygen is shared with the C=O by resonance, which lowers the positive charge on the carbon" },
      ],
      pyqExampleId: "808db074-37d4-46c6-b3dc-5d1837799798",
      traps: [
        {
          title: "Writing sp³ for the carbonyl carbon",
          body: "The carbonyl carbon has a double bond, so it is sp² and flat. It becomes sp³ only after a nucleophile has added to it. Writing sp³ for the group itself loses the mark.",
        },
        {
          title: "Giving only the shape when asked the nature of the group",
          body: "\"Nature of the carbonyl group\" needs three things: sp² and planar, polarised with Cδ⁺ and Oδ⁻, and the result (nucleophilic addition at the carbon). One of the three alone is half an answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcak-iupac",
      name: "IUPAC names of aldehydes and ketones",
      intuition:
        "Pick the longest chain that contains the carbonyl carbon and name it as the alkane. Swap the final -e for -al (aldehyde) or -one (ketone). Then decide where counting starts: an aldehyde always starts at its own -CHO carbon, a ketone starts at whichever end gives the C=O the smaller number.",
      definition:
        "- **Ending:** alkan**e** becomes alkan**al** for -CHO and alkan**one** for a ketone C=O.\n" +
        "- **Aldehyde:** the -CHO carbon is **C-1**, so no position number is written for it (pentanal, not pentan-1-al).\n" +
        "- **Ketone:** number from the end **nearer the C=O** and write its position (hexan-3-one).\n" +
        "- **Branches and other groups** go in front as prefixes, in **alphabetical order** (bromo before methyl), each with its position.\n" +
        "- **Double bond:** the -en- goes into the stem with its own number (pent-3-en-2-one, prop-2-enal).\n" +
        "- **Cyclic ketone:** the ring C=O carbon is C-1 (3-methylcyclopentanone).\n" +
        "- **-CHO on a ring:** add **carbaldehyde** to the ring name, and count the ring from the carbon carrying -CHO. On a benzene ring the name is **benzaldehyde** and groups are numbered from it (2-methylbenzaldehyde).\n" +
        "- **Both -CHO and a ketone C=O:** the aldehyde decides the ending (-al) and the ketone oxygen becomes the prefix **oxo**.\n" +
        "- **Aryl ketones:** IUPAC names them as a substituted alkanone (1-phenylethan-1-one); the common name adds the acyl group to **phenone** (acetophenone).",
      formula: {
        label: "From the alkane name to the carbonyl name",
        latex: "\\text{alkane} \\;\\rightarrow\\; \\text{alkan}\\mathbf{al}\\ (\\text{-CHO, C-1}) \\quad \\text{or} \\quad \\text{alkan-}n\\text{-}\\mathbf{one}\\ (n \\text{ as small as possible})",
        symbols: [
          { symbol: "\\(n\\)", meaning: "position of the ketone C=O, counted from the nearer end" },
        ],
      },
      authoredExample: {
        prompt: "Write the IUPAC names of (i) \\(\\text{CH}_3\\text{CH}_2\\text{CH(CH}_3)\\text{CH}_2\\text{CHO}\\) and (ii) \\(\\text{CH}_3\\text{COCH}_2\\text{CH(CH}_3)\\text{CH}_2\\text{CH}_3\\).",
        steps: [
          "(i) Aldehyde: start at the -CHO carbon. C-1 is CHO, C-2 is CH₂, C-3 carries the methyl, then C-4 and C-5.",
          "(i) Five carbons in the chain: pentanal, with a methyl on C-3.",
          "(ii) Ketone: the longest chain through the C=O has six carbons.",
          "(ii) From the left the C=O is C-2; from the right it would be C-5. Take the smaller number, so the methyl lands on C-4.",
        ],
        answer: "(i) 3-Methylpentanal; (ii) 4-methylhexan-2-one",
      },
      selfCheckExample: {
        prompt: "Name \\(\\text{OHC-CH}_2\\text{-CO-CH}_2\\text{-CH}_3\\), which has both an aldehyde and a ketone group.",
        steps: [
          "The aldehyde is the principal group, so the name ends in -al and the -CHO carbon is C-1.",
          "The chain has five carbons: C-1 CHO, C-2 CH₂, C-3 the ketone C=O, C-4 CH₂, C-5 CH₃.",
          "The ketone oxygen on C-3 is written as the prefix oxo.",
        ],
        answer: "3-Oxopentanal",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of CH₃CH₂CH₂COCH₃.", answer: "Pentan-2-one" },
        { prompt: "Give the IUPAC name of C₆H₅CH₂CHO.", answer: "2-Phenylethanal" },
        { prompt: "Give the IUPAC name of CH₃CH=CHCOCH₃.", answer: "Pent-3-en-2-one (number from the end nearer the C=O)" },
        { prompt: "Give the IUPAC name of a benzene ring carrying -CHO with a chlorine atom para to it.", answer: "4-Chlorobenzaldehyde" },
      ],
      pyqExampleId: "07291ba4-7b8d-43a4-bfaa-1b4d08ae3a63",
      traps: [
        {
          title: "Numbering a ketone from the wrong end",
          body: "Count from both ends and keep the one that gives the C=O the smaller number, even if the branch then gets a bigger number. The ketone group decides the direction, not the methyl.",
        },
        {
          title: "Putting prefixes in number order",
          body: "Prefixes go in alphabetical order, not in order of position: a bromo group is written before a methyl group whatever their numbers.",
        },
        {
          title: "Writing benzaldehyde with a phenyl prefix",
          body: "When -CHO sits directly on the ring, the parent name is benzaldehyde and other ring groups are numbered from the -CHO carbon (2-methylbenzaldehyde). 'Phenyl' is used only when the ring hangs on a chain, as in 2-phenylethanal.",
        },
      ],
    },
  ],
};
