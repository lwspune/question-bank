import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AK_ACIDPREP_NOTE: SubtopicNote = {
  subtopicName: "Methods of Preparation of Carboxylic Acids",
  title: "Methods of Preparation of Carboxylic Acids",
  oneLineDefinition:
    "Carboxylic acids by oxidising primary alcohols, aldehydes and alkylbenzenes, by hydrolysing nitriles and amides, from Grignard reagents and dry ice, and by hydrolysing acyl chlorides, anhydrides and esters.",
  whyItMatters:
    "28 questions from UP Board papers of 2023 to 2026, nearly all \"write the chemical equation\" conversions. Benzoic acid was asked from toluene (2023, 2025), benzyl alcohol (2023, 2024, 2025), benzamide (2023, 2024) and ethyl benzoate (2023, 2026). Phenylethanoic acid from benzyl alcohol came in 2023 and 2024, butanoic acid from butan-1-ol or butanal in 2024, and 2025 asked the acid from a nitrile, an amide, RMgX and an anhydride in one question. 2023 asked for five methods of preparation as a 5-mark answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcak-oxidation",
      name: "By oxidation: alcohols, aldehydes and alkylbenzenes",
      intuition:
        "A primary alcohol, an aldehyde and a carboxylic acid are three steps of one ladder: each step adds oxygen to the same end carbon. Strong oxidising agents climb all the way to the acid. On a benzene ring, the same agents burn away the whole side chain and leave only -COOH on the ring.",
      definition:
        "- **Primary alcohols** are oxidised to acids by **KMnO₄** (neutral, acidic or alkaline), by **K₂Cr₂O₇** in acid, or by **CrO₃ in acid (Jones reagent)**.\n" +
        "- **Aldehydes** give acids even with mild oxidising agents (Tollens', Fehling's).\n" +
        "- **Alkylbenzenes:** vigorous oxidation with chromic acid or acidic or alkaline KMnO₄ turns the **entire side chain into -COOH, whatever its length**. Primary and secondary alkyl groups are oxidised this way; a **tertiary group is not**.\n" +
        "- With **alkaline KMnO₄** the product is the potassium salt; **acidification** gives the free acid.\n" +
        "- Suitably substituted **alkenes** are also oxidised to acids: cyclohexene gives hexanedioic acid.",
      formula: {
        label: "Oxidation of a primary alcohol",
        latex: "\\text{R-CH}_2\\text{OH} \\xrightarrow{\\text{KMnO}_4\\ \\text{or}\\ \\text{K}_2\\text{Cr}_2\\text{O}_7,\\ \\text{H}^+} \\text{R-COOH}",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl or aryl group, carried over unchanged" },
        ],
      },
      authoredExample: {
        prompt: "Which of ethylbenzene, isopropylbenzene and tert-butylbenzene give benzoic acid when heated with alkaline KMnO₄ and then acidified? Write the equation for one of them.",
        steps: [
          "Look at the side-chain carbon joined to the ring. Ethylbenzene: CH₂, a primary alkyl group. Isopropylbenzene: CH, a secondary alkyl group. tert-Butylbenzene: a carbon with no hydrogen, a tertiary group.",
          "Primary and secondary side chains are oxidised whole to -COOH; a tertiary group is not affected.",
          "\\(\\text{C}_6\\text{H}_5\\text{CH(CH}_3)_2 \\xrightarrow{\\text{KMnO}_4\\text{-KOH},\\ \\Delta} \\text{C}_6\\text{H}_5\\text{COOK} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{COOH}\\)",
        ],
        answer: "Ethylbenzene and isopropylbenzene give benzoic acid; tert-butylbenzene does not react",
      },
      selfCheckExample: {
        prompt: "Write the equation for converting pentan-1-ol into pentanoic acid and name the reagent.",
        steps: [
          "Pentan-1-ol, \\(\\text{CH}_3(\\text{CH}_2)_3\\text{CH}_2\\text{OH}\\), is a primary alcohol, so it is oxidised to the acid with the same number of carbons.",
          "Use CrO₃ in aqueous H₂SO₄ (Jones reagent), or acidified K₂Cr₂O₇.",
          "\\(\\text{CH}_3(\\text{CH}_2)_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{CrO}_3\\text{-H}_2\\text{SO}_4} \\text{CH}_3(\\text{CH}_2)_3\\text{COOH}\\)",
        ],
        answer: "Jones reagent (CrO₃ in H₂SO₄) gives pentanoic acid, CH₃(CH₂)₃COOH",
      },
      practiceSet: [
        { prompt: "Cyclohexene is oxidised with hot acidified KMnO₄. Name the product.", answer: "Hexanedioic acid (adipic acid), HOOC(CH₂)₄COOH" },
        { prompt: "Why can a mild oxidising agent such as Tollens' reagent turn butanal into butanoic acid, but not butan-1-ol?", answer: "An aldehyde is oxidised even by mild reagents; a primary alcohol needs a strong one such as KMnO₄ or K₂Cr₂O₇" },
        { prompt: "What is Jones reagent, and what does it do to a primary alcohol?", answer: "CrO₃ in aqueous H₂SO₄; it oxidises the alcohol to the carboxylic acid" },
      ],
      pyqExampleId: "49768271-5637-455c-aef5-d5c77d089517",
      traps: [
        {
          title: "Keeping part of the side chain",
          body: "Vigorous oxidation removes the whole side chain except the carbon joined to the ring. Ethylbenzene and propylbenzene both give benzoic acid, not phenylethanoic or phenylpropanoic acid.",
        },
        {
          title: "Stopping at the salt",
          body: "Alkaline KMnO₄ gives the potassium salt (C₆H₅COOK). Write the second step, acidification with H₃O⁺, to reach the free acid.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcak-nitrile",
      name: "From nitriles, amides and Grignard reagents",
      intuition:
        "A -CN group already has the right carbon; water just has to replace the nitrogen by oxygen, going through the amide on the way. A Grignard reagent works the other way round: its carbon grabs a molecule of CO₂, which becomes the new -COOH. Both routes add one carbon to an alkyl halide.",
      definition:
        "- **Nitriles** are hydrolysed, with **H⁺ or OH⁻** as catalyst, first to **amides** and then to **acids**. Mild conditions stop the reaction at the amide.\n" +
        "- **Amides** are hydrolysed on boiling with dilute acid (giving the acid and an ammonium salt) or with alkali (giving the salt of the acid and ammonia; acidify afterwards).\n" +
        "- **Grignard reagents** react with **carbon dioxide (dry ice)** to give salts of carboxylic acids, which give the acids on **acidification** with mineral acid.\n" +
        "- Nitriles and Grignard reagents are both made from **alkyl halides**, so these two methods turn an alkyl halide into an acid with **one carbon more** (ascending the series).\n" +
        "- **Benzyl alcohol to phenylethanoic acid** (UP Board 2023 and 2024): change -OH to -Cl with SOCl₂, -Cl to -CN with KCN, then hydrolyse the nitrile.",
      formula: {
        label: "Hydrolysis of a nitrile, through the amide",
        latex: "\\text{R-CN} \\xrightarrow{\\text{H}^+\\ \\text{or}\\ \\text{OH}^-,\\ \\text{H}_2\\text{O}} \\text{R-CONH}_2 \\xrightarrow{\\text{H}_2\\text{O}} \\text{R-COOH} + \\text{NH}_3",
        symbols: [
          { symbol: "\\(\\text{R-CONH}_2\\)", meaning: "the amide, where mild conditions stop the reaction" },
        ],
      },
      authoredExample: {
        prompt: "Convert 1-bromopropane into butanoic acid by two different routes.",
        steps: [
          "Both routes add one carbon: three carbons in the halide, four in the acid.",
          "Route 1, nitrile: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} \\xrightarrow{\\text{KCN}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CN} \\xrightarrow{\\text{H}_3\\text{O}^+,\\ \\Delta} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}\\)",
          "Route 2, Grignard: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} \\xrightarrow{\\text{Mg, dry ether}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{MgBr}\\)",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{MgBr} + \\text{CO}_2 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOMgBr} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}\\)",
        ],
        answer: "Through butanenitrile (KCN, then hydrolysis) or through propylmagnesium bromide (CO₂, then acid): butanoic acid",
      },
      selfCheckExample: {
        prompt: "Propanamide is boiled with aqueous NaOH and the solution is then acidified. Write the equations.",
        steps: [
          "Alkali hydrolyses the amide to the sodium salt and ammonia: \\(\\text{CH}_3\\text{CH}_2\\text{CONH}_2 + \\text{NaOH} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{COONa} + \\text{NH}_3\\)",
          "Acid then frees the carboxylic acid: \\(\\text{CH}_3\\text{CH}_2\\text{COONa} + \\text{HCl} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{COOH} + \\text{NaCl}\\)",
        ],
        answer: "Sodium propanoate and ammonia, then propanoic acid on acidification",
      },
      practiceSet: [
        { prompt: "Benzonitrile is warmed with dilute acid. Name the compound formed on the way to benzoic acid.", answer: "Benzamide, C₆H₅CONH₂" },
        { prompt: "Which acid forms when CH₃MgI reacts with dry ice and the product is acidified?", answer: "Ethanoic acid, CH₃COOH" },
        { prompt: "Write the three steps from benzyl alcohol to phenylethanoic acid.", answer: "SOCl₂ gives C₆H₅CH₂Cl; KCN gives C₆H₅CH₂CN; hydrolysis with H₃O⁺ gives C₆H₅CH₂COOH" },
      ],
      pyqExampleId: "80e12c80-eda4-4c2b-8c33-45901ee5ffd4",
      traps: [
        {
          title: "Losing count of the carbons",
          body: "The -CN carbon and the CO₂ carbon both end up as the -COOH carbon, so the acid has one carbon more than the alkyl halide. Bromoethane gives propanoic acid, not ethanoic acid.",
        },
        {
          title: "Writing the acid straight from RMgX and CO₂",
          body: "The first product is the magnesium salt RCOOMgX. Only acidification with H₃O⁺ gives RCOOH, so the answer needs both steps.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcak-hydrolysis",
      name: "From acyl chlorides, anhydrides and esters",
      intuition:
        "Acyl chlorides, anhydrides and esters are acids in disguise: the -OH of the acid has been swapped for -Cl, -OCOR or -OR. Water swaps it back. Alkali does the same job faster but leaves the salt, which acid then turns into the free acid.",
      definition:
        "- **Acyl chlorides** are hydrolysed by water to the acid, or more readily by aqueous base to the carboxylate ion, which gives the acid on acidification.\n" +
        "- **Anhydrides** are hydrolysed by water to the corresponding acid or acids.\n" +
        "- **Esters:** acidic hydrolysis gives the **acid directly**; basic hydrolysis gives the **carboxylate**, which gives the acid on acidification.\n" +
        "- **All six NCERT methods** for a \"five methods\" answer: oxidation of primary alcohols and aldehydes, oxidation of alkylbenzenes, hydrolysis of nitriles and amides, Grignard reagent with CO₂, hydrolysis of acyl halides and anhydrides, hydrolysis of esters.",
      table: {
        columns: ["Starting compound", "Equation", "Point to remember"],
        rows: [
          { cells: ["Acyl chloride", "\\(\\text{RCOCl} + \\text{H}_2\\text{O} \\rightarrow \\text{RCOOH} + \\text{HCl}\\)", "Faster with aqueous base, then acidify"] },
          {
            cells: ["Anhydride", "\\((\\text{C}_6\\text{H}_5\\text{CO})_2\\text{O} + \\text{H}_2\\text{O} \\rightarrow 2\\,\\text{C}_6\\text{H}_5\\text{COOH}\\)", "A symmetrical anhydride gives two molecules of one acid"],
            pyqExampleId: "40cd52b3-9078-427b-a2a4-479478399bf3",
            noteAmber: "UP Board 2025 asked the acid from benzoic anhydride.",
          },
          { cells: ["Ester, acid hydrolysis", "\\(\\text{RCOOR}' + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{RCOOH} + \\text{R}'\\text{OH}\\)", "Gives the acid directly, with the alcohol"] },
          { cells: ["Ester, alkaline hydrolysis", "\\(\\text{RCOOR}' + \\text{NaOH} \\rightarrow \\text{RCOONa} + \\text{R}'\\text{OH}\\), then \\(\\xrightarrow{\\text{H}_3\\text{O}^+} \\text{RCOOH}\\)", "Two steps: salt first, acid after acidifying"] },
          {
            cells: ["Ester of unknown structure", "Hydrolysis gives acid B and alcohol C; if C oxidises to B, both halves have the same carbons", "Split the carbons of the ester formula equally"],
            pyqExampleId: "7e732b94-a9a2-49be-ad5d-30c2a720ba62",
            noteAmber: "UP Board 2024: C₈H₁₆O₂ hydrolysed to butanoic acid and butan-1-ol (it dehydrates to but-1-ene), so the ester is butyl butanoate.",
          },
          {
            cells: ["Five methods (5-mark)", "One equation for each method, with a named example", "Choose methods with a clear reagent over the arrow"],
            pyqExampleId: "a0f29b8a-86a3-4b65-9987-258b248ad16a",
            noteAmber: "UP Board 2023 asked for five methods of preparing carboxylic acids with equations.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Butanoyl chloride is shaken with aqueous NaOH and the solution is then acidified with dilute HCl. Write the equations.",
        steps: [
          "Base hydrolyses the acyl chloride to the carboxylate: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COCl} + 2\\,\\text{NaOH} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COONa} + \\text{NaCl} + \\text{H}_2\\text{O}\\)",
          "Acid frees the carboxylic acid: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COONa} + \\text{HCl} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH} + \\text{NaCl}\\)",
        ],
        answer: "Sodium butanoate first, then butanoic acid on acidification",
      },
      practiceSet: [
        { prompt: "Benzoyl chloride is shaken with water. Name the products.", answer: "Benzoic acid and hydrogen chloride" },
        { prompt: "What does ethanoic anhydride give with water?", answer: "Two molecules of ethanoic acid" },
        { prompt: "Which two kinds of compound does the acid hydrolysis of any ester give?", answer: "A carboxylic acid and an alcohol" },
      ],
      pyqExampleId: "3842a174-e237-4f8b-9a22-f6fe4ba88ea4",
      traps: [
        {
          title: "Ending an alkaline hydrolysis at the salt",
          body: "Ester or acyl chloride with NaOH gives RCOONa, not RCOOH. When the question asks for the acid, add the acidification step.",
        },
        {
          title: "Writing an ester hydrolysis as one-sided in acid",
          body: "Acid hydrolysis of an ester is the reverse of esterification and gives both the acid and the alcohol. Name both products; leaving out the alcohol loses part of the mark.",
        },
      ],
    },
  ],
};
