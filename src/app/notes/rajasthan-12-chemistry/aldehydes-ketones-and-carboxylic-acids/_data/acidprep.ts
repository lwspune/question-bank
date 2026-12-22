import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AK_ACIDPREP_NOTE: SubtopicNote = {
  subtopicName: "Methods of Preparation of Carboxylic Acids",
  title: "Preparing Carboxylic Acids: Grignard Reagent with Dry Ice, Oxidation, Nitriles",
  oneLineDefinition:
    "A Grignard reagent adds to carbon dioxide to give a magnesium salt that acid turns into a carboxylic acid with one carbon more; primary alcohols, alkylbenzenes and nitriles also give carboxylic acids.",
  whyItMatters:
    "1 question, the 2023 OR of Q20: methyl magnesium bromide with CO₂ in dry ether, then acid, with the formula and name of both products. Its second part, a short note on Rosenmund reduction, belongs to the preparation of aldehydes. Learn the two-step sequence with the intermediate salt, because a 'find x and y' question gives marks for each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcak-grignard-co2",
      name: "Carboxylic acids from Grignard reagents and dry ice",
      intuition:
        "In R-MgX the carbon bonded to magnesium carries extra electron density and acts as a nucleophile. It attacks the carbon of CO₂, so the new COO group is joined to R. Acid then swaps MgX for H. The acid has one carbon more than R.",
      definition:
        "- A Grignard reagent reacts with **carbon dioxide (dry ice)** in **dry ether** to give the **halomagnesium salt** of the acid, R-COOMgX.\n" +
        "- **Acidifying with a mineral acid** (H₃O⁺) gives the carboxylic acid and Mg(OH)X.\n" +
        "- **From primary alcohols:** KMnO₄, K₂Cr₂O₇ or CrO₃ in acid (Jones reagent) oxidise R-CH₂OH to R-COOH.\n" +
        "- **From alkylbenzenes:** vigorous oxidation with chromic acid or KMnO₄ turns the whole side chain into COOH, whatever its length (a primary or secondary alkyl group).\n" +
        "- **From nitriles and amides:** hydrolysis with H⁺ or OH⁻ goes nitrile to amide to acid.",
      formula: {
        label: "Grignard route to a carboxylic acid",
        latex: "\\(\\text{R-MgX} + \\text{CO}_2 \\xrightarrow{\\text{dry ether}} \\text{R-COOMgX} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{R-COOH} + \\text{Mg(OH)X}\\)",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl or aryl group" },
          { symbol: "\\(\\text{X}\\)", meaning: "a halogen: Cl, Br or I" },
        ],
      },
      authoredExample: {
        prompt: "Convert 1-bromobutane into pentanoic acid through a Grignard reagent. Write each step.",
        steps: [
          "Make the Grignard reagent in dry ether: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{Br} + \\text{Mg} \\xrightarrow{\\text{dry ether}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{MgBr}\\)",
          "Add dry ice: \\(\\text{CH}_3(\\text{CH}_2)_3\\text{MgBr} + \\text{CO}_2 \\rightarrow \\text{CH}_3(\\text{CH}_2)_3\\text{COOMgBr}\\)",
          "Acidify: \\(\\text{CH}_3(\\text{CH}_2)_3\\text{COOMgBr} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{CH}_3(\\text{CH}_2)_3\\text{COOH} + \\text{Mg(OH)Br}\\)",
          "Four carbons in the halide, five in the acid: the extra one came from CO₂.",
        ],
        answer: "Pentanoic acid, CH₃(CH₂)₃COOH",
      },
      selfCheckExample: {
        prompt: "2,2-Dimethylpropanoic acid, (CH₃)₃CCOOH, is to be made from a Grignard reagent and dry ice. Which alkyl bromide is needed?",
        steps: [
          "Remove the COOH carbon, which CO₂ supplies: the group left is (CH₃)₃C, the tert-butyl group.",
          "The Grignard reagent is (CH₃)₃CMgBr, made from the bromide with magnesium.",
        ],
        answer: "2-Bromo-2-methylpropane, (CH₃)₃CBr",
      },
      practiceSet: [
        { prompt: "Ethylbenzene is heated with alkaline KMnO₄ and then acidified. Name the acid formed.", answer: "Benzoic acid: the whole side chain becomes COOH" },
        { prompt: "Which acid is formed when propanenitrile, CH₃CH₂CN, is hydrolysed completely?", answer: "Propanoic acid, CH₃CH₂COOH (through propanamide)" },
        { prompt: "Name the acid formed when butan-1-ol is oxidised with acidified K₂Cr₂O₇.", answer: "Butanoic acid, CH₃CH₂CH₂COOH" },
      ],
      pyqExampleId: "c3692541-ec30-4e9e-9529-ed3e527302e3",
      traps: [
        {
          title: "Writing the acid as the first product",
          body: "The Grignard reagent and CO₂ give the SALT, R-COOMgX. The acid appears only after H₃O⁺, so a 'find x and y' answer has x as the salt and y as the acid.",
        },
        {
          title: "Getting the carbon count wrong",
          body: "CO₂ adds one carbon. The acid always has one carbon more than the alkyl group of the Grignard reagent.",
        },
        {
          title: "Leaving out dry ether",
          body: "Water destroys a Grignard reagent, turning it into an alkane. Write dry ether over the first arrow.",
        },
      ],
    },
  ],
};
