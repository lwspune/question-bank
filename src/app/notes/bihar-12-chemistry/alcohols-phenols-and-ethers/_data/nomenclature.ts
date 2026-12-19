import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AP_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature",
  title: "IUPAC Names of Alcohols and Their Isomers",
  oneLineDefinition:
    "An alcohol is named by replacing the -e of the alkane with -ol, choosing the longest chain that holds the OH carbon and numbering so the OH gets the lowest number; C₄H₁₀O has four alcohol isomers.",
  whyItMatters:
    "3 questions: two from 2024 and one from 2025. A 2024 short answer asks the IUPAC names of two alcohols (one of them a diol). The MCQs ask the name of (CH₃)₂CHCH₂OH (2024) and how many alcohols have the formula C₄H₁₀O (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcap-iupac",
      name: "Naming alcohols",
      intuition:
        "The OH group is the main group, so it decides everything: the chain must contain its carbon, and the numbering starts from the end nearer to it.",
      definition:
        "- Choose the longest chain containing the carbon that carries OH.\n" +
        "- Number from the end nearer the OH; the OH gets the lowest number.\n" +
        "- Replace the final -e of the alkane by **-ol**, with the locant: propan-2-ol.\n" +
        "- Two or three OH groups: keep the -e and add **-diol**, **-triol**: ethane-1,2-diol, butane-1,3-diol.\n" +
        "- Name and number the branches as prefixes: 2-methylpropan-1-ol.",
      table: {
        columns: ["Formula", "Common name", "IUPAC name"],
        rows: [
          { cells: ["CH₃CH₂CH₂OH", "n-Propyl alcohol", "Propan-1-ol"] },
          { cells: ["(CH₃)₂CHCH₂OH", "Isobutyl alcohol", "2-Methylpropan-1-ol"] },
          { cells: ["(CH₃)₃COH", "tert-Butyl alcohol", "2-Methylpropan-2-ol"] },
          { cells: ["HOCH₂CH₂OH", "Ethylene glycol", "Ethane-1,2-diol"] },
          { cells: ["HOCH₂CH(OH)CH₂OH", "Glycerol", "Propane-1,2,3-triol"] },
        ],
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of CH₃CH(OH)CH₂CH₃.", answer: "Butan-2-ol" },
        { prompt: "Give the IUPAC name of (CH₃)₂CHCH(OH)CH₃.", answer: "3-Methylbutan-2-ol" },
        { prompt: "Give the IUPAC name of HOCH₂CH₂CH₂OH.", answer: "Propane-1,3-diol" },
      ],
      pyqExampleId: "753377e0-55eb-4ed9-9aba-c89af4394642",
      traps: [
        {
          title: "-ol and -al confused",
          body: "-OL is an alcohol (OH); -AL is an aldehyde (CHO). One letter changes the class of compound.",
        },
        {
          title: "Dropping the e before -diol",
          body: "Keep the e before a consonant: ethane-1,2-diol, not ethan-1,2-diol.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcap-isomers",
      name: "Counting alcohol isomers of C₄H₁₀O",
      intuition:
        "Draw every carbon skeleton of four carbons, then put the OH on every different carbon of each. Positions that are mirror copies of one another count once.",
      definition:
        "- Four carbons give two skeletons: a straight chain and a branched one (isobutane).\n" +
        "- **Straight chain:** OH on an end carbon (butan-1-ol) or an inner carbon (butan-2-ol).\n" +
        "- **Branched chain:** OH on an end carbon (2-methylpropan-1-ol) or the central carbon (2-methylpropan-2-ol).\n" +
        "- So C₄H₁₀O has **4 alcohols**; the other 3 isomers of C₄H₁₀O are ethers (metamers and position isomers).",
      formula: {
        label: "Isomers of C₄H₁₀O",
        latex: "\\text{C}_4\\text{H}_{10}\\text{O}: \\ 4 \\ \\text{alcohols} + 3 \\ \\text{ethers} = 7 \\ \\text{isomers}",
      },
      authoredExample: {
        prompt: "How many alcohol isomers have the formula C₃H₈O? Name them.",
        steps: [
          "Three carbons give one skeleton, a straight chain.",
          "OH on an end carbon: propan-1-ol. OH on the middle carbon: propan-2-ol.",
        ],
        answer: "2: propan-1-ol and propan-2-ol",
      },
      selfCheckExample: {
        prompt: "Which isomer of C₄H₁₀O is a tertiary alcohol?",
        steps: ["The OH must sit on a carbon bonded to three carbons: the central carbon of the branched skeleton."],
        answer: "2-Methylpropan-2-ol",
      },
      practiceSet: [
        { prompt: "How many ethers have the formula C₃H₈O?", answer: "One: methoxyethane, CH₃OC₂H₅" },
        { prompt: "Name the secondary alcohol of formula C₄H₁₀O.", answer: "Butan-2-ol" },
      ],
      pyqExampleId: "5045c309-e897-42dd-8b2b-dcaf8a82ed97",
      traps: [
        {
          title: "Counting ethers as alcohols",
          body: "C₄H₁₀O has 7 isomers, but only 4 are ALCOHOLS. The other 3 are ethers.",
        },
      ],
    },
  ],
};
