import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AK_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Aldehydes and Ketones",
  title: "Chemical Reactions of Aldehydes and Ketones",
  oneLineDefinition:
    "Nucleophilic addition to C=O and its reactivity order, products with HCN, NaHSO₃, Grignard reagents, alcohols and ammonia derivatives, reduction, the Tollens', Fehling's and iodoform tests, aldol and cross aldol condensation, and Cannizzaro's reaction.",
  whyItMatters:
    "112 questions, half of this chapter's bank, from every UP Board paper of 2023 to 2026. Every year the paper asks a short note on Cannizzaro's reaction and on aldol condensation, and a Tollens' or Fehling's test with its equation. 2024, 2025 and 2026 asked a test to tell two compounds apart (acetaldehyde and acetone, propanal and propanone, acetophenone and benzophenone), and 2023 and 2025 set a 5-mark \"identify the compound\" problem built from test results. Thirteen of the chapter's twenty-two one-mark MCQs come from this page, and some 2024 and 2025 parts ask named reactions the present NCERT book does not teach (benzoin, Perkin, Tischenko).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcak-addition",
      name: "Nucleophilic addition, ammonia derivatives and reduction",
      intuition:
        "Every reagent in this table brings something electron rich to the positive carbon of C=O. The carbon takes it on, becomes four-bonded, and the oxygen picks up a proton. Some products stop there (cyanohydrin, alcohol); with ammonia derivatives the product then loses water and ends with C=N. Hydride from NaBH₄ adds the same way, which is why reduction sits here too.",
      definition:
        "- **Mechanism (two steps):** the nucleophile attacks the carbonyl carbon from a direction roughly **perpendicular** to the plane of its sp² orbitals; the carbon changes from **sp² to sp³** and a tetrahedral **alkoxide intermediate** forms. The intermediate then takes a **proton** from the medium to give the neutral product.\n" +
        "- **Aldehydes are more reactive than ketones.** Steric reason: the two larger groups of a ketone block the nucleophile more. Electronic reason: two alkyl groups lower the positive charge on the carbonyl carbon more than one.\n" +
        "- **Benzaldehyde is less reactive than propanal:** resonance with the ring lowers the polarity of the C=O.\n" +
        "- **HCN** reacts very slowly when pure, so a **base** is added; the CN⁻ ion formed adds and gives a **cyanohydrin**, a useful intermediate.\n" +
        "- **NaHSO₃** gives a water-soluble addition compound; the equilibrium lies to the right for most aldehydes and to the left for most ketones (steric reasons). Dilute mineral acid or alkali gives back the carbonyl compound, so it is used to **separate and purify aldehydes**.\n" +
        "- **Grignard reagent, then hydrolysis:** methanal gives a primary, other aldehydes a secondary and ketones a tertiary alcohol.\n" +
        "- **Alcohols with dry HCl:** one equivalent gives a **hemiacetal**, a second gives an **acetal**; ketones with ethylene glycol give cyclic **ethylene glycol ketals**. Aqueous mineral acid hydrolyses them back.\n" +
        "- **Ammonia derivatives H₂N-Z** add reversibly with acid as catalyst; fast loss of water gives **>C=N-Z**.\n" +
        "- **Reduction:** NaBH₄, LiAlH₄ or catalytic hydrogenation give **alcohols** (aldehyde to primary, ketone to secondary). **Clemmensen** (zinc amalgam and conc. HCl) and **Wolff-Kishner** (hydrazine, then KOH or NaOH in ethylene glycol on heating) reduce C=O to **CH₂**.\n" +
        "- **Not in the present NCERT book**, but asked by UP Board in 2024: methanal with ammonia gives **urotropine** (hexamethylenetetramine), and propanone with chloroform and alkali gives **chloretone**.",
      table: {
        columns: ["Reagent", "Product, with an example", "What to remember"],
        rows: [
          {
            cells: ["HCN (with a little base)", "Cyanohydrin: \\(\\text{CH}_3\\text{COCH}_3 + \\text{HCN} \\rightarrow (\\text{CH}_3)_2\\text{C(OH)CN}\\)", "Hydrolysing the -CN of a cyanohydrin gives a 2-hydroxy acid"],
            pyqExampleId: "bface058-64a8-473b-b7d0-1fd51d671c0f",
            noteAmber: "UP Board 2025: ethanal with HCN, then hydrolysis, gave 2-hydroxypropanoic (lactic) acid.",
          },
          { cells: ["NaHSO₃", "\\(\\text{CH}_3\\text{CH}_2\\text{CHO} + \\text{NaHSO}_3 \\rightleftharpoons \\text{CH}_3\\text{CH}_2\\text{CH(OH)SO}_3\\text{Na}\\)", "Crystalline, water soluble; reversed by dilute acid or alkali"] },
          {
            cells: ["R'MgX, then H₃O⁺", "\\(\\text{CH}_3\\text{CH}_2\\text{CHO} \\xrightarrow{(i)\\ \\text{CH}_3\\text{MgBr}\\ (ii)\\ \\text{H}_3\\text{O}^+} \\text{CH}_3\\text{CH}_2\\text{CH(OH)CH}_3\\)", "Methanal gives 1°, other aldehydes 2°, ketones 3° alcohols"],
            pyqExampleId: "bca0a945-971a-45a0-aacf-94daa3d75e64",
            noteAmber: "UP Board 2025: ethanal with CH₃MgBr, then water, gave propan-2-ol, which went on to propanone and iodoform.",
          },
          {
            cells: ["R'OH, dry HCl", "\\(\\text{CH}_3\\text{CH}_2\\text{CHO} + 2\\,\\text{CH}_3\\text{OH} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH(OCH}_3)_2 + \\text{H}_2\\text{O}\\)", "Two -OR groups on one carbon is an acetal; one -OH and one -OR is a hemiacetal"],
            pyqExampleId: "c8f9f153-0967-45af-a650-872edfe74d0f",
            noteAmber: "UP Board 2025 asked what an acetal is, with one example.",
          },
          {
            cells: ["NH₂OH (hydroxylamine)", "Oxime: \\(\\text{CH}_3\\text{COCH}_3 + \\text{NH}_2\\text{OH} \\rightarrow (\\text{CH}_3)_2\\text{C=NOH} + \\text{H}_2\\text{O}\\)", "Addition, then loss of water"],
            pyqExampleId: "e9d7df8d-52fe-4e51-941d-f1c891a78719",
            noteAmber: "UP Board 2025 asked what an oxime is, with an example.",
          },
          { cells: ["NH₂NH₂ (hydrazine)", "Hydrazone, \\(\\text{>C=N-NH}_2\\)", "Also the first step of the Wolff-Kishner reduction"] },
          { cells: ["C₆H₅NHNH₂ (phenylhydrazine)", "Phenylhydrazone, \\(\\text{>C=N-NHC}_6\\text{H}_5\\)", "Shows that a C=O group is present"] },
          {
            cells: ["2,4-Dinitrophenylhydrazine (2,4-DNP)", "2,4-Dinitrophenylhydrazone, \\(\\text{>C=N-NH-C}_6\\text{H}_3(\\text{NO}_2)_2\\)", "Yellow, orange or red solid; given by aldehydes and ketones alike"],
            pyqExampleId: "a4924694-2ad6-4f8b-948f-b5c511ad54a8",
            noteAmber: "UP Board 2026 asked a short note on phenyl methyl ketone with 2,4-DNP.",
          },
          { cells: ["NH₂CONHNH₂ (semicarbazide)", "Semicarbazone, \\(\\text{>C=N-NHCONH}_2\\)", "The -NH₂ far from the C=O of the reagent is the one that attacks"] },
          {
            cells: ["R'NH₂ (primary amine)", "Schiff's base (substituted imine): \\(\\text{C}_6\\text{H}_5\\text{CHO} + \\text{CH}_3\\text{NH}_2 \\rightarrow \\text{C}_6\\text{H}_5\\text{CH=NCH}_3 + \\text{H}_2\\text{O}\\)", "Z is an alkyl or aryl group"],
            pyqExampleId: "4489df3a-3526-4ab1-b01d-39bafcd27c9b",
            noteAmber: "UP Board 2025 asked the product of acetophenone with ethylamine in acid, and what a Schiff's base is.",
          },
          {
            cells: ["NaBH₄ or LiAlH₄", "\\(\\text{CH}_3\\text{CH}_2\\text{COCH}_2\\text{CH}_3 \\xrightarrow{\\text{NaBH}_4} \\text{CH}_3\\text{CH}_2\\text{CH(OH)CH}_2\\text{CH}_3\\)", "Aldehyde to 1°, ketone to 2° alcohol; NaBH₄ leaves an ester group alone"],
            pyqExampleId: "c58277a6-6357-483a-aae9-61a16f999faf",
            noteAmber: "UP Board 2026: NaBH₄ on ethyl 3-oxobutanoate reduced only the ketone, giving ethyl 3-hydroxybutanoate.",
          },
          {
            cells: ["Zn-Hg, conc. HCl (Clemmensen)", "\\(\\text{cyclohexanone} \\xrightarrow{\\text{Zn-Hg, conc. HCl}} \\text{cyclohexane}\\)", "C=O becomes CH₂ in acid"],
            pyqExampleId: "f2dbd96b-c939-422c-bbe0-d3b59854e252",
            noteAmber: "UP Board 2025 asked to explain Clemmensen reduction with an example.",
          },
          {
            cells: ["NH₂NH₂, then KOH in ethylene glycol, heat (Wolff-Kishner)", "\\(\\text{CH}_3\\text{CH}_2\\text{CHO} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH=NNH}_2 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_3 + \\text{N}_2\\)", "C=O becomes CH₂ in alkali; nitrogen gas is lost"],
            pyqExampleId: "afd2904a-1adf-4014-a643-71d39cbd407c",
            noteAmber: "UP Board 2026 asked a short note on the Wolff-Kishner reaction; a 2025 MCQ asked which group it produces (>CH₂).",
          },
          {
            cells: ["NH₃ with methanal (not in NCERT)", "\\(6\\,\\text{HCHO} + 4\\,\\text{NH}_3 \\rightarrow (\\text{CH}_2)_6\\text{N}_4 + 6\\,\\text{H}_2\\text{O}\\)", "Urotropine (hexamethylenetetramine)"],
            pyqExampleId: "c78b1c3f-1f4a-4c6b-a5ce-dcf83eb95d49",
            noteAmber: "UP Board 2024 asked this; learn the equation, but give it less time than the NCERT reactions.",
          },
          {
            cells: ["CHCl₃ and alkali with propanone (not in NCERT)", "\\((\\text{CH}_3)_2\\text{CO} + \\text{CHCl}_3 \\xrightarrow{\\text{KOH}} (\\text{CH}_3)_2\\text{C(OH)CCl}_3\\)", "Chloretone; CCl₃⁻ adds to the C=O like any nucleophile"],
            pyqExampleId: "2d3014e1-8f67-4d72-8e99-7d78bf4538a2",
            noteAmber: "UP Board 2024 asked this one.",
          },
        ],
        caption: "In a \"write chemical equations only\" answer, give each reagent over the arrow and name the product under it.",
      },
      selfCheckExample: {
        prompt: "Arrange butanone, methanal and propanal in increasing order of reactivity towards nucleophilic addition, and give the two reasons.",
        steps: [
          "Methanal has no alkyl group on the C=O carbon, propanal has one, butanone (a ketone) has two.",
          "Steric: more and larger groups make it harder for the nucleophile to reach the carbon.",
          "Electronic: each alkyl group pushes electrons towards the carbon and lowers its positive charge.",
          "So the ketone is the least reactive and methanal the most.",
        ],
        answer: "Butanone < propanal < methanal (steric and electronic reasons)",
      },
      practiceSet: [
        { prompt: "Which alcohol forms when propanone reacts with C₂H₅MgBr and the product is hydrolysed? Name its class.", answer: "2-Methylbutan-2-ol, (CH₃)₂C(OH)CH₂CH₃, a tertiary alcohol" },
        { prompt: "Why does the reaction of an aldehyde with an ammonia derivative go on to a C=N product?", answer: "The addition intermediate loses water quickly, which pulls the reversible reaction forward" },
        { prompt: "Which alcohol forms when butanal is reduced with NaBH₄?", answer: "Butan-1-ol, CH₃CH₂CH₂CH₂OH" },
        { prompt: "Name the reduction that turns C=O into CH₂ using alkali.", answer: "Wolff-Kishner reduction (hydrazine, then KOH or NaOH in ethylene glycol on heating)" },
      ],
      pyqExampleId: "5cf9532e-b02e-4a76-969e-3ddbb35b99b1",
      traps: [
        {
          title: "Writing an alcohol as the Clemmensen product",
          body: "Clemmensen and Wolff-Kishner reductions take C=O all the way to CH₂, a hydrocarbon. NaBH₄, LiAlH₄ or H₂ with a catalyst stop at the alcohol. Match the reagent to the product.",
        },
        {
          title: "Answering \"explain the mechanism\" with one equation",
          body: "A mechanism answer needs the steps: the nucleophile attacks the carbonyl carbon, the carbon goes from sp² to sp³ as the alkoxide forms, and the alkoxide takes up H⁺. Write each step with its structure.",
        },
        {
          title: "Calling the 2,4-DNP test a test for aldehydes",
          body: "Aldehydes and ketones both give the coloured 2,4-DNP derivative. It tells you a C=O group is present, nothing more.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcak-tests",
      name: "Oxidation and the tests: Tollens', Fehling's and iodoform",
      intuition:
        "An aldehyde still has a hydrogen on its carbonyl carbon, so even a weak oxidising agent can replace it by -OH and make an acid. A ketone has no such hydrogen, so a weak oxidising agent leaves it alone. The tests use this: a weak oxidising agent that changes colour when it works tells an aldehyde from a ketone.",
      definition:
        "- **Aldehydes** are oxidised easily, by HNO₃, KMnO₄, K₂Cr₂O₇ and even by mild reagents (Tollens', Fehling's), to **carboxylic acids**.\n" +
        "- **Ketones** need strong oxidising agents and high temperature; a **C-C bond breaks** and a mixture of acids with fewer carbon atoms forms.\n" +
        "- **Tollens' test:** warm the aldehyde with **freshly prepared ammoniacal silver nitrate**: a **bright silver mirror** forms. The aldehyde becomes the carboxylate ion; the medium is alkaline.\n" +
        "- **Fehling's test:** Fehling A (aqueous **copper sulphate**) and Fehling B (alkaline **sodium potassium tartrate**, Rochelle salt) are mixed in equal amounts. Heated with an aldehyde, a **reddish brown precipitate** forms. **Aromatic aldehydes do not respond.**\n" +
        "- **Haloform reaction:** a compound with a **CH₃ joined to the C=O** is oxidised by sodium hypohalite to the sodium salt of an acid with **one carbon fewer**, and the CH₃ becomes a **haloform**. A C=C in the molecule is not touched.\n" +
        "- **Iodoform test:** with sodium hypoiodite (I₂ and NaOH) a **yellow precipitate of CHI₃** shows a **CH₃CO-** group, or a **CH₃CH(OH)-** group, which is first oxidised to CH₃CO-.\n" +
        "- **Identifying a compound:** 2,4-DNP positive means C=O; Tollens' or Fehling's positive means aldehyde; iodoform positive means CH₃CO- (or CH₃CH(OH)-); the acid from strong oxidation shows the carbon skeleton; a high degree of unsaturation that does not decolourise bromine water points to a benzene ring.\n" +
        "- **Not in the present NCERT book**, but UP Board MCQs used them in 2024 and 2026: **Schiff's reagent** (magenta decolourised by SO₂) turns pink again with aldehydes and not with ketones; **Benedict's solution**, like Fehling's, is reduced by aliphatic aldehydes only.",
      table: {
        columns: ["Test or reaction", "Reagent and what you see", "Who gives it"],
        rows: [
          {
            cells: ["Tollens' test", "Warm with \\([\\text{Ag(NH}_3)_2]^+\\): \\(\\text{RCHO} + 2[\\text{Ag(NH}_3)_2]^+ + 3\\text{OH}^- \\rightarrow \\text{RCOO}^- + 2\\text{Ag} + 2\\text{H}_2\\text{O} + 4\\text{NH}_3\\), silver mirror", "Aliphatic and aromatic aldehydes; not ketones"],
            pyqExampleId: "d76090af-79e3-4da0-bf63-b36652d86055",
            noteAmber: "UP Board asked Tollens' reagent every year from 2023 to 2026; the product is metallic silver, not Ag₂O or AgCl (2023 MCQ).",
          },
          {
            cells: ["Fehling's test", "Heat: \\(\\text{RCHO} + 2\\text{Cu}^{2+} + 5\\text{OH}^- \\rightarrow \\text{RCOO}^- + \\text{Cu}_2\\text{O} + 3\\text{H}_2\\text{O}\\), reddish brown precipitate", "Aliphatic aldehydes only; not benzaldehyde, not ketones"],
            pyqExampleId: "e6199aef-c7b0-4132-8d5c-862351fa004c",
            noteAmber: "UP Board 2026 asked a short note on the Fehling test; a 2025 MCQ asked which reagent reacts with neither acetone nor benzaldehyde (Fehling's solution).",
          },
          {
            cells: ["Fehling's test on other compounds", "Methanoic acid has an H-C=O part and also reduces Fehling's solution", "HCHO, CH₃CHO and HCOOH do; CH₃COOH does not"],
            pyqExampleId: "d7134506-bfd0-4a90-9630-fbbb408afc0c",
            noteAmber: "UP Board 2025 MCQ: ethanoic acid is the one that does not reduce Fehling's solution.",
          },
          {
            cells: ["Iodoform test", "I₂ and NaOH, warm: \\(\\text{RCOCH}_3 + 3\\text{I}_2 + 4\\text{NaOH} \\rightarrow \\text{RCOONa} + \\text{CHI}_3 + 3\\text{NaI} + 3\\text{H}_2\\text{O}\\), yellow precipitate", "CH₃CO- or CH₃CH(OH)- compounds: ethanal, methyl ketones, ethanol, propan-2-ol"],
            pyqExampleId: "abc11c9c-5895-4cf2-a64b-48c878c772d5",
            noteAmber: "UP Board 2026 asked to tell acetaldehyde from formaldehyde: only acetaldehyde has CH₃CO- and gives iodoform.",
          },
          {
            cells: ["Iodoform test on aryl ketones", "Acetophenone, C₆H₅COCH₃, gives yellow CHI₃ and sodium benzoate", "Benzophenone, C₆H₅COC₆H₅, has no CH₃CO- and gives nothing"],
            pyqExampleId: "22d86c7a-d1d0-4c48-9faa-dec07d6b07f4",
            noteAmber: "UP Board 2024 asked to differentiate acetophenone and benzophenone.",
          },
          {
            cells: ["Oxidation of an aldehyde", "\\(\\text{RCHO} \\xrightarrow{\\text{K}_2\\text{Cr}_2\\text{O}_7,\\ \\text{H}^+} \\text{RCOOH}\\)", "Same number of carbons; ketones resist"],
            pyqExampleId: "55b5e8c2-8324-4c5d-a6bb-2b40515facca",
            noteAmber: "UP Board 2026 asked formic acid from formaldehyde; 2023 asked butanoic acid from butanal.",
          },
          { cells: ["Strong oxidation of a ketone", "Hot KMnO₄ or K₂Cr₂O₇ breaks a C-C bond next to the C=O", "Acids with fewer carbons; they show where the C=O was"] },
          {
            cells: ["Schiff's reagent (not in NCERT)", "Pink colour comes back", "Aldehydes; ketones do not"],
            pyqExampleId: "3e8decd7-c0a2-4b7a-85a2-d8013ba1afd3",
            noteAmber: "UP Board MCQs in 2024 and 2026 named Schiff's reagent as the one that tells aldehydes from ketones.",
          },
          {
            cells: ["Identify the compound", "Work from %, formula and every test in turn", "Each test answers one question about the structure"],
            pyqExampleId: "1445bacb-47b4-491e-b672-56da1ee616a9",
            noteAmber: "UP Board 2023 set this 5-mark problem: find the formula from the percentages, then the structure from the tests.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Compound X, C₄H₈O, gives an orange precipitate with 2,4-DNP, does not reduce Tollens' reagent, and gives a yellow precipitate when warmed with I₂ and NaOH. Identify X and write the iodoform equation.",
        steps: [
          "2,4-DNP positive: X has a C=O group.",
          "No silver mirror: X is not an aldehyde, so it is a ketone.",
          "Yellow precipitate: X has a CH₃CO- group. The only methyl ketone with four carbons is butanone.",
          "\\(\\text{CH}_3\\text{COCH}_2\\text{CH}_3 + 3\\text{I}_2 + 4\\text{NaOH} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{COONa} + \\text{CHI}_3 + 3\\text{NaI} + 3\\text{H}_2\\text{O}\\)",
        ],
        answer: "X is butanone, CH₃COCH₂CH₃; it gives iodoform and sodium propanoate",
      },
      practiceSet: [
        { prompt: "Give one test to tell ethanal from propanal.", answer: "Iodoform test: ethanal (CH₃CHO has CH₃CO-) gives a yellow precipitate of CHI₃; propanal does not" },
        { prompt: "Why does benzaldehyde give a silver mirror but no Fehling's precipitate?", answer: "Tollens' reagent oxidises all aldehydes, but aromatic aldehydes do not respond to Fehling's test" },
        { prompt: "Does ethanol give the iodoform test? Why?", answer: "Yes: its CH₃CH(OH)- group is first oxidised to CH₃CO-, which then gives CHI₃" },
        { prompt: "What are Fehling solutions A and B?", answer: "A is aqueous copper sulphate; B is alkaline sodium potassium tartrate (Rochelle salt)" },
      ],
      pyqExampleId: "41bab19b-95c4-4bf3-b559-136ef343e7be",
      traps: [
        {
          title: "Choosing a test that both compounds pass",
          body: "Ethanal and propanone both have CH₃CO-, so both give iodoform. For an aldehyde against a ketone use Tollens' or Fehling's reagent, which only the aldehyde reduces.",
        },
        {
          title: "Describing only one compound in a \"differentiate\" answer",
          body: "Say what happens with each compound: \"acetaldehyde gives a silver mirror; acetone does not\", then write the equation for the one that reacts. One side alone gets half the marks.",
        },
        {
          title: "Using Fehling's test on an aromatic aldehyde",
          body: "Benzaldehyde gives Tollens' silver mirror but no Fehling's precipitate. When an aromatic aldehyde is involved, name Tollens' reagent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcak-aldol",
      name: "α-Hydrogen and aldol condensation",
      intuition:
        "A hydrogen on the carbon next to C=O can be pulled off by a base, because the negative charge left behind spreads onto the oxygen. The carbanion formed is a nucleophile, and the nearest C=O to attack is on another molecule of the same aldehyde. The two molecules join, and with heat they lose water.",
      definition:
        "- **α-Hydrogens are acidic** because the carbonyl group withdraws electrons strongly and the **conjugate base is stabilised by resonance**.\n" +
        "- **Aldol reaction:** an aldehyde or ketone with **at least one α-hydrogen**, with **dilute alkali** as catalyst, gives a **β-hydroxy aldehyde (aldol)** or a **β-hydroxy ketone (ketol)**. The name joins ald(ehyde) and (alcoh)ol.\n" +
        "- **Aldol condensation:** the aldol or ketol readily **loses water** on heating to give an **α,β-unsaturated carbonyl compound**. The name aldol condensation is used for ketones too.\n" +
        "- Propanone with Ba(OH)₂ gives the ketol **4-hydroxy-4-methylpentan-2-one** (diacetone alcohol).\n" +
        "- **Cross aldol condensation:** between two **different** aldehydes and/or ketones. If **both** have α-hydrogens, **four products** form (two self, two cross). Ketones can be one partner.\n" +
        "- When one partner has **no α-hydrogen** (benzaldehyde), it can only be attacked, so one main cross product forms. This is often called the **Claisen-Schmidt reaction**; UP Board 2023 asked a short note on the \"Claisen reaction\", a name the present NCERT book does not use.",
      formula: {
        label: "Aldol reaction and condensation of ethanal",
        latex: "2\\,\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} \\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO} \\xrightarrow{\\Delta,\\ -\\text{H}_2\\text{O}} \\text{CH}_3\\text{CH=CHCHO}",
        symbols: [
          { symbol: "\\(\\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO}\\)", meaning: "3-hydroxybutanal, the aldol" },
          { symbol: "\\(\\text{CH}_3\\text{CH=CHCHO}\\)", meaning: "but-2-enal, the aldol condensation product" },
        ],
      },
      authoredExample: {
        prompt: "Write the aldol reaction and aldol condensation of butanal, naming each product.",
        steps: [
          "Butanal, \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CHO}\\), has two α-hydrogens on the CH₂ next to -CHO.",
          "Dilute NaOH removes one; the carbanion \\(\\text{CH}_3\\text{CH}_2\\text{CH}^-\\text{CHO}\\) attacks the C=O of a second butanal.",
          "Aldol: \\(2\\,\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH(OH)CH(C}_2\\text{H}_5)\\text{CHO}\\)",
          "Naming: six carbons from -CHO, an ethyl on C-2 and -OH on C-3: 2-ethyl-3-hydroxyhexanal.",
          "On heating, -OH and the α-H leave as water: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH=C(C}_2\\text{H}_5)\\text{CHO}\\), 2-ethylhex-2-enal.",
        ],
        answer: "Aldol: 2-ethyl-3-hydroxyhexanal; condensation product: 2-ethylhex-2-enal",
      },
      selfCheckExample: {
        prompt: "Benzaldehyde and propanone are warmed with dilute NaOH. Write the main product and say why there is only one.",
        steps: [
          "Benzaldehyde has no α-hydrogen, so it cannot form a carbanion; it can only be attacked.",
          "Propanone supplies the carbanion \\(\\text{CH}_3\\text{COCH}_2^-\\), which adds to the C=O of benzaldehyde.",
          "The β-hydroxy ketone loses water: \\(\\text{C}_6\\text{H}_5\\text{CHO} + \\text{CH}_3\\text{COCH}_3 \\xrightarrow{\\text{dil. NaOH}} \\text{C}_6\\text{H}_5\\text{CH=CHCOCH}_3 + \\text{H}_2\\text{O}\\)",
        ],
        answer: "4-Phenylbut-3-en-2-one, C₆H₅CH=CHCOCH₃ (benzalacetone)",
      },
      practiceSet: [
        { prompt: "What forms when propanone is treated with Ba(OH)₂?", answer: "4-Hydroxy-4-methylpentan-2-one (diacetone alcohol), (CH₃)₂C(OH)CH₂COCH₃" },
        { prompt: "Which of methanal, propanal, benzaldehyde and cyclohexanone give the aldol reaction?", answer: "Propanal and cyclohexanone; methanal and benzaldehyde have no α-hydrogen" },
        { prompt: "How many aldol products can a mixture of propanal and butanal give with dilute alkali?", answer: "Four: both have α-hydrogens, so each can be the carbanion or the molecule attacked" },
        { prompt: "Why is a hydrogen on the α-carbon acidic?", answer: "The C=O pulls electrons away, and the carbanion left after losing H⁺ is stabilised by resonance with the oxygen" },
      ],
      pyqExampleId: "977e6670-4ed2-4a08-97ca-aacbffa876b4",
      traps: [
        {
          title: "Giving the condensation product when the aldol is asked",
          body: "Dilute alkali alone gives the β-hydroxy compound (aldol or ketol). Only on heating does water leave to give the α,β-unsaturated compound. If a question shows two arrows, as in a 2025 chain with dil. NaOH and then heat, give both products.",
        },
        {
          title: "Naming the aldol of ethanal \"3-hydroxybutanol\"",
          body: "Some UP Board English prints (2023, 2025) read \"3-hydroxy butanol\". The aldol of ethanal still has its -CHO group: it is 3-hydroxybutanal. Name the aldehyde, and add the aldol equation from ethanal.",
        },
        {
          title: "Writing a short note with only a definition",
          body: "A short note on aldol or cross aldol condensation earns its marks from the equations: write the ethanal or propanone example, and for cross aldol say that two partners with α-hydrogens give four products.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcak-cannizzaro",
      name: "Cannizzaro's reaction and ring substitution",
      intuition:
        "An aldehyde with no α-hydrogen cannot do the aldol reaction. In strong alkali it does something else: two molecules share out the work, one gains hydrogen and becomes an alcohol, the other gains oxygen and becomes an acid, which the alkali turns into its salt.",
      definition:
        "- **Cannizzaro reaction:** an aldehyde with **no α-hydrogen** (methanal, benzaldehyde, 2,2-dimethylpropanal), heated with **concentrated alkali**, undergoes **self oxidation and reduction (disproportionation)**.\n" +
        "- One molecule is **reduced to the alcohol**, another **oxidised to the salt of the carboxylic acid**.\n" +
        "- **Electrophilic substitution:** on an aromatic aldehyde or ketone the carbonyl group is **deactivating and meta directing**; nitration of benzaldehyde with conc. HNO₃ and conc. H₂SO₄ gives **3-nitrobenzaldehyde**, and the attacking electrophile is the nitronium ion **NO₂⁺**.\n" +
        "- **Not in the present NCERT book**, but asked by UP Board (give these less time):\n" +
        "- **Cross Cannizzaro** (2024): two different aldehydes without α-hydrogen; with methanal, methanal is oxidised to methanoate and the other aldehyde reduced to its alcohol.\n" +
        "- **Benzoin condensation** (2024): benzaldehyde heated with alcoholic KCN gives benzoin, C₆H₅CH(OH)COC₆H₅.\n" +
        "- **Perkin reaction** (2024): benzaldehyde with acetic anhydride and sodium acetate on heating gives cinnamic acid, C₆H₅CH=CHCOOH.\n" +
        "- **Tischenko reaction** (2025): an aldehyde with aluminium ethoxide gives an ester; ethanal gives ethyl ethanoate.\n" +
        "- Propanone **distilled with conc. H₂SO₄** gives **mesitylene** (1,3,5-trimethylbenzene) (2024, 2025); methanal with **lime water** gives **formose**, a sugar-like mixture (2025).",
      formula: {
        label: "Cannizzaro reaction (aldehyde with no α-hydrogen)",
        latex: "2\\,\\text{ArCHO} + \\text{NaOH (conc.)} \\xrightarrow{\\Delta} \\text{ArCH}_2\\text{OH} + \\text{ArCOONa}",
        symbols: [
          { symbol: "\\(\\text{ArCH}_2\\text{OH}\\)", meaning: "the alcohol: the reduced half" },
          { symbol: "\\(\\text{ArCOONa}\\)", meaning: "the salt of the acid: the oxidised half" },
        ],
      },
      authoredExample: {
        prompt: "4-Chlorobenzaldehyde is heated with concentrated NaOH. Write the equation and name the products.",
        steps: [
          "The -CHO is on the ring, so there is no carbon next to it carrying a hydrogen: no α-hydrogen.",
          "With concentrated alkali the Cannizzaro reaction takes place: one molecule is reduced, one oxidised.",
          "\\(2\\,p\\text{-ClC}_6\\text{H}_4\\text{CHO} + \\text{NaOH} \\xrightarrow{\\Delta} p\\text{-ClC}_6\\text{H}_4\\text{CH}_2\\text{OH} + p\\text{-ClC}_6\\text{H}_4\\text{COONa}\\)",
        ],
        answer: "4-Chlorobenzyl alcohol and sodium 4-chlorobenzoate",
      },
      selfCheckExample: {
        prompt: "4-Methylbenzaldehyde and methanal are heated together with concentrated NaOH. Which compound is oxidised and which is reduced? Write the equation.",
        steps: [
          "Neither aldehyde has an α-hydrogen, so this is a cross Cannizzaro reaction.",
          "With methanal as one partner, methanal is the one oxidised, to sodium methanoate.",
          "\\(p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{CHO} + \\text{HCHO} + \\text{NaOH} \\rightarrow p\\text{-CH}_3\\text{C}_6\\text{H}_4\\text{CH}_2\\text{OH} + \\text{HCOONa}\\)",
        ],
        answer: "Methanal is oxidised to HCOONa; 4-methylbenzaldehyde is reduced to 4-methylbenzyl alcohol",
      },
      practiceSet: [
        { prompt: "Which of ethanal, methanal, 2-methylpropanal and benzaldehyde give the Cannizzaro reaction?", answer: "Methanal and benzaldehyde; ethanal and 2-methylpropanal have α-hydrogens" },
        { prompt: "In Cannizzaro's reaction of methanal with KOH, which product is the oxidation product?", answer: "Potassium methanoate, HCOOK (methanol is the reduction product)" },
        { prompt: "Benzaldehyde is nitrated. Where does the nitro group go, and why?", answer: "To the meta position (3-nitrobenzaldehyde): the -CHO group is deactivating and meta directing" },
      ],
      pyqExampleId: "3f1b90c0-db82-4164-8cf0-3ff80ef4cd14",
      traps: [
        {
          title: "Dilute and concentrated alkali",
          body: "Cannizzaro needs concentrated alkali and an aldehyde with no α-hydrogen. Dilute alkali with an α-hydrogen gives aldol. Read both before naming the reaction; a 2023 question just said \"formaldehyde reacts with NaOH\", and the answer is Cannizzaro because methanal has no α-hydrogen.",
        },
        {
          title: "Writing the free acid as a Cannizzaro product",
          body: "The alkali is in excess, so the oxidised half is the salt (sodium benzoate, potassium methanoate), not the acid. The acid appears only if the mixture is acidified afterwards.",
        },
        {
          title: "Calling the -CHO group ortho, para directing",
          body: "The carbonyl group pulls electrons out of the ring, so it is deactivating and meta directing. Nitration of benzaldehyde gives 3-nitrobenzaldehyde. Write conc. HNO₃ and conc. H₂SO₄ over the arrow.",
        },
      ],
    },
  ],
};
