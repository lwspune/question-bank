import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_HA_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions",
  title: "Reactions of Haloalkanes: SN1, SN2, Elimination and Sodium",
  oneLineDefinition:
    "A haloalkane swaps its halogen for a nucleophile (SN2 in one step for a primary halide, SN1 through a carbocation for a tertiary one), loses HX to give an alkene with alcoholic KOH, and joins up with sodium in the Wurtz, Wurtz-Fittig and Fittig reactions.",
  whyItMatters:
    "5 questions, all written: one from 2023, two from 2024 and two from 2026. MP asked the mechanisms of SN1 and SN2 (2023), the oxidation of chloroform with the Wurtz-Fittig reaction and four reactions to complete (2024, a question and its OR), and four major products and an isomer road map through alcoholic KOH, HBr and sodium (2026, again a question and its OR).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcha-sn-mechanism",
      name: "SN2 and SN1 mechanisms",
      intuition:
        "In SN2 the incoming nucleophile and the leaving halide are both on the carbon at the same moment, so the rate depends on both, and the nucleophile must come in from the back, which turns the carbon inside out like an umbrella in a strong wind. In SN1 the halide leaves first, slowly and alone, and leaves a flat carbocation that the nucleophile can attack from either face.",
      definition:
        "- **SN2, one step:** \\(\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{OH}^- \\rightarrow \\text{CH}_3\\text{CH}_2\\text{OH} + \\text{Br}^-\\). The nucleophile attacks the carbon from the side opposite the halogen.\n" +
        "- **SN2 transition state:** the carbon is partly bonded to both OH and Br; the C-O bond forms as the C-Br bond breaks, and no intermediate is formed.\n" +
        "- **SN2 result:** the configuration is inverted. Rate = k[RX][OH⁻], second order. Reactivity: CH₃X > 1° > 2° > 3°, because bulky groups block the back of the carbon.\n" +
        "- **SN1 step I (slow):** \\((\\text{CH}_3)_3\\text{C}{-}\\text{Cl} \\rightarrow (\\text{CH}_3)_3\\text{C}^+ + \\text{Cl}^-\\), giving a planar carbocation.\n" +
        "- **SN1 step II (fast):** \\((\\text{CH}_3)_3\\text{C}^+ + \\text{OH}^- \\rightarrow (\\text{CH}_3)_3\\text{C}{-}\\text{OH}\\).\n" +
        "- **SN1 result:** rate = k[RX], first order. Reactivity: 3° > 2° > 1°, the order of carbocation stability. It is carried out in polar protic solvents such as water or alcohol. An optically active halide gives a racemic mixture. Allylic and benzylic halides also react fast by SN1, as their carbocations are stabilised by resonance.\n" +
        "- **The halogen:** in both mechanisms R-I > R-Br > R-Cl > R-F.",
      table: {
        columns: ["Point", "SN2", "SN1"],
        rows: [
          { cells: ["Steps", "One", "Two: slow ionisation, then fast attack"] },
          { cells: ["Intermediate", "None, only a transition state", "Carbocation"] },
          { cells: ["Rate law", "k[RX][Nu], second order", "k[RX], first order"] },
          { cells: ["Fastest substrate", "Methyl and primary halides", "Tertiary halides"] },
          { cells: ["Optically active halide gives", "Inverted product", "Racemic mixture"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which reacts faster by SN2, 1-bromobutane or 2-bromobutane? Give the reason.",
        steps: [
          "1-Bromobutane is a primary halide; 2-bromobutane is secondary.",
          "In SN2 the nucleophile attacks from the back, and fewer groups on the carbon leave the way more open.",
        ],
        answer: "1-Bromobutane: it is primary and less hindered",
      },
      practiceSet: [
        { prompt: "Which reacts faster by SN1, (CH₃)₃CCl or CH₃CH₂Cl?", answer: "(CH₃)₃CCl: it forms a stable tertiary carbocation" },
        { prompt: "Optically active 2-bromobutane is hydrolysed by the SN1 path. Is the product optically active?", answer: "No: attack on the planar carbocation from both faces gives a racemic mixture" },
        { prompt: "Which is more reactive in an SN2 reaction, CH₃I or CH₃Br?", answer: "CH₃I: iodide is the better leaving group" },
      ],
      pyqExampleId: "1c23a36a-c745-4e9b-848d-b1924a819c92",
      traps: [
        {
          title: "Only the rate law for a mechanism",
          body: "A mechanism question wants the steps: the slow and fast steps with the carbocation for SN1, the back attack and the transition state for SN2. Add the rate law and the stereochemical result; a rate law alone earns little.",
        },
        {
          title: "Inversion and racemisation swapped",
          body: "SN2 gives INVERSION of configuration; SN1, through a flat carbocation, gives RACEMISATION.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcha-reagent-products",
      name: "Which reagent gives which product: substitution and elimination",
      intuition:
        "Read the reagent and the solvent first. In water, OH⁻ swaps in for the halogen and gives an alcohol. In alcohol, the same KOH acts as a base: it pulls off a hydrogen from the next carbon along with the halogen, and an alkene forms. Cyanide, an alkoxide or iodide each swap in their own group.",
      definition:
        "- **Aqueous KOH:** alcohol. **Alcoholic KOH, heat:** alkene, by β-elimination (dehydrohalogenation): \\(\\text{CH}_3\\text{CHBrCH}_3 + \\text{KOH(alc)} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH}{=}\\text{CH}_2 + \\text{KBr} + \\text{H}_2\\text{O}\\).\n" +
        "- **Zaitsev (Saytzeff) rule:** when two alkenes can form, the major one has more alkyl groups on the doubly bonded carbons. 2-Bromopentane gives mainly pent-2-ene.\n" +
        "- A tertiary halide with a strong base such as alcoholic KOH gives mainly the alkene.\n" +
        "- **KCN:** alkyl cyanide (nitrile), one carbon longer: \\(\\text{CH}_3\\text{Br} + \\text{KCN} \\rightarrow \\text{CH}_3\\text{CN} + \\text{KBr}\\). **AgCN:** isocyanide. Cyanide is an ambident nucleophile.\n" +
        "- **Sodium alkoxide (Williamson synthesis):** ether: \\(\\text{CH}_3\\text{Br} + \\text{CH}_3\\text{CH}_2\\text{ONa} \\rightarrow \\text{CH}_3\\text{OCH}_2\\text{CH}_3 + \\text{NaBr}\\).\n" +
        "- **Chlorobenzene in electrophilic substitution:** Cl directs to ortho and para. \\(\\text{C}_6\\text{H}_5\\text{Cl} + \\text{CH}_3\\text{COCl} \\xrightarrow{\\text{anhyd. AlCl}_3}\\) 2-chloroacetophenone (minor) and 4-chloroacetophenone (major).\n" +
        "- **HBr on an alkene** (see the preparation page): Markovnikov without a peroxide, anti-Markovnikov with one.",
      table: {
        columns: ["Reagent with 1-bromopropane", "Product", "Type"],
        rows: [
          { cells: ["Aqueous KOH", "Propan-1-ol", "Substitution"] },
          { cells: ["Alcoholic KOH, heat", "Propene", "Elimination"] },
          { cells: ["KCN", "Butanenitrile, CH₃CH₂CH₂CN", "Substitution"] },
          { cells: ["AgCN", "Propyl isocyanide", "Substitution"] },
          { cells: ["Sodium methoxide", "Methyl propyl ether", "Williamson synthesis"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the major product when 2-bromobutane is heated with alcoholic KOH, and name the rule used.",
        steps: [
          "Two alkenes are possible: but-1-ene and but-2-ene.",
          "But-2-ene has more alkyl groups on the doubly bonded carbons, so it is the major product: \\(\\text{CH}_3\\text{CHBrCH}_2\\text{CH}_3 \\xrightarrow{\\text{alc. KOH},\\ \\Delta} \\text{CH}_3\\text{CH}{=}\\text{CHCH}_3\\).",
        ],
        answer: "But-2-ene, by the Zaitsev (Saytzeff) rule",
      },
      practiceSet: [
        { prompt: "What does ethyl chloride give when boiled with aqueous KOH?", answer: "Ethanol, by nucleophilic substitution" },
        { prompt: "What does methyl bromide give with AgCN?", answer: "Methyl isocyanide, CH₃NC" },
        { prompt: "Name the reaction in which an alkyl halide and a sodium alkoxide give an ether.", answer: "Williamson synthesis" },
      ],
      pyqExampleId: "19209f30-52fd-4fa6-9ce0-105ca85e4793",
      traps: [
        {
          title: "Aqueous and alcoholic KOH swapped",
          body: "AQUEOUS KOH gives an ALCOHOL (substitution); ALCOHOLIC KOH gives an ALKENE (elimination). Write the solvent over the arrow.",
        },
        {
          title: "KCN and AgCN give the same product",
          body: "KCN gives the nitrile (R-CN, joined through carbon); AgCN gives the isocyanide (R-NC, joined through nitrogen).",
        },
        {
          title: "The less substituted alkene as major",
          body: "When two alkenes can form, write the one with more alkyl groups on the double bond as the major product.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcha-sodium",
      name: "Sodium reactions and road-map questions: Wurtz, Wurtz-Fittig, Fittig",
      intuition:
        "Sodium takes the halogen off two molecules and the two carbon groups join. Two alkyl groups give an alkane with double the carbons (Wurtz); one alkyl and one aryl give an alkylbenzene (Wurtz-Fittig); two aryls give a biaryl (Fittig). The ether must be dry, because sodium reacts with water.",
      definition:
        "- **Wurtz reaction:** an alkyl halide with sodium in dry ether gives an alkane with twice the carbon atoms of the halide.\n" +
        "- **Wurtz-Fittig reaction:** an alkyl halide and an aryl halide with sodium in dry ether give an alkylbenzene: \\(\\text{C}_6\\text{H}_5\\text{Br} + \\text{C}_2\\text{H}_5\\text{Br} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{C}_6\\text{H}_5\\text{C}_2\\text{H}_5 + 2\\text{NaBr}\\) (ethylbenzene).\n" +
        "- **Fittig reaction:** an aryl halide alone with sodium in dry ether joins two aryl groups: \\(2\\text{C}_6\\text{H}_5\\text{Br} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{C}_6\\text{H}_5{-}\\text{C}_6\\text{H}_5 + 2\\text{NaBr}\\) (biphenyl).\n" +
        "- **Road-map questions:** a halide is passed through alcoholic KOH, HBr or sodium, and you name each product. Use each clue in turn: alcoholic KOH makes an alkene; HBr adds back the Markovnikov way, so the Br may land on a different carbon (an isomer of the start); the Wurtz product's name tells you whether the chain is straight or branched. Then write every equation.",
      formula: {
        label: "Wurtz reaction",
        latex: "2\\,\\text{R}{-}\\text{X} + 2\\,\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{R}{-}\\text{R} + 2\\,\\text{NaX}",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl group" },
          { symbol: "\\(\\text{X}\\)", meaning: "Cl, Br or I" },
        ],
      },
      authoredExample: {
        prompt:
          "Bromoethane (A) is treated separately with aqueous KOH, with alcoholic KOH, and with sodium in dry ether, giving B, C and D. Name B, C and D and write the equations.",
        steps: [
          "Read each reagent: water means substitution, alcohol means elimination, sodium means the Wurtz reaction.",
          "Aqueous KOH: \\(\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{KOH(aq)} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{OH} + \\text{KBr}\\), so B is ethanol.",
          "Alcoholic KOH: \\(\\text{CH}_3\\text{CH}_2\\text{Br} + \\text{KOH(alc)} \\xrightarrow{\\Delta} \\text{CH}_2{=}\\text{CH}_2 + \\text{KBr} + \\text{H}_2\\text{O}\\), so C is ethene.",
          "Sodium in dry ether: \\(2\\,\\text{CH}_3\\text{CH}_2\\text{Br} + 2\\,\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_3 + 2\\,\\text{NaBr}\\), so D is butane.",
        ],
        answer: "B ethanol, C ethene, D butane",
      },
      selfCheckExample: {
        prompt: "How will you prepare biphenyl from benzene? Write the equations.",
        steps: [
          "Chlorinate benzene: \\(\\text{C}_6\\text{H}_6 + \\text{Cl}_2 \\xrightarrow{\\text{FeCl}_3} \\text{C}_6\\text{H}_5\\text{Cl} + \\text{HCl}\\)",
          "Fittig reaction: \\(2\\,\\text{C}_6\\text{H}_5\\text{Cl} + 2\\,\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{C}_6\\text{H}_5{-}\\text{C}_6\\text{H}_5 + 2\\,\\text{NaCl}\\)",
        ],
        answer: "Benzene is chlorinated to chlorobenzene, which gives biphenyl with sodium in dry ether (Fittig reaction)",
      },
      practiceSet: [
        { prompt: "Name the product when 2-bromopropane is heated with sodium in dry ether.", answer: "2,3-Dimethylbutane, (CH₃)₂CH-CH(CH₃)₂" },
        { prompt: "Bromobenzene and 1-bromopropane are heated with sodium in dry ether. Name the reaction and the product.", answer: "Wurtz-Fittig reaction; propylbenzene, C₆H₅CH₂CH₂CH₃" },
        { prompt: "Why must the ether be dry in the Wurtz reaction?", answer: "Sodium reacts with water, so moisture would destroy it" },
      ],
      pyqExampleId: "4852cd84-7893-42aa-9174-43c43376ab9a",
      traps: [
        {
          title: "Counting carbons in a Wurtz product",
          body: "The alkane has TWICE the carbons of one halide: bromoethane gives butane, not ethane or propane.",
        },
        {
          title: "Wurtz-Fittig called Fittig",
          body: "One aryl and one alkyl halide is the WURTZ-FITTIG reaction. Two aryl halides alone is the Fittig reaction.",
        },
        {
          title: "Skipping the equations in a road map",
          body: "Naming the compounds earns only part of the marks. Write a balanced equation for every step, with the reagent over the arrow.",
        },
      ],
    },
  ],
};
