import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_HA_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions",
  title: "Reactions of Haloalkanes and Haloarenes",
  oneLineDefinition:
    "Nucleophilic substitution and its reagents, the SN2 and SN1 mechanisms, optical activity and what happens to it, elimination with alcoholic KOH, reactions with sodium and magnesium, and the nucleophilic and electrophilic substitution of haloarenes.",
  whyItMatters:
    "108 questions, the biggest page of the chapter: thirty in 2023, thirty-one in 2024, twenty-eight in 2025 and nineteen in 2026. Thirty-three are about sodium and magnesium: a Wurtz, Fittig or Wurtz-Fittig note or equation and a Grignard reagent come every year. Every year also brings an SN1 or SN2 question (five in 2026), a \"what happens when\" equation with aqueous KOH, KCN, AgNO₂ or sodium ethoxide, an alcoholic KOH elimination, and a question on why haloarenes resist nucleophiles or how a nitro group helps. Halogenation, nitration, sulphonation and Friedel-Crafts reactions of chlorobenzene came in 2023, 2024 and 2026, and optical activity in 2025 and 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcha-nucleophiles",
      name: "Nucleophilic substitution: reagents and products",
      intuition:
        "The carbon holding the halogen is slightly positive, so anything with a spare pair of electrons (a nucleophile) can push in and drive the halogen out as a halide ion. Change the nucleophile and you change the product, which is why one haloalkane can be turned into an alcohol, an ether, a nitrile, a nitro compound or an ester. Cyanide and nitrite can attack through two different atoms, and the metal in the salt decides which one.",
      definition:
        "- **Nucleophilic substitution:** \\(\\text{R-X} + \\text{Nu}^- \\rightarrow \\text{R-Nu} + \\text{X}^-\\); the halide that departs is the **leaving group**.\n" +
        "- **Ambident nucleophiles** have two atoms that can attack: cyanide (C or N) and nitrite (O or N).\n" +
        "- **KCN** is mainly ionic and gives free cyanide ions; attack is mainly through **carbon**, because a C-C bond is more stable than a C-N bond. Product: **alkyl cyanide (nitrile)**, with one carbon more than the halide.\n" +
        "- **AgCN** is mainly covalent, so only the nitrogen is free to give its electron pair. Product: **isocyanide**.\n" +
        "- **KNO₂** gives an **alkyl nitrite** (R-O-N=O); **AgNO₂** gives a **nitroalkane** (R-NO₂).\n" +
        "- **Aqueous KOH** substitutes (alcohol). **Alcoholic KOH** eliminates (alkene): see the elimination concept below.",
      table: {
        columns: ["Reagent", "Attacking species", "Product from R-X"],
        rows: [
          { cells: ["KOH or NaOH (aqueous)", "OH⁻", "Alcohol, R-OH"] },
          {
            cells: ["Sodium alkoxide, NaOR'", "R'O⁻", "Ether, R-O-R' (Williamson synthesis)"],
            pyqExampleId: "d93df930-c620-4ad9-8809-cf8b54de9c2c",
            noteAmber: "Board 2024 and 2025: ethyl bromide with sodium ethoxide gives diethyl ether.",
          },
          { cells: ["NaI (dry acetone)", "I⁻", "Alkyl iodide, R-I"] },
          { cells: ["NH₃", "NH₃", "Primary amine, R-NH₂"] },
          {
            cells: ["KCN", "Cyanide, through C", "Nitrile, R-CN"],
            pyqExampleId: "8c429f93-737f-404a-8e98-e3cd76c567ef",
            noteAmber: "Board 2023, 2024 and 2025 all asked a halide with KCN: write the nitrile.",
          },
          { cells: ["AgCN", "Ag-CN, through N", "Isocyanide, R-NC"] },
          { cells: ["KNO₂", "Nitrite, through O", "Alkyl nitrite, R-O-N=O"] },
          {
            cells: ["AgNO₂", "Ag-O-N=O, through N", "Nitroalkane, R-NO₂"],
            pyqExampleId: "a94712a9-8216-4b4a-9cc4-5b655dcc4a7b",
            noteAmber: "Board 2025 asked the product of bromoethane with AgNO₂: nitroethane.",
          },
          {
            cells: ["Silver salt of an acid, R'COOAg", "R'COO⁻", "Ester, R'COOR"],
            pyqExampleId: "4010653f-670f-4c12-9744-c2ce5b815c03",
            noteAmber: "Board 2025 asked ethyl bromide with silver acetate: ethyl acetate.",
          },
          { cells: ["LiAlH₄", "H⁻", "Hydrocarbon, R-H"] },
        ],
        caption: "Based on Table 6.4 of the NCERT chapter.",
      },
      selfCheckExample: {
        prompt: "Write the products when 1-bromopropane reacts with (a) aqueous NaOH, (b) sodium ethoxide, (c) silver nitrite.",
        steps: [
          "(a) OH⁻ replaces Br: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} + \\text{NaOH (aq)} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH} + \\text{NaBr}\\), propan-1-ol.",
          "(b) Ethoxide replaces Br: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} + \\text{C}_2\\text{H}_5\\text{ONa} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OC}_2\\text{H}_5 + \\text{NaBr}\\), 1-ethoxypropane.",
          "(c) AgNO₂ is covalent, so nitrite attacks through N: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} + \\text{AgNO}_2 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NO}_2 + \\text{AgBr}\\), 1-nitropropane.",
        ],
        answer: "(a) Propan-1-ol (b) 1-ethoxypropane (c) 1-nitropropane",
      },
      practiceSet: [
        { prompt: "Write the product when bromomethane is heated with excess ammonia.", answer: "Methanamine, CH₃NH₂ (a primary amine)" },
        { prompt: "Which potassium salt turns an alkyl halide into an alkyl nitrite, R-O-N=O?", answer: "KNO₂: the free nitrite ion attacks through oxygen" },
        { prompt: "2-Bromopropane is heated with alcoholic KCN. Write the product and count its carbons.", answer: "(CH₃)₂CHCN, 2-methylpropanenitrile: four carbons, one more than the halide" },
      ],
      pyqExampleId: "956560b1-0a24-4c34-8a93-6c39a8b11c44",
      traps: [
        {
          title: "A reason without ionic and covalent",
          body: "For KCN against AgCN the marks are for the nature of the salt: KCN is ionic (free CN⁻, attack through C, stronger C-C bond); AgCN is covalent (only N is free). \"Silver prefers nitrogen\" earns nothing.",
        },
        {
          title: "Losing the extra carbon of a nitrile",
          body: "Bromoethane with KCN gives propanenitrile, C₂H₅CN, three carbons. Name the nitrile by counting the CN carbon.",
        },
        {
          title: "Silver salt or potassium salt",
          body: "KNO₂ gives the nitrite ester R-O-N=O; AgNO₂ gives the nitro compound R-NO₂. The metal decides the product.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcha-sn-mech",
      name: "SN2 and SN1 mechanisms and the order of reactivity",
      intuition:
        "There are two ways for the nucleophile to get in. In SN2 it pushes in from the back while the halogen is still leaving, all in one move, so crowding around the carbon slows it down. In SN1 the halogen leaves first on its own, leaving a flat carbocation that the nucleophile then grabs, so anything that steadies the carbocation speeds it up. That is why the two orders of reactivity are opposite.",
      definition:
        "**SN2 (substitution, nucleophilic, bimolecular)**, e.g. CH₃Cl with OH⁻:\n" +
        "- Rate = k[RX][Nu⁻]: second order, it depends on both reactants.\n" +
        "- One step, no intermediate. The nucleophile attacks the carbon from the side **opposite** to the halogen.\n" +
        "- In the transition state the carbon is partly bonded to both OH and Cl, so it holds five atoms at once; the three H atoms lie in one plane.\n" +
        "- The halide leaves and the configuration turns over like an umbrella in the wind: **inversion of configuration**.\n" +
        "- Bulky groups block the back-side attack, so reactivity is **CH₃X > 1° > 2° > 3°**.\n" +
        "**SN1 (substitution, nucleophilic, unimolecular)**, e.g. (CH₃)₃CBr with OH⁻, in a polar protic solvent (water, alcohol):\n" +
        "- Rate = k[RX]: first order, it depends on the haloalkane only.\n" +
        "- Step I (slow, rate deciding): the C-X bond breaks to give a **carbocation** and X⁻.\n" +
        "- Step II (fast): the nucleophile attacks the flat (sp²) carbocation from either side.\n" +
        "- The more stable the carbocation, the faster the reaction: **3° > 2° > 1° > CH₃X**. Allylic and benzylic halides are fast too, because their carbocations are stabilised by resonance.\n" +
        "**Both:** for the same alkyl group, R-I > R-Br > R-Cl >> R-F.",
      formula: {
        label: "Rate laws",
        latex: "\\text{S}_{\\text{N}}2:\\ \\text{rate} = k[\\text{RX}][\\text{Nu}^-] \\qquad \\text{S}_{\\text{N}}1:\\ \\text{rate} = k[\\text{RX}]",
        symbols: [
          { symbol: "\\(k\\)", meaning: "rate constant" },
          { symbol: "\\([\\text{RX}]\\)", meaning: "concentration of the haloalkane" },
          { symbol: "\\([\\text{Nu}^-]\\)", meaning: "concentration of the nucleophile" },
        ],
      },
      authoredExample: {
        prompt: "Explain the SN1 mechanism for the hydrolysis of 2-chloro-2-methylpropane by aqueous KOH. Write the rate law.",
        steps: [
          "Rate = k[(CH₃)₃CCl]: first order, independent of [OH⁻].",
          "Step I (slow): \\((\\text{CH}_3)_3\\text{C-Cl} \\xrightarrow{\\text{slow}} (\\text{CH}_3)_3\\text{C}^+ + \\text{Cl}^-\\). A tertiary carbocation forms.",
          "Step II (fast): \\((\\text{CH}_3)_3\\text{C}^+ + \\text{OH}^- \\xrightarrow{\\text{fast}} (\\text{CH}_3)_3\\text{C-OH}\\).",
          "The tertiary carbocation is the most stable kind, so a tertiary halide reacts fastest by SN1.",
        ],
        answer: "2-Methylpropan-2-ol; rate = k[(CH₃)₃CCl]",
      },
      selfCheckExample: {
        prompt: "In each pair, which reacts faster by SN1? (a) (CH₃)₃CCl or (CH₃)₂CHCl (b) C₆H₅CH₂Cl or CH₃CH₂CH₂Cl",
        steps: [
          "SN1 speed follows carbocation stability.",
          "(a) (CH₃)₃CCl gives a tertiary carbocation, more stable than the secondary one from (CH₃)₂CHCl.",
          "(b) C₆H₅CH₂Cl gives a benzyl carbocation stabilised by resonance; CH₃CH₂CH₂Cl gives a primary one.",
        ],
        answer: "(a) (CH₃)₃CCl (b) C₆H₅CH₂Cl",
      },
      practiceSet: [
        { prompt: "Write the rate law for the SN2 reaction of CH₃Br with OH⁻ and give its order.", answer: "Rate = k[CH₃Br][OH⁻]; second order" },
        { prompt: "Which reacts faster with OH⁻ by SN2: CH₃CH₂I or CH₃CH₂Cl?", answer: "CH₃CH₂I: the C-I bond is weaker and iodide is the better leaving group" },
        { prompt: "Write the slow step of the SN1 reaction of 2-bromo-2-methylbutane.", answer: "(CH₃)₂CBrCH₂CH₃ → (CH₃)₂C⁺CH₂CH₃ + Br⁻" },
      ],
      pyqExampleId: "bc8e6a1b-00bd-453d-b15a-32bf2115b1e2",
      traps: [
        {
          title: "Using one order for both mechanisms",
          body: "SN2 runs fastest for methyl and primary halides (least crowding); SN1 runs fastest for tertiary halides (most stable carbocation). The two orders are opposite.",
        },
        {
          title: "Putting the nucleophile in the SN1 rate law",
          body: "In SN1 only the slow ionisation decides the rate, so rate = k[RX]. Writing [OH⁻] in it loses the kinetics mark.",
        },
        {
          title: "A 5-mark mechanism with no example",
          body: "A full answer names the compound (CH₃Cl for SN2, (CH₃)₃CBr for SN1), gives the rate law, writes each step with its equation and states the stereochemistry (inversion or racemisation). Leaving any of these out is where most marks go.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcha-chirality",
      name: "Optical activity, chirality, retention, inversion and racemisation",
      intuition:
        "Your two hands are mirror images that will not fit on top of each other; a carbon with four different groups is the same. Such a molecule and its mirror image turn plane polarised light by equal amounts in opposite directions. What a reaction does to that handedness depends on how it runs: SN2 flips it, SN1 scrambles it, and a reaction that never touches the chiral carbon keeps it.",
      definition:
        "- **Optical activity:** turning the plane of plane polarised light, measured with a polarimeter. Clockwise: **dextrorotatory**, d or (+). Anticlockwise: **laevorotatory**, l or (-).\n" +
        "- **Chiral:** not superimposable on its mirror image. A carbon with **four different groups** is an asymmetric carbon (stereocentre). Examples: 2-chlorobutane, butan-2-ol, 2-bromopropanoic acid. Propan-2-ol and 2-chloropropane are **achiral**.\n" +
        "- **Enantiomers:** the two non-superimposable mirror image forms. Same melting point, boiling point and refractive index; they differ only in the direction they turn light.\n" +
        "- **Racemic mixture:** equal amounts of the two enantiomers, written dl or (±); its rotation is zero. **Racemisation** is turning one enantiomer into a racemic mixture.\n" +
        "- **Retention:** the arrangement at the stereocentre is kept, as when no bond to it is broken. (-)-2-Methylbutan-1-ol with HCl gives (+)-1-chloro-2-methylbutane: same configuration, different sign.\n" +
        "- **Inversion** comes with SN2: (-)-2-bromooctane with NaOH gives (+)-octan-2-ol. **Racemisation** comes with SN1, because the flat carbocation is attacked from both faces.\n" +
        "- The sign of rotation does not tell you the configuration.",
      table: {
        columns: ["Term", "What it means", "Where it shows up"],
        rows: [
          { cells: ["Dextrorotatory (+)", "Turns the plane of polarised light clockwise", "One enantiomer"] },
          { cells: ["Laevorotatory (-)", "Turns it anticlockwise", "The other enantiomer"] },
          {
            cells: ["Chiral molecule", "Not superimposable on its mirror image", "Butan-2-ol, 2-chlorobutane"],
            pyqExampleId: "e1676ec8-ead3-42b2-aea8-d9af3ca85362",
            noteAmber: "Board 2026 asked an example of optical isomerism; butan-2-ol with its chiral C-2 is a full answer.",
          },
          { cells: ["Racemic mixture (±)", "Equal amounts of both enantiomers, no net rotation", "Product of SN1 on an optically active halide"] },
          { cells: ["Retention", "Configuration kept", "Reaction with no bond broken at the stereocentre"] },
          { cells: ["Inversion", "Configuration turned over", "SN2 on an optically active halide"] },
        ],
        caption: "Section 6.7.1 (stereochemical aspects) of the NCERT chapter.",
      },
      selfCheckExample: {
        prompt: "Which of 2-bromopropane and 2-bromobutane is chiral? Give the reason.",
        steps: [
          "C-2 of 2-bromopropane carries H, Br, CH₃ and CH₃: two groups are the same, so it is not a stereocentre.",
          "C-2 of 2-bromobutane carries H, Br, CH₃ and C₂H₅: four different groups, a stereocentre.",
        ],
        answer: "2-Bromobutane is chiral; 2-bromopropane is achiral",
      },
      practiceSet: [
        { prompt: "Is 3-chloropentane, CH₃CH₂CH(Cl)CH₂CH₃, chiral?", answer: "No: C-3 carries two identical C₂H₅ groups" },
        { prompt: "Optically active 2-iodobutane reacts with OH⁻ by SN2. Is the butan-2-ol formed optically active?", answer: "Yes: one enantiomer forms, with the inverted configuration" },
        { prompt: "Mark the asymmetric carbon in 2-bromopropanoic acid, CH₃CH(Br)COOH.", answer: "C-2, the carbon carrying H, Br, CH₃ and COOH" },
      ],
      pyqExampleId: "8b20bd9c-c366-4ee3-b522-0a7f9c493eab",
      traps: [
        {
          title: "Linking (+) to a fixed shape",
          body: "In the retention example the configuration stays the same but the sign changes from (-) to (+). The sign of rotation is measured, not read from the structure.",
        },
        {
          title: "Thinking a racemic mixture has achiral molecules",
          body: "Each molecule in a racemic mixture is chiral. The mixture shows no rotation only because the two enantiomers cancel.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcha-elimination",
      name: "Elimination: alcoholic KOH and Saytzeff's rule",
      intuition:
        "In water, KOH gives hydroxide ions wrapped in water molecules; they act as a nucleophile and swap places with the halogen. In alcohol, KOH gives alkoxide ions, a stronger base, which pull a hydrogen off the next carbon instead. The halogen leaves at the same time and a double bond forms. When there is a choice, the alkene with more alkyl groups on its double bond is the main product.",
      definition:
        "- The carbon carrying the halogen is the **α-carbon**; a carbon next to it is a **β-carbon**.\n" +
        "- **Dehydrohalogenation (β-elimination):** a haloalkane with a β-hydrogen, heated with **alcoholic KOH**, loses H from the β-carbon and X from the α-carbon to give an **alkene**.\n" +
        "- **Saytzeff (Zaitsev) rule:** the preferred alkene has the **greater number of alkyl groups on the doubly bonded carbons**. 2-Bromopentane gives mainly pent-2-ene.\n" +
        "- **Aqueous KOH:** OH⁻ is a nucleophile, so substitution gives an **alcohol**. **Alcoholic KOH:** alkoxide ions are a stronger base, so elimination gives an **alkene**.\n" +
        "- Substitution and elimination compete: a bulky base prefers elimination; a primary halide prefers SN2, a secondary one SN2 or elimination, a tertiary one SN1 or elimination.\n" +
        "- **Moving a halogen along a chain:** eliminate with alcoholic KOH, then add HBr (Markovnikov) or HBr with peroxide (anti-Markovnikov).",
      formula: {
        label: "Dehydrohalogenation",
        latex: "\\text{R-CH}_2\\text{-CH}_2\\text{Br} + \\text{KOH (alc.)} \\xrightarrow{\\Delta} \\text{R-CH=CH}_2 + \\text{KBr} + \\text{H}_2\\text{O}",
        symbols: [
          { symbol: "\\(\\text{KOH (alc.)}\\)", meaning: "KOH dissolved in alcohol, giving alkoxide ions" },
        ],
      },
      authoredExample: {
        prompt: "2-Chloro-3-methylbutane, CH₃CH(Cl)CH(CH₃)₂, is heated with alcoholic KOH. Write the possible alkenes and name the major one.",
        steps: [
          "The α-carbon is C-2. Its β-carbons are C-1 (a CH₃) and C-3 (a CH carrying a CH₃).",
          "H from C-1: \\(\\text{CH}_2\\text{=CH-CH(CH}_3)_2\\), 3-methylbut-1-ene, with one alkyl group on the double bond.",
          "H from C-3: \\(\\text{CH}_3\\text{-CH=C(CH}_3)_2\\), 2-methylbut-2-ene, with three alkyl groups on the double bond.",
          "By Saytzeff's rule the alkene with more alkyl groups on the double bond is the main product.",
        ],
        answer: "2-Methylbut-2-ene (major); 3-methylbut-1-ene (minor)",
      },
      selfCheckExample: {
        prompt: "Write the product when bromocyclohexane is heated with alcoholic KOH.",
        steps: [
          "Both β-carbons of the ring are alike, so only one alkene can form.",
          "\\(\\text{C}_6\\text{H}_{11}\\text{Br} + \\text{KOH (alc.)} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_{10} + \\text{KBr} + \\text{H}_2\\text{O}\\)",
        ],
        answer: "Cyclohexene",
      },
      practiceSet: [
        { prompt: "Convert 1-chlorobutane into 2-chlorobutane.", answer: "Alcoholic KOH gives but-1-ene; HCl then adds by Markovnikov's rule to give 2-chlorobutane" },
        { prompt: "Write the alkene formed when 1-bromo-2-methylpropane is heated with alcoholic KOH.", answer: "2-Methylpropene, (CH₃)₂C=CH₂" },
        { prompt: "Name the rule that decides the major alkene in dehydrohalogenation.", answer: "Saytzeff (Zaitsev) rule" },
      ],
      pyqExampleId: "57408a22-3123-4b78-854a-0ff0bf82a0b7",
      traps: [
        {
          title: "Writing an alcohol for alcoholic KOH",
          body: "Alcoholic KOH gives the alkene; aqueous KOH gives the alcohol. Write (alc.) or (aq.) beside KOH in every equation, since the examiner reads it.",
        },
        {
          title: "Forgetting the peroxide when moving Br to the end carbon",
          body: "2-Bromopropane to 1-bromopropane needs alcoholic KOH, then HBr WITH peroxide. Plain HBr puts the bromine back on C-2 (2024 and 2025 asked these conversions).",
        },
        {
          title: "Judging Saytzeff by the wrong count",
          body: "Saytzeff's rule counts the alkyl groups on the two doubly bonded carbons. The alkene with fewer hydrogens on those carbons is the one with more alkyl groups.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcha-metals",
      name: "Reactions with metals: Grignard, Wurtz, Fittig and Wurtz-Fittig",
      intuition:
        "Sodium and magnesium both pull the halogen off. With magnesium the carbon stays attached to the metal, giving a Grignard reagent whose carbon behaves like a carbanion and grabs any proton or carbonyl carbon it meets. With sodium two carbon groups join each other: two alkyls (Wurtz), two aryls (Fittig), or one of each (Wurtz-Fittig).",
      definition:
        "- **Grignard reagent:** \\(\\text{R-X} + \\text{Mg} \\xrightarrow{\\text{dry ether}} \\text{RMgX}\\). The C-Mg bond is covalent but very polar (carbon is negative); the Mg-X bond is essentially ionic.\n" +
        "- RMgX reacts with any proton source (water, alcohol, amine) to give the **hydrocarbon** R-H, so even a trace of moisture must be kept out: that is why dry ether is used.\n" +
        "- **Uses of Grignard reagents** (asked in 2023 and 2025; taught in the Alcohols and Aldehydes chapters of NCERT): with methanal a primary alcohol, with other aldehydes a secondary alcohol, with ketones a tertiary alcohol, with CO₂ a carboxylic acid, each after hydrolysis.\n" +
        "- **Wurtz reaction:** \\(2\\text{R-X} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{R-R} + 2\\text{NaX}\\): an alkane with double the carbons of the alkyl group.\n" +
        "- **Fittig reaction:** \\(2\\text{Ar-X} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{Ar-Ar} + 2\\text{NaX}\\): two aryl groups joined.\n" +
        "- **Wurtz-Fittig reaction:** \\(\\text{Ar-X} + 2\\text{Na} + \\text{R-X} \\xrightarrow{\\text{dry ether}} \\text{Ar-R} + 2\\text{NaX}\\): an alkylarene.\n" +
        "- **Frankland reaction** (asked in 2025, not in the present NCERT book): an alkyl iodide heated with **zinc** couples like Wurtz: \\(2\\text{R-I} + \\text{Zn} \\rightarrow \\text{R-R} + \\text{ZnI}_2\\).",
      formula: {
        label: "Grignard reagent",
        latex: "\\text{R-X} + \\text{Mg} \\xrightarrow{\\text{dry ether}} \\text{RMgX} \\xrightarrow{\\text{H}_2\\text{O}} \\text{R-H} + \\text{Mg(OH)X}",
        symbols: [
          { symbol: "\\(\\text{RMgX}\\)", meaning: "alkyl or aryl magnesium halide" },
        ],
      },
      authoredExample: {
        prompt: "Write the equation for the Wurtz-Fittig reaction of bromobenzene with 1-bromopropane and name the product.",
        steps: [
          "One aryl halide and one alkyl halide, with sodium in dry ether: Wurtz-Fittig.",
          "\\(\\text{C}_6\\text{H}_5\\text{Br} + 2\\text{Na} + \\text{BrCH}_2\\text{CH}_2\\text{CH}_3 \\xrightarrow{\\text{dry ether}} \\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH}_2\\text{CH}_3 + 2\\text{NaBr}\\)",
          "The phenyl group and the propyl group are joined.",
        ],
        answer: "Propylbenzene (1-phenylpropane)",
      },
      selfCheckExample: {
        prompt: "1-Bromopropane is converted into a Grignard reagent, which is then treated with water. Write both equations.",
        steps: [
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} + \\text{Mg} \\xrightarrow{\\text{dry ether}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{MgBr}\\)",
          "Water is a proton source: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{MgBr} + \\text{H}_2\\text{O} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_3 + \\text{Mg(OH)Br}\\)",
        ],
        answer: "Propylmagnesium bromide, then propane",
      },
      practiceSet: [
        { prompt: "Which alkane forms when 1-bromopropane is heated with sodium in dry ether?", answer: "Hexane, CH₃(CH₂)₄CH₃ (Wurtz reaction)" },
        { prompt: "Why must a Grignard reagent be prepared in dry ether?", answer: "It reacts with any trace of water to give a hydrocarbon" },
        { prompt: "Write the Frankland reaction of ethyl iodide with zinc.", answer: "2C₂H₅I + Zn → C₄H₁₀ (butane) + ZnI₂" },
      ],
      pyqExampleId: "74911a75-a6b5-439b-bc09-478dd9006f61",
      traps: [
        {
          title: "Expecting an alcohol from RMgX and water",
          body: "RMgX with water gives the hydrocarbon R-H, not R-OH. A 2024 MCQ offered ROH as a choice; the answer is RH.",
        },
        {
          title: "Matching the name to the halides",
          body: "Wurtz: two alkyl halides. Fittig: two aryl halides. Wurtz-Fittig: one of each. In a \"short note\" the name must match the halides in your equation.",
        },
        {
          title: "Wrong number of sodium atoms",
          body: "Each C-C bond formed uses two Na and gives two NaX. Write 2Na in every Wurtz, Fittig and Wurtz-Fittig equation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcha-aryl-sn",
      name: "Why haloarenes resist nucleophiles, and how a nitro group helps",
      intuition:
        "In chlorobenzene the chlorine shares a lone pair with the ring, so the C-Cl bond is part double bond and hard to break. The ring carbon is sp², so it holds the bond tightly; a phenyl cation would not be stabilised; and the cloud of ring electrons pushes an incoming nucleophile away. A nitro group at ortho or para pulls electrons out of the ring and gives the extra negative charge somewhere to go, so the substitution gets much easier.",
      definition:
        "**Four reasons haloarenes react poorly with nucleophiles** (NCERT 6.7.2):\n" +
        "- **Resonance:** the halogen's lone pairs are in conjugation with the ring's π electrons, so the C-X bond gets **partial double bond character** and is harder to break.\n" +
        "- **Hybridisation:** the carbon is **sp²** (more s-character, more electronegative) in a haloarene but sp³ in a haloalkane, so the bond is shorter: C-Cl is **169 pm** in a haloarene against **177 pm** in a haloalkane.\n" +
        "- **Phenyl cation:** it is not stabilised by resonance, so SN1 is ruled out.\n" +
        "- **Repulsion:** the electron-rich ring repels the electron-rich nucleophile.\n" +
        "**Nitro groups:** a -NO₂ group at the **ortho or para** position makes the reaction easier, and each extra nitro group makes the conditions milder. Mechanism:\n" +
        "- Step 1 (slow): OH⁻ adds to the ring carbon carrying Cl, giving a carbanion whose negative charge spreads to the ortho and para carbons.\n" +
        "- When -NO₂ sits at ortho or para, one form puts the charge on the carbon carrying -NO₂, and the nitro group takes it onto its oxygens. This stabilises the carbanion.\n" +
        "- Step 2 (fast): Cl⁻ leaves and the ring becomes aromatic again; acid then turns the phenoxide into the phenol.\n" +
        "- At the **meta** position no form puts the charge on the carbon carrying -NO₂, so a meta nitro group has no such effect.",
      table: {
        columns: ["Haloarene", "Conditions to replace Cl by OH", "Product after acid"],
        rows: [
          { cells: ["Chlorobenzene", "Aqueous NaOH, 623 K, 300 atm", "Phenol"] },
          {
            cells: ["1-Chloro-4-nitrobenzene", "Aqueous NaOH, 443 K", "4-Nitrophenol"],
            pyqExampleId: "695f202a-594c-45c4-b6a0-2c7e1cfd127f",
            noteAmber: "Board 2026 asked the product of 1-chloro-4-nitrobenzene with NaOH and its mechanism.",
          },
          { cells: ["1-Chloro-2,4-dinitrobenzene", "Aqueous NaOH, 368 K", "2,4-Dinitrophenol"] },
          { cells: ["2-Chloro-1,3,5-trinitrobenzene", "Warm water, 323 K", "2,4,6-Trinitrophenol (picric acid)"] },
        ],
        caption: "Reactions of Section 6.7.2 of the NCERT chapter.",
      },
      selfCheckExample: {
        prompt: "Give two reasons why the bromine of bromobenzene is replaced far less easily than the bromine of 2-bromopropane.",
        steps: [
          "Resonance: a lone pair on Br is delocalised into the ring, so the C-Br bond of bromobenzene has partial double bond character.",
          "Hybridisation: the carbon bonded to Br is sp² in bromobenzene but sp³ in 2-bromopropane; the sp² carbon holds the bond tighter, so it is shorter and stronger.",
        ],
        answer: "Partial double bond character and the sp² carbon make the C-Br bond of bromobenzene harder to break",
      },
      practiceSet: [
        { prompt: "Write the conditions and equations to convert chlorobenzene into phenol.", answer: "C₆H₅Cl + 2NaOH → C₆H₅ONa + NaCl + H₂O at 623 K and 300 atm; then C₆H₅ONa + HCl → C₆H₅OH + NaCl" },
        { prompt: "Why is the SN1 route ruled out for chlorobenzene?", answer: "The phenyl cation that would form is not stabilised by resonance" },
        { prompt: "Does a nitro group at the meta position make chlorobenzene react faster with OH⁻? Why?", answer: "No: no resonance form puts the negative charge on the carbon carrying the nitro group, so it cannot stabilise the carbanion" },
      ],
      pyqExampleId: "52d6288f-a513-4e14-8b23-8f562f51c142",
      traps: [
        {
          title: "Resonance makes the bond stronger, not weaker",
          body: "Resonance gives the bond partial double bond character, which makes it shorter and stronger. That is why it is hard to break.",
        },
        {
          title: "HCl as a product in sodium hydroxide",
          body: "Chlorobenzene with NaOH cannot give HCl: the base would take it up at once. Write C₆H₅Cl + 2NaOH → C₆H₅ONa + NaCl + H₂O, then acidify to get phenol.",
        },
        {
          title: "Giving one reason where the question wants several",
          body: "\"Why is chlorobenzene less reactive than chloroethane\" is usually worth 2 or 3 marks. Give resonance and hybridisation at least, with the bond lengths 169 and 177 pm.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcha-aryl-se",
      name: "Electrophilic substitution of haloarenes",
      intuition:
        "The halogen does two opposite things to the ring. It pulls electrons through the σ bond (-I effect), which makes the whole ring a little less inviting to electrophiles, so the reactions are slower than with benzene. But its lone pair also feeds electrons into the ring by resonance, and that extra charge sits at the ortho and para positions, so that is where the new group goes. Para wins over ortho because the ortho spot is crowded by the halogen.",
      definition:
        "- Haloarenes give the usual electrophilic substitutions of benzene: **halogenation, nitration, sulphonation, Friedel-Crafts alkylation and acylation**.\n" +
        "- The **-I effect** of the halogen deactivates the ring: the reactions are slower and need harsher conditions than for benzene.\n" +
        "- The **+R (resonance) effect** raises the electron density at ortho and para more than at meta, so the halogen is **ortho, para directing**. The para product is the major one.\n" +
        "- **Reactivity is decided by the inductive effect, orientation by the resonance effect.**\n" +
        "- **Mechanism** (for a 5-mark answer): (1) the catalyst makes the electrophile, e.g. \\(\\text{Cl}_2 + \\text{FeCl}_3 \\rightarrow \\text{Cl}^+ + [\\text{FeCl}_4]^-\\) or \\(\\text{CH}_3\\text{COCl} + \\text{AlCl}_3 \\rightarrow \\text{CH}_3\\text{CO}^+ + [\\text{AlCl}_4]^-\\); (2) the electrophile attacks the ortho or para carbon and a carbocation (arenium ion) forms, stabilised by the lone pair of Cl; (3) [FeCl₄]⁻ or [AlCl₄]⁻ removes H⁺, the ring becomes aromatic again and the catalyst is regenerated.",
      table: {
        columns: ["Reaction", "Reagent and catalyst", "Products from chlorobenzene"],
        rows: [
          { cells: ["Chlorination", "Cl₂, anhydrous FeCl₃", "1,2-Dichlorobenzene (minor) and 1,4-dichlorobenzene (major)"] },
          { cells: ["Nitration", "Conc. HNO₃ with conc. H₂SO₄", "1-Chloro-2-nitrobenzene (minor) and 1-chloro-4-nitrobenzene (major)"] },
          {
            cells: ["Sulphonation", "Conc. H₂SO₄, heat", "2-Chlorobenzenesulphonic acid (minor) and 4-chlorobenzenesulphonic acid (major)"],
            pyqExampleId: "b4caa731-3c49-4ab2-881c-5352991cd7bb",
            noteAmber: "Board 2023, 2024 and 2026 asked chlorobenzene with conc. H₂SO₄.",
          },
          { cells: ["Friedel-Crafts alkylation", "CH₃Cl, anhydrous AlCl₃", "1-Chloro-2-methylbenzene (minor) and 1-chloro-4-methylbenzene (major)"] },
          {
            cells: ["Friedel-Crafts acylation", "CH₃COCl, anhydrous AlCl₃", "2-Chloroacetophenone (minor) and 4-chloroacetophenone (major)"],
            pyqExampleId: "cca8b07c-5809-4abf-ad3e-649997f66472",
            noteAmber: "Board 2026 asked the products of this reaction with the mechanism.",
          },
        ],
        caption: "Reactions of Section 6.7.2 of the NCERT chapter. Each also gives HCl (H₂O for nitration and sulphonation).",
      },
      selfCheckExample: {
        prompt: "Chlorine withdraws electrons, yet it is ortho, para directing in electrophilic substitution. Explain.",
        steps: [
          "By its -I effect chlorine pulls electrons from the whole ring, so the ring is deactivated and reacts more slowly than benzene.",
          "By resonance a lone pair of Cl goes into the ring and raises the electron density at the ortho and para positions more than at meta.",
          "The inductive effect controls how fast; the resonance effect controls where. So substitution is slow but goes ortho and para.",
        ],
        answer: "-I effect sets the rate (deactivation); +R effect sets the position (ortho, para)",
      },
      practiceSet: [
        { prompt: "Why is the para isomer the major product when a haloarene undergoes electrophilic substitution?", answer: "Both ortho and para are activated by resonance, but the ortho position is crowded by the halogen" },
        { prompt: "What does anhydrous AlCl₃ do in a Friedel-Crafts reaction?", answer: "It is a Lewis acid that produces the electrophile (a carbocation or an acylium ion) from the alkyl or acyl halide" },
        { prompt: "Is chlorobenzene more or less reactive than benzene towards electrophiles?", answer: "Less reactive: the -I effect of Cl deactivates the ring" },
      ],
      pyqExampleId: "927aae0c-282b-408d-98e6-e2d0bdd7eb5c",
      traps: [
        {
          title: "Calling chlorine meta directing because it withdraws electrons",
          body: "Most electron-withdrawing groups direct meta, but halogens are the exception: their lone pairs send the electrophile ortho and para.",
        },
        {
          title: "Writing only the para product",
          body: "\"What happens when\" expects both isomers: ortho (minor) and para (major). Name both, with the catalyst over the arrow.",
        },
        {
          title: "Anhydrous catalyst left out",
          body: "Friedel-Crafts needs anhydrous AlCl₃ and chlorination anhydrous FeCl₃. Missing the catalyst or the word anhydrous costs the condition mark.",
        },
      ],
    },
  ],
};
