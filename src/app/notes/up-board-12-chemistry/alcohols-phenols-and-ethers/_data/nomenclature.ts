import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AP_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature",
  title: "Nomenclature: IUPAC Names of Alcohols, Phenols and Ethers",
  oneLineDefinition:
    "Building the IUPAC name of an alcohol from the longest chain that holds the OH carbon, naming diols and triols, numbering substituted phenols from the OH carbon, and naming ethers as alkoxyalkanes.",
  whyItMatters:
    "12 questions, all from UP Board papers, with a naming question in every year from 2023 to 2026. The board prints a structure and asks for its IUPAC name: branched alcohols carrying two to four methyl groups (2023, 2024, 2026), a chloro alcohol and a triol (2024), phenols drawn as rings with two groups on them (2024, 2025, 2026) and ethers (2023, 2024). The name has also come as a one-mark MCQ (2023, 2026), and 2025 asked for the structures of all the alcohols of formula C₄H₁₀O.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcap-name-alcohols",
      name: "IUPAC names of alcohols, diols and triols",
      intuition:
        "Find the longest carbon chain that still contains the carbon carrying OH. That chain is the parent alkane. Drop its final e, add -ol, and put the number of the OH carbon in front of -ol. The OH group gets the lowest number first; only if both ends tie does the next substituent decide.",
      definition:
        "- **Parent chain:** the longest chain that includes the carbon bonded to OH (it need not be the longest chain in the molecule).\n" +
        "- **Numbering:** start from the end nearer the OH carbon. If the OH carbon gets the same number from both ends, give the lower set of numbers to the other substituents.\n" +
        "- **Ending:** replace the final e of the alkane by -ol: pentane gives pentan-3-ol.\n" +
        "- **Substituents** (methyl, chloro, and so on) go in front in alphabetical order, each with its number; di-, tri- and tetra- count repeats but are ignored in the alphabetical order.\n" +
        "- **Diols and triols:** keep the e of the alkane: ethane-1,2-diol, propane-1,2,3-triol (glycerol).\n" +
        "- **Isomers:** to list all the alcohols of a formula, draw every carbon chain, put OH on each different carbon, and drop repeats.",
      formula: {
        label: "Parts of an alcohol's IUPAC name",
        latex: "\\underbrace{2,2\\text{-dimethyl}}_{\\text{substituents}}\\ \\underbrace{\\text{pentan}}_{\\text{parent, e dropped}}\\text{-}\\underbrace{3}_{\\text{OH carbon}}\\text{-ol}",
      },
      authoredExample: {
        prompt: "Give the IUPAC name of \\(\\text{CH}_3-\\text{C}(\\text{CH}_3)_2-\\text{CH}(\\text{OH})-\\text{CH}_2-\\text{CH}_3\\).",
        steps: [
          "Longest chain through the OH carbon: five carbons, so the parent is pentane.",
          "From either end the OH carbon is C-3, so the OH number ties.",
          "From the left the two methyl groups are on C-2; from the right they would be on C-4. The lower set wins: 2,2.",
          "Drop the e of pentane, add -ol with its number, and put the substituents in front.",
        ],
        answer: "2,2-Dimethylpentan-3-ol",
      },
      selfCheckExample: {
        prompt: "Write and name all the alcohols of formula C₅H₁₂O that have an unbranched chain of five carbons.",
        steps: [
          "On the chain C-C-C-C-C, OH can sit on C-1, C-2 or C-3.",
          "OH on C-4 or C-5 repeats C-2 or C-1 when numbered from the other end.",
        ],
        answer: "Three: pentan-1-ol, pentan-2-ol and pentan-3-ol",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of \\(\\text{HO}-\\text{CH}_2-\\text{CH}_2-\\text{CH}_2-\\text{OH}\\).", answer: "Propane-1,3-diol" },
        { prompt: "Give the IUPAC name of \\((\\text{CH}_3)_3\\text{C}-\\text{CH}_2\\text{OH}\\).", answer: "2,2-Dimethylpropan-1-ol" },
        { prompt: "Write the structure of pentane-2,4-diol.", answer: "\\(\\text{CH}_3-\\text{CH}(\\text{OH})-\\text{CH}_2-\\text{CH}(\\text{OH})-\\text{CH}_3\\)" },
      ],
      pyqExampleId: "19b97793-69b3-42ed-8fe8-a71024538866",
      traps: [
        {
          title: "Numbering from the substituent end",
          body: "The OH group decides where numbering starts. \\((\\text{CH}_3)_2\\text{CH}-\\text{CH}_2-\\text{CH}_2-\\text{OH}\\) is 3-methylbutan-1-ol, never 2-methylbutan-4-ol.",
        },
        {
          title: "Dropping the e in a diol or triol",
          body: "With -diol or -triol the e of the alkane stays: propane-1,2,3-triol, not propan-1,2,3-triol. With a single -ol it goes: propan-1-ol.",
        },
        {
          title: "Choosing a longer chain that misses the OH carbon",
          body: "The parent chain must contain the carbon that carries OH, even if another chain in the molecule is longer. Check this first, before you count anything else.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcap-name-phenols",
      name: "IUPAC names of substituted phenols",
      intuition:
        "Phenol is itself the IUPAC name. The ring carbon that carries OH is always carbon 1. Go round the ring in the direction that reaches the other groups at the lowest numbers, and list those groups in alphabetical order in front of phenol.",
      definition:
        "- The parent name is **phenol**; the carbon bonded to OH is C-1.\n" +
        "- Number round the ring, clockwise or anticlockwise, so that the other groups get the **lowest set of locants**.\n" +
        "- If both directions give the same set, the group that comes first in **alphabetical order** gets the lower number.\n" +
        "- Common names you must also know: o-, m- and p-cresol are 2-, 3- and 4-methylphenol; catechol, resorcinol and quinol are benzene-1,2-diol, benzene-1,3-diol and benzene-1,4-diol.\n" +
        "- Neighbouring carbons are ortho (2 and 6), the next pair meta (3 and 5), the opposite carbon para (4).",
      formula: {
        label: "Parts of a substituted phenol's name",
        latex: "\\underbrace{\\text{(locants) substituents, A to Z}}_{\\text{counted from C-1, the OH carbon}} + \\text{phenol}",
      },
      authoredExample: {
        prompt: "A benzene ring carries an OH group, a CH₃ group on the carbon next to it, and an NO₂ group on the carbon opposite the OH. Give the IUPAC name.",
        steps: [
          "The OH carbon is C-1, so the carbon opposite it is C-4 whichever way you count.",
          "Counting towards the CH₃ group puts it on C-2, giving the set {2, 4}. Counting the other way puts it on C-6, giving {4, 6}. The lower set is {2, 4}.",
          "Alphabetical order: methyl before nitro.",
        ],
        answer: "2-Methyl-4-nitrophenol",
      },
      selfCheckExample: {
        prompt: "Name the three monohydric phenols of formula C₇H₈O.",
        steps: ["C₇H₈O as a phenol is a benzene ring with one OH and one CH₃.", "The CH₃ can be ortho, meta or para to the OH."],
        answer: "2-Methylphenol, 3-methylphenol and 4-methylphenol (o-, m- and p-cresol)",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of catechol.", answer: "Benzene-1,2-diol" },
        { prompt: "A ring carries OH, a CH₃ group next to the OH and a Cl atom opposite the OH. Name it.", answer: "4-Chloro-2-methylphenol (chloro before methyl in alphabetical order)" },
        { prompt: "Describe the structure of 2,4,6-trinitrophenol (picric acid).", answer: "A benzene ring with OH on C-1 and an NO₂ group on each of C-2, C-4 and C-6" },
      ],
      pyqExampleId: "627db24a-a60e-480a-9522-f62a7314d995",
      traps: [
        {
          title: "Tie broken by the wrong rule",
          body: "With bromine on one carbon next to the OH and a methyl group on the other, both directions give {2, 6}. Bromo comes first in alphabetical order, so the name is 2-bromo-6-methylphenol, not 6-bromo-2-methylphenol.",
        },
        {
          title: "Numbering from a substituent",
          body: "In a phenol, C-1 is always the OH carbon. A ring with OH and Cl opposite each other is 4-chlorophenol, not 1-chloro-4-hydroxybenzene.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcap-name-ethers",
      name: "IUPAC names of ethers",
      intuition:
        "An ether is named as an alkane carrying an alkoxy group. The larger group is the parent; the smaller group together with the oxygen becomes the prefix: CH₃O- is methoxy, C₂H₅O- ethoxy, C₆H₅O- phenoxy. The common name simply names both groups in alphabetical order and adds ether.",
      definition:
        "- **IUPAC name: alkoxyalkane.** The larger hydrocarbon group is the parent; the smaller group plus oxygen is the alkoxy prefix, with the number of the carbon it sits on.\n" +
        "- **Common name:** both groups as separate words in alphabetical order, then ether: ethyl methyl ether.\n" +
        "- On a benzene ring the ring is usually the parent: C₆H₅OCH₃ is methoxybenzene (anisole). If the chain is longer than the ring, the chain is the parent and the ring becomes phenoxy.\n" +
        "- Number the parent chain so that the alkoxy carbon gets the lowest number possible.",
      table: {
        columns: ["Ether", "Common name", "IUPAC name"],
        rows: [
          { cells: ["CH₃OC₂H₅", "Ethyl methyl ether", "Methoxyethane"] },
          {
            cells: ["C₂H₅OCH₂CH₂CH₃", "Ethyl n-propyl ether", "1-Ethoxypropane"],
            pyqExampleId: "59753426-26fa-4f68-bf01-544d2579320f",
            noteAmber: "Board 2023 asked the IUPAC name of this ether.",
          },
          { cells: ["CH₃OCH₂CH₂CH₂CH₃", "n-Butyl methyl ether", "1-Methoxybutane"] },
          { cells: ["(CH₃)₃C-O-CH₃", "tert-Butyl methyl ether", "2-Methoxy-2-methylpropane"] },
          { cells: ["C₆H₅OCH₃", "Methyl phenyl ether (anisole)", "Methoxybenzene"] },
          { cells: ["C₆H₅OC₂H₅", "Ethyl phenyl ether (phenetole)", "Ethoxybenzene"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the IUPAC name of \\(\\text{CH}_3-\\text{O}-\\text{CH}_2-\\text{CH}(\\text{CH}_3)_2\\).",
        steps: [
          "The larger group is CH₂CH(CH₃)₂, a three-carbon chain with a methyl branch: the parent is 2-methylpropane.",
          "CH₃O- is methoxy, on C-1 of that chain (numbered from the end that carries it).",
        ],
        answer: "1-Methoxy-2-methylpropane",
      },
      practiceSet: [
        { prompt: "Give the common name and the IUPAC name of CH₃OCH₃.", answer: "Dimethyl ether; methoxymethane" },
        { prompt: "Write the structure of 1-phenoxypropane.", answer: "\\(\\text{C}_6\\text{H}_5-\\text{O}-\\text{CH}_2\\text{CH}_2\\text{CH}_3\\)" },
        { prompt: "Give the IUPAC name of C₂H₅OC₂H₅.", answer: "Ethoxyethane (common name diethyl ether)" },
      ],
      pyqExampleId: "dd087755-7b77-489a-a246-9a8c28f8fc11",
      traps: [
        {
          title: "Making the smaller group the parent",
          body: "The larger group is the parent. CH₃-O-CH₂CH₂CH₃ is 1-methoxypropane, not 1-propoxymethane.",
        },
        {
          title: "Leaving out the alkoxy number",
          body: "On a chain of three or more carbons the alkoxy group needs its number: 1-ethoxypropane and 2-ethoxypropane are different ethers.",
        },
      ],
    },
  ],
};
