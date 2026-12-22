import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AK_ACIDPREP_NOTE: SubtopicNote = {
  subtopicName: "Methods of Preparation of Carboxylic Acids",
  title: "Preparing Carboxylic Acids: Dry Ice, Oxidation and Hydrolysis",
  oneLineDefinition:
    "A Grignard reagent with carbon dioxide (dry ice), then mineral acid, gives an acid with one carbon more than the alkyl halide; primary alcohols, aldehydes and alkylbenzenes are oxidised to acids, and nitriles, amides, esters and acid chlorides are hydrolysed to them.",
  whyItMatters:
    "1 question, the 2024 long answer (Q41, 5 marks): methyl magnesium iodide with dry ice then acid (equation, 2 marks), the IUPAC name of the acid formed (1 mark), and which of acetic acid and monochloroacetic acid is more acidic, with the reason (2 marks). Acid strength is taught on the reactions page that follows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacak-grignard-dryice",
      name: "Acids from Grignard reagents and other routes",
      intuition:
        "The carbon joined to magnesium in a Grignard reagent behaves like a carbanion. It attacks the carbon of CO₂, so the new acid keeps that carbon: it always has one carbon more than the halide the Grignard reagent was made from.",
      definition:
        "- **Grignard reagent and dry ice:** RMgX adds to carbon dioxide to give the magnesium salt RCOOMgX; acidifying with a mineral acid sets the acid free.\n" +
        "- This route, like hydrolysis of nitriles, turns an alkyl halide into an acid with **one carbon atom more** (ascending the series).\n" +
        "- **Oxidation:** primary alcohols and aldehydes give acids with KMnO₄ (neutral, acidic or alkaline) or with K₂Cr₂O₇ or CrO₃ in acid.\n" +
        "- **Alkylbenzenes:** vigorous oxidation with chromic acid or KMnO₄ turns the WHOLE side chain, whatever its length, into COOH, giving benzoic acid.\n" +
        "- **Hydrolysis:** nitriles go through amides to acids with H⁺ or OH⁻; acid chlorides, anhydrides and esters also give acids with water.",
      formula: {
        label: "Acid from a Grignard reagent",
        latex: "\\(\\text{R-MgX} + \\text{CO}_2 \\xrightarrow{\\text{dry ether}} \\text{R-COOMgX} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{R-COOH} + \\text{Mg(OH)X}\\)",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl or aryl group" },
          { symbol: "\\(\\text{X}\\)", meaning: "a halogen: Cl, Br or I" },
        ],
      },
      authoredExample: {
        prompt: "How is benzoic acid made from bromobenzene through a Grignard reagent? Write the equations.",
        steps: [
          "Make the Grignard reagent: \\(\\text{C}_6\\text{H}_5\\text{Br} + \\text{Mg} \\xrightarrow{\\text{dry ether}} \\text{C}_6\\text{H}_5\\text{MgBr}\\)",
          "Add dry ice: \\(\\text{C}_6\\text{H}_5\\text{MgBr} + \\text{CO}_2 \\rightarrow \\text{C}_6\\text{H}_5\\text{COOMgBr}\\)",
          "Acidify: \\(\\text{C}_6\\text{H}_5\\text{COOMgBr} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{COOH} + \\text{Mg(OH)Br}\\)",
          "Bromobenzene has six carbons and benzoic acid seven: the extra carbon came from CO₂.",
        ],
        answer: "Benzoic acid, C₆H₅COOH (benzenecarboxylic acid)",
      },
      selfCheckExample: {
        prompt: "3-Methylbutanoic acid, (CH₃)₂CHCH₂COOH, is to be made from a Grignard reagent and dry ice. From which alkyl bromide must the Grignard reagent come?",
        steps: [
          "The COOH carbon comes from CO₂, so remove it.",
          "What is left is the group (CH₃)₂CHCH₂, which was joined to magnesium.",
          "That group came from the bromide (CH₃)₂CHCH₂Br.",
        ],
        answer: "1-Bromo-2-methylpropane, (CH₃)₂CHCH₂Br",
      },
      practiceSet: [
        { prompt: "How many carbon atoms are in the acid formed from propylmagnesium bromide and dry ice?", answer: "Four: butanoic acid, CH₃CH₂CH₂COOH" },
        { prompt: "What does ethylbenzene give on vigorous oxidation with alkaline KMnO₄ followed by acid?", answer: "Benzoic acid: the whole side chain becomes COOH" },
        { prompt: "Which acid forms when propanenitrile, CH₃CH₂CN, is fully hydrolysed with dilute acid?", answer: "Propanoic acid, CH₃CH₂COOH (through propanamide)" },
      ],
      pyqExampleId: "07b328e4-ffe6-4116-be1a-a0e2b6c5f5f3",
      traps: [
        {
          title: "Stopping at the magnesium salt",
          body: "The Grignard reagent and CO₂ give RCOOMgX, a salt. The acid appears only after acidification, so write the second arrow with H₃O⁺.",
        },
        {
          title: "Losing count of the carbons",
          body: "The acid has ONE carbon more than the alkyl group of the Grignard reagent. An ethyl Grignard reagent gives a three-carbon acid, propanoic acid, not a two-carbon one.",
        },
        {
          title: "Writing the common name when the IUPAC name is asked",
          body: "When the paper says IUPAC name, write the name ending in oic acid: propanoic acid, not propionic acid, which is the common name.",
        },
      ],
    },
  ],
};
