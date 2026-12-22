import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AM_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Amines",
  title: "Amines in Reaction: Basic Strength, Hinsberg and Carbylamine Tests, Protecting NH₂",
  oneLineDefinition:
    "The lone pair on nitrogen makes amines bases, groups on the ring raise or lower aniline's basic strength, Hinsberg's reagent C₆H₅SO₂Cl sorts amines into primary, secondary and tertiary, chloroform with KOH picks out primary amines, and acetylation tames NH₂ before nitration.",
  whyItMatters:
    "5 questions, four of them MCQs. Hinsberg's reagent was asked in 2024 (separating methylamine from dimethylamine) and in 2026 (its formula). Basic strength came as a 1-mark part of a 2025 long answer and as a 2026 MCQ on a group at the para position of aniline. The 2025 long answer also wanted the carbylamine reaction, and a 2024 MCQ asked how NH₂ is protected to get p-nitroaniline.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacam-base-strength",
      name: "Basic strength: alkylamines, ammonia and aniline",
      intuition:
        "A base is only as strong as its lone pair is free. Alkyl groups push electrons onto nitrogen and make the pair easier to give away. In aniline the pair leaks into the benzene ring by resonance, so less of it is left for a proton. A group on the ring then shifts the balance again: one that pushes electrons in helps, one that pulls them out hurts.",
      definition:
        "- **Larger Kb, or smaller pKb, means a stronger base.** pKb of ammonia is 4.75.\n" +
        "- **Alkylamines are stronger bases than ammonia:** the +I effect raises electron density on nitrogen and spreads the positive charge of the ammonium ion. Their pKb values lie between 3 and 4.22.\n" +
        "- In the **gas phase** the order is tertiary > secondary > primary > NH₃. In **water**, solvation and crowding round nitrogen also count, so for the ethyl series the order is (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃.\n" +
        "- **Arylamines are weaker bases than ammonia:** aniline has five resonance structures but the anilinium ion only two, so aniline is more stable than its ion and holds on to its lone pair (pKb 9.38).\n" +
        "- **Groups on the ring:** electron-releasing groups such as -OCH₃ and -CH₃ (and -NH₂) **increase** the basic strength of aniline; electron-withdrawing groups such as -NO₂, -SO₃H, -COOH and halogens **decrease** it.",
      table: {
        columns: ["Base", "pKb in water"],
        rows: [
          { cells: ["N-Ethylethanamine, (C₂H₅)₂NH", "3.00"] },
          { cells: ["N,N-Diethylethanamine, (C₂H₅)₃N", "3.25"] },
          { cells: ["Ethanamine, C₂H₅NH₂", "3.29"] },
          { cells: ["Ammonia, NH₃", "4.75"] },
          { cells: ["N,N-Dimethylaniline, C₆H₅N(CH₃)₂", "8.92"] },
          { cells: ["N-Methylaniline, C₆H₅NHCH₃", "9.30"] },
          { cells: ["Aniline, C₆H₅NH₂", "9.38"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange ethanamine, ammonia and aniline in decreasing order of basic strength and give the reason for each step.",
        steps: [
          "Ethanamine (pKb 3.29) beats ammonia (4.75): the ethyl group's +I effect makes nitrogen's lone pair more available.",
          "Ammonia beats aniline (9.38): in aniline the lone pair is spread into the ring by resonance.",
        ],
        answer: "C₂H₅NH₂ > NH₃ > C₆H₅NH₂",
      },
      practiceSet: [
        { prompt: "Which has the smaller pKb, N-ethylethanamine or ethanamine?", answer: "N-Ethylethanamine (3.00 against 3.29), so it is the stronger base" },
        { prompt: "Arrange C₂H₅NH₂, (C₂H₅)₂NH, (C₂H₅)₃N and NH₃ in decreasing order of basic strength in water.", answer: "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃" },
        { prompt: "Why does the gas-phase order of basicity of alkylamines not hold in water?", answer: "In water the ammonium ions are also stabilised by solvation, and a bulkier ion is solvated less, so crowding changes the order" },
      ],
      pyqExampleId: "5c616f31-bcb2-4d08-8b5f-f1cca9b68367",
      traps: [
        {
          title: "Every group on the ring weakens aniline",
          body: "Only electron-withdrawing groups (-NO₂, -COOH, -SO₃H, halogens) lower the basic strength. An electron-releasing group such as -CH₃ or -OCH₃ pushes electrons towards nitrogen and raises it.",
        },
        {
          title: "Using the gas-phase order in water",
          body: "Tertiary > secondary > primary holds only in the gas phase. In water the tertiary ethylamine falls below the secondary one, because solvation of the ion also counts.",
        },
        {
          title: "A large pKb read as a strong base",
          body: "A larger pKb means a weaker base. Aniline's pKb is about twice ammonia's, so aniline is the weaker of the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacam-hinsberg",
      name: "Hinsberg's reagent: telling 1°, 2° and 3° amines apart",
      intuition:
        "Benzenesulphonyl chloride swaps its Cl for the amine's nitrogen. What decides the result is how many hydrogens nitrogen still has afterwards. A primary amine keeps one N-H, made acidic by the sulphonyl group, so its product dissolves in alkali. A secondary amine keeps none, so its product does not. A tertiary amine has no N-H to lose and does not react.",
      definition:
        "- **Hinsberg's reagent** is **benzenesulphonyl chloride, C₆H₅SO₂Cl**.\n" +
        "- It reacts with **primary and secondary amines** to give **sulphonamides**; **tertiary amines do not react**.\n" +
        "- **Primary**, for example ethanamine, gives N-ethylbenzenesulphonamide. The H on its nitrogen is strongly acidic (the sulphonyl group pulls electrons), so it **dissolves in alkali**.\n" +
        "- **Secondary**, for example N-ethylethanamine, gives N,N-diethylbenzenesulphonamide. It has no H on nitrogen, is not acidic and is **insoluble in alkali**.\n" +
        "- The same behaviour is used to **distinguish** the three classes and to **separate a mixture** of amines with the reagent and KOH. Today p-toluenesulphonyl chloride is often used in its place.",
      table: {
        columns: ["Amine class", "Example", "With C₆H₅SO₂Cl", "Product in KOH"],
        rows: [
          { cells: ["Primary", "Ethanamine", "N-Ethylbenzenesulphonamide", "Dissolves"] },
          { cells: ["Secondary", "N-Ethylethanamine", "N,N-Diethylbenzenesulphonamide", "Does not dissolve"] },
          { cells: ["Tertiary", "N,N-Diethylethanamine", "No reaction", "No sulphonamide formed"] },
        ],
      },
      practiceSet: [
        { prompt: "Which class of amine gives a sulphonamide that dissolves in alkali with Hinsberg's reagent?", answer: "A primary amine" },
        { prompt: "Why is N,N-diethylbenzenesulphonamide insoluble in alkali?", answer: "It has no hydrogen on nitrogen, so it is not acidic" },
        { prompt: "Which reagent is often used today in place of benzenesulphonyl chloride?", answer: "p-Toluenesulphonyl chloride" },
      ],
      pyqExampleId: "c77d2e10-c451-4cf0-8979-68dcda424aac",
      traps: [
        {
          title: "The sulphonic acid for the reagent",
          body: "Hinsberg's reagent is the sulphonyl chloride. Benzenesulphonic acid carries OH where the reagent carries Cl, and it does not make sulphonamides.",
        },
        {
          title: "An insoluble product from a tertiary amine",
          body: "A tertiary amine gives no product at all. The sulphonamide that will not dissolve in alkali comes from a secondary amine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacam-carbylamine",
      name: "Carbylamine reaction: the test for primary amines",
      intuition:
        "Chloroform and a strong base together turn the NH₂ of a primary amine into the -NC group of an isocyanide. The reaction needs both hydrogens on nitrogen, so only primary amines respond, and the product's foul smell makes the result impossible to miss.",
      definition:
        "- **Aliphatic and aromatic primary amines**, heated with **chloroform** and **ethanolic potassium hydroxide**, give **isocyanides (carbylamines)**, which are **foul smelling**.\n" +
        "- **Secondary and tertiary amines do not** show this reaction, so it is the **test for primary amines**.\n" +
        "- The balanced equation uses **3 KOH** and gives 3 KCl and 3 H₂O.",
      formula: {
        label: "Carbylamine reaction",
        latex: "\\text{R-NH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\text{heat}} \\text{R-NC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}",
        symbols: [{ symbol: "\\(\\text{R}\\)", meaning: "an alkyl or aryl group" }],
      },
      authoredExample: {
        prompt: "Write the carbylamine reaction of aniline and name the product.",
        steps: [
          "Aniline is a primary aromatic amine, so it responds.",
          "\\(\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\text{heat}} \\text{C}_6\\text{H}_5\\text{NC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}\\)",
          "Check the balance: 7 C, 11 H, 1 N, 3 Cl, 3 K and 3 O on each side.",
        ],
        answer: "Phenyl isocyanide, C₆H₅NC, with a foul smell",
      },
      selfCheckExample: {
        prompt: "Which of propan-1-amine, N-methylethanamine and N,N-dimethylmethanamine gives a foul smell when heated with chloroform and ethanolic KOH?",
        steps: [
          "Only a primary amine gives the carbylamine reaction.",
          "Propan-1-amine is primary; N-methylethanamine is secondary; N,N-dimethylmethanamine is tertiary.",
        ],
        answer: "Propan-1-amine only",
      },
      practiceSet: [
        { prompt: "Name the product of ethanamine heated with chloroform and ethanolic KOH.", answer: "Ethyl isocyanide (ethyl carbylamine), C₂H₅NC" },
        { prompt: "Can the carbylamine test tell aniline from N-methylaniline?", answer: "Yes: aniline gives the foul-smelling isocyanide, N-methylaniline (secondary) does not" },
        { prompt: "Which two reagents are heated with the amine in the carbylamine test?", answer: "Chloroform and ethanolic potassium hydroxide" },
      ],
      pyqExampleId: "0e579a88-eca7-4ca0-ab52-e5921dbd09c5",
      traps: [
        {
          title: "Writing a nitrile",
          body: "The carbylamine product is an isocyanide, R-NC, with nitrogen bonded to the ring or chain. A nitrile, R-CN, has carbon bonded there and is a different compound.",
        },
        {
          title: "Expecting a secondary amine to respond",
          body: "Secondary and tertiary amines give no isocyanide. A foul smell means a primary amine was present.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacam-protect-nh2",
      name: "Protecting NH₂ by acetylation",
      intuition:
        "The NH₂ group makes the ring so reactive that substitution runs out of control: bromine water puts three bromines on at once, and nitric acid oxidises aniline to tar. Acetylating the NH₂ ties up part of its lone pair with the C=O group, which calms the ring. Do the substitution, then take the acetyl group off again.",
      definition:
        "- **Bromination:** aniline with bromine water at room temperature gives a white precipitate of **2,4,6-tribromoaniline** straight away.\n" +
        "- **Nitration:** direct nitration gives tarry oxidation products, and in the strongly acidic mixture aniline becomes the **anilinium ion, which is meta directing**, so a large amount of the meta product also forms.\n" +
        "- **The fix:** protect NH₂ by **acetylation with acetic anhydride**, giving acetanilide. The lone pair on nitrogen is now shared with the C=O group by resonance, so -NHCOCH₃ activates the ring less than -NH₂ but still directs **ortho and para**.\n" +
        "- Do the substitution (the **para** product is major), then **hydrolyse** the amide back to the amine.\n" +
        "- Aniline gives **no Friedel-Crafts reaction**: it forms a salt with the AlCl₃ catalyst, and the positive nitrogen deactivates the ring.",
      formula: {
        label: "Protect, substitute, hydrolyse",
        latex:
          "\\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{(\\text{CH}_3\\text{CO})_2\\text{O}} \\text{C}_6\\text{H}_5\\text{NHCOCH}_3 \\xrightarrow{\\text{substitution}} p\\text{-Y-C}_6\\text{H}_4\\text{NHCOCH}_3 \\xrightarrow{\\text{hydrolysis}} p\\text{-Y-C}_6\\text{H}_4\\text{NH}_2",
        symbols: [{ symbol: "\\(\\text{Y}\\)", meaning: "the group put on the ring, such as Br or NO₂" }],
      },
      authoredExample: {
        prompt: "How is p-bromoaniline obtained as the main product from aniline? Write the three steps.",
        steps: [
          "Protect: \\(\\text{C}_6\\text{H}_5\\text{NH}_2 + (\\text{CH}_3\\text{CO})_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_5\\text{NHCOCH}_3 + \\text{CH}_3\\text{COOH}\\) (acetanilide)",
          "Brominate: \\(\\text{C}_6\\text{H}_5\\text{NHCOCH}_3 + \\text{Br}_2 \\xrightarrow{\\text{CH}_3\\text{COOH}} p\\text{-BrC}_6\\text{H}_4\\text{NHCOCH}_3 + \\text{HBr}\\)",
          "Hydrolyse: \\(p\\text{-BrC}_6\\text{H}_4\\text{NHCOCH}_3 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+\\ \\text{or}\\ \\text{OH}^-} p\\text{-BrC}_6\\text{H}_4\\text{NH}_2 + \\text{CH}_3\\text{COOH}\\)",
        ],
        answer: "Acetylate, brominate, hydrolyse: p-bromoaniline, BrC₆H₄NH₂",
      },
      selfCheckExample: {
        prompt: "What does aniline give with bromine water at room temperature?",
        steps: [
          "The NH₂ group strongly activates the ortho and para positions.",
          "All three of them (2, 4 and 6) are substituted at once.",
        ],
        answer: "A white precipitate of 2,4,6-tribromoaniline",
      },
      practiceSet: [
        { prompt: "Why does direct nitration of aniline give a large amount of the meta product?", answer: "In the strongly acidic mixture aniline is protonated to the anilinium ion, which is meta directing" },
        { prompt: "Why is the -NHCOCH₃ group less activating than -NH₂?", answer: "The lone pair on nitrogen is also shared with the C=O of the acetyl group by resonance, so less of it is given to the ring" },
        { prompt: "Why does aniline not undergo the Friedel-Crafts reaction?", answer: "It forms a salt with the AlCl₃ catalyst; the positive nitrogen strongly deactivates the ring" },
      ],
      pyqExampleId: "abdacd57-cb1f-4aaa-9498-a01bfa6d22eb",
      traps: [
        {
          title: "Alkylation as the protecting step",
          body: "The NH₂ group is protected by ACETYLATION with acetic anhydride. An alkyl group on nitrogen does not share the lone pair with a C=O, so it does not calm the ring.",
        },
        {
          title: "Leaving out the hydrolysis",
          body: "After the substitution the group on nitrogen is still -NHCOCH₃. Without the hydrolysis step the product is an acetanilide, not the substituted aniline asked for.",
        },
      ],
    },
  ],
};
