import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AM_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Amines",
  title: "Preparation of Amines: Reduction, Ammonolysis, Gabriel and Hoffmann",
  oneLineDefinition:
    "Reduction of nitro compounds, nitriles and amides, ammonolysis of alkyl halides, Gabriel phthalimide synthesis and Hoffmann bromamide degradation, with the change in carbon count each one brings.",
  whyItMatters:
    "41 questions: four in 2023, ten in 2024, sixteen in 2025 and eleven in 2026, almost all inside the 5-mark questions. Gabriel phthalimide synthesis was set as a short note in every paper from 2023 to 2026, and Hoffmann bromamide degradation as a short note or an equation in 2024, 2025 and 2026. A whole 5-mark question asked for the methods of preparation with equations in 2024 (five methods), 2025 (three, plus the mechanism of ammonolysis) and 2026 (four methods for aniline), and 2025 asked how to obtain ethylamine from five different compounds. Two 2025 items, the Schmidt reaction and ethyl isocyanate, are outside the present NCERT book.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcam-reduction",
      name: "Reduction of nitro compounds, nitriles and amides",
      intuition:
        "Three groups can be reduced to a carbon carrying -NH₂. A nitro group loses its oxygen atoms. A nitrile (C≡N) takes four hydrogen atoms across its triple bond, so the chain grows by the carbon of the CN group. An amide's C=O becomes CH₂. In none of the three is a carbon lost.",
      definition:
        "- **Nitro compounds:** reduced by **H₂ over finely divided Ni, Pd or Pt**, or by a **metal in acid** (Sn/HCl, Fe/HCl). Nitroalkanes give alkanamines the same way.\n" +
        "- **Iron scrap and HCl is preferred**: the FeCl₂ formed is hydrolysed and releases HCl, so only a little acid is needed to start the reaction.\n" +
        "- In acid the amine forms as its salt (anilinium chloride from nitrobenzene); adding **NaOH sets the free amine** free.\n" +
        "- **Nitriles:** reduced by **LiAlH₄** or by **catalytic hydrogenation** to primary amines. Since the nitrile came from an alkyl halide and CN⁻, this is used for the **ascent of the amine series** (one carbon more).\n" +
        "- **Amides:** reduced by **LiAlH₄** (then water) to amines with the **same** number of carbon atoms.",
      formula: {
        label: "The three reductions",
        latex: "\\text{R-NO}_2 \\xrightarrow{\\text{Fe/HCl or H}_2/\\text{Pd}} \\text{R-NH}_2;\\quad \\text{R-C}{\\equiv}\\text{N} \\xrightarrow{\\text{LiAlH}_4 \\text{ or H}_2/\\text{Ni}} \\text{R-CH}_2\\text{NH}_2;\\quad \\text{R-CONH}_2 \\xrightarrow{\\text{(i) LiAlH}_4,\\ \\text{(ii) H}_2\\text{O}} \\text{R-CH}_2\\text{NH}_2",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl group (or an aryl group for the nitro compound)" },
          { symbol: "\\(6[\\text{H}]\\)", meaning: "the hydrogen needed for one nitro group, which leaves as two water molecules" },
          { symbol: "\\(4[\\text{H}]\\)", meaning: "the hydrogen needed for one C≡N group" },
        ],
      },
      authoredExample: {
        prompt: "How will you obtain 4-methylaniline from 4-nitrotoluene? Write the equation and say why iron scrap and HCl are used rather than tin.",
        steps: [
          "Reduce the nitro group with iron scrap and hydrochloric acid:",
          "\\(\\text{CH}_3\\text{C}_6\\text{H}_4\\text{NO}_2 + 6[\\text{H}] \\xrightarrow{\\text{Fe/HCl}} \\text{CH}_3\\text{C}_6\\text{H}_4\\text{NH}_2 + 2\\text{H}_2\\text{O}\\)",
          "In the acid the amine is present as its salt; making the mixture alkaline with NaOH sets 4-methylaniline free.",
          "Iron is preferred because the FeCl₂ formed is hydrolysed and gives back HCl, so only a small amount of acid is needed to start the reaction.",
        ],
        answer: "Reduction with Fe and HCl (then NaOH) gives 4-methylaniline; FeCl₂ hydrolysis regenerates HCl, so little acid is needed",
      },
      selfCheckExample: {
        prompt: "Propanamide, CH₃CH₂CONH₂, is reduced with LiAlH₄ and then treated with water. Write the product and its IUPAC name.",
        steps: [
          "LiAlH₄ turns the C=O of the amide into CH₂; no carbon is lost.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CONH}_2 \\xrightarrow{\\text{(i) LiAlH}_4,\\ \\text{(ii) H}_2\\text{O}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2\\)",
        ],
        answer: "CH₃CH₂CH₂NH₂, propan-1-amine",
      },
      practiceSet: [
        { prompt: "Name the amine formed when 2-nitropropane is reduced with hydrogen over palladium.", answer: "Propan-2-amine, (CH₃)₂CHNH₂" },
        { prompt: "Which reagent turns an amide into an amine with the same number of carbon atoms: LiAlH₄, or Br₂ with NaOH?", answer: "LiAlH₄ (Br₂ with NaOH removes one carbon atom)" },
        { prompt: "After nitrobenzene is reduced with Sn and HCl, how is aniline set free from the mixture?", answer: "The mixture is made alkaline with NaOH: C₆H₅NH₃⁺Cl⁻ + NaOH → C₆H₅NH₂ + NaCl + H₂O" },
      ],
      pyqExampleId: "617076fa-392b-4cee-b187-b0a71ae72c33",
      traps: [
        {
          title: "Wrong amount of hydrogen",
          body: "A nitro group needs 6[H] and gives 2H₂O. A nitrile needs 4[H] and gives no water. Writing 4[H] under a nitro reduction leaves the equation unbalanced.",
        },
        {
          title: "\"Write five methods\" answered with names only",
          body: "In the 5-mark question on methods of preparation, each method earns its mark only with its equation and reagent. Write the method's name, one balanced equation, and the reagent over the arrow, five times.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-ammonolysis",
      name: "Ammonolysis of alkyl halides",
      intuition:
        "Ammonia has a lone pair, and the carbon joined to a halogen is slightly positive. So ammonia attacks that carbon and pushes the halide ion out: a nucleophilic substitution. The trouble is that the amine formed also has a lone pair, so it attacks the next alkyl halide molecule, and the reaction runs on to a mixture.",
      definition:
        "- **Ammonolysis:** cleavage of the C-X bond of an alkyl or benzyl halide by ammonia.\n" +
        "- The halide is heated with an **ethanolic solution of ammonia in a sealed tube at 373 K**. The -NH₂ group replaces the halogen (nucleophilic substitution); the product is the **ammonium salt**.\n" +
        "- A **strong base** such as NaOH sets the free amine free from the salt.\n" +
        "- The primary amine is itself a nucleophile, so it goes on to the **secondary and tertiary amines and finally the quaternary ammonium salt**. This mixture is the **disadvantage** of the method.\n" +
        "- Using a **large excess of ammonia** makes the primary amine the major product.\n" +
        "- Order of reactivity of the halides: **RI > RBr > RCl**.\n" +
        "- **Asked in 2023 and 2026, not in the present NCERT chapter:** chlorobenzene gives aniline only under harsh conditions, heated with ammonia and Cu₂O at about 475 K and 60 atm.",
      formula: {
        label: "Ammonolysis and the over-alkylation chain",
        latex: "\\text{R-X} + \\text{NH}_3 \\xrightarrow{\\text{ethanol, 373 K}} \\text{R-NH}_3^+\\text{X}^- \\xrightarrow{\\text{NaOH}} \\text{R-NH}_2;\\quad \\text{RNH}_2 \\xrightarrow{\\text{RX}} \\text{R}_2\\text{NH} \\xrightarrow{\\text{RX}} \\text{R}_3\\text{N} \\xrightarrow{\\text{RX}} \\text{R}_4\\text{N}^+\\text{X}^-",
        symbols: [
          { symbol: "\\(\\text{R}_4\\text{N}^+\\text{X}^-\\)", meaning: "the quaternary ammonium salt, the last product of alkylation" },
        ],
      },
      authoredExample: {
        prompt: "1-Iodobutane is heated with ethanolic ammonia in a sealed tube. Write the equations up to the quaternary salt, and say how the primary amine can be made the main product.",
        steps: [
          "\\(\\text{C}_4\\text{H}_9\\text{I} + \\text{NH}_3 \\xrightarrow{\\text{373 K}} \\text{C}_4\\text{H}_9\\text{NH}_3^+\\text{I}^- \\xrightarrow{\\text{NaOH}} \\text{C}_4\\text{H}_9\\text{NH}_2\\) (butan-1-amine)",
          "\\(\\text{C}_4\\text{H}_9\\text{NH}_2 \\xrightarrow{\\text{C}_4\\text{H}_9\\text{I}} (\\text{C}_4\\text{H}_9)_2\\text{NH}\\) (N-butylbutan-1-amine)",
          "\\((\\text{C}_4\\text{H}_9)_2\\text{NH} \\xrightarrow{\\text{C}_4\\text{H}_9\\text{I}} (\\text{C}_4\\text{H}_9)_3\\text{N}\\) (N,N-dibutylbutan-1-amine)",
          "\\((\\text{C}_4\\text{H}_9)_3\\text{N} \\xrightarrow{\\text{C}_4\\text{H}_9\\text{I}} (\\text{C}_4\\text{H}_9)_4\\text{N}^+\\text{I}^-\\) (tetrabutylammonium iodide)",
          "A large excess of ammonia makes it far more likely that the halide meets ammonia than the amine, so butan-1-amine becomes the major product.",
        ],
        answer: "Primary, secondary and tertiary amines and the quaternary salt form in turn; a large excess of NH₃ favours butan-1-amine",
      },
      selfCheckExample: {
        prompt: "Ammonolysis is a nucleophilic substitution. Which species is the nucleophile, and which group leaves?",
        steps: [
          "Ammonia uses the lone pair on nitrogen to attack the carbon that carries the halogen.",
          "As the C-N bond forms, the C-X bond breaks and the halogen leaves with the bonding pair.",
        ],
        answer: "Ammonia (through its lone pair) is the nucleophile; the halide ion X⁻ leaves",
      },
      practiceSet: [
        { prompt: "Arrange RBr, RCl and RI in order of reactivity towards ammonia.", answer: "RI > RBr > RCl" },
        { prompt: "What is the final product when methanamine is treated with excess chloromethane?", answer: "The quaternary salt, tetramethylammonium chloride, (CH₃)₄N⁺Cl⁻" },
        { prompt: "Why is ammonolysis not a good method for a pure primary amine?", answer: "The primary amine formed reacts further with the halide, giving a mixture of primary, secondary and tertiary amines and the quaternary salt" },
      ],
      pyqExampleId: "1d14f2f0-505e-4bc0-8b52-d574bc2a1e9f",
      traps: [
        {
          title: "Stopping at the salt",
          body: "Ammonolysis first gives the ammonium salt, RNH₃⁺X⁻. To get the amine you must add a strong base (NaOH). Writing R-NH₂ + HX as if HX simply leaves skips the step the examiner looks for in a full answer.",
        },
        {
          title: "Ammonolysis of chlorobenzene at 373 K",
          body: "Aryl halides do not undergo this substitution under ordinary conditions. Chlorobenzene gives aniline only with Cu₂O at about 475 K and high pressure; write those conditions if the paper asks for it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-gabriel",
      name: "Gabriel phthalimide synthesis",
      intuition:
        "Ammonolysis fails because the nitrogen keeps picking up alkyl groups. Gabriel's trick is to use a nitrogen that is already tied up by two C=O groups of phthalimide, so it can take exactly one alkyl group. Hydrolysis then cuts the nitrogen free with that one group: a pure primary amine.",
      definition:
        "- **Step 1:** phthalimide is treated with **ethanolic KOH** to form the **potassium salt of phthalimide**.\n" +
        "- **Step 2:** the salt is **heated with an alkyl halide**: the phthalimide anion replaces the halogen, giving **N-alkylphthalimide**.\n" +
        "- **Step 3:** **alkaline hydrolysis** (aqueous NaOH) gives the **primary amine** and sodium phthalate.\n" +
        "- It gives a **pure primary amine**, free of secondary and tertiary amines, with the **same** carbon chain as the alkyl halide.\n" +
        "- **Aromatic primary amines cannot be made** this way: aryl halides do not undergo nucleophilic substitution with the phthalimide anion.",
      formula: {
        label: "Gabriel phthalimide synthesis",
        latex: "\\text{C}_6\\text{H}_4(\\text{CO})_2\\text{NH} \\xrightarrow{\\text{KOH (alc.)}} \\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N}^-\\text{K}^+ \\xrightarrow{\\text{R-X},\\ \\Delta} \\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N-R} \\xrightarrow{\\text{NaOH(aq)}} \\text{R-NH}_2 + \\text{C}_6\\text{H}_4(\\text{COONa})_2",
        symbols: [
          { symbol: "\\(\\text{C}_6\\text{H}_4(\\text{CO})_2\\text{NH}\\)", meaning: "phthalimide" },
          { symbol: "\\(\\text{C}_6\\text{H}_4(\\text{COONa})_2\\)", meaning: "sodium phthalate, the by-product of the hydrolysis" },
        ],
      },
      authoredExample: {
        prompt: "Prepare butan-1-amine from 1-bromobutane by Gabriel phthalimide synthesis. Write each step.",
        steps: [
          "\\(\\text{C}_6\\text{H}_4(\\text{CO})_2\\text{NH} + \\text{KOH} \\xrightarrow{\\text{ethanol}} \\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N}^-\\text{K}^+ + \\text{H}_2\\text{O}\\)",
          "\\(\\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N}^-\\text{K}^+ + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{Br} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N-CH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_3 + \\text{KBr}\\) (N-butylphthalimide)",
          "\\(\\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N-C}_4\\text{H}_9 + 2\\text{NaOH(aq)} \\rightarrow \\text{C}_4\\text{H}_9\\text{NH}_2 + \\text{C}_6\\text{H}_4(\\text{COONa})_2\\)",
        ],
        answer: "Potassium phthalimide, then N-butylphthalimide, then alkaline hydrolysis gives pure butan-1-amine",
      },
      selfCheckExample: {
        prompt: "Why can aniline not be prepared by Gabriel phthalimide synthesis?",
        steps: [
          "To make aniline the phthalimide anion would have to replace the chlorine of chlorobenzene.",
          "Aryl halides do not undergo nucleophilic substitution with the phthalimide anion, so N-phenylphthalimide does not form.",
        ],
        answer: "Aryl halides do not react with the phthalimide anion, so the N-aryl compound never forms",
      },
      practiceSet: [
        { prompt: "Which reagent turns phthalimide into its potassium salt?", answer: "Ethanolic potassium hydroxide" },
        { prompt: "Does the amine from Gabriel synthesis have more, fewer or the same number of carbon atoms as the alkyl halide used?", answer: "The same: the alkyl group of the halide ends up on the nitrogen" },
        { prompt: "Name the by-product when N-alkylphthalimide is hydrolysed with aqueous NaOH.", answer: "Sodium phthalate" },
      ],
      pyqExampleId: "4cf19048-95c9-46d0-9274-5889e953f377",
      traps: [
        {
          title: "Using Gabriel synthesis for an aromatic amine",
          body: "Gabriel synthesis gives only aliphatic (and benzylic) primary amines. Writing it as a route to aniline from chlorobenzene is a wrong answer.",
        },
        {
          title: "A short note with no reason",
          body: "A Gabriel short note should end with why it is used: it gives a pure primary amine, because the phthalimide nitrogen can carry only one alkyl group, while ammonolysis gives a mixture.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-hoffmann",
      name: "Hoffmann bromamide degradation",
      intuition:
        "Here the amine comes from an amide, and one carbon is thrown away. Bromine and alkali make the alkyl group hop from the carbonyl carbon onto the nitrogen; the carbonyl carbon then leaves as carbonate. So the amine always has one carbon fewer than the amide: a way to step down a series.",
      definition:
        "- A **primary amide** is treated with **bromine in an aqueous or ethanolic solution of NaOH** (KOH also works).\n" +
        "- The **alkyl or aryl group migrates** from the carbonyl carbon to the nitrogen atom.\n" +
        "- The product is a **primary amine with one carbon atom less** than the amide; the carbonyl carbon leaves as **Na₂CO₃**.\n" +
        "- Ethanamide gives methanamine; benzamide gives aniline.\n" +
        "- **Asked in 2025, not in the present NCERT chapter:** the **Schmidt reaction**, a carboxylic acid with hydrazoic acid and conc. H₂SO₄, also gives an amine with one carbon fewer (R-COOH + HN₃ → R-NH₂ + CO₂ + N₂); and an **alkyl isocyanate** boiled with alkali gives the amine (R-N=C=O + 2KOH → R-NH₂ + K₂CO₃).",
      formula: {
        label: "Hoffmann bromamide degradation",
        latex: "\\text{R-CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow \\text{R-NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "the alkyl or aryl group that moves from carbon to nitrogen" },
        ],
      },
      authoredExample: {
        prompt: "Write the Hoffmann bromamide degradation of 3-methylbutanamide, (CH₃)₂CHCH₂CONH₂, and name the amine formed.",
        steps: [
          "The amide has five carbons, so the amine will have four.",
          "\\((\\text{CH}_3)_2\\text{CHCH}_2\\text{CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow (\\text{CH}_3)_2\\text{CHCH}_2\\text{NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}\\)",
          "The four-carbon chain with -NH₂ on C-1 and a methyl group on C-2 is 2-methylpropan-1-amine.",
        ],
        answer: "(CH₃)₂CHCH₂NH₂, 2-methylpropan-1-amine",
      },
      selfCheckExample: {
        prompt: "Which amide gives phenylmethanamine, C₆H₅CH₂NH₂, by Hoffmann bromamide degradation?",
        steps: [
          "The amine has seven carbon atoms, so the amide must have eight.",
          "Put a CONH₂ group where the NH₂ is: C₆H₅CH₂CONH₂.",
        ],
        answer: "2-Phenylethanamide, C₆H₅CH₂CONH₂",
      },
      practiceSet: [
        { prompt: "Which amine does hexanamide give with Br₂ and NaOH?", answer: "Pentan-1-amine, CH₃(CH₂)₄NH₂" },
        { prompt: "Name the product of the Schmidt reaction of propanoic acid with HN₃ and conc. H₂SO₄.", answer: "Ethanamine (with CO₂ and N₂)" },
        { prompt: "During Hoffmann degradation, which group moves from the carbonyl carbon to the nitrogen?", answer: "The alkyl or aryl group of the amide" },
      ],
      pyqExampleId: "fd290c13-5082-47c7-b326-c8be0d397834",
      traps: [
        {
          title: "Keeping the carbon count",
          body: "Br₂ with NaOH removes one carbon; LiAlH₄ keeps every carbon. UP 2025 asked for ethylamine from both propanamide and acetamide: propanamide needs Hoffmann, acetamide needs LiAlH₄.",
        },
        {
          title: "Unbalanced Hoffmann equation",
          body: "One amide needs one Br₂ and four NaOH, and gives Na₂CO₃, 2NaBr and 2H₂O. With KOH the salts are K₂CO₃ and 2KBr. Check both sides before you move on.",
        },
      ],
    },
  ],
};
