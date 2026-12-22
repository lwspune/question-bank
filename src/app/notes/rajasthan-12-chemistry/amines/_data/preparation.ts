import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AM_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Amines",
  title: "Preparing Amines: Hoffmann Bromamide and Other Routes",
  oneLineDefinition:
    "Amines are made by reducing nitro compounds, nitriles or amides, by ammonolysis of alkyl halides, by Gabriel phthalimide synthesis, and by Hoffmann bromamide degradation, which gives a primary amine with one carbon fewer than the amide.",
  whyItMatters:
    "1 question, a 2023 short note on Hoffmann bromamide degradation. The same reaction came back in 2025 as ethanamide to methanamine, and the 2020 and 2025 papers asked a nitro compound reduced to an amine; those parts sit inside written questions filed with the reactions of amines and of diazonium salts.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcam-bromamide",
      name: "Hoffmann bromamide degradation",
      intuition:
        "Bromine and alkali pull the carbonyl carbon out of an amide and send it off as carbonate. The alkyl or aryl group that was on that carbon moves across to the nitrogen. So the amine you get is primary and one carbon shorter than the amide you started with.",
      definition:
        "- An **amide** is treated with **bromine** in an **aqueous or ethanolic solution of sodium hydroxide**.\n" +
        "- The alkyl or aryl group **migrates** from the carbonyl carbon to the nitrogen.\n" +
        "- The product is a **primary amine with one carbon atom less** than the amide; the lost carbon leaves as sodium carbonate.\n" +
        "- Use it whenever a question steps a chain **down** by one carbon.",
      formula: {
        label: "Hoffmann bromamide degradation",
        latex:
          "\\text{RCONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow \\text{RNH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}",
        symbols: [{ symbol: "\\(\\text{R}\\)", meaning: "an alkyl or aryl group" }],
      },
      authoredExample: {
        prompt: "Write the equation for the Hoffmann bromamide degradation of propanamide and name the amine formed.",
        steps: [
          "Propanamide is \\(\\text{CH}_3\\text{CH}_2\\text{CONH}_2\\): three carbons, so the amine will have two.",
          "The ethyl group moves from the carbonyl carbon to nitrogen; the carbonyl carbon leaves as carbonate.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}\\)",
          "Check the balance: 3 C, 11 H, 5 O, 4 Na and 2 Br on each side.",
        ],
        answer: "Ethanamine, CH₃CH₂NH₂",
      },
      selfCheckExample: {
        prompt: "An amide gives propan-1-amine by Hoffmann bromamide degradation. Name the amide.",
        steps: [
          "Propan-1-amine, \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2\\), has three carbons.",
          "The amide must have one carbon more: four carbons, \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CONH}_2\\).",
        ],
        answer: "Butanamide",
      },
      practiceSet: [
        { prompt: "Which amine does benzamide, C₆H₅CONH₂, give by Hoffmann bromamide degradation?", answer: "Aniline, C₆H₅NH₂" },
        { prompt: "How many carbon atoms has the amine formed from pentanamide by Hoffmann bromamide degradation?", answer: "Four (butan-1-amine)" },
        { prompt: "Name the two reagents used in Hoffmann bromamide degradation.", answer: "Bromine and sodium hydroxide (aqueous or ethanolic)" },
      ],
      pyqExampleId: "e6608902-02b4-4c28-b89b-ef410d3f52af",
      traps: [
        {
          title: "Keeping the carbon count",
          body: "Hoffmann bromamide removes one carbon. An amide of n carbons gives an amine of n minus 1 carbons; reducing the amide with LiAlH₄ keeps all of them.",
        },
        {
          title: "Two NaOH in the equation",
          body: "The balanced equation needs four NaOH: two end up in sodium carbonate and two in sodium bromide.",
        },
        {
          title: "A short note with no equation",
          body: "A short note earns its marks with the reagents, the balanced general equation, one worked example and the one-carbon-fewer point. Prose alone is not enough.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcam-other-routes",
      name: "Reduction, ammonolysis and Gabriel synthesis",
      intuition:
        "Every other route keeps or adds carbons. Reduction just turns NO₂, C≡N or CONH₂ into an amino group. Ammonolysis swaps a halogen for NH₂. Because a nitrile carbon stays in the amine, going halide to nitrile to amine climbs the series by one carbon.",
      definition:
        "- **Nitro compounds** are reduced by H₂ with finely divided Ni, Pd or Pt, or by a metal in acid (Sn/HCl, Fe/HCl). **Iron scrap with HCl** is preferred: the FeCl₂ formed is hydrolysed and releases HCl, so only a little acid is needed to start.\n" +
        "- **Ammonolysis:** an alkyl or benzyl halide with **ethanolic ammonia** gives a mixture of primary, secondary and tertiary amines and a quaternary salt. A **large excess of NH₃** makes the primary amine the main product. Reactivity: RI > RBr > RCl.\n" +
        "- **Nitriles** are reduced by LiAlH₄ or by catalytic hydrogenation to primary amines (ascent of the series).\n" +
        "- **Amides** are reduced by LiAlH₄ to amines with the same number of carbons.\n" +
        "- **Gabriel phthalimide synthesis** gives primary aliphatic amines only: aryl halides do not substitute with the phthalimide anion, so aniline cannot be made this way.",
      formula: {
        label: "Reduction of a nitrile",
        latex: "\\text{RCN} + 4[\\text{H}] \\xrightarrow{\\text{LiAlH}_4} \\text{RCH}_2\\text{NH}_2",
        symbols: [{ symbol: "\\([\\text{H}]\\)", meaning: "hydrogen supplied by the reducing agent" }],
      },
      authoredExample: {
        prompt: "Write one equation each: (a) ethanenitrile to ethanamine; (b) bromoethane to ethanamine with excess ethanolic ammonia.",
        steps: [
          "(a) Reduce the nitrile with LiAlH₄: \\(\\text{CH}_3\\text{CN} + 4[\\text{H}] \\xrightarrow{\\text{LiAlH}_4} \\text{CH}_3\\text{CH}_2\\text{NH}_2\\).",
          "(b) Ammonolysis, with NH₃ in excess so the primary amine is the main product: \\(\\text{C}_2\\text{H}_5\\text{Br} + 2\\text{NH}_3 \\rightarrow \\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{NH}_4\\text{Br}\\).",
          "Check (b): 11 H and 2 N on each side.",
        ],
        answer: "Both give CH₃CH₂NH₂, ethanamine",
      },
      selfCheckExample: {
        prompt: "Why can aniline not be prepared by Gabriel phthalimide synthesis?",
        steps: [
          "The method needs the phthalimide anion to replace the halogen of a halide.",
          "Aryl halides do not undergo nucleophilic substitution with that anion.",
        ],
        answer: "Aryl halides do not react with the phthalimide anion, so no aromatic primary amine forms",
      },
      practiceSet: [
        {
          prompt: "Why is iron scrap with hydrochloric acid preferred for reducing a nitro compound?",
          answer: "The FeCl₂ formed is hydrolysed and releases HCl, so only a small amount of acid is needed",
        },
        { prompt: "What does LiAlH₄ give with propanamide, CH₃CH₂CONH₂?", answer: "Propan-1-amine, CH₃CH₂CH₂NH₂ (same number of carbons)" },
        { prompt: "How is the primary amine made the main product of ammonolysis?", answer: "By using a large excess of ammonia" },
      ],
      traps: [
        {
          title: "Expecting one clean product from ammonolysis",
          body: "Ammonolysis gives primary, secondary and tertiary amines and a quaternary salt together, unless ammonia is taken in large excess.",
        },
        {
          title: "Gabriel synthesis for an arylamine",
          body: "Gabriel phthalimide synthesis makes primary aliphatic amines only. For aniline reduce nitrobenzene instead.",
        },
      ],
    },
  ],
};
