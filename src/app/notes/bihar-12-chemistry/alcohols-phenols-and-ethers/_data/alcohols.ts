import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AP_ALCOHOLS_NOTE: SubtopicNote = {
  subtopicName: "Alcohols and Phenols",
  title: "Alcohols and Phenols: Solubility, Oxidation and Tests",
  oneLineDefinition:
    "Alcohols dissolve in water by hydrogen bonding; primary alcohols oxidise to aldehydes and acids, secondary to ketones, tertiary resist (and give alkenes over hot copper); the Lucas test tells the three apart, and phenol is told from an alcohol by FeCl₃ and bromine water.",
  whyItMatters:
    "11 questions, the biggest page of the chapter: three from 2023, two from 2024, four from 2025 and two from 2026. Short answers ask how to distinguish primary, secondary and tertiary alcohols (2024), alcohol from phenol, why alcohols dissolve in water better than alkanes, and why ethanol is not dried over CaCl₂ (2025). The MCQs ask which compound fails the iodoform test, which gives acetone and which dissolves in water (2023), Lucas reagent (2024), what methanol oxidises to (2025), and the FeCl₃ colour of phenol and the alcohol that gives an alkene over hot copper (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcap-solubility",
      name: "Hydrogen bonding and solubility of alcohols",
      intuition:
        "The OH group of an alcohol can form hydrogen bonds with water, just as water molecules do with each other. An alkane of the same size has nothing to bond with, so it stays apart from water.",
      definition:
        "- Lower alcohols are miscible with water: their -OH forms **hydrogen bonds** with water molecules.\n" +
        "- Alkanes, CHCl₃, CCl₄ and CS₂ cannot hydrogen bond with water, so they are insoluble.\n" +
        "- Solubility falls as the alkyl group grows (the non-polar part takes over).\n" +
        "- Alcohols boil higher than alkanes and ethers of similar mass, also because of hydrogen bonding.\n" +
        "- **Ethanol is not dried with anhydrous CaCl₂:** it forms an addition compound (alcoholate), CaCl₂·4C₂H₅OH. Quicklime (CaO) is used instead.",
      table: {
        columns: ["Compound", "Hydrogen bonds with water?", "Solubility in water"],
        rows: [
          { cells: ["Methanol", "Yes", "Miscible"] },
          { cells: ["Ethanol", "Yes", "Miscible"] },
          { cells: ["Butane", "No", "Insoluble"] },
          { cells: ["Carbon tetrachloride", "No", "Insoluble"] },
        ],
      },
      practiceSet: [
        { prompt: "Which boils higher, ethanol or methoxymethane (both C₂H₆O)?", answer: "Ethanol: its molecules are hydrogen bonded" },
        { prompt: "Which drying agent is used for ethanol?", answer: "Quicklime (CaO)" },
        { prompt: "Why does the solubility of alcohols in water fall from methanol to pentanol?", answer: "The non-polar alkyl part grows and outweighs the OH group" },
      ],
      pyqExampleId: "383d35ea-ebcf-415c-9b4d-4c972d4ca9fa",
      traps: [
        {
          title: "CaCl₂ as a drying agent for every liquid",
          body: "CaCl₂ combines with alcohols (and amines) themselves, so it cannot be used to dry ethanol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcap-oxidation",
      name: "Oxidation, the Lucas test and hot copper",
      intuition:
        "Oxidation removes the hydrogens from the OH carbon. A primary carbon has two to give and goes on to an acid; a secondary has one and stops at a ketone; a tertiary has none, so it resists.",
      definition:
        "- **Acidified K₂Cr₂O₇:** primary → aldehyde → carboxylic acid (same number of carbons): \\(\\text{CH}_3\\text{OH} \\rightarrow \\text{HCHO} \\rightarrow \\text{HCOOH}\\). Secondary → ketone: \\(\\text{CH}_3\\text{CH(OH)CH}_3 \\xrightarrow{[\\text{O}]} \\text{CH}_3\\text{COCH}_3\\). Tertiary: resists.\n" +
        "- **Hot copper at 573 K:** primary → aldehyde, secondary → ketone (dehydrogenation); tertiary → alkene (dehydration).\n" +
        "- **Lucas test:** Lucas reagent = conc. HCl + anhydrous ZnCl₂. Turbidity (insoluble alkyl chloride): tertiary at once, secondary in about 5 minutes, primary not at room temperature.",
      table: {
        columns: ["Test", "Primary", "Secondary", "Tertiary"],
        rows: [
          { cells: ["Lucas reagent", "No turbidity in the cold", "Turbid in about 5 min", "Turbid at once"] },
          { cells: ["Acidified K₂Cr₂O₇", "Aldehyde, then acid", "Ketone", "No reaction"] },
          { cells: ["Hot Cu, 573 K", "Aldehyde", "Ketone", "Alkene"] },
        ],
      },
      practiceSet: [
        { prompt: "What does ethanol give on oxidation with acidified K₂Cr₂O₇?", answer: "Ethanal, then ethanoic acid" },
        { prompt: "What is Lucas reagent?", answer: "Concentrated HCl with anhydrous ZnCl₂" },
        { prompt: "Which alcohol gives butanone on oxidation?", answer: "Butan-2-ol" },
      ],
      pyqExampleId: "e97b8c72-ff3b-49af-ba21-0d1396a3b6a8",
      traps: [
        {
          title: "Oxidation adds a carbon",
          body: "Oxidation keeps the SAME number of carbons: methanol gives formic acid (HCOOH), not acetic acid.",
        },
        {
          title: "Tertiary alcohol over hot copper gives a ketone",
          body: "A tertiary alcohol has no H on its OH carbon to lose, so hot copper DEHYDRATES it to an alkene.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcap-phenol-tests",
      name: "Telling alcohols and phenols apart; the iodoform test",
      intuition:
        "In phenol the OH sits on a benzene ring, which makes it weakly acidic and very reactive towards bromine. Simple tests show the difference at once.",
      definition:
        "- **Phenol** has OH on an sp² ring carbon; it is weakly acidic (dissolves in NaOH as sodium phenoxide). Alcohols are neutral.\n" +
        "- **Neutral FeCl₃:** phenol gives a violet colour; alcohols do not.\n" +
        "- **Bromine water:** phenol gives a white precipitate of 2,4,6-tribromophenol; alcohols do not.\n" +
        "- **Iodoform test** (I₂ + NaOH, yellow CHI₃): given by alcohols with a CH₃CH(OH)- group (ethanol, propan-2-ol) and by CH₃CO- compounds. Methanol, propan-1-ol and benzyl alcohol do not give it.",
      table: {
        columns: ["Test", "Alcohol (ethanol)", "Phenol"],
        rows: [
          { cells: ["Litmus", "Neutral", "Weakly acidic"] },
          { cells: ["NaOH", "No reaction", "Dissolves as sodium phenoxide"] },
          { cells: ["Neutral FeCl₃", "No colour", "Violet colour"] },
          { cells: ["Bromine water", "No change", "White precipitate"] },
        ],
      },
      practiceSet: [
        { prompt: "What precipitate does phenol give with bromine water?", answer: "White 2,4,6-tribromophenol" },
        { prompt: "Does propan-2-ol give the iodoform test?", answer: "Yes: it has a CH₃CH(OH)- group" },
        { prompt: "Does phenol dissolve in NaOH solution?", answer: "Yes: it forms sodium phenoxide" },
      ],
      pyqExampleId: "2ac98894-2cae-47bf-a1fa-842bbe2a0efd",
      traps: [
        {
          title: "Bromine water gives a colour with phenol",
          body: "Bromine water gives a WHITE PRECIPITATE; the VIOLET COLOUR comes from neutral FeCl₃.",
        },
        {
          title: "Every alcohol gives iodoform",
          body: "Only alcohols with CH₃CH(OH)- do. Benzyl alcohol, methanol and propan-1-ol fail the test.",
        },
      ],
    },
  ],
};
