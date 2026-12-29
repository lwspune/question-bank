import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_HA_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Substitution, Elimination and Metals",
  title: "Substitution, Elimination and Metals",
  oneLineDefinition:
    "What takes the place of the halogen, by which path, and what metals do.",
  whyItMatters:
    "10 questions: 4 EASY and 6 MODERATE.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccha-reagents",
      name: "Reagent and product",
      intuition:
        "The same halide gives different products with different reagents. So learn the pairs of reagents that look alike.",
      definition:
        "- **Aqueous KOH**: alcohol. **Alcoholic KOH**: alkene, by elimination.\n" +
        "- **KCN** (ionic): cyanide R-CN. **AgCN** (covalent): isocyanide R-NC.\n" +
        "- **\\(\\mathrm{KNO_2}\\)**: nitrite R-ONO. **\\(\\mathrm{AgNO_2}\\)**: nitroalkane \\(\\mathrm{R-NO_2}\\).\n" +
        "- **NaI in acetone** (Finkelstein): iodide. **AgF, \\(\\mathrm{Hg_2F_2}\\), \\(\\mathrm{CoF_2}\\), \\(\\mathrm{SbF_3}\\)** (Swarts): fluoride.\n" +
        "- **Na, dry ether** (Wurtz): two R groups join.\n" +
        "- **Saytzeff**: the more substituted alkene is the main product.",
      visualizationSlug: "cet-saytzeff-elimination",
      formula: {
        label: "KCN and AgCN",
        latex: "\\mathrm{R-CN\\ \\xleftarrow{KCN}\\ R-X\\ \\xrightarrow{AgCN}\\ R-NC}",
      },
      authoredExample: {
        prompt: "Bromoethane is treated with KCN and the product is boiled with dilute acid. Name the final product.",
        steps: [
          "KCN gives \\(\\mathrm{C_2H_5CN}\\).",
          "Hydrolysis turns CN into COOH.",
        ],
        answer: "Propanoic acid",
      },
      selfCheckExample: {
        prompt: "2-Bromobutane is heated with alcoholic KOH. Name the main product.",
        steps: [
          "But-2-ene has more groups on the double bond than but-1-ene.",
        ],
        answer: "But-2-ene",
      },
      practiceSet: [
        { prompt: "Reagent for R-Cl to R-I?", answer: "NaI in acetone" },
        { prompt: "Product of R-X with silver nitrite?", answer: "nitroalkane" },
        { prompt: "Aqueous KOH with chloroethane?", answer: "ethanol" },
        { prompt: "Name of the reaction with mercury(I) fluoride?", answer: "Swarts" },
      ],
      pyqExampleId: "e7e3a3cd-e815-46f6-8c3f-2a2160118743",
      traps: [
        {
          title: "Aqueous or alcoholic",
          body: "Two options have aqueous KOH for making ethene. One word changes elimination into substitution.",
        },
        {
          title: "Benzene as a solvent",
          body: "Butane from chloroethane needs sodium in dry ether. An option with benzene in this place is out.",
        },
        {
          title: "RCN and RNC",
          body: "The option with both products alike ignores the metal. Ionic KCN attacks through carbon, covalent AgCN through nitrogen.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccha-sn1",
      name: "SN1 and SN2 paths",
      intuition:
        "If the halide leaves first, a flat carbocation forms and can be attacked from both faces. If the attack comes first, it must come from the back.",
      definition:
        "- **SN1**: two steps, carbocation. Rate \\(=k[RX]\\). \\(3^\\circ>2^\\circ>1^\\circ\\). **Racemic** product if the carbon is chiral. Polar **protic** solvent.\n" +
        "- **SN2**: one step. Rate \\(=k[RX][Nu]\\). Methyl \\(>1^\\circ>2^\\circ>3^\\circ\\). **Inversion**. Polar **aprotic** solvent.\n" +
        "- Benzylic and allylic halides are fast in both paths.\n" +
        "- Aryl and vinyl halides react by neither under ordinary conditions.\n" +
        "- **Solvolysis**: the solvent is the nucleophile, usually by SN1.",
      visualizationSlug: "cet-sn1-vs-sn2",
      formula: {
        label: "SN1 speed",
        latex: "\\mathrm{\\text{benzylic, allylic},\\ 3^\\circ>2^\\circ>1^\\circ>CH_3X}",
      },
      authoredExample: {
        prompt: "Arrange 1-chlorobutane, 2-chlorobutane and 2-chloro-2-methylpropane by SN1 rate, slowest first.",
        steps: [
          "Primary, secondary, tertiary.",
        ],
        answer: "In the order given",
      },
      selfCheckExample: {
        prompt: "(R)-2-bromooctane reacts with NaOH by SN2. What happens at the chiral carbon?",
        steps: [
          "The hydroxide comes from the back.",
        ],
        answer: "Its arrangement is inverted",
      },
      practiceSet: [
        { prompt: "SN1 rate when [Nu] is doubled?", answer: "unchanged" },
        { prompt: "Is tert-butyl bromide chiral?", answer: "no" },
        { prompt: "Fastest in SN2: methyl or tertiary?", answer: "methyl" },
        { prompt: "Chiral carbon in 2-bromobutane?", answer: "C-2" },
      ],
      pyqExampleId: "0eafe729-682b-4a1f-b173-783529579b26",
      traps: [
        {
          title: "Fast is not racemic",
          body: "Tertiary butyl bromide is fastest by SN1, but it has three equal groups. A racemic mixture needs a chiral carbon.",
        },
        {
          title: "Benzyl and phenylethyl",
          body: "In \\(\\mathrm{C_6H_5CH_2CH_2Cl}\\) the ring is one carbon too far away to help. Only \\(\\mathrm{C_6H_5CH_2Cl}\\) gives the stable cation.",
        },
        {
          title: "Two pairs in one figure",
          body: "In the question with pairs you choose one compound from each. Judge pair (i) and pair (ii) apart, and then look for the option with both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccha-metals",
      name: "Wurtz, Grignard and organometallic compounds",
      intuition:
        "Metals reverse the charge on carbon. The carbon joined to the metal is slightly negative and looks for something positive.",
      definition:
        "- **Wurtz**: \\(\\mathrm{2RX}+\\mathrm{2Na}\\rightarrow \\mathrm{R-R}+\\mathrm{2NaX}\\). Best for symmetrical alkanes. Two different halides give a mixture of three.\n" +
        "- Two halogens in one molecule can close a **ring**.\n" +
        "- **Fittig**: two aryl halides. **Wurtz-Fittig**: aryl with alkyl halide.\n" +
        "- **Grignard**: RX + Mg in **dry** ether gives RMgX. With any \\(\\mathrm{H^+}\\) (water, alcohol, amine) it gives RH. With \\(\\mathrm{D_2O}\\): **R-D**.\n" +
        "- **Organometallic**: a direct **C-metal** bond. \\(\\mathrm{CH_3ONa}\\) and \\(\\mathrm{CH_3COONa}\\) have an O-metal bond, so they are not.",
      formula: {
        label: "Grignard with heavy water",
        latex: "\\mathrm{RMgBr+D_2O\\to R-D+Mg(OD)Br}",
      },
      authoredExample: {
        prompt: "Which two halides give 2-methylbutane by the Wurtz reaction? Give one pair.",
        steps: [
          "Cut one C-C bond of the product: a methyl and a sec-butyl part, or an ethyl and an isopropyl part.",
        ],
        answer: "Chloroethane and 2-chloropropane",
      },
      selfCheckExample: {
        prompt: "Methylmagnesium iodide is added to ethanol. Which gas comes off?",
        steps: [
          "\\(\\mathrm{CH_3^-}\\) takes \\(\\mathrm{H^+}\\) from the alcohol.",
        ],
        answer: "Methane",
      },
      practiceSet: [
        { prompt: "Solvent for a Grignard reagent?", answer: "dry ether" },
        { prompt: "Wurtz product of bromoethane?", answer: "butane" },
        { prompt: "Is \\(\\mathrm{(C_2H_5)_4Pb}\\) organometallic?", answer: "yes" },
        { prompt: "RMgX with water gives?", answer: "R-H" },
      ],
      pyqExampleId: "22275ae0-5067-4269-bffd-8044f6da16f5",
      traps: [
        {
          title: "1-chloropropane",
          body: "With it the methyl group joins at the end, and butane forms. A branch needs the halogen on the middle carbon.",
        },
        {
          title: "OD or D",
          body: "\\(\\mathrm{D_2O}\\) gives D to carbon and OD to magnesium. The alcohols with OD are wrong products.",
        },
        {
          title: "Three methyl groups stay",
          body: "Only the bond to Mg changes. The \\(\\mathrm{CH_3}\\) groups do not take up any D.",
        },
      ],
    },
  ],
};
