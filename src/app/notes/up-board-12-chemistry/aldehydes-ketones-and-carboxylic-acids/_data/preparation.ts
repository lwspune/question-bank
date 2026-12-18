import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AK_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Aldehydes and Ketones",
  title: "Preparation of Aldehydes and Ketones",
  oneLineDefinition:
    "Aldehydes and ketones from alcohols, alkenes and alkynes; aldehydes from acyl chlorides (Rosenmund) and nitriles (Stephen); benzaldehyde from toluene (Etard) and benzene (Gatterman-Koch); ketones from dialkylcadmium, nitriles with Grignard reagents and Friedel-Crafts acylation.",
  whyItMatters:
    "35 questions from UP Board papers of 2023 to 2026. Seventeen of them are about benzaldehyde from toluene or benzene: the Etard reaction was asked every year and the Gatterman-Koch reaction in 2023, 2024 and 2026, usually as a short note with its equation. Rosenmund reduction also came every year, three times as a one-mark MCQ, and the Stephen reaction in 2024 and 2026. 2024 asked for five methods of preparing aldehydes and 2025 for five methods of preparing ketones, each a 5-mark answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcak-general",
      name: "From alcohols, alkenes and alkynes",
      intuition:
        "Most carbonyl compounds are made by taking hydrogen away from an alcohol, by cutting an alkene at its double bond, or by adding water across a triple bond. The structure of the starting compound tells you whether an aldehyde or a ketone comes out.",
      definition:
        "- **Oxidation of alcohols:** a primary alcohol gives an **aldehyde**, a secondary alcohol a **ketone**. PCC stops a primary alcohol at the aldehyde; acidified K₂Cr₂O₇ turns a secondary alcohol into a ketone.\n" +
        "- **Dehydrogenation:** vapours of the alcohol are passed over a heavy metal catalyst (**Cu or Ag**). Primary alcohols give aldehydes, secondary give ketones. Suited to volatile alcohols and used in industry.\n" +
        "- **Ozonolysis of alkenes:** ozone, then **zinc dust and water**, cuts the C=C. Each doubly bonded carbon becomes a C=O, giving aldehydes, ketones or both.\n" +
        "- **Hydration of alkynes:** water adds in the presence of **H₂SO₄ and HgSO₄**. **Ethyne gives ethanal; every other alkyne gives a ketone.**\n" +
        "- **Dry distillation of calcium salts** (not in the present NCERT book): heating a calcium salt of an acid gives a carbonyl compound and CaCO₃; calcium ethanoate with calcium methanoate gives ethanal. UP Board asked it in 2024 and used it as the first step of two 2025 reaction chains.",
      formula: {
        label: "Hydration of an alkyne",
        latex: "\\text{R-C}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{HgSO}_4,\\ \\text{H}_2\\text{SO}_4} \\text{R-CO-CH}_3",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl group; when R is H (ethyne) the product is ethanal instead" },
        ],
      },
      authoredExample: {
        prompt: "Write the equation for the hydration of but-1-yne and name the product.",
        steps: [
          "But-1-yne is \\(\\text{CH}_3\\text{CH}_2\\text{C}\\equiv\\text{CH}\\). It is not ethyne, so a ketone forms.",
          "Water adds so that the -OH goes to the inner carbon of the triple bond; the enol formed changes at once to the ketone.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{C}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{HgSO}_4,\\ \\text{H}_2\\text{SO}_4} \\text{CH}_3\\text{CH}_2\\text{COCH}_3\\)",
        ],
        answer: "Butanone (butan-2-one), CH₃CH₂COCH₃",
      },
      selfCheckExample: {
        prompt: "2-Methylbut-2-ene, \\((\\text{CH}_3)_2\\text{C=CHCH}_3\\), is treated with ozone and then with zinc dust and water. Write the products.",
        steps: [
          "Cut the molecule at the C=C and put =O on each of the two carbons.",
          "The left carbon carries two methyl groups: \\((\\text{CH}_3)_2\\text{C=O}\\).",
          "The right carbon carries one H and one methyl: \\(\\text{CH}_3\\text{CHO}\\).",
        ],
        answer: "Propanone (CH₃COCH₃) and ethanal (CH₃CHO)",
      },
      practiceSet: [
        { prompt: "Propan-2-ol vapour is passed over heated copper. What forms?", answer: "Propanone and hydrogen gas" },
        { prompt: "Which reagent oxidises propan-1-ol to propanal without carrying it on to the acid?", answer: "PCC (pyridinium chlorochromate)" },
        { prompt: "Which is the only alkyne that gives an aldehyde on hydration?", answer: "Ethyne, which gives ethanal" },
      ],
      pyqExampleId: "92d77a03-baad-4615-bf81-7e20c6ef3975",
      traps: [
        {
          title: "Expecting an aldehyde from every alkyne",
          body: "Only ethyne gives an aldehyde (ethanal). Propyne and every higher alkyne give a ketone, because the -OH goes to the inner carbon of the triple bond.",
        },
        {
          title: "Leaving the zinc and water out of ozonolysis",
          body: "Write both steps over the arrow: (i) ozone, (ii) zinc dust and water. Ozone alone gives only the ozonide; the aldehydes and ketones appear after the zinc and water step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcak-acylnitrile",
      name: "Aldehydes from acyl chlorides and nitriles: Rosenmund and Stephen",
      intuition:
        "An acyl chloride and a nitrile are both one step above an aldehyde. Gentle reduction takes them down that one step and no further: hydrogen on a special palladium catalyst for the acyl chloride, stannous chloride for the nitrile.",
      definition:
        "- **Rosenmund reduction:** an acyl chloride is **hydrogenated over palladium on barium sulphate**; the -COCl becomes **-CHO** and HCl is given off.\n" +
        "- **Stephen reaction:** a nitrile is reduced by **stannous chloride (SnCl₂) and HCl** to an **imine**, RCH=NH, which on **hydrolysis** gives the aldehyde. It is two steps.\n" +
        "- **DIBAL-H** (diisobutylaluminium hydride) also reduces a nitrile to the imine, which hydrolyses to the aldehyde, and it reduces an **ester** to an aldehyde as well.",
      formula: {
        label: "Rosenmund reduction",
        latex: "\\text{R-COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd-BaSO}_4} \\text{R-CHO} + \\text{HCl}",
        symbols: [
          { symbol: "\\(\\text{Pd-BaSO}_4\\)", meaning: "palladium supported on barium sulphate" },
        ],
      },
      authoredExample: {
        prompt: "How will you obtain propanal from propanoyl chloride? Write the equation and name the reaction.",
        steps: [
          "Propanoyl chloride is \\(\\text{CH}_3\\text{CH}_2\\text{COCl}\\); the -COCl group has to become -CHO.",
          "Hydrogenate it over palladium on barium sulphate.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd-BaSO}_4} \\text{CH}_3\\text{CH}_2\\text{CHO} + \\text{HCl}\\)",
        ],
        answer: "Rosenmund reduction: CH₃CH₂COCl + H₂ over Pd-BaSO₄ gives CH₃CH₂CHO + HCl",
      },
      selfCheckExample: {
        prompt: "Write the Stephen reaction that converts butanenitrile into butanal.",
        steps: [
          "Butanenitrile is \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CN}\\).",
          "Step 1, reduction to the imine: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CN} + \\text{SnCl}_2 + \\text{HCl} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH=NH}\\)",
          "Step 2, hydrolysis: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH=NH} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CHO}\\)",
        ],
        answer: "SnCl₂ and HCl give the imine CH₃CH₂CH₂CH=NH; hydrolysis gives butanal",
      },
      practiceSet: [
        { prompt: "Which aldehyde does Rosenmund reduction of 4-methylbenzoyl chloride give?", answer: "4-Methylbenzaldehyde" },
        { prompt: "Name the reagent pair used to reduce a nitrile in the Stephen reaction.", answer: "Stannous chloride and hydrochloric acid (then water to hydrolyse the imine)" },
        { prompt: "Which reagent turns an ester directly into an aldehyde?", answer: "DIBAL-H (diisobutylaluminium hydride), followed by hydrolysis" },
      ],
      pyqExampleId: "98d5db02-49e9-4407-8dc0-78e5115f12f0",
      traps: [
        {
          title: "Calling the Rosenmund product an alcohol",
          body: "Rosenmund reduction of an acyl chloride gives an aldehyde. UP Board MCQs in 2024 and 2025 listed alcohol and hydrocarbon as wrong choices.",
        },
        {
          title: "Stopping the Stephen reaction at the imine",
          body: "SnCl₂ and HCl give the imine RCH=NH, not the aldehyde. Write the second step, hydrolysis with H₃O⁺, or the equation is incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcak-aromatic",
      name: "Benzaldehyde from toluene and benzene: Etard and Gatterman-Koch",
      intuition:
        "A strong oxidising agent turns the methyl group of toluene all the way into -COOH. To stop at -CHO, the methyl group is first changed into something that resists further oxidation, then that is hydrolysed. Benzene has no side chain at all, so the -CHO is put straight onto the ring.",
      definition:
        "- **Strong oxidising agents** oxidise toluene and its derivatives to **benzoic acids**, so special reagents are needed to stop at the aldehyde.\n" +
        "- **Etard reaction:** **chromyl chloride (CrO₂Cl₂)** oxidises the methyl group to a **chromium complex**, which on **hydrolysis** gives benzaldehyde. CS₂ is the usual solvent.\n" +
        "- **Chromic oxide (CrO₃) in acetic anhydride** converts toluene into **benzylidene diacetate**, which is hydrolysed by aqueous acid to benzaldehyde.\n" +
        "- **Side chain chlorination** of toluene gives **benzal chloride** (C₆H₅CHCl₂), which on hydrolysis gives benzaldehyde. This is a commercial method.\n" +
        "- **Gatterman-Koch reaction:** benzene or a derivative with **carbon monoxide and HCl** in the presence of **anhydrous AlCl₃ or CuCl** gives benzaldehyde or a substituted benzaldehyde.",
      table: {
        columns: ["Method", "Start, reagents and product", "Point to remember"],
        rows: [
          {
            cells: ["Etard reaction", "\\(\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{\\text{CrO}_2\\text{Cl}_2,\\ \\text{CS}_2} \\text{chromium complex} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{CHO}\\)", "Starts from toluene; the complex is hydrolysed in a second step"],
            pyqExampleId: "9fdcc429-a648-4cd2-bcd3-a0a1775cf538",
            noteAmber: "UP Board 2024 MCQ: the Etard reagent is CrO₂Cl₂, not KMnO₄ or H₂O₂.",
          },
          {
            cells: ["Etard on a substituted toluene", "\\(p\\text{-O}_2\\text{N-C}_6\\text{H}_4\\text{CH}_3 \\xrightarrow{(i)\\ \\text{CrO}_2\\text{Cl}_2\\ (ii)\\ \\text{H}_3\\text{O}^+} p\\text{-O}_2\\text{N-C}_6\\text{H}_4\\text{CHO}\\)", "Only the methyl group changes; the ring group stays"],
            pyqExampleId: "8f9d2240-1d1a-4a0f-8e96-40b2bb3a19a8",
            noteAmber: "UP Board 2025 asked this product: 4-nitrobenzaldehyde.",
          },
          { cells: ["CrO₃ in acetic anhydride", "Toluene gives benzylidene diacetate; aqueous acid then gives benzaldehyde", "Another way to stop the oxidation at -CHO"] },
          { cells: ["Side chain chlorination", "\\(\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{\\text{Cl}_2,\\ h\\nu} \\text{C}_6\\text{H}_5\\text{CHCl}_2 \\xrightarrow{\\text{H}_2\\text{O}} \\text{C}_6\\text{H}_5\\text{CHO}\\)", "Benzal chloride is the intermediate; the commercial method"] },
          {
            cells: ["Gatterman-Koch reaction", "\\(\\text{C}_6\\text{H}_6 + \\text{CO} + \\text{HCl} \\xrightarrow{\\text{anhyd. AlCl}_3\\ /\\ \\text{CuCl}} \\text{C}_6\\text{H}_5\\text{CHO}\\)", "Starts from benzene; puts -CHO straight onto the ring"],
            pyqExampleId: "539ce56b-3810-4f8a-9b46-3391b10d7743",
            noteAmber: "UP Board 2026 asked to complete this equation with AlCl₃ and Cu₂Cl₂ over the arrow: the product is benzaldehyde.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "How will you convert 4-chlorotoluene into 4-chlorobenzaldehyde? Name the reaction.",
        steps: [
          "Only the methyl group must change, from -CH₃ to -CHO, without going on to -COOH.",
          "Treat with chromyl chloride in CS₂: a chromium complex forms on the side chain.",
          "Hydrolyse the complex with H₃O⁺: \\(p\\text{-ClC}_6\\text{H}_4\\text{CH}_3 \\xrightarrow{(i)\\ \\text{CrO}_2\\text{Cl}_2\\ (ii)\\ \\text{H}_3\\text{O}^+} p\\text{-ClC}_6\\text{H}_4\\text{CHO}\\)",
        ],
        answer: "Etard reaction: CrO₂Cl₂, then hydrolysis, gives 4-chlorobenzaldehyde",
      },
      practiceSet: [
        { prompt: "Toluene is heated with alkaline KMnO₄ and the mixture is acidified. Is benzaldehyde obtained?", answer: "No: a strong oxidising agent carries the methyl group on to -COOH, giving benzoic acid" },
        { prompt: "Name the intermediate when toluene is chlorinated in the side chain to make benzaldehyde.", answer: "Benzal chloride, C₆H₅CHCl₂, which is then hydrolysed" },
        { prompt: "Which two gases react with benzene in the Gatterman-Koch reaction, and what is the catalyst?", answer: "Carbon monoxide and hydrogen chloride; anhydrous AlCl₃ or CuCl" },
      ],
      pyqExampleId: "fa8460bc-66bf-44b7-bf33-df144a6fb71e",
      traps: [
        {
          title: "Swapping the starting compounds",
          body: "The Etard reaction starts from toluene (it needs a methyl group to oxidise). The Gatterman-Koch reaction starts from benzene. A short note that begins from the wrong compound loses the equation mark.",
        },
        {
          title: "Leaving out the hydrolysis step of the Etard reaction",
          body: "Chromyl chloride gives a chromium complex, not benzaldehyde. Show the second step, hydrolysis with H₃O⁺, over a second arrow.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcak-ketprep",
      name: "Ketones from acyl chlorides, nitriles and benzene",
      intuition:
        "A ketone is an acyl group joined to a carbon group. So join an acyl chloride to an alkyl group (from a dialkylcadmium), add a Grignard reagent to a nitrile, or fix an acyl group onto a benzene ring with AlCl₃.",
      definition:
        "- **From acyl chlorides:** a **dialkylcadmium**, made from **cadmium chloride and a Grignard reagent**, reacts with an acyl chloride to give a ketone; two moles of acyl chloride react with one of R'₂Cd.\n" +
        "- **From nitriles:** a nitrile with a **Grignard reagent**, followed by **hydrolysis**, gives a ketone.\n" +
        "- **Friedel-Crafts acylation:** benzene or a substituted benzene with an **acyl chloride** and **anhydrous AlCl₃** gives an aryl ketone.\n" +
        "- Ketones also come from secondary alcohols, ozonolysis and alkyne hydration (see the first concept on this page).",
      formula: {
        label: "Ketone from an acyl chloride and a dialkylcadmium",
        latex: "2\\,\\text{R-COCl} + \\text{R}'_2\\text{Cd} \\rightarrow 2\\,\\text{R-CO-R}' + \\text{CdCl}_2",
        symbols: [
          { symbol: "\\(\\text{R}'_2\\text{Cd}\\)", meaning: "dialkylcadmium, from 2 R'MgX and CdCl₂" },
        ],
      },
      authoredExample: {
        prompt: "Prepare butanone from propanoyl chloride using a dialkylcadmium. Write the equation.",
        steps: [
          "Butanone is \\(\\text{CH}_3\\text{CH}_2\\text{CO-CH}_3\\): the acyl part is propanoyl and the other group is methyl.",
          "So the dialkylcadmium needed is dimethylcadmium, \\((\\text{CH}_3)_2\\text{Cd}\\).",
          "\\(2\\,\\text{CH}_3\\text{CH}_2\\text{COCl} + (\\text{CH}_3)_2\\text{Cd} \\rightarrow 2\\,\\text{CH}_3\\text{CH}_2\\text{COCH}_3 + \\text{CdCl}_2\\)",
        ],
        answer: "2 CH₃CH₂COCl + (CH₃)₂Cd gives 2 CH₃CH₂COCH₃ (butanone) + CdCl₂",
      },
      selfCheckExample: {
        prompt: "How will you make acetophenone from ethanenitrile? Write the equations.",
        steps: [
          "Acetophenone is \\(\\text{C}_6\\text{H}_5\\text{COCH}_3\\): the nitrile supplies the CH₃-C part, so the Grignard reagent must supply the phenyl group.",
          "\\(\\text{CH}_3\\text{CN} + \\text{C}_6\\text{H}_5\\text{MgBr} \\xrightarrow{\\text{ether}} \\text{CH}_3\\text{C(=NMgBr)C}_6\\text{H}_5\\)",
          "\\(\\text{CH}_3\\text{C(=NMgBr)C}_6\\text{H}_5 \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{COCH}_3\\)",
        ],
        answer: "Ethanenitrile with phenylmagnesium bromide, then hydrolysis, gives acetophenone",
      },
      practiceSet: [
        { prompt: "How is dimethylcadmium prepared?", answer: "From cadmium chloride and methylmagnesium bromide (a Grignard reagent)" },
        { prompt: "Benzene is treated with butanoyl chloride and anhydrous AlCl₃. Name the product.", answer: "1-Phenylbutan-1-one, C₆H₅COCH₂CH₂CH₃ (Friedel-Crafts acylation)" },
        { prompt: "Which ketone forms when propanenitrile reacts with CH₃MgBr and the product is hydrolysed?", answer: "Butanone, CH₃CH₂COCH₃" },
      ],
      pyqExampleId: "685fc109-f7e0-4112-a9b5-99d93b46f6ed",
      traps: [
        {
          title: "Balancing the dialkylcadmium equation one to one",
          body: "One R'₂Cd carries two alkyl groups, so it reacts with two moles of acyl chloride and gives two moles of ketone plus CdCl₂.",
        },
        {
          title: "Forgetting the hydrolysis after a Grignard reagent",
          body: "A nitrile and a Grignard reagent first give a magnesium salt of an imine. Only hydrolysis with H₃O⁺ gives the ketone, so write that second arrow.",
        },
      ],
    },
  ],
};
