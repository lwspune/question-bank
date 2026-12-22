import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_HA_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Methods of Preparation of Haloalkanes",
  title: "Making Haloalkanes: Alcohol Reagents and Halogen Exchange",
  oneLineDefinition:
    "An alcohol's OH is replaced by a halogen with thionyl chloride, a halogen acid or a phosphorus halide, and one halogen is swapped for another by the Finkelstein reaction (iodides) or the Swarts reaction (fluorides).",
  whyItMatters:
    "3 questions: the 2023 paper asked the Swarts reaction with one example, a 2025 MCQ asked the formula of thionyl chloride, and the 2026 paper asked the Finkelstein equation together with the products of haloalkanes with KCN and AgCN.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcha-oh-to-x",
      name: "From alcohols: SOCl₂, halogen acids and phosphorus halides",
      intuition:
        "Every one of these reagents does the same job: it takes away the OH group and leaves a halogen in its place. What differs is the rubbish left behind. Thionyl chloride leaves only two gases, which bubble out of the flask, so nothing has to be separated from the product.",
      definition:
        "- **Thionyl chloride, SOCl₂ (preferred):** \\(\\text{R}{-}\\text{OH} + \\text{SOCl}_2 \\rightarrow \\text{R}{-}\\text{Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow\\). Both by-products escape as gases, so the alkyl chloride is pure.\n" +
        "- **Halogen acids:** primary and secondary alcohols need HCl with anhydrous ZnCl₂ as catalyst; a tertiary alcohol only needs shaking with concentrated HCl at room temperature. Constant boiling HBr (48%) gives alkyl bromides. Reactivity of alcohols with a given acid: 3° > 2° > 1°.\n" +
        "- **Phosphorus halides:** \\(3\\text{R}{-}\\text{OH} + \\text{PCl}_3 \\rightarrow 3\\text{R}{-}\\text{Cl} + \\text{H}_3\\text{PO}_3\\) and \\(\\text{R}{-}\\text{OH} + \\text{PCl}_5 \\rightarrow \\text{R}{-}\\text{Cl} + \\text{POCl}_3 + \\text{HCl}\\). PBr₃ and PI₃ are made in the flask from red phosphorus with bromine or iodine.\n" +
        "- These methods do not work for aryl halides: the C-O bond of a phenol has partial double bond character and is hard to break.",
      table: {
        columns: ["Reagent on the alcohol", "Formula", "By-products"],
        rows: [
          { cells: ["Thionyl chloride", "SOCl₂", "SO₂ and HCl, both gases"] },
          { cells: ["Phosphorus trichloride", "PCl₃", "Phosphorous acid, H₃PO₃"] },
          { cells: ["Phosphorus pentachloride", "PCl₅", "POCl₃ and HCl"] },
          { cells: ["Hydrogen chloride with zinc chloride", "HCl and anhydrous ZnCl₂", "Water"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the equation for making 1-chloropentane from pentan-1-ol with thionyl chloride, and say why no separation of by-products is needed.",
        steps: [
          "\\(\\text{CH}_3(\\text{CH}_2)_4\\text{OH} + \\text{SOCl}_2 \\rightarrow \\text{CH}_3(\\text{CH}_2)_4\\text{Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow\\)",
          "SO₂ and HCl are gases and leave the flask, so only the alkyl chloride remains.",
        ],
        answer: "1-Chloropentane forms; the two by-products escape as gases, so the product is pure",
      },
      practiceSet: [
        { prompt: "Which catalyst is used with HCl to convert propan-1-ol into 1-chloropropane?", answer: "Anhydrous zinc chloride, ZnCl₂" },
        { prompt: "Which reacts fastest with concentrated HCl: a primary, a secondary or a tertiary alcohol?", answer: "The tertiary alcohol" },
        { prompt: "Name the two gases given off when an alcohol reacts with SOCl₂.", answer: "Sulphur dioxide (SO₂) and hydrogen chloride (HCl)" },
      ],
      pyqExampleId: "39389f23-e233-4493-8a6e-fa39941fca4d",
      traps: [
        {
          title: "Thionyl chloride mixed up with look-alike formulas",
          body: "Thionyl chloride is SOCl₂: one S, one O, two Cl. SO₂Cl₂ has two oxygens and is a different compound, and COCl₂ is phosgene. Count the atoms before you tick.",
        },
        {
          title: "ZnCl₂ used for a tertiary alcohol",
          body: "Only primary and secondary alcohols need ZnCl₂ with HCl. A tertiary alcohol reacts on shaking with concentrated HCl at room temperature.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcha-halogen-swap",
      name: "Halogen exchange: Finkelstein and Swarts, and the cyanide pair",
      intuition:
        "In a halogen exchange the alkyl group stays and only the halogen changes. Finkelstein works because of a solubility trick: in dry acetone NaI dissolves, but the NaCl or NaBr that forms does not, so it drops out and the reaction cannot run back. Swarts uses a metal fluoride to put fluorine in, which no other simple method does well.",
      definition:
        "- **Finkelstein reaction:** an alkyl chloride or bromide with NaI in dry acetone gives the alkyl iodide. NaCl or NaBr is precipitated in dry acetone, which drives the forward reaction (Le Chatelier's principle).\n" +
        "- **Swarts reaction:** an alkyl chloride or bromide is heated with a metallic fluoride such as AgF, Hg₂F₂, CoF₂ or SbF₃ to give the alkyl fluoride.\n" +
        "- **KCN and AgCN** (a substitution asked with Finkelstein in 2026): the cyanide ion can give its electron pair through carbon or through nitrogen. KCN is mainly ionic, and attack is mainly through carbon because the C-C bond is more stable than the C-N bond: the product is an alkyl cyanide (nitrile), R-CN. AgCN is mainly covalent, so nitrogen is free to give its electron pair: the product is an alkyl isocyanide, R-NC.",
      formula: {
        label: "Finkelstein reaction",
        latex: "\\text{R}{-}\\text{X} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R}{-}\\text{I} + \\text{NaX}\\downarrow",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl group" },
          { symbol: "\\(\\text{X}\\)", meaning: "Cl or Br" },
        ],
      },
      authoredExample: {
        prompt: "How will you convert 2-chloropropane into 2-iodopropane? Write the equation, name the reaction and explain why it goes to completion.",
        steps: [
          "Reagent: sodium iodide in dry acetone.",
          "\\(\\text{CH}_3\\text{CHClCH}_3 + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{CH}_3\\text{CHICH}_3 + \\text{NaCl}\\downarrow\\)",
          "NaCl does not dissolve in dry acetone and precipitates, so the back reaction cannot happen and the forward reaction goes on.",
        ],
        answer: "Finkelstein reaction: 2-chloropropane with NaI in dry acetone gives 2-iodopropane and a precipitate of NaCl",
      },
      selfCheckExample: {
        prompt: "Write the equation for preparing fluoroethane from chloroethane with mercurous fluoride, and name the reaction.",
        steps: [
          "\\(2\\text{CH}_3\\text{CH}_2\\text{Cl} + \\text{Hg}_2\\text{F}_2 \\xrightarrow{\\Delta} 2\\text{CH}_3\\text{CH}_2\\text{F} + \\text{Hg}_2\\text{Cl}_2\\)",
          "A metallic fluoride replacing Cl or Br by F is the Swarts reaction.",
        ],
        answer: "Swarts reaction: fluoroethane and mercurous chloride form",
      },
      practiceSet: [
        { prompt: "Name the main organic product when bromoethane reacts with AgCN.", answer: "Ethyl isocyanide, CH₃CH₂NC" },
        { prompt: "Name the main organic product when 2-bromobutane reacts with KCN.", answer: "2-Methylbutanenitrile, CH₃CH₂CH(CN)CH₃" },
        { prompt: "Give two metallic fluorides used in the Swarts reaction.", answer: "Any two of AgF, Hg₂F₂, CoF₂ and SbF₃" },
        { prompt: "Which solvent is used in the Finkelstein reaction?", answer: "Dry acetone" },
      ],
      pyqExampleId: "d7cf5b27-4344-4c40-9a15-12e6bfe69ecd",
      traps: [
        {
          title: "Finkelstein and Swarts swapped",
          body: "Finkelstein brings in IODINE with NaI in dry acetone. Swarts brings in FLUORINE with a metallic fluoride such as AgF or SbF₃.",
        },
        {
          title: "No reason given for Finkelstein going forward",
          body: "A 2-mark answer wants the reason as well as the equation: NaCl or NaBr is insoluble in dry acetone and precipitates, so the equilibrium moves forward.",
        },
        {
          title: "KCN and AgCN give the same product",
          body: "KCN gives the nitrile, R-CN, bonded through carbon. AgCN gives the isocyanide, R-NC, bonded through nitrogen. Say why for each: ionic KCN against covalent AgCN.",
        },
      ],
    },
  ],
};
