import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AK_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Aldehydes and Ketones",
  title: "Reactions of Aldehydes and Ketones: Addition, Tests, Haloform, Aldol, Cannizzaro",
  oneLineDefinition:
    "Nucleophiles add to the electron-poor C=O carbon (HCN, NaHSO₃, alcohols, ammonia derivatives); only aldehydes are oxidised by Tollens' and Fehling's reagents; methyl ketones give the haloform reaction; an α-hydrogen allows aldol condensation, and an aldehyde without one gives the Cannizzaro reaction.",
  whyItMatters:
    "7 questions, the biggest page of the chapter: three from 2024, two from 2025 and two from 2026. Four are five-mark long answers: methanal with hydroxylamine plus a Wolff-Kishner chain (2024), the HCN mechanism with Rosenmund reduction (2025), and two identify-the-compound puzzles built on the Cannizzaro reaction (2025) and on hydration, iodoform and aldol (2026 Exam 1). The 2024 paper also asked the haloform reaction for two marks, and two MCQs asked the change of hybridisation on attack (2024) and the reagent that purifies an aldehyde (2026 Exam 2).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacak-nu-mechanism",
      name: "The mechanism of nucleophilic addition",
      intuition:
        "The C=O carbon is short of electrons and lies flat. A nucleophile comes in from above or below that flat plane and gives the carbon a fourth bond, so the carbon turns from trigonal to tetrahedral. The oxygen, now carrying a negative charge, picks up a proton to finish.",
      definition:
        "- **Step 1:** the nucleophile attacks the electrophilic carbonyl carbon from a direction roughly perpendicular to the plane of its sp² orbitals; the π electrons move onto oxygen.\n" +
        "- **Step 2:** the carbon becomes **sp³** and a **tetrahedral alkoxide** intermediate forms.\n" +
        "- **Step 3:** the alkoxide takes a proton from the medium, giving the neutral product. Overall, Nu and H add across the C=O.\n" +
        "- **HCN:** the reaction is very slow with pure HCN. A **base** produces CN⁻, a stronger nucleophile, which adds readily to give a **cyanohydrin**.\n" +
        "- **Aldehydes react faster than ketones** for two reasons: **steric** (the two larger groups of a ketone block the nucleophile) and **electronic** (two alkyl groups make the carbonyl carbon less electrophilic).",
      formula: {
        label: "Nucleophilic addition across C=O",
        latex: "\\(\\text{>C=O} + \\text{Nu}^- \\rightarrow \\text{>C(Nu)-O}^- \\xrightarrow{\\text{H}^+} \\text{>C(Nu)-OH}\\)",
        symbols: [
          { symbol: "\\(\\text{Nu}^-\\)", meaning: "the nucleophile, such as the cyanide ion" },
          { symbol: "\\(\\text{>C(Nu)-O}^-\\)", meaning: "the tetrahedral alkoxide intermediate" },
        ],
      },
      authoredExample: {
        prompt: "Write the mechanism for the base-catalysed addition of HCN to propanal and name the product.",
        steps: [
          "The base makes the nucleophile: \\(\\text{HCN} + \\text{OH}^- \\rightleftharpoons \\text{CN}^- + \\text{H}_2\\text{O}\\)",
          "Step 1, attack on the carbonyl carbon: \\(\\text{CH}_3\\text{CH}_2\\text{CHO} + \\text{CN}^- \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH(CN)O}^-\\)",
          "The carbonyl carbon has changed from sp² to sp³ in the tetrahedral alkoxide.",
          "Step 2, the alkoxide takes a proton: \\(\\text{CH}_3\\text{CH}_2\\text{CH(CN)O}^- + \\text{H}_2\\text{O} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH(OH)CN} + \\text{OH}^-\\)",
        ],
        answer: "Propanal cyanohydrin, CH₃CH₂CH(OH)CN (2-hydroxybutanenitrile)",
      },
      selfCheckExample: {
        prompt: "Arrange ethanal, propanone and methanal in increasing order of reactivity towards HCN. Give the reason.",
        steps: [
          "Methanal has no alkyl group on its C=O, ethanal one, propanone two.",
          "Each alkyl group crowds the carbonyl carbon and pushes electrons onto it, making it less electrophilic.",
        ],
        answer: "Propanone < ethanal < methanal, for steric and electronic reasons",
      },
      practiceSet: [
        { prompt: "What is the shape of the carbon in the intermediate formed when CN⁻ adds to butanone?", answer: "Tetrahedral (sp³), in an alkoxide ion" },
        { prompt: "Why is the addition of HCN slow without a base?", answer: "Pure HCN gives very little CN⁻; the base produces CN⁻, the stronger nucleophile" },
        { prompt: "Name the product of HCN with ethanal.", answer: "Ethanal cyanohydrin, CH₃CH(OH)CN (2-hydroxypropanenitrile)" },
      ],
      pyqExampleId: "c661e51d-8698-4593-9433-b4d172cc1774",
      traps: [
        {
          title: "Reversing the change of shape",
          body: "The carbonyl carbon starts flat (trigonal) and ends tetrahedral after the nucleophile adds. An option that runs the other way describes losing a bond, not gaining one.",
        },
        {
          title: "Leaving the base out of the HCN mechanism",
          body: "Write all three lines: CN⁻ made by the base, CN⁻ attacking the carbonyl carbon, and the alkoxide taking a proton. A mechanism that starts at the attack is incomplete.",
        },
        {
          title: "Sending the nucleophile to oxygen",
          body: "Oxygen is the electron-rich end of C=O. The nucleophile attacks the CARBON; the proton goes to the oxygen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacak-add-derivatives",
      name: "Bisulphite, acetals and ammonia derivatives",
      intuition:
        "Some reagents add and stay on: sodium hydrogensulphite and alcohols. Ammonia derivatives add and then lose a molecule of water, so the C=O becomes C=N. Learn each reagent beside the name of its product.",
      definition:
        "- **Sodium hydrogensulphite** adds to form a water-soluble **addition compound**. The equilibrium lies well to the right for most aldehydes and to the left for most ketones (steric reasons). Dilute mineral acid or alkali gives back the carbonyl compound, so this reaction is used to **separate and purify aldehydes**.\n" +
        "- **Alcohols with dry HCl gas:** an aldehyde takes one alcohol to form a hemiacetal, then a second to form an **acetal**. A ketone with **ethylene glycol** gives a cyclic **ethylene glycol ketal**. Dry HCl protonates the carbonyl oxygen and makes the carbon more electrophilic. Aqueous mineral acid turns acetals and ketals back into the carbonyl compound.\n" +
        "- **Ammonia derivatives** add and then lose water: \\(\\text{>C=O} + \\text{H}_2\\text{N-Z} \\rightarrow \\text{>C=N-Z} + \\text{H}_2\\text{O}\\). Hydroxylamine gives an **oxime**, hydrazine a **hydrazone**, phenylhydrazine a **phenylhydrazone**, 2,4-DNP a **2,4-dinitrophenylhydrazone** (yellow, orange or red solids, used to characterise carbonyl compounds).\n" +
        "- **Wolff-Kishner reduction:** the hydrazone, heated with KOH or NaOH in ethylene glycol, loses N₂ and the C=O ends as CH₂.",
      table: {
        columns: ["Reagent", "Product with ethanal", "Why the board asks it"],
        rows: [
          { cells: ["NaHSO₃", "Hydrogensulphite addition compound", "Separating and purifying an aldehyde"] },
          {
            cells: ["Hydroxylamine, NH₂OH", "Ethanal oxime, CH₃CH=NOH", "Equation of an addition then loss of water"],
            pyqExampleId: "5e8d2376-7b8c-4f24-bd13-ad3fcff8ec1c",
            noteAmber: "Board 2024 asked methanal with hydroxylamine, then a Wolff-Kishner chain from propanone.",
          },
          { cells: ["Hydrazine, then KOH in ethylene glycol", "Ethane (Wolff-Kishner reduction)", "Reducing C=O to CH₂"] },
          { cells: ["2,4-DNP", "Ethanal 2,4-dinitrophenylhydrazone", "Detecting a carbonyl compound"] },
          { cells: ["Ethanol with dry HCl gas", "Hemiacetal, then the acetal CH₃CH(OC₂H₅)₂", "Aqueous acid gives the aldehyde back"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the equation for propanone with hydroxylamine and name the product.",
        steps: [
          "Hydroxylamine adds to the C=O and a molecule of water is lost, so C=O becomes C=N-OH.",
          "\\(\\text{(CH}_3)_2\\text{C=O} + \\text{H}_2\\text{N-OH} \\rightarrow \\text{(CH}_3)_2\\text{C=N-OH} + \\text{H}_2\\text{O}\\)",
        ],
        answer: "Propanone oxime (acetoxime), (CH₃)₂C=NOH",
      },
      practiceSet: [
        { prompt: "Name the product of ethanal with phenylhydrazine.", answer: "Ethanal phenylhydrazone, CH₃CH=NNHC₆H₅" },
        { prompt: "What does an acetal give when warmed with aqueous mineral acid?", answer: "The aldehyde it came from, and the alcohol" },
        { prompt: "What does butanone give with ethylene glycol in the presence of dry HCl gas?", answer: "A cyclic ethylene glycol ketal" },
      ],
      pyqExampleId: "f0c4d767-253b-455c-b31a-e19c8caefd2b",
      traps: [
        {
          title: "Choosing Tollens' reagent to purify an aldehyde",
          body: "Tollens' reagent oxidises the aldehyde to an acid, so the aldehyde is lost. It detects; sodium hydrogensulphite separates, because acid or alkali returns the aldehyde.",
        },
        {
          title: "Forgetting the water in an oxime or hydrazone equation",
          body: "Ammonia derivatives add and then lose H₂O. The product shows C=N, and water must appear on the right side.",
        },
        {
          title: "Using moist HCl for an acetal",
          body: "The gas must be DRY hydrogen chloride. Water would turn the acetal back into the aldehyde.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacak-tests-haloform",
      name: "Tollens', Fehling's and the haloform reaction",
      intuition:
        "An aldehyde still has a hydrogen on its C=O carbon, so even a mild oxidising agent turns it into an acid. A ketone has none and resists. A methyl ketone has a weak spot of its own: its CH₃ group next to C=O, which a hypohalite strips off as haloform.",
      definition:
        "- **Tollens' test:** warming an aldehyde with freshly prepared **ammoniacal silver nitrate** gives a bright **silver mirror**; the aldehyde becomes the carboxylate ion.\n" +
        "- **Fehling's test:** Fehling solution A (aqueous copper sulphate) and Fehling solution B (alkaline sodium potassium tartrate, Rochelle salt) are mixed in equal amounts; heating with an aldehyde gives a **reddish brown precipitate**. **Aromatic aldehydes do not respond.**\n" +
        "- **Ketones** are oxidised only under vigorous conditions, with C-C bonds breaking to give a mixture of acids.\n" +
        "- **Haloform reaction:** aldehydes and ketones with **at least one CH₃ joined to the carbonyl carbon** are oxidised by sodium hypohalite to the sodium salt of an acid with **one carbon fewer**; the CH₃ becomes haloform, CHX₃. A C=C double bond in the molecule is not affected.\n" +
        "- General equation: \\(\\text{R-CO-CH}_3 + 3\\text{NaOX} \\rightarrow \\text{R-COONa} + \\text{CHX}_3 + 2\\text{NaOH}\\). With iodine, **yellow iodoform** (CHI₃) separates: the iodoform test.",
      table: {
        columns: ["Test", "Ethanal", "Butanone", "Benzaldehyde"],
        rows: [
          { cells: ["Tollens' reagent", "Silver mirror", "No change", "Silver mirror"] },
          { cells: ["Fehling's reagent", "Reddish brown precipitate", "No change", "No change"] },
          { cells: ["I₂ and NaOH (iodoform)", "Yellow precipitate", "Yellow precipitate", "No change"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which of pentan-2-one and pentan-3-one gives a yellow precipitate with iodine and sodium hydroxide? Give the reason.",
        steps: [
          "The iodoform test needs a CH₃ group joined directly to the C=O.",
          "Pentan-2-one is CH₃COCH₂CH₂CH₃: it has one.",
          "Pentan-3-one is CH₃CH₂COCH₂CH₃: both groups on the C=O are ethyl, so it has none.",
        ],
        answer: "Pentan-2-one, because it is a methyl ketone; pentan-3-one gives no iodoform",
      },
      practiceSet: [
        { prompt: "Name the two solutions mixed to make Fehling's reagent.", answer: "Solution A, aqueous copper sulphate; solution B, alkaline sodium potassium tartrate (Rochelle salt)" },
        { prompt: "Which sodium salt forms when 3-methylbutan-2-one, (CH₃)₂CHCOCH₃, undergoes the iodoform reaction?", answer: "Sodium 2-methylpropanoate, (CH₃)₂CHCOONa, with iodoform" },
        { prompt: "Does but-3-en-2-one, CH₂=CHCOCH₃, keep its C=C in the haloform reaction?", answer: "Yes. It gives sodium propenoate, CH₂=CHCOONa, and the haloform" },
      ],
      pyqExampleId: "64a9b805-1aa2-4672-b096-dbdbabaa34d4",
      traps: [
        {
          title: "Expecting the haloform test from every ketone",
          body: "Only a methyl ketone, with CH₃ joined to the C=O, gives haloform. Pentan-3-one and benzophenone give none.",
        },
        {
          title: "Keeping all the carbons in the acid",
          body: "The CH₃ leaves as CHX₃, so the acid salt has one carbon fewer than the ketone. Check the carbon count on both sides of your equation.",
        },
        {
          title: "Expecting benzaldehyde to pass Fehling's test",
          body: "Aromatic aldehydes give the silver mirror with Tollens' reagent but no precipitate with Fehling's reagent.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacak-alpha-cannizzaro",
      name: "α-Hydrogen: aldol condensation or Cannizzaro reaction, and the identify puzzles",
      intuition:
        "Look at the carbon next to the C=O. If it carries a hydrogen, dilute alkali removes it and the molecule joins a second one: aldol. If it carries none, concentrated alkali attacks the C=O itself, and one molecule is oxidised while another is reduced: Cannizzaro. The board's identify puzzles use these two branches again and again.",
      definition:
        "- **The α-hydrogen is acidic:** the C=O group withdraws electrons strongly, and the carbanion left behind is stabilised by resonance.\n" +
        "- **Aldol condensation:** an aldehyde or ketone with **at least one α-hydrogen**, with **dilute alkali** as catalyst, gives a β-hydroxy aldehyde (aldol) or β-hydroxy ketone (ketol). These readily lose water to give an **α,β-unsaturated** carbonyl compound. Propanone does this with a base such as Ba(OH)₂: the ketol (CH₃)₂C(OH)CH₂COCH₃ loses water to give 4-methylpent-3-en-2-one.\n" +
        "- **Cannizzaro reaction:** an aldehyde with **no α-hydrogen**, with **concentrated alkali**, undergoes self oxidation and reduction: one molecule becomes the alcohol, the other the salt of the acid: \\(2\\text{C}_6\\text{H}_5\\text{CHO} + \\text{conc. NaOH} \\rightarrow \\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH} + \\text{C}_6\\text{H}_5\\text{COONa}\\).\n" +
        "- **Solving an identify A to E puzzle:** start from the clue you can name for certain (a molecular formula, a named test, a reagent like soda lime or PCl₃). Write each compound's formula and one equation for every step, and check that the chain closes on itself. Give exactly what is asked: names, molecular formulas or structures.",
      table: {
        columns: ["Check", "Aldol condensation", "Cannizzaro reaction"],
        rows: [
          { cells: ["α-Hydrogen", "At least one, and it is acidic", "None"] },
          { cells: ["Alkali", "Dilute (or a base such as Ba(OH)₂)", "Concentrated"] },
          { cells: ["What happens", "Two molecules join, then lose water", "One molecule oxidised, one reduced"] },
          { cells: ["Products", "Aldol or ketol, then an α,β-unsaturated compound", "An alcohol and the salt of an acid"] },
          {
            cells: ["Examples", "Butanal, propanone", "Benzaldehyde, methanal, 2,2-dimethylpropanal"],
            pyqExampleId: "3df5f814-eaf8-49c2-8d62-5cbbab508d8c",
            noteAmber: "Board 2026 (Exam 1) asked the product of propanone heated with Ba(OH)₂ inside a five-compound puzzle that also used hydration and the iodoform reaction.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Compound X, C₇H₆O, gives a silver mirror with Tollens' reagent but no change with Fehling's reagent. With concentrated NaOH it gives Y, C₇H₈O, and a sodium salt Z; Z with dilute HCl gives W. Identify X, Y, Z and W.",
        steps: [
          "A silver mirror but no Fehling's precipitate points to an aromatic aldehyde; C₇H₆O is benzaldehyde, C₆H₅CHO.",
          "Benzaldehyde has no α-hydrogen, so concentrated NaOH gives the Cannizzaro reaction.",
          "\\(2\\text{C}_6\\text{H}_5\\text{CHO} + \\text{NaOH} \\rightarrow \\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH} + \\text{C}_6\\text{H}_5\\text{COONa}\\)",
          "Y, C₇H₈O, is benzyl alcohol. Z is sodium benzoate, and HCl turns it into benzoic acid, C₇H₆O₂.",
        ],
        answer: "X benzaldehyde, Y benzyl alcohol, Z sodium benzoate, W benzoic acid",
      },
      practiceSet: [
        { prompt: "Which of methanal, ethanal and 2-methylpropanal give aldol condensation?", answer: "Ethanal and 2-methylpropanal; methanal has no α-hydrogen and gives the Cannizzaro reaction" },
        { prompt: "Name the α,β-unsaturated aldehyde formed when the aldol of butanal loses water.", answer: "2-Ethylhex-2-enal, CH₃CH₂CH₂CH=C(C₂H₅)CHO" },
        { prompt: "What does 2,2-dimethylpropanal give with concentrated NaOH?", answer: "2,2-Dimethylpropan-1-ol and sodium 2,2-dimethylpropanoate (Cannizzaro reaction)" },
      ],
      pyqExampleId: "56c169d0-5d7d-4654-a223-b979d153246b",
      traps: [
        {
          title: "Cannizzaro with dilute alkali",
          body: "Dilute alkali is the aldol condition. The Cannizzaro reaction needs CONCENTRATED alkali.",
        },
        {
          title: "Counting the CHO hydrogen as an α-hydrogen",
          body: "The α-carbon is the one NEXT to the C=O. The hydrogen on the CHO carbon itself never counts, so methanal and benzaldehyde have no α-hydrogen.",
        },
        {
          title: "Giving names when formulas were asked",
          body: "Puzzle questions say what they want: molecular formulas, structures or names. Write that form for every compound, and add one equation for each step to show how you got there.",
        },
      ],
    },
  ],
};
