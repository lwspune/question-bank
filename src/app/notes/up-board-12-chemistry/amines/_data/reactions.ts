import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AM_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Amines",
  title: "Chemical Reactions of Amines: Basicity, Acylation, Tests and Ring Substitution",
  oneLineDefinition:
    "Basic strength and pKb, alkylation and acylation, the carbylamine reaction, nitrous acid and Hinsberg's test for telling primary, secondary and tertiary amines apart, and electrophilic substitution in aniline.",
  whyItMatters:
    "65 questions, the biggest page of the chapter: twelve in 2023, fourteen in 2024, twenty-one in 2025 and eighteen in 2026, thirteen of them one-mark MCQs. The carbylamine reaction was asked in every paper from 2023 to 2026, as an MCQ, an equation or a short note, and \"describe a method to identify primary, secondary and tertiary amines\" (Hinsberg's test) was a 4-mark or 5-mark answer in every year too. Basic strength came as an MCQ in 2024 and 2026 and as orders of basic strength or pKb in 2025 and 2026; aniline with bromine water and with acetic anhydride in 2025 and 2026, and with conc. H₂SO₄ in 2025; and why aniline gives no Friedel-Crafts reaction in 2023 and 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcam-basicity",
      name: "Basic strength of amines",
      intuition:
        "An amine is a base because the lone pair on its nitrogen can hold a proton. Anything that makes that pair easier to give, or that steadies the cation formed, makes a stronger base. Alkyl groups push electrons onto nitrogen, so alkylamines beat ammonia. A benzene ring pulls the pair into itself, so aniline is weaker than ammonia. In water, how well the cation is surrounded by water molecules also counts.",
      definition:
        "- Amines react with acids to form **salts**; a base such as NaOH gives back the amine. Amine salts dissolve in water but not in ether, which is used to **separate amines** from non-basic compounds.\n" +
        "- **Larger Kb, smaller pKb: stronger base.** pKb of ammonia is **4.75**; aliphatic amines lie between **3 and 4.22**; aniline is **9.38**.\n" +
        "- **Alkylamines > NH₃:** the **+I effect** of alkyl groups raises electron density on nitrogen and spreads the positive charge of the cation.\n" +
        "- **Gas phase:** 3° > 2° > 1° > NH₃ (inductive effect alone).\n" +
        "- **In water:** the cation is also stabilised by **solvation** (hydrogen bonding with water), which is best for RNH₃⁺, and bigger groups cause **steric hindrance**. Hence: **(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃** and **(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃**.\n" +
        "- **Arylamines < NH₃:** the lone pair is delocalised into the ring (aniline has five resonance structures, the anilinium ion only two).\n" +
        "- On the ring, **-CH₃ and -OCH₃ raise** basic strength; **-NO₂, -SO₃H, -COOH and -X lower** it. N-Methylaniline (9.30) and N,N-dimethylaniline (8.92) are a little stronger than aniline.\n" +
        "- **Phenylmethanamine** (benzylamine, pKb 4.70) has its -NH₂ on CH₂, not on the ring, so it is far more basic than aniline.\n" +
        "- In water an amine gives OH⁻ ions, so methylamine solution **precipitates hydrated ferric oxide** from FeCl₃.",
      formula: {
        label: "Kb and pKb of an amine",
        latex: "\\text{R-NH}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{R-NH}_3^+ + \\text{OH}^-,\\qquad K_b = \\frac{[\\text{R-NH}_3^+][\\text{OH}^-]}{[\\text{R-NH}_2]},\\qquad pK_b = -\\log K_b",
        symbols: [
          { symbol: "\\(K_b\\)", meaning: "base dissociation constant: larger means a stronger base" },
          { symbol: "\\(pK_b\\)", meaning: "minus the log of Kb: smaller means a stronger base" },
        ],
      },
      authoredExample: {
        prompt: "The pKb values in water are C₂H₅NH₂ 3.29, (C₂H₅)₂NH 3.00 and (C₂H₅)₃N 3.25. Arrange the three in decreasing order of basic strength and explain why the order is not the inductive one.",
        steps: [
          "Smaller pKb means stronger base: (C₂H₅)₂NH (3.00) > (C₂H₅)₃N (3.25) > C₂H₅NH₂ (3.29).",
          "By the +I effect alone the tertiary amine, with three ethyl groups, would be strongest. That is the gas-phase order.",
          "In water the cation is also stabilised by hydrogen bonding with water. R₃NH⁺ has only one N-H to bond, so it is solvated least.",
          "Ethyl groups are larger than methyl groups, so they also hinder that hydrogen bonding (steric hindrance).",
          "The balance of inductive effect, solvation and steric hindrance puts the secondary amine first and leaves the tertiary amine ahead of the primary one for ethyl groups.",
        ],
        answer: "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂, set by inductive effect, solvation of the cation and steric hindrance together",
      },
      selfCheckExample: {
        prompt: "Arrange aniline, 4-chloroaniline and 4-methoxyaniline in increasing order of basic strength.",
        steps: [
          "-OCH₃ releases electrons to the ring and raises the electron density on nitrogen: stronger than aniline.",
          "-Cl withdraws electrons: weaker than aniline.",
        ],
        answer: "4-Chloroaniline < aniline < 4-methoxyaniline",
      },
      practiceSet: [
        { prompt: "Complete and name the product: (CH₃)₃N + HCl →", answer: "(CH₃)₃NH⁺Cl⁻, trimethylammonium chloride" },
        { prompt: "Which is the stronger base, phenylmethanamine (pKb 4.70) or aniline (pKb 9.38)? Why?", answer: "Phenylmethanamine: its -NH₂ is on a CH₂ group, so the lone pair is not delocalised into the ring" },
        { prompt: "Why does an aqueous solution of ethanamine turn red litmus blue?", answer: "It is a base in water: C₂H₅NH₂ + H₂O ⇌ C₂H₅NH₃⁺ + OH⁻, and the OH⁻ ions turn litmus blue" },
      ],
      pyqExampleId: "6da66e22-a0b9-44a5-a9ad-181e257862b6",
      traps: [
        {
          title: "Reading pKb the wrong way round",
          body: "A larger pKb means a WEAKER base. \"Decreasing order of pKb\" therefore starts with the weakest base, aniline, and ends with the strongest.",
        },
        {
          title: "Writing the gas-phase order for water",
          body: "3° > 2° > 1° > NH₃ is the gas-phase (inductive) order. In water, with methyl groups, the tertiary amine drops below the primary one. Read whether the question says aqueous.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-acylation",
      name: "Alkylation and acylation",
      intuition:
        "The lone pair on nitrogen makes an amine a nucleophile. With an alkyl halide it takes an alkyl group (alkylation). With an acid chloride or anhydride it takes an acyl group and becomes an amide (acylation). Either way, a hydrogen on nitrogen is replaced, so a tertiary amine, with no such hydrogen, cannot be acylated.",
      definition:
        "- **Alkylation:** amines react with alkyl halides; each step replaces one N-H hydrogen by an alkyl group, up to the quaternary salt.\n" +
        "- **Acylation:** primary and secondary amines (aliphatic and aromatic) react with **acid chlorides, anhydrides and esters** by nucleophilic substitution. The hydrogen of -NH₂ or >N-H is replaced by an **acyl group**, and the product is an **amide**.\n" +
        "- The reaction is run with a **base stronger than the amine, such as pyridine**, which removes the HCl formed and shifts the equilibrium to the right.\n" +
        "- With acetyl chloride or acetic anhydride this is **acetylation**: aniline gives **acetanilide** (N-phenylethanamide). With **benzoyl chloride** it is **benzoylation**.\n" +
        "- Acetylation **protects** the -NH₂ group of aniline and lowers its activating effect (used before nitration or bromination).\n" +
        "- With carboxylic acids at room temperature amines only form **salts**.\n" +
        "- **Asked in 2025, not in the present NCERT chapter:** the N-H hydrogen of aniline is acidic enough to destroy a Grignard reagent: C₆H₅NH₂ + C₂H₅MgBr → C₆H₅NHMgBr + C₂H₆.",
      formula: {
        label: "Acetylation of a primary amine",
        latex: "\\text{R-NH}_2 + \\text{CH}_3\\text{COCl} \\xrightarrow{\\text{pyridine}} \\text{R-NH-COCH}_3 + \\text{HCl}",
        symbols: [
          { symbol: "\\(\\text{CH}_3\\text{CO-}\\)", meaning: "the acetyl group that replaces a hydrogen on nitrogen" },
        ],
      },
      authoredExample: {
        prompt: "Write the reaction of N-methylethanamine with benzoyl chloride. Name the product and give the role of the base added.",
        steps: [
          "N-Methylethanamine is a secondary amine: it has one N-H hydrogen, which the benzoyl group replaces.",
          "\\(\\text{CH}_3\\text{NHC}_2\\text{H}_5 + \\text{C}_6\\text{H}_5\\text{COCl} \\xrightarrow{\\text{pyridine}} \\text{C}_6\\text{H}_5\\text{CON(CH}_3)\\text{C}_2\\text{H}_5 + \\text{HCl}\\)",
          "The product is the amide N-ethyl-N-methylbenzamide (benzoylation).",
          "Pyridine, a stronger base than the amine, takes up the HCl. Otherwise HCl would turn part of the amine into its salt, and the equilibrium would not shift to the right.",
        ],
        answer: "N-Ethyl-N-methylbenzamide; pyridine removes HCl and drives the reaction forward",
      },
      selfCheckExample: {
        prompt: "Ethanamine is heated with excess bromoethane. Write the products formed step by step.",
        steps: [
          "\\(\\text{C}_2\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{C}_2\\text{H}_5\\text{Br}} (\\text{C}_2\\text{H}_5)_2\\text{NH}\\) (secondary amine)",
          "\\((\\text{C}_2\\text{H}_5)_2\\text{NH} \\xrightarrow{\\text{C}_2\\text{H}_5\\text{Br}} (\\text{C}_2\\text{H}_5)_3\\text{N}\\) (tertiary amine)",
          "\\((\\text{C}_2\\text{H}_5)_3\\text{N} \\xrightarrow{\\text{C}_2\\text{H}_5\\text{Br}} (\\text{C}_2\\text{H}_5)_4\\text{N}^+\\text{Br}^-\\) (quaternary salt)",
        ],
        answer: "N-Ethylethanamine, then N,N-diethylethanamine, then tetraethylammonium bromide",
      },
      practiceSet: [
        { prompt: "Does N,N-dimethylaniline react with acetyl chloride to give an amide? Why?", answer: "No: it is a tertiary amine with no hydrogen on nitrogen to be replaced" },
        { prompt: "Write the product of methanamine with acetyl chloride.", answer: "CH₃NHCOCH₃, N-methylethanamide (with HCl)" },
        { prompt: "What do amines form with carboxylic acids at room temperature?", answer: "Salts" },
      ],
      pyqExampleId: "fa8daab3-0b8a-4179-bbdb-8ae8fcd0373f",
      traps: [
        {
          title: "A short note on acetylation with no equation",
          body: "\"Write a short note on acetylation\" (2023, 2025) wants the definition, one equation with the reagent and pyridine over the arrow, the product's name, and a use (protecting -NH₂). A definition alone loses most of the marks.",
        },
        {
          title: "Acylating a tertiary amine",
          body: "Acylation replaces a hydrogen on nitrogen. Tertiary amines have none, so they give no amide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-tests",
      name: "Carbylamine, nitrous acid and Hinsberg's test",
      intuition:
        "Primary, secondary and tertiary amines differ in how many hydrogens sit on nitrogen: two, one, none. Every test in this section reads that number. The carbylamine reaction needs two hydrogens, so only primary amines answer. Hinsberg's reagent sticks to any nitrogen that has a hydrogen, and then the alkali tells you whether a hydrogen is left over.",
      definition:
        "- **Carbylamine (isocyanide) test:** aliphatic and aromatic **primary** amines heated with **chloroform and ethanolic KOH** give **isocyanides**, which smell foul. Secondary and tertiary amines do not react.\n" +
        "- **Nitrous acid** (made in the mixture from NaNO₂ and a mineral acid): **primary aliphatic** amines give unstable diazonium salts that release **N₂ gas quantitatively** and give **alcohols** (used to estimate amino acids and proteins). **Aromatic** primary amines at **273 to 278 K** give **diazonium salts**. Secondary and tertiary amines react differently.\n" +
        "- So aniline is told from an aliphatic primary amine by diazotising and then coupling with phenol in alkali: aniline gives an orange azo dye; the aliphatic amine gives N₂ and no dye.\n" +
        "- **Hinsberg's test** with **benzenesulphonyl chloride, C₆H₅SO₂Cl**:\n" +
        "- **Primary:** gives an N-alkylbenzenesulphonamide whose N-H hydrogen is **strongly acidic** (electron-withdrawing sulphonyl group), so it **dissolves in alkali**.\n" +
        "- **Secondary:** gives an N,N-dialkylbenzenesulphonamide with **no N-H**, so it is **insoluble in alkali**.\n" +
        "- **Tertiary:** **does not react**.\n" +
        "- The same reaction separates a mixture of amines. Today **p-toluenesulphonyl chloride** is used in place of benzenesulphonyl chloride.",
      formula: {
        label: "Carbylamine reaction",
        latex: "\\text{R-NH}_2 + \\text{CHCl}_3 + 3\\text{KOH (alc.)} \\xrightarrow{\\Delta} \\text{R-NC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}",
        symbols: [
          { symbol: "\\(\\text{R-NC}\\)", meaning: "the isocyanide (carbylamine), with a foul smell" },
        ],
      },
      authoredExample: {
        prompt: "Give a chemical test, with the equation, to distinguish propan-1-amine from N-methylethanamine.",
        steps: [
          "Both are C₃H₉N, but propan-1-amine is primary and N-methylethanamine is secondary.",
          "Warm each with chloroform and ethanolic KOH (carbylamine test).",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}\\)",
          "Propan-1-amine gives the foul smell of propyl isocyanide; N-methylethanamine gives no such smell.",
        ],
        answer: "Carbylamine test: only propan-1-amine, the primary amine, gives a foul-smelling isocyanide",
      },
      selfCheckExample: {
        prompt: "How can nitrous acid be used to tell aniline from propan-1-amine? Write the equations.",
        steps: [
          "Treat each with NaNO₂ and HCl at 273 to 278 K.",
          "\\(\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{\\text{273-278 K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}\\); added to phenol in alkali, this gives an orange dye.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2 + \\text{HNO}_2 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH} + \\text{N}_2 + \\text{H}_2\\text{O}\\): bubbles of nitrogen and no dye.",
        ],
        answer: "Aniline gives a diazonium salt that couples to an orange dye; propan-1-amine gives N₂ gas and propan-1-ol",
      },
      practiceSet: [
        { prompt: "Which reagent is used today in place of benzenesulphonyl chloride in Hinsberg's test?", answer: "p-Toluenesulphonyl chloride" },
        { prompt: "What does propan-2-amine give with nitrous acid?", answer: "Propan-2-ol, with nitrogen gas and water" },
        { prompt: "Why does N-propylbenzenesulphonamide dissolve in aqueous KOH?", answer: "The hydrogen on its nitrogen is strongly acidic because of the electron-withdrawing sulphonyl group" },
      ],
      pyqExampleId: "b5f9c1eb-b153-4f69-9f5f-990f6b0a5a28",
      traps: [
        {
          title: "Giving the carbylamine test to a secondary amine",
          body: "Only primary amines, aliphatic or aromatic, give the isocyanide. Aniline does give it; dimethylamine does not.",
        },
        {
          title: "Saying the tertiary amine gives an insoluble product",
          body: "In Hinsberg's test the secondary amine gives a product insoluble in alkali. The tertiary amine gives nothing at all. Mixing these two up spoils the key line of a 5-mark answer.",
        },
        {
          title: "Writing one KOH in the carbylamine equation",
          body: "The balanced equation uses 3KOH and gives 3KCl and 3H₂O. An unbalanced equation loses marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-ring",
      name: "Electrophilic substitution in aniline",
      intuition:
        "The -NH₂ group pours electrons into the ring, so aniline reacts with electrophiles far faster than benzene, and at the ortho and para positions. That speed is a nuisance: it gives three bromines instead of one, and in strong acid or with AlCl₃ the nitrogen grabs a proton or the catalyst and stops helping the ring at all.",
      definition:
        "- **-NH₂ is ortho and para directing and a powerful activating group** (maximum electron density at those positions).\n" +
        "- **Bromination:** aniline with **bromine water at room temperature** gives a **white precipitate of 2,4,6-tribromoaniline**.\n" +
        "- To get **one** substituent, **protect -NH₂ by acetylation** with acetic anhydride, substitute, then **hydrolyse** the amide. In acetanilide the lone pair of nitrogen also interacts with the C=O oxygen by resonance, so -NHCOCH₃ activates less than -NH₂.\n" +
        "- **Nitration:** direct nitration gives **tarry oxidation products**, and in strong acid aniline becomes the **anilinium ion, which is meta directing**, so a large amount of **meta** product forms. Acetylation first gives the **p-nitro** derivative as the major product.\n" +
        "- **Sulphonation:** aniline with conc. H₂SO₄ forms **anilinium hydrogensulphate**, which on heating at **453 to 473 K** gives **sulphanilic acid** (p-aminobenzenesulphonic acid).\n" +
        "- **No Friedel-Crafts reaction:** aniline (a Lewis base) forms a **salt with AlCl₃** (a Lewis acid, the catalyst). Nitrogen becomes positive and **strongly deactivates** the ring.",
      formula: {
        label: "Bromination of aniline",
        latex: "\\text{C}_6\\text{H}_5\\text{NH}_2 + 3\\text{Br}_2 \\xrightarrow{\\text{H}_2\\text{O, room temp.}} 2,4,6\\text{-Br}_3\\text{C}_6\\text{H}_2\\text{NH}_2 \\downarrow + 3\\text{HBr}",
        symbols: [
          { symbol: "\\(\\downarrow\\)", meaning: "the white precipitate of 2,4,6-tribromoaniline" },
        ],
      },
      authoredExample: {
        prompt: "How will you convert aniline into p-nitroaniline as the main product?",
        steps: [
          "Protect the amino group: \\(\\text{C}_6\\text{H}_5\\text{NH}_2 + (\\text{CH}_3\\text{CO})_2\\text{O} \\xrightarrow{\\text{pyridine}} \\text{C}_6\\text{H}_5\\text{NHCOCH}_3 + \\text{CH}_3\\text{COOH}\\)",
          "Nitrate the acetanilide: \\(\\text{C}_6\\text{H}_5\\text{NHCOCH}_3 \\xrightarrow{\\text{conc. HNO}_3,\\ \\text{conc. H}_2\\text{SO}_4} p\\text{-O}_2\\text{NC}_6\\text{H}_4\\text{NHCOCH}_3\\) (para product, major)",
          "Hydrolyse the amide: \\(p\\text{-O}_2\\text{NC}_6\\text{H}_4\\text{NHCOCH}_3 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+ \\text{ or OH}^-} p\\text{-O}_2\\text{NC}_6\\text{H}_4\\text{NH}_2 + \\text{CH}_3\\text{COOH}\\)",
          "Acetylation stops oxidation and protonation of -NH₂ and lowers its activating effect, so a clean para product forms.",
        ],
        answer: "Acetylate, nitrate, then hydrolyse: p-nitroaniline is the major product",
      },
      selfCheckExample: {
        prompt: "Why does direct nitration of aniline give a large amount of m-nitroaniline, although -NH₂ is ortho and para directing?",
        steps: [
          "The nitrating mixture is strongly acidic, so most aniline is protonated to the anilinium ion, C₆H₅NH₃⁺.",
          "-NH₃⁺ has no lone pair and withdraws electrons; it is meta directing.",
        ],
        answer: "In strong acid aniline becomes the anilinium ion, which is meta directing",
      },
      practiceSet: [
        { prompt: "At what temperature is anilinium hydrogensulphate heated to give sulphanilic acid?", answer: "453 to 473 K" },
        { prompt: "Why is -NHCOCH₃ less activating than -NH₂?", answer: "The lone pair on nitrogen is shared by resonance with the C=O oxygen, so less of it is given to the ring" },
        { prompt: "Why does aniline give no Friedel-Crafts alkylation?", answer: "It forms a salt with the catalyst AlCl₃; the positive nitrogen then strongly deactivates the ring" },
      ],
      pyqExampleId: "ef587cac-3f26-4ad0-86e3-7829e8415f33",
      traps: [
        {
          title: "Expecting monobromoaniline from bromine water",
          body: "Bromine water puts a bromine atom on both ortho positions and the para position at once. A single bromine needs acetylation of -NH₂ first, then bromination, then hydrolysis.",
        },
        {
          title: "Half an answer on Friedel-Crafts",
          body: "Say both steps: aniline (Lewis base) forms a salt with AlCl₃ (Lewis acid), and the positive nitrogen then deactivates the ring. Saying only \"AlCl₃ reacts with aniline\" loses marks.",
        },
      ],
    },
  ],
};
