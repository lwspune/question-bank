import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_HA_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions",
  title: "Reactions of Haloalkanes and Haloarenes",
  oneLineDefinition:
    "Haloalkanes undergo nucleophilic substitution (SN1 for tertiary, SN2 for primary), elimination with alcoholic KOH to give alkenes, and coupling with sodium (Wurtz); haloarenes join alkyl halides in the Wurtz-Fittig reaction.",
  whyItMatters:
    "12 questions, half the chapter: two from 2023, three each from 2024 and 2025 and four from 2026. Short answers ask what benzene and ethyl bromide give with AlCl₃ (2023), chiral and achiral compounds, ethane from methyl iodide and what alcoholic KOH does to n-butyl chloride (2025), and ethene and diethyl ether from ethyl bromide (2026). The MCQs ask what alkyl halides prepare, which halide reacts by SN1, the type of reaction with NaOH, dry Ag₂O, alcoholic KOH, and the Wurtz and Wurtz-Fittig reactions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcha-substitution",
      name: "Nucleophilic substitution: SN1 and SN2",
      intuition:
        "The carbon holding the halogen is slightly positive, so electron-rich nucleophiles such as OH⁻ attack it and push the halide out. A crowded tertiary carbon cannot be attacked directly, so it first lets the halide leave and forms a carbocation (SN1).",
      definition:
        "- **Nucleophilic substitution:** a nucleophile replaces the halogen. \\(\\text{C}_2\\text{H}_5\\text{Br} + \\text{OH}^- \\rightarrow \\text{C}_2\\text{H}_5\\text{OH} + \\text{Br}^-\\) (aqueous KOH or NaOH).\n" +
        "- **SN2:** one step, the nucleophile attacks from the back as the halide leaves; rate = k[RX][Nu]; inversion of configuration; fastest for primary halides (CH₃X > 1° > 2° > 3°).\n" +
        "- **SN1:** two steps through a carbocation; rate = k[RX]; racemisation; fastest for tertiary halides (3° > 2° > 1°), whose carbocation is most stable.",
      table: {
        columns: ["Point", "SN1", "SN2"],
        rows: [
          { cells: ["Steps", "Two, through a carbocation", "One, a single transition state"] },
          { cells: ["Rate law", "First order, k[RX]", "Second order, k[RX][Nu]"] },
          { cells: ["Best substrate", "Tertiary halide", "Primary halide or CH₃X"] },
          { cells: ["Stereochemistry", "Racemisation", "Inversion"] },
        ],
      },
      practiceSet: [
        { prompt: "Which reacts faster by SN2: CH₃Br or (CH₃)₃CBr?", answer: "CH₃Br: it is least hindered" },
        { prompt: "What is formed when ethyl chloride is boiled with aqueous KOH?", answer: "Ethanol (nucleophilic substitution)" },
        { prompt: "What is the rate law of an SN1 reaction?", answer: "Rate = k[RX], first order" },
      ],
      pyqExampleId: "01340121-d503-4ae1-a0fd-104bed22e97c",
      traps: [
        {
          title: "Calling OH⁻ attack electrophilic",
          body: "OH⁻ is a NUCLEOPHILE attacking the slightly positive carbon: nucleophilic substitution. Electrophilic substitution is what benzene undergoes.",
        },
        {
          title: "Tertiary halides by SN2",
          body: "Tertiary halides are too crowded for back attack. They react by SN1; primary halides by SN2.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcha-conversions",
      name: "Conversions: aqueous KOH, alcoholic KOH, silver oxide",
      intuition:
        "The same ethyl bromide gives different products depending on the reagent. In water, OH⁻ acts as a nucleophile and swaps in. In alcohol, it acts as a base and pulls off H and Br together, leaving a double bond.",
      definition:
        "- **Aqueous KOH:** alcohol (substitution). **Alcoholic KOH:** alkene (dehydrohalogenation, β-elimination): \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} \\xrightarrow{\\text{alc. KOH},\\ \\Delta} \\text{CH}_3\\text{CH}{=}\\text{CH}_2 + \\text{HBr}\\).\n" +
        "- **Dry Ag₂O:** ether: \\(2\\text{RX} + \\text{Ag}_2\\text{O} \\rightarrow \\text{R}{-}\\text{O}{-}\\text{R} + 2\\text{AgX}\\). **Moist Ag₂O** (AgOH): alcohol.\n" +
        "- **Sodium alkoxide (Williamson synthesis):** \\(\\text{RX} + \\text{R}'\\text{ONa} \\rightarrow \\text{R}{-}\\text{O}{-}\\text{R}' + \\text{NaX}\\).\n" +
        "- **KCN:** alkyl cyanide; **AgCN:** isocyanide; **reduction** (Zn/HCl): alkane. So alkyl halides make alkanes, alkenes, alcohols and ethers.",
      table: {
        columns: ["Reagent with C₂H₅Br", "Product", "Type"],
        rows: [
          { cells: ["Aqueous KOH", "Ethanol", "Substitution"] },
          { cells: ["Alcoholic KOH, heat", "Ethene", "Elimination"] },
          { cells: ["Dry silver oxide", "Diethyl ether", "Substitution"] },
          { cells: ["Sodium ethoxide", "Diethyl ether", "Williamson synthesis"] },
          { cells: ["KCN", "Propanenitrile", "Substitution"] },
        ],
      },
      practiceSet: [
        { prompt: "What does methyl bromide give with KCN?", answer: "Ethanenitrile (methyl cyanide)" },
        { prompt: "What does methyl bromide give with moist silver oxide?", answer: "Methanol" },
        { prompt: "Name the reaction of an alkyl halide with sodium alkoxide.", answer: "Williamson synthesis (it gives an ether)" },
      ],
      pyqExampleId: "96791733-eab4-43a9-80f2-a0fc587572a9",
      traps: [
        {
          title: "Aqueous and alcoholic KOH swapped",
          body: "AQUEOUS KOH gives an ALCOHOL; ALCOHOLIC KOH gives an ALKENE. MCQs offer both products.",
        },
        {
          title: "Dry and moist silver oxide",
          body: "DRY Ag₂O gives an ether; MOIST Ag₂O behaves as AgOH and gives an alcohol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcha-sodium",
      name: "Wurtz, Fittig, Wurtz-Fittig and Friedel-Crafts reactions",
      intuition:
        "Sodium pulls the halogens off two halides and lets the two carbon groups join. Which name the reaction gets depends only on whether the two groups are alkyl, aryl or one of each.",
      definition:
        "- **Wurtz reaction:** two alkyl halides + Na in dry ether → alkane: \\(2\\text{CH}_3\\text{Br} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{C}_2\\text{H}_6 + 2\\text{NaBr}\\).\n" +
        "- **Fittig reaction:** two aryl halides + Na → biphenyl: \\(2\\text{C}_6\\text{H}_5\\text{Cl} + 2\\text{Na} \\rightarrow \\text{C}_6\\text{H}_5{-}\\text{C}_6\\text{H}_5 + 2\\text{NaCl}\\).\n" +
        "- **Wurtz-Fittig reaction:** aryl halide + alkyl halide + Na → alkylbenzene: \\(\\text{C}_6\\text{H}_5\\text{Br} + \\text{CH}_3\\text{Br} + 2\\text{Na} \\rightarrow \\text{C}_6\\text{H}_5\\text{CH}_3 + 2\\text{NaBr}\\).\n" +
        "- **Friedel-Crafts alkylation:** benzene + alkyl halide with anhydrous AlCl₃ → alkylbenzene: \\(\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{Cl} \\xrightarrow{\\text{anhyd. AlCl}_3} \\text{C}_6\\text{H}_5\\text{CH}_3 + \\text{HCl}\\).",
      table: {
        columns: ["Reaction", "Halides used", "Product"],
        rows: [
          { cells: ["Wurtz", "Two alkyl halides, Na", "Alkane"] },
          { cells: ["Fittig", "Two aryl halides, Na", "Biphenyl"] },
          { cells: ["Wurtz-Fittig", "Aryl and alkyl halide, Na", "Alkylbenzene"] },
          { cells: ["Friedel-Crafts alkylation", "Benzene and alkyl halide, AlCl₃", "Alkylbenzene"] },
        ],
      },
      practiceSet: [
        { prompt: "What is formed when ethyl bromide is heated with sodium in dry ether?", answer: "Butane (Wurtz reaction)" },
        { prompt: "Name the reaction that gives biphenyl from chlorobenzene.", answer: "The Fittig reaction" },
        { prompt: "What catalyst is used in Friedel-Crafts alkylation?", answer: "Anhydrous aluminium chloride" },
      ],
      pyqExampleId: "f8c8be35-8d14-4fb1-baf1-7341263326e1",
      traps: [
        {
          title: "Wet ether in the Wurtz reaction",
          body: "The ether must be DRY: sodium reacts with water, so moisture destroys the reagent.",
        },
        {
          title: "Wurtz-Fittig called Fittig",
          body: "One aryl and one alkyl halide is WURTZ-FITTIG. Two aryl halides alone is the Fittig reaction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcha-chirality",
      name: "Chiral and achiral molecules",
      intuition:
        "Your left and right hands are mirror images that do not fit on top of each other. A carbon with four different groups makes a molecule 'handed' in the same way, and such molecules rotate plane polarised light.",
      definition:
        "- **Chiral:** not superimposable on its mirror image; optically active. A carbon bonded to four different groups is a chiral (asymmetric) carbon.\n" +
        "- **Achiral:** superimposable on its mirror image; optically inactive.\n" +
        "- **Enantiomers:** the two non-superimposable mirror-image forms; they rotate light equally in opposite directions (d and l).\n" +
        "- **Racemic mixture:** equal amounts of d and l; optically inactive (external compensation).",
      table: {
        columns: ["Molecule", "Chiral carbon?", "Chiral or achiral"],
        rows: [
          { cells: ["Butan-2-ol, CH₃CH(OH)CH₂CH₃", "Yes (H, OH, CH₃, C₂H₅)", "Chiral"] },
          { cells: ["2-Chlorobutane", "Yes", "Chiral"] },
          { cells: ["Propan-2-ol, (CH₃)₂CHOH", "No (two CH₃)", "Achiral"] },
          { cells: ["2-Chloropropane", "No", "Achiral"] },
        ],
      },
      practiceSet: [
        { prompt: "Is 1-chlorobutane chiral?", answer: "No: no carbon carries four different groups" },
        { prompt: "What is a racemic mixture?", answer: "An equal mixture of two enantiomers; it is optically inactive" },
      ],
      pyqExampleId: "500bc944-dfbd-4063-9d0a-4af497b8cb3c",
      traps: [
        {
          title: "Any substituted carbon is chiral",
          body: "All FOUR groups must differ. A carbon carrying two identical groups (two CH₃ in propan-2-ol) is not chiral.",
        },
      ],
    },
  ],
};
