import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_HA_HALOALKANES_NOTE: SubtopicNote = {
  subtopicName: "Haloalkanes: Substitution, Elimination and Named Reactions",
  title: "Haloalkanes: Substitution, Elimination and Named Reactions",
  oneLineDefinition:
    "How a haloalkane swaps its halogen for a nucleophile by the SN1 or SN2 route, how it loses HX to give an alkene, and the named reactions that make or use haloalkanes.",
  whyItMatters:
    "This page has 9 of the chapter's 15 questions, 8 of them EASY. Three are on SN1 and SN2 (an order of reactivity, inversion, racemisation), two on elimination and Saytzeff's rule, and four on named reactions: Swarts, Finkelstein, Sandmeyer, Wurtz and Wurtz-Fittig, the Grignard reagent, and a nitrile made with cyanide.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcha-substitution",
      name: "SN1 and SN2 reactions",
      intuition:
        "The C-X bond is polar, so a nucleophile can push the halogen out. In SN2 it does so in one move, attacking from the side opposite the halogen; crowded carbons block it. In SN1 the halogen leaves first, making a flat carbocation, which needs a carbon that can hold a positive charge well.",
      definition:
        "- **SN2**: one step, rate = k[RX][Nu]; backside attack, so an optically active substrate gives the product with **inverted** configuration (Walden inversion). Fastest for methyl and primary halides; slowed by bulky groups on or next to the carbon.\n" +
        "- **SN1**: two steps, rate = k[RX]; a flat carbocation forms first, attacked from either face, so an optically active substrate gives a **racemic** mixture. Fastest for tertiary (and allylic, benzylic) halides, whose carbocations are most stable; favoured by polar protic solvents.\n" +
        "- For the same alkyl group the leaving ability is I > Br > Cl > F.\n" +
        "- **Ambident nucleophiles** attack through either of two atoms: cyanide (C or N) and nitrite (N or O). KCN gives a nitrile, AgCN an isocyanide.",
      table: {
        columns: ["Feature", "SN2", "SN1"],
        rows: [
          { cells: ["Steps", "One", "Two (carbocation)"] },
          { cells: ["Order", "Second", "First"] },
          { cells: ["Reactivity", "Methyl > 1° > 2° > 3°", "3° > 2° > 1° > methyl"] },
          { cells: ["Stereochemistry", "Inversion", "Racemisation"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which reacts faster by SN2: 1-bromopropane or 2-bromopropane?",
        steps: ["1-Bromopropane is primary, less crowded at the carbon under attack."],
        answer: "1-Bromopropane",
      },
      practiceSet: [
        { prompt: "Which reacts fastest by SN1: 1°, 2° or 3° alkyl halide?", answer: "3°" },
        { prompt: "What happens to the configuration of an optically active halide in SN2?", answer: "It inverts" },
        { prompt: "Which is the better leaving group, I⁻ or Cl⁻?", answer: "I⁻" },
        { prompt: "What does AgCN give with an alkyl halide?", answer: "An isocyanide (major)" },
      ],
      pyqExampleId: "a77945c1-856b-4002-bc4a-a4d0034b5cb3",
      traps: [
        {
          title: "Branching next door slows SN2 too",
          body: "A primary halide with a branch on the next carbon is slower by SN2 than a straight-chain one, though both are primary. Crowding counts one carbon away.",
        },
        {
          title: "SN1 and SN2 run in opposite orders",
          body: "Tertiary is best for SN1 and worst for SN2. Check which mechanism the question names before ranking.",
        },
        {
          title: "Inversion is SN2, racemisation is SN1",
          body: "One-step backside attack inverts; a flat carbocation attacked from both faces racemises. Options swap them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcha-elimination",
      name: "Elimination and Saytzeff's rule",
      intuition:
        "Warm a haloalkane with alcoholic KOH and, instead of substituting, the base pulls off a hydrogen from the carbon next to the halogen while the halogen leaves: HX is lost and a double bond forms. When there is a choice of hydrogens, the alkene with more alkyl groups on its double bond wins.",
      definition:
        "- **Dehydrohalogenation** (β-elimination): RX with alcoholic KOH gives an alkene; aqueous KOH gives an alcohol (substitution) instead.\n" +
        "- **Saytzeff (Zaitsev) rule**: the major product is the more substituted alkene, the one with more alkyl groups on the double-bond carbons.\n" +
        "- Tertiary halides eliminate most readily.\n" +
        "- Optical activity: a compound whose mirror image cannot be superimposed on it rotates plane-polarised light (made with a Nicol prism); a symmetrical object's mirror image does superimpose on it.",
      table: {
        columns: ["Reagent", "Main reaction with RX"],
        rows: [
          { cells: ["Aqueous KOH", "Substitution: alcohol"] },
          { cells: ["Alcoholic KOH", "Elimination: alkene"] },
          { cells: ["KCN", "Substitution: nitrile"] },
          { cells: ["AgNO₂", "Substitution: nitroalkane"] },
        ],
      },
      selfCheckExample: {
        prompt: "2-Bromobutane is heated with alcoholic KOH. Name the major product.",
        steps: ["H can be lost from C-1 (but-1-ene) or C-3 (but-2-ene). But-2-ene has more alkyl groups on its double bond."],
        answer: "But-2-ene",
      },
      practiceSet: [
        { prompt: "Which gives an alcohol from RX: aqueous or alcoholic KOH?", answer: "Aqueous KOH" },
        { prompt: "What does Saytzeff's rule predict as the major alkene?", answer: "The more substituted one" },
        { prompt: "What is the major product of 2-bromo-2-methylbutane with alcoholic KOH?", answer: "2-Methylbut-2-ene" },
      ],
      pyqExampleId: "17692c2f-693a-44c4-8e96-219b50fa8fd5",
      traps: [
        {
          title: "Aqueous substitutes, alcoholic eliminates",
          body: "The same KOH gives an alcohol in water and an alkene in alcohol. Read the solvent.",
        },
        {
          title: "Tertiary halides eliminate most easily",
          body: "The more crowded the carbon holding the halogen, the more elimination wins over substitution. A tertiary halide with a strong base gives mainly the alkene.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcha-named",
      name: "Named reactions of haloalkanes and haloarenes",
      intuition:
        "Most questions here are recognition: given the reagent, name the reaction or the product. Each named reaction is tied to one reagent, so learn them as reagent and result pairs.",
      definition:
        "- **Finkelstein**: RX + NaI (in dry acetone) gives RI; works because NaCl or NaBr precipitates.\n" +
        "- **Swarts**: RX + AgF (or Hg₂F₂, CoF₂) gives RF.\n" +
        "- **Sandmeyer**: a benzene diazonium salt with Cu₂Cl₂/HCl or Cu₂Br₂/HBr gives an aryl halide.\n" +
        "- **Wurtz**: two alkyl halides + Na in dry ether give R-R. **Wurtz-Fittig**: an alkyl halide and an aryl halide give an alkylbenzene. **Fittig**: two aryl halides give a biphenyl.\n" +
        "- **Grignard reagent**: RX + Mg in dry ether gives RMgX; water (or any proton source) turns it into the alkane RH.\n" +
        "- With KCN a haloalkane gives a nitrile, which acid hydrolysis turns into a carboxylic acid with ONE MORE carbon.",
      table: {
        columns: ["Reaction", "Reagent", "Product"],
        rows: [
          { cells: ["Finkelstein", "NaI, dry acetone", "Alkyl iodide"] },
          { cells: ["Swarts", "AgF, Hg₂F₂ or CoF₂", "Alkyl fluoride"] },
          { cells: ["Sandmeyer", "Cu₂X₂ with HX on a diazonium salt", "Aryl halide"] },
          { cells: ["Wurtz", "Na, dry ether (two RX)", "Alkane R-R"] },
          { cells: ["Wurtz-Fittig", "Na, dry ether (RX + ArX)", "Alkylbenzene"] },
          { cells: ["Grignard", "Mg, dry ether", "RMgX, then RH with water"] },
        ],
      },
      selfCheckExample: {
        prompt: "Ethyl bromide is treated with KCN, then the product is hydrolysed with acid. What is formed?",
        steps: ["CN replaces Br to give propanenitrile; hydrolysis turns -CN into -COOH."],
        answer: "Propanoic acid",
      },
      practiceSet: [
        { prompt: "Which reaction makes an alkyl fluoride from an alkyl bromide?", answer: "Swarts" },
        { prompt: "What does CH₃CH₂MgBr give with water?", answer: "Ethane" },
        { prompt: "Bromobenzene, methyl bromide and sodium in dry ether give what?", answer: "Toluene (Wurtz-Fittig)" },
        { prompt: "Why must a Grignard reagent be made in DRY ether?", answer: "Water destroys it, giving an alkane" },
      ],
      pyqExampleId: "acf9820a-49b1-4b49-8bb9-6ad40bbcabe6",
      traps: [
        {
          title: "Finkelstein is iodide, Swarts is fluoride",
          body: "Both swap one halogen for another. NaI goes with Finkelstein, AgF with Swarts.",
        },
        {
          title: "Wurtz, Fittig or Wurtz-Fittig",
          body: "Count the partners: alkyl + alkyl is Wurtz, aryl + aryl is Fittig, alkyl + aryl is Wurtz-Fittig.",
        },
        {
          title: "The nitrile adds a carbon",
          body: "RX → RCN → RCOOH gives an acid with one carbon more than the halide. An answer with the same number of carbons is wrong.",
        },
      ],
    },
  ],
};
