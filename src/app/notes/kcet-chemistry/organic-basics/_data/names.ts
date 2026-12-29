import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_OG_NAMES_NOTE: SubtopicNote = {
  subtopicName: "Names and Isomers",
  title: "Names and Isomers",
  oneLineDefinition:
    "IUPAC names from formulas and figures, and compounds that share one molecular formula.",
  whyItMatters:
    "7 questions, half of the chapter, 6 of them EASY.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccog-iupac",
      name: "IUPAC names",
      intuition:
        "A name tells three things in order: what hangs on the chain, how long the chain is, and which group rules.",
      definition:
        "- Pick the principal group first. Order: acid > ester > amide > nitrile > aldehyde > ketone > alcohol > amine.\n" +
        "- The chain must hold that group, and a carboxylic carbon is always C-1.\n" +
        "- A lower group becomes a prefix: ketone **oxo**, alcohol **hydroxy**, halogen **halo**.\n" +
        "- Double and triple bonds together: give the lowest set of numbers. **In a tie, the double bond wins** the lower number.\n" +
        "- In the name, \"ene\" is written before \"yne\".",
      visualizationSlug: "carb-functional-groups",
      formula: {
        label: "Pattern of a name",
        latex: "\\text{prefix}+\\text{chain}+\\text{ene/yne}+\\text{suffix}",
      },
      authoredExample: {
        prompt: "Name \\(\\mathrm{CH_3-CH(OH)-CH_2-COOH}\\).",
        steps: [
          "The acid carbon is C-1, and the chain has 4 carbons.",
          "OH is on C-3 and becomes hydroxy.",
        ],
        answer: "3-hydroxybutanoic acid",
      },
      selfCheckExample: {
        prompt: "Name \\(\\mathrm{HC\\equiv C-CH_2-CH=CH_2}\\).",
        steps: [
          "From either end the numbers are 1 and 4: a tie.",
          "The double bond gets 1.",
        ],
        answer: "Pent-1-en-4-yne",
      },
      practiceSet: [
        { prompt: "Name of \\(\\mathrm{CH_3-CO-CH_2-CH_3}\\)?", answer: "butan-2-one" },
        { prompt: "Prefix for a ketone in an acid?", answer: "oxo" },
        { prompt: "Name of \\(\\mathrm{(CH_3)_2C=CH_2}\\)?", answer: "2-methylpropene" },
        { prompt: "Name of \\(\\mathrm{CH_3-CH_2-CHO}\\)?", answer: "propanal" },
      ],
      pyqExampleId: "c2e7f42b-68f7-43af-be8d-8bf993791c7e",
      traps: [
        {
          title: "Both groups as suffixes",
          body: "\"Dioxopentanol\" and \"dione with hydroxy\" treat the \\(\\mathrm{COOH}\\) as two groups. C=O and OH on one carbon are a single acid group.",
        },
        {
          title: "Naming the triple bond first",
          body: "Hexa-1-yn-3,5-diene and hexa-5-yn-1,3-diene both put yne before ene. The order in a name is ene, then yne.",
        },
        {
          title: "Chain not the longest",
          body: "\"1,1,2,2-tetramethylethene\" takes a chain of two carbons. The longest chain through the double bond has four.",
        },
        {
          title: "Number left out",
          body: "\"2,3-dimethylbutene\" does not say where the double bond is. The full name has but-2-ene.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccog-isomers",
      name: "Structural isomers",
      intuition:
        "Isomers use the same atoms but join them in another way. So check the molecular formula first, then ask what differs.",
      definition:
        "- **Chain**: different carbon skeleton. **Position**: same skeleton and group, different place.\n" +
        "- **Functional**: different functional group. Aldehyde and ketone, alcohol and ether, acid and ester.\n" +
        "- **Metamers**: different alkyl groups on the two sides of O, N, S or CO.\n" +
        "- Chain isomers of alkanes: \\(\\mathrm{C_4H_{10}}\\) 2, \\(\\mathrm{C_5H_{12}}\\) 3, \\(\\mathrm{C_6H_{14}}\\) 5, \\(\\mathrm{C_7H_{16}}\\) 9.\n" +
        "- A ring or a double bond takes away 2 H from \\(\\mathrm{C_nH_{2n+2}}\\).",
      formula: {
        label: "Alkane isomers",
        latex: "\\mathrm{C_4:2},\\quad \\mathrm{C_5:3},\\quad \\mathrm{C_6:5},\\quad \\mathrm{C_7:9}",
      },
      authoredExample: {
        prompt: "What kind of isomers are \\(\\mathrm{CH_3OCH_3}\\) and \\(\\mathrm{C_2H_5OH}\\)?",
        steps: [
          "Both are \\(\\mathrm{C_2H_6O}\\).",
          "One is an ether and the other an alcohol.",
        ],
        answer: "Functional isomers",
      },
      selfCheckExample: {
        prompt: "Is methylcyclopentane an isomer of hexane?",
        steps: [
          "It has 6 carbons and one ring: \\(\\mathrm{C_6H_{12}}\\).",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Propan-1-ol and propan-2-ol?", answer: "position isomers" },
        { prompt: "Chain isomers of \\(\\mathrm{C_4H_{10}}\\)?", answer: "2" },
        { prompt: "Butane and 2-methylpropane?", answer: "chain isomers" },
        { prompt: "Diethyl ether and methyl propyl ether?", answer: "metamers" },
      ],
      pyqExampleId: "48f13229-36a9-444a-bad1-ea9f1c411c55",
      traps: [
        {
          title: "Counting a ring as an isomer",
          body: "Ethylcyclobutane has six carbons, just as hexane has. Count the hydrogens too: 12, not 14.",
        },
        {
          title: "Same molecule drawn twice",
          body: "A bent chain is still the same chain. Name each drawing, and equal names mean one isomer.",
        },
        {
          title: "Position isomers for ketone and aldehyde",
          body: "The C=O seems to have moved from C-2 to C-1. On an end carbon it makes an aldehyde, a new functional group.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccog-stereo",
      name: "Enantiomers and other stereoisomers",
      intuition:
        "Two hands have the same size and weight, yet they do not fit on each other. Enantiomers are such a pair.",
      definition:
        "- **Enantiomers**: mirror images that do not overlap. They need a **chiral** carbon, with four different groups.\n" +
        "- Same melting point, boiling point, density and solubility. They turn plane-polarised light by equal angles in **opposite** directions.\n" +
        "- **Racemic mixture**: equal amounts of both, no rotation.\n" +
        "- **cis and trans** isomers have different boiling points; the cis form is often more polar.\n" +
        "- Straight chains boil higher than branched ones.",
      visualizationSlug: "imat-chirality-mirror",
      formula: {
        label: "Chiral carbon",
        latex: "C\\ \\text{with four different groups}",
      },
      authoredExample: {
        prompt: "Does butan-2-ol have a chiral carbon?",
        steps: [
          "C-2 carries H, OH, \\(\\mathrm{CH_3}\\) and \\(\\mathrm{C_2H_5}\\): four different groups.",
        ],
        answer: "Yes, C-2",
      },
      selfCheckExample: {
        prompt: "Is propan-2-ol optically active?",
        steps: [
          "Its C-2 has two \\(\\mathrm{CH_3}\\) groups.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Rotation of a racemic mixture?", answer: "0" },
        { prompt: "Higher boiling: n-pentane or neopentane?", answer: "n-pentane" },
        { prompt: "More polar: cis or trans but-2-ene?", answer: "cis" },
        { prompt: "Do enantiomers have the same density?", answer: "yes" },
      ],
      pyqExampleId: "f2d7c644-ba2f-418a-83fa-655935da3a7e",
      traps: [
        {
          title: "Same formula, same boiling point",
          body: "Hexane and neohexane are isomers, but the branched one boils lower. Only mirror images share all such properties.",
        },
        {
          title: "cis and trans are not mirror images",
          body: "They have the same bonds with a different shape in space, so their boiling points differ.",
        },
      ],
    },
  ],
};
