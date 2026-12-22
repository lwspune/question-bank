import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AM_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Amines",
  title: "Routes to Amines: Reduction, Ammonolysis, the Nitrile Step and Hoffmann Bromamide",
  oneLineDefinition:
    "Amines are made by reducing nitro compounds, nitriles and amides, by heating alkyl halides with ammonia, and by the Hoffmann bromamide reaction, which takes one carbon away from an amide.",
  whyItMatters:
    "6 questions, one or two every year. Chloroethane to propan-1-amine was asked in 2023 and again in 2026 (that time with benzyl chloride as a second part), ammonolysis in 2024, Hoffmann bromamide as a true or false item in 2024 and as a written question in 2025, and benzene to aniline with ethanamide to ethanamine in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcam-reduce",
      name: "Reducing nitro compounds and amides",
      intuition:
        "Reduction adds hydrogen and takes away oxygen. A nitro group, NO₂, becomes NH₂; the C=O of an amide becomes CH₂. In both, the carbon skeleton stays exactly as it was, so count the carbons and they must match.",
      definition:
        "- **Nitro compounds:** H₂ over finely divided Ni, Pd or Pt, or a metal in acid (Sn + HCl, Fe + HCl), turns R-NO₂ into R-NH₂.\n" +
        "- Iron scrap with HCl is preferred: the FeCl₂ formed is hydrolysed and releases HCl, so only a little acid is needed to start the reaction.\n" +
        "- **An arylamine from an arene:** nitrate the ring first (conc. HNO₃ with conc. H₂SO₄), then reduce the nitro compound. Two steps, each with its reagent on the arrow.\n" +
        "- **Amides:** LiAlH₄, followed by water, reduces RCONH₂ to RCH₂NH₂ with the same number of carbons: \\(\\text{RCONH}_2 \\xrightarrow{\\text{(i) LiAlH}_4,\\ \\text{(ii) H}_2\\text{O}} \\text{RCH}_2\\text{NH}_2\\).",
      table: {
        columns: ["Start", "Reagent", "Product", "Carbon count"],
        rows: [
          { cells: ["Nitrobenzene, C₆H₅NO₂", "Fe + HCl", "Aniline, C₆H₅NH₂", "Same"] },
          { cells: ["1-Nitropropane, CH₃CH₂CH₂NO₂", "H₂ with Pd", "Propan-1-amine", "Same"] },
          { cells: ["Propanamide, CH₃CH₂CONH₂", "LiAlH₄, then H₂O", "Propan-1-amine", "Same"] },
          { cells: ["Benzamide, C₆H₅CONH₂", "LiAlH₄, then H₂O", "Benzylamine, C₆H₅CH₂NH₂", "Same"] },
        ],
      },
      practiceSet: [
        { prompt: "Which metal and acid reduce nitrobenzene to aniline with only a little acid needed?", answer: "Iron scrap and hydrochloric acid" },
        { prompt: "What does butanamide give with LiAlH₄ followed by water?", answer: "Butan-1-amine, CH₃CH₂CH₂CH₂NH₂" },
        { prompt: "What does 4-nitrotoluene give with Sn and HCl?", answer: "4-Methylaniline (p-toluidine)" },
      ],
      pyqExampleId: "37a30303-aa92-4282-9d3c-2bee6542c2b8",
      traps: [
        {
          title: "Reducing benzene straight to aniline",
          body: "Benzene has no nitrogen, so no reducing agent can make aniline from it. Nitrate it first, then reduce the nitrobenzene.",
        },
        {
          title: "LiAlH₄ and Br₂ with NaOH give different amines",
          body: "LiAlH₄ keeps every carbon of an amide: propanamide gives propan-1-amine. Br₂ with NaOH removes one: propanamide gives ethanamine. Count the carbons the question wants before you pick the reagent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcam-ammonolysis",
      name: "Ammonolysis: an alkyl halide heated with ammonia",
      intuition:
        "Ammonia's lone pair attacks the carbon that holds the halogen and pushes the halide out. The amine it forms still has a lone pair, so it can attack another alkyl halide molecule, and the attacks go on until a quaternary salt forms.",
      definition:
        "- An alkyl or benzyl halide is heated with an **ethanolic solution of ammonia** in a **sealed tube at 373 K**; the halogen is replaced by NH₂ (nucleophilic substitution).\n" +
        "- The first product is the substituted ammonium salt; a strong base such as NaOH sets the free amine free.\n" +
        "- The primary amine reacts further: secondary amine, tertiary amine and finally the quaternary ammonium salt R₄N⁺X⁻. So the product is a **mixture**.\n" +
        "- A **large excess of ammonia** makes the primary amine the major product.\n" +
        "- Halides react in the order RI > RBr > RCl.\n" +
        "- For a pure primary amine, **Gabriel phthalimide synthesis** is used instead; it cannot make aromatic amines.",
      formula: {
        label: "Ammonolysis",
        latex:
          "\\text{R-X} + \\text{NH}_3 \\xrightarrow{\\text{ethanol, 373 K}} \\text{R-NH}_3^+\\text{X}^- \\xrightarrow{\\text{NaOH}} \\text{R-NH}_2",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl or benzyl group" },
          { symbol: "\\(\\text{X}\\)", meaning: "a halogen atom" },
        ],
      },
      authoredExample: {
        prompt: "Write the ammonolysis of 1-bromobutane with equations, and say how to make the primary amine the main product.",
        steps: [
          "Heat 1-bromobutane with ethanolic ammonia in a sealed tube at 373 K: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{Br} + \\text{NH}_3 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{NH}_3^+\\text{Br}^-\\)",
          "Set the amine free with a strong base: \\(\\text{C}_4\\text{H}_9\\text{NH}_3^+\\text{Br}^- + \\text{NaOH} \\rightarrow \\text{C}_4\\text{H}_9\\text{NH}_2 + \\text{NaBr} + \\text{H}_2\\text{O}\\)",
          "Butan-1-amine can react with more 1-bromobutane, so secondary and tertiary amines and the quaternary salt also form.",
          "Use a large excess of ammonia, so the bromobutane meets ammonia far more often than it meets the amine.",
        ],
        answer: "Butan-1-amine, kept the main product by a large excess of ammonia",
      },
      selfCheckExample: {
        prompt: "Arrange CH₃Cl, CH₃Br and CH₃I in order of how readily they undergo ammonolysis.",
        steps: ["The order of reactivity of halides with ammonia or amines is RI > RBr > RCl."],
        answer: "CH₃I > CH₃Br > CH₃Cl",
      },
      practiceSet: [
        { prompt: "Which quaternary salt forms at the end when bromomethane keeps reacting with ammonia?", answer: "Tetramethylammonium bromide, (CH₃)₄N⁺Br⁻" },
        { prompt: "Name a method that gives a pure primary amine from an alkyl halide.", answer: "Gabriel phthalimide synthesis" },
        { prompt: "Which reagent sets the free amine free from its ammonium salt?", answer: "A strong base such as NaOH" },
      ],
      pyqExampleId: "cff01f0f-84ab-4fbe-bb30-46330879d856",
      traps: [
        {
          title: "Writing only the primary amine",
          body: "Ammonolysis gives a mixture of primary, secondary and tertiary amines and the quaternary salt. Say so in a written answer, and name excess ammonia as the way to favour the primary amine.",
        },
        {
          title: "Leaving the conditions off",
          body: "An answer \"with chemical equation\" needs ethanolic NH₃, 373 K and the sealed tube on or under the arrow. A bare R-X + NH₃ arrow loses part of the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcam-nitrile-step",
      name: "Adding one carbon through a nitrile",
      intuition:
        "Cyanide brings its own carbon. Swap the halogen for CN, then reduce the C≡N to CH₂NH₂, and the amine has one carbon more than the halide you started from. This is how you climb up the amine series.",
      definition:
        "- **Step 1:** an alkyl or benzyl halide with KCN gives a **nitrile**, R-CN.\n" +
        "- **Step 2:** the nitrile is reduced by **LiAlH₄** or by **H₂ with Ni** (catalytic hydrogenation) to a **primary amine**, R-CH₂NH₂.\n" +
        "- Overall R-X becomes R-CH₂NH₂: **one carbon more**. NCERT calls this the ascent of the amine series.\n" +
        "- Hoffmann bromamide goes the other way and takes one carbon away.",
      formula: {
        label: "Halide to an amine with one carbon more",
        latex:
          "\\text{R-X} \\xrightarrow{\\text{KCN}} \\text{R-CN} \\xrightarrow{\\text{LiAlH}_4\\ \\text{or}\\ \\text{H}_2/\\text{Ni}} \\text{R-CH}_2\\text{NH}_2",
      },
      authoredExample: {
        prompt: "Convert bromomethane into ethanamine. Write the equations.",
        steps: [
          "Count the carbons: bromomethane has one, ethanamine has two, so one carbon must be added. Use the nitrile route.",
          "\\(\\text{CH}_3\\text{Br} + \\text{KCN} \\rightarrow \\text{CH}_3\\text{CN} + \\text{KBr}\\) (ethanenitrile)",
          "\\(\\text{CH}_3\\text{CN} + 4[\\text{H}] \\xrightarrow{\\text{LiAlH}_4} \\text{CH}_3\\text{CH}_2\\text{NH}_2\\)",
        ],
        answer: "\\(\\text{CH}_3\\text{Br} \\xrightarrow{\\text{KCN}} \\text{CH}_3\\text{CN} \\xrightarrow{\\text{LiAlH}_4} \\text{CH}_3\\text{CH}_2\\text{NH}_2\\)",
      },
      selfCheckExample: {
        prompt: "1-Chloropropane is treated with KCN and the product is reduced with H₂ and Ni. Name the amine formed.",
        steps: [
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Cl} + \\text{KCN} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CN}\\) (butanenitrile)",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CN} \\xrightarrow{\\text{H}_2/\\text{Ni}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{NH}_2\\)",
        ],
        answer: "Butan-1-amine",
      },
      practiceSet: [
        { prompt: "How many carbons has the amine made from 1-bromopentane by the nitrile route?", answer: "Six: hexan-1-amine" },
        { prompt: "Name two reagents that reduce R-CN to R-CH₂NH₂.", answer: "LiAlH₄, or H₂ with a nickel catalyst" },
        { prompt: "Which route turns an alkyl halide into an amine with one carbon more: ammonolysis or the nitrile route?", answer: "The nitrile route" },
      ],
      pyqExampleId: "f92f8d27-23ae-428f-9f7d-d673f4f0a858",
      traps: [
        {
          title: "Ammonolysis when a carbon must be added",
          body: "Ammonolysis keeps the carbon count of the halide. If the amine asked for has one carbon more, it cannot be the answer: count the carbons on both sides first.",
        },
        {
          title: "Stopping at the nitrile",
          body: "R-CN is not an amine. A conversion answer loses its mark when the reduction step (LiAlH₄ or H₂/Ni) is missing.",
        },
        {
          title: "Writing the isocyanide",
          body: "KCN gives the nitrile, R-CN. The isocyanide, R-NC, forms with AgCN instead, so do not write R-NC in this route.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcam-hoffmann",
      name: "Hoffmann bromamide: one carbon fewer",
      intuition:
        "In this reaction the alkyl or aryl group moves from the carbonyl carbon to the nitrogen. The carbonyl carbon is left behind and leaves as carbonate, so the amine is one carbon shorter than the amide.",
      definition:
        "- An amide is treated with **bromine** in an aqueous or ethanolic solution of **sodium hydroxide**.\n" +
        "- The alkyl or aryl group **migrates** from the carbonyl carbon to the nitrogen atom.\n" +
        "- The product is always a **primary amine** with **one carbon less** than the amide.\n" +
        "- The balanced equation needs **4 NaOH**; besides the amine it gives Na₂CO₃, 2 NaBr and 2 H₂O.",
      formula: {
        label: "Hoffmann bromamide degradation",
        latex:
          "\\text{RCONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow \\text{RNH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}",
        symbols: [{ symbol: "\\(\\text{R}\\)", meaning: "an alkyl or aryl group" }],
      },
      authoredExample: {
        prompt: "Which amide gives propan-1-amine by the Hoffmann bromamide reaction? Write the balanced equation.",
        steps: [
          "The amine has three carbons, so the amide has four: butanamide, CH₃CH₂CH₂CONH₂.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}\\)",
          "Check the balance: 4 C, 13 H, 5 O, 4 Na and 2 Br on each side.",
        ],
        answer: "Butanamide",
      },
      selfCheckExample: {
        prompt: "What does benzamide give in the Hoffmann bromamide reaction?",
        steps: [
          "The phenyl group moves from the carbonyl carbon to the nitrogen.",
          "The carbonyl carbon leaves as Na₂CO₃, so seven carbons become six.",
        ],
        answer: "Aniline, C₆H₅NH₂",
      },
      practiceSet: [
        { prompt: "Name the amine formed from 2-methylpropanamide by Hoffmann bromamide degradation.", answer: "Propan-2-amine, (CH₃)₂CHNH₂" },
        { prompt: "Can the Hoffmann bromamide reaction give a secondary amine?", answer: "No: it gives only primary amines" },
        { prompt: "Which sodium salt carries away the lost carbon in the Hoffmann reaction?", answer: "Sodium carbonate, Na₂CO₃" },
      ],
      pyqExampleId: "a6302864-5c50-42dd-b064-e5013b08aecd",
      traps: [
        {
          title: "Keeping the amide's full chain",
          body: "An amide of \\(n\\) carbons gives an amine of \\(n - 1\\) carbons. Writing the amine with all the amide's carbons is the commonest wrong answer.",
        },
        {
          title: "Two NaOH in the equation",
          body: "The balanced equation needs 4 NaOH and gives Na₂CO₃, 2 NaBr and 2 H₂O. With fewer NaOH the sodium and oxygen do not balance.",
        },
        {
          title: "A reason that names no migration",
          body: "Asked why one carbon is lost, say that the alkyl or aryl group moves from the carbonyl carbon to nitrogen and the carbonyl carbon leaves as carbonate. \"Bromine removes a carbon\" earns nothing.",
        },
      ],
    },
  ],
};
