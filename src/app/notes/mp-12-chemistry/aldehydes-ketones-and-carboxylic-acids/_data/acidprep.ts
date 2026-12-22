import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AK_ACIDPREP_NOTE: SubtopicNote = {
  subtopicName: "Methods of Preparation of Carboxylic Acids",
  title: "Preparing Carboxylic Acids: Grignard Reagents and Oxidation",
  oneLineDefinition:
    "A Grignard reagent with dry ice, then acid, gives a carboxylic acid with one carbon more; vigorous oxidation of an alkylbenzene, oxidation of a primary alcohol, or the haloform reaction of a methyl ketone gives the acid directly.",
  whyItMatters:
    "2 questions, both from 2026: methyl magnesium bromide with dry ice (the OR of Q10, equation only) and acetophenone, bromobenzene and styrene each converted to benzoic acid (Q15). Both are equation answers, and the reagent over the arrow and the final acid step carry the marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcak-dry-ice",
      name: "Grignard reagent and carbon dioxide",
      intuition:
        "The carbon of R in a Grignard reagent behaves like a carbanion. It attacks the carbon of CO₂, so the acid gains that carbon: it has one carbon more than the alkyl halide you started from.",
      definition:
        "- A Grignard reagent reacts with **carbon dioxide (dry ice)** to give the magnesium salt of the acid; **acidifying with a mineral acid** releases the carboxylic acid.\n" +
        "- The Grignard reagent is made from an alkyl or aryl halide and magnesium in **dry ether**; water destroys it, so everything is kept dry.\n" +
        "- **Nitriles** also give acids: they are hydrolysed to amides and then to acids with H⁺ or OH⁻.\n" +
        "- Both routes turn an alkyl halide into an acid with **one carbon more** (ascending the series).",
      formula: {
        label: "Acid from a Grignard reagent",
        latex: "\\(\\text{R-MgX} + \\text{CO}_2 \\xrightarrow{\\text{dry ether}} \\text{R-COOMgX} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{R-COOH}\\)",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl or aryl group" },
          { symbol: "\\(\\text{X}\\)", meaning: "Cl, Br or I" },
        ],
      },
      authoredExample: {
        prompt: "How is propanoic acid made from bromoethane through a Grignard reagent? Write the equations.",
        steps: [
          "Make the Grignard reagent: \\(\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{Mg} \\xrightarrow{\\text{dry ether}} \\text{CH}_3\\text{CH}_2\\text{MgBr}\\)",
          "Add dry ice: \\(\\text{CH}_3\\text{CH}_2\\text{MgBr} + \\text{CO}_2 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{COOMgBr}\\)",
          "Acidify: \\(\\text{CH}_3\\text{CH}_2\\text{COOMgBr} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{CH}_3\\text{CH}_2\\text{COOH} + \\text{Mg(OH)Br}\\)",
          "Bromoethane has two carbons and propanoic acid three: CO₂ supplied the extra one.",
        ],
        answer: "Propanoic acid, CH₃CH₂COOH",
      },
      selfCheckExample: {
        prompt: "Butanoic acid is to be made from a Grignard reagent and dry ice. From which alkyl bromide must the Grignard reagent be made?",
        steps: [
          "Butanoic acid, CH₃CH₂CH₂COOH, has four carbons.",
          "One of them, the COOH carbon, comes from CO₂.",
          "So the alkyl group must have three carbons in a straight chain.",
        ],
        answer: "1-Bromopropane, CH₃CH₂CH₂Br",
      },
      practiceSet: [
        { prompt: "Which acid forms from the Grignard reagent of 2-bromopropane, dry ice and then dilute acid?", answer: "2-Methylpropanoic acid, (CH₃)₂CHCOOH" },
        { prompt: "Why is the Grignard reagent made in dry ether?", answer: "Water destroys a Grignard reagent, turning it into a hydrocarbon" },
        { prompt: "Which acid is formed when ethanenitrile, CH₃CN, is hydrolysed completely with dilute acid?", answer: "Ethanoic acid (through acetamide)" },
      ],
      pyqExampleId: "b86574eb-9142-40cb-859e-7ff80aa03f7e",
      traps: [
        {
          title: "Stopping at the magnesium salt",
          body: "Grignard reagent and CO₂ give RCOOMgX, a salt. The acid appears only after H₃O⁺, so the equation needs the second arrow.",
        },
        {
          title: "Getting the carbon count wrong",
          body: "The acid has ONE carbon more than the R of the Grignard reagent, because the COOH carbon comes from CO₂.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcak-side-chain",
      name: "Oxidation routes to benzoic acid and other acids",
      intuition:
        "Hot alkaline KMnO₄ attacks the carbon joined to the ring and burns off the rest of the side chain. However long the chain, only that one carbon stays, and it ends up as COOH.",
      definition:
        "- **Alkylbenzenes:** vigorous oxidation with chromic acid or acidic or alkaline KMnO₄ turns the **entire side chain** into COOH, whatever its length. Primary and secondary alkyl groups are oxidised this way; a **tertiary** group is not affected.\n" +
        "- Suitably substituted **alkenes** such as styrene, C₆H₅CH=CH₂, are also oxidised to acids by these reagents.\n" +
        "- **Primary alcohols** give acids with KMnO₄, or with K₂Cr₂O₇ or CrO₃ in acid (CrO₃ in acid is Jones reagent). **Aldehydes** give acids even with mild oxidising agents.\n" +
        "- **Methyl ketones** (a CH₃ on the C=O, as in acetophenone) are oxidised by sodium hypohalite to the salt of an acid with **one carbon less**, plus haloform.\n" +
        "- With alkaline KMnO₄ the first product is the potassium salt, so the acid needs **acidification** (H₃O⁺).",
      formula: {
        label: "Side chain oxidation",
        latex: "\\(\\text{C}_6\\text{H}_5\\text{-R} \\xrightarrow{\\text{KMnO}_4\\text{-KOH, heat}} \\text{C}_6\\text{H}_5\\text{COOK} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{COOH}\\)",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "a primary or secondary alkyl side chain of any length" },
        ],
      },
      authoredExample: {
        prompt: "Convert ethylbenzene into benzoic acid. Write the equations.",
        steps: [
          "Ethylbenzene, C₆H₅CH₂CH₃, has a two-carbon side chain.",
          "Hot alkaline KMnO₄ oxidises the whole side chain: the carbon on the ring becomes COO⁻ and the CH₃ is lost.",
          "\\(\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH}_3 \\xrightarrow{\\text{KMnO}_4\\text{-KOH, heat}} \\text{C}_6\\text{H}_5\\text{COOK}\\)",
          "\\(\\text{C}_6\\text{H}_5\\text{COOK} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{COOH}\\)",
        ],
        answer: "Benzoic acid, C₆H₅COOH",
      },
      selfCheckExample: {
        prompt: "Which acid does butan-1-ol give with potassium permanganate? Write the equation.",
        steps: [
          "Butan-1-ol is a primary alcohol, so it is oxidised to the acid with the same four carbons.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{OH} \\xrightarrow{\\text{KMnO}_4} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}\\)",
        ],
        answer: "Butanoic acid, CH₃CH₂CH₂COOH",
      },
      practiceSet: [
        { prompt: "Which of toluene, isopropylbenzene and tert-butylbenzene is NOT oxidised to benzoic acid by hot KMnO₄?", answer: "tert-Butylbenzene: a tertiary side chain is not affected" },
        { prompt: "What does propanone give with sodium hypoiodite?", answer: "Sodium ethanoate and iodoform, CHI₃" },
        { prompt: "What is Jones reagent?", answer: "Chromium trioxide, CrO₃, in acid" },
      ],
      pyqExampleId: "d5fcb58c-1f96-4958-a115-476cbcd53433",
      traps: [
        {
          title: "Expecting a longer acid from a longer side chain",
          body: "The whole side chain is cut back to one carbon. Ethylbenzene and propylbenzene both give benzoic acid, not a longer acid.",
        },
        {
          title: "Forgetting to acidify",
          body: "Alkaline KMnO₄ gives potassium benzoate. Benzoic acid itself appears only after H₃O⁺, so write that step.",
        },
        {
          title: "Keeping every carbon in the haloform reaction",
          body: "Hypohalite removes the CH₃ of a methyl ketone as haloform, so the acid salt has one carbon LESS than the ketone.",
        },
      ],
    },
  ],
};
