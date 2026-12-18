import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_CC_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature and Isomerism",
  title: "IUPAC Names, Common Names and Structural Isomerism",
  oneLineDefinition:
    "An IUPAC name is built as prefix, parent and suffix from the parent alkane, the functional group and a number for its position; structural isomers share one molecular formula but have different structural formulae.",
  whyItMatters:
    "21 questions, three of them from board papers: a table of common names, structural formulae and IUPAC names (2019 and 2023) and the IUPAC name of a three-carbon alcohol with its -OH on the middle carbon (2022). The rest are the textbook exercises on isomers, naming structures and writing structures from names.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-cc-isomerism",
      name: "Structural isomerism",
      intuition:
        "Four carbon atoms can stand in a line or form a T. Both shapes carry ten hydrogens, so the molecular formula is the same, but they are two different compounds.",
      definition:
        "- **Structural isomerism:** the phenomenon in which compounds having different structural formulae have the same molecular formula.\n" +
        "- Isomers are **different compounds**, because their structural formulae are different.\n" +
        "- Isomerism is one reason the number of carbon compounds is so large.\n" +
        "- Common names show the difference: **n-** (normal) for the straight chain and **i-** (iso) for the branched chain, as in n-butane and i-butane.\n" +
        "- A branch needs at least four carbon atoms. With three, a 'branch' is only the same straight chain drawn bent.",
      table: {
        columns: ["Molecular formula", "Structural formulae", "Names"],
        rows: [
          { cells: ["C₃H₈", "One: a straight chain CH₃-CH₂-CH₃", "Propane (no isomer)"] },
          {
            cells: ["C₄H₁₀", "Two: a straight chain CH₃-CH₂-CH₂-CH₃ and a branched chain CH₃-CH(CH₃)-CH₃", "n-butane and isobutane (i-butane)"],
            pyqExampleId: "cfc40d83-1367-4d74-a22e-97171e0fc2bc",
          },
          { cells: ["C₃H₄", "CH≡C-CH₃, a straight chain with a triple bond (the compound the book names)", "Propyne, an alkyne"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the three structural formulae for C₅H₁₂ and name them.",
        steps: [
          "Straight chain of five carbons: \\(\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{CH}_2-\\text{CH}_3\\), n-pentane.",
          "Four carbons in a chain with one branch on the second carbon: \\(\\text{CH}_3-\\text{CH}(\\text{CH}_3)-\\text{CH}_2-\\text{CH}_3\\), i-pentane.",
          "Three carbons in a chain with two branches on the middle carbon: \\(\\text{C}(\\text{CH}_3)_4\\), neo-pentane.",
          "All three have five carbons and twelve hydrogens.",
        ],
        answer: "n-pentane, i-pentane and neo-pentane",
      },
      practiceSet: [
        { prompt: "Define structural isomerism.", answer: "The phenomenon in which compounds having different structural formulae have the same molecular formula" },
        { prompt: "What do n and i stand for in n-butane and i-butane?", answer: "Normal (straight chain) and iso (branched chain)" },
        { prompt: "What is the least number of carbon atoms needed for a branched chain?", answer: "Four" },
      ],
      pyqExampleId: "cfc40d83-1367-4d74-a22e-97171e0fc2bc",
      traps: [
        {
          title: "A bent chain is not a new isomer",
          body: "Bending a straight chain on paper does not change it. Check whether any carbon is joined to three or four other carbons; if not, it is the same straight chain.",
        },
        {
          title: "Isomers with the same structural formula",
          body: "It is the other way round: isomers have the SAME molecular formula and DIFFERENT structural formulae.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-cc-iupac",
      name: "Naming a structure by IUPAC rules",
      intuition:
        "Read the structure in three passes: count the carbons for the parent name, spot the functional group for the ending, then number the chain to say where the group sits.",
      definition:
        "- **Step 1:** count the carbon atoms of the straight chain (including the carbon of -CHO or -COOH). The alkane with that many carbons is the **parent**. For a double bond change 'ane' to 'ene'; for a triple bond, 'ane' to 'yne'.\n" +
        "- **Step 2:** replace the last 'e' of the parent name by the condensed name of the functional group as a **suffix**: -OH ol, -CHO al, -CO- one, -COOH oic acid, -NH₂ amine. **Exception:** a halogen is always a **prefix** (chloro, bromo, iodo) and the parent keeps its 'e'.\n" +
        "- **Step 3:** number the carbon atoms from one end. The carbon of -CHO or -COOH is always number 1. Otherwise choose the direction that gives the **smaller number** to the carbon carrying the functional group.\n" +
        "- Separate a digit and a letter by a small horizontal line. Numbering is usually not needed for a two-carbon chain.",
      formula: {
        label: "Order of the units in an IUPAC name",
        latex: "\\text{prefix-parent-suffix}",
        symbols: [
          { symbol: "\\(\\text{parent}\\)", meaning: "the alkane with the same number of carbon atoms" },
          { symbol: "\\(\\text{suffix}\\)", meaning: "condensed name of the functional group: ol, al, one, oic acid, amine" },
          { symbol: "\\(\\text{prefix}\\)", meaning: "a halogen: chloro, bromo or iodo" },
        ],
      },
      authoredExample: {
        prompt: "Write the IUPAC name of \\(\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{CHO}\\).",
        steps: [
          "Step 1: the chain has four carbon atoms, counting the carbon of -CHO. Parent: butane.",
          "Step 2: the functional group is -CHO (al). Replace the 'e' of butane: butanal.",
          "Step 3: the carbon of -CHO is number 1, so no number is written.",
        ],
        answer: "Butanal",
      },
      selfCheckExample: {
        prompt: "Write the IUPAC name of \\(\\text{CH}_3-\\text{CH}_2-\\text{CO}-\\text{CH}_2-\\text{CH}_3\\).",
        steps: [
          "Step 1: five carbon atoms, so the parent is pentane.",
          "Step 2: the group -CO- is a ketone (one): pentanone.",
          "Step 3: from either end the carbonyl carbon is the third carbon, so the number is 3.",
        ],
        answer: "Pentan-3-one",
      },
      practiceSet: [
        { prompt: "Write the IUPAC name of \\(\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{CH}_2-\\text{COOH}\\).", answer: "Pentanoic acid" },
        { prompt: "Write the IUPAC name of \\(\\text{CH}_3-\\text{CH}=\\text{CH}_2\\).", answer: "Propene" },
        { prompt: "Write the IUPAC name of \\(\\text{CH}_3-\\text{CH}_2-\\text{Br}\\).", answer: "Bromoethane" },
      ],
      pyqExampleId: "0a8c443e-6a0b-4cfe-a257-473bcd7b1ef3",
      traps: [
        {
          title: "Forgetting the carbon of -COOH or -CHO",
          body: "In \\(\\text{CH}_3-\\text{CH}_2-\\text{COOH}\\) there are three carbons, not two: the name is propanoic acid.",
        },
        {
          title: "Numbering from the wrong end",
          body: "For a group not at the end of the chain, number from the end that gives it the smaller number: butan-2-one, never butan-3-one.",
        },
        {
          title: "Halogen written as a suffix",
          body: "Chloro, bromo and iodo always go in front: chloroethane, not ethanechloride.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-cc-structures",
      name: "Writing a structural formula from an IUPAC name",
      intuition:
        "Undo the name. The parent tells how many carbons to draw, the ending tells which group to attach, and the number tells which carbon gets it.",
      definition:
        "- Read the **parent** (meth 1, eth 2, prop 3, but 4, pent 5 carbons) and draw that many carbons in a straight chain.\n" +
        "- Read the **ending or prefix** and attach the group: ol -OH, al -CHO at the end, one -CO- inside the chain, oic acid -COOH at the end, amine -NH₂, chloro or bromo -Cl or -Br.\n" +
        "- Put the group on the carbon given by the **number**.\n" +
        "- Fill the remaining valencies with hydrogen so that every carbon has four bonds.",
      authoredExample: {
        prompt: "Write the structural formula of propanal.",
        steps: [
          "Parent: propane, so three carbon atoms.",
          "Ending 'al': an aldehyde group -CHO, which is always at the end (carbon number 1).",
          "Fill hydrogens: \\(\\text{CH}_3-\\text{CH}_2-\\text{CHO}\\).",
        ],
        answer: "CH₃-CH₂-CHO",
      },
      selfCheckExample: {
        prompt: "Write the structural formula of methanamine.",
        steps: [
          "Parent: methane, so one carbon atom.",
          "Ending 'amine': attach -NH₂.",
          "The carbon takes three hydrogens: \\(\\text{CH}_3-\\text{NH}_2\\).",
        ],
        answer: "CH₃-NH₂",
      },
      practiceSet: [
        { prompt: "Write the structural formula of ethanal.", answer: "\\(\\text{CH}_3-\\text{CHO}\\)" },
        { prompt: "Write the structural formula of butan-2-ol.", answer: "\\(\\text{CH}_3-\\text{CH}(\\text{OH})-\\text{CH}_2-\\text{CH}_3\\)" },
        { prompt: "Write the structural formula of 1-chloropropane.", answer: "\\(\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{Cl}\\)" },
      ],
      pyqExampleId: "df84df5f-f0e1-4796-8327-a0cab258abc0",
      traps: [
        {
          title: "A ketone on the end carbon",
          body: "A -CO- group at the end of a chain would carry a hydrogen and become -CHO, an aldehyde. A ketone group is always inside the chain.",
        },
        {
          title: "Too many carbons for methanal",
          body: "Methanal has one carbon only, the carbon of the -CHO group itself: HCHO.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-cc-commonnames",
      name: "Common names and IUPAC names",
      intuition:
        "Common names came first, given in many different ways. IUPAC names follow one logic, so each compound gets one unique name. The board asks you to move between the two.",
      definition:
        "- **Common names:** the names scientists gave when few carbon compounds were known, in a variety of ways. They are still used for compounds common in the laboratory.\n" +
        "- As the number of compounds grew, common names caused confusion, so the **International Union for Pure and Applied Chemistry (IUPAC)** put forward a system based on structure, accepted all over the world, that gives each compound a unique name.\n" +
        "- Learn the ten pairs in the table: the board copies them into 'complete the table' questions.",
      table: {
        columns: ["Common name", "Structural formula", "IUPAC name"],
        rows: [
          {
            cells: ["Ethylene", "CH₂=CH₂", "Ethene"],
            pyqExampleId: "9b4abdda-6878-4dd8-b971-f0ffffb47a74",
            noteAmber: "Board 2019 and 2023 asked a table of these names.",
          },
          { cells: ["Acetylene", "HC≡CH", "Ethyne"] },
          { cells: ["Acetic acid", "CH₃-COOH", "Ethanoic acid"] },
          { cells: ["Methyl alcohol", "CH₃-OH", "Methanol"] },
          { cells: ["Ethyl alcohol", "CH₃-CH₂-OH", "Ethanol"] },
          { cells: ["Acetaldehyde", "CH₃-CHO", "Ethanal"] },
          { cells: ["Acetone", "CH₃-CO-CH₃", "Propanone"] },
          { cells: ["Ethyl methyl ketone", "CH₃-CO-CH₂-CH₃", "Butanone"] },
          { cells: ["Ethyl amine", "CH₃-CH₂-NH₂", "Ethanamine"] },
          { cells: ["n-propyl chloride", "CH₃-CH₂-CH₂-Cl", "1-chloropropane"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the IUPAC names of ethyl alcohol and acetaldehyde.",
        steps: [
          "Ethyl alcohol is \\(\\text{CH}_3-\\text{CH}_2-\\text{OH}\\): two carbons with -OH, ethanol.",
          "Acetaldehyde is \\(\\text{CH}_3-\\text{CHO}\\): two carbons with -CHO, ethanal.",
        ],
        answer: "Ethanol and ethanal",
      },
      practiceSet: [
        { prompt: "What is the common name of propanone?", answer: "Acetone" },
        { prompt: "What is the IUPAC name of n-propyl chloride?", answer: "1-chloropropane" },
        { prompt: "What is the common name of ethanamine?", answer: "Ethyl amine" },
      ],
      pyqExampleId: "9b4abdda-6878-4dd8-b971-f0ffffb47a74",
      traps: [
        {
          title: "Ethylene is not ethane",
          body: "Ethylene has a double bond, CH₂=CH₂, so its IUPAC name is ethene. Ethane is the saturated CH₃-CH₃.",
        },
        {
          title: "Methanol written as CH₄",
          body: "Methyl alcohol is CH₃-OH: one carbon, three hydrogens on it and the -OH group.",
        },
      ],
    },
  ],
};
