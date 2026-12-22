import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_HA_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions",
  title: "Reactions of Haloalkanes: SN1, SN2, Chirality, Elimination, Metals",
  oneLineDefinition:
    "A haloalkane swaps its halogen for a nucleophile (SN2 in one step with inversion, SN1 through a carbocation with racemisation), loses HX to an alkene with alcoholic KOH by Saytzeff's rule, and reacts with metals: magnesium gives RMgX, sodium joins two groups (Wurtz, Wurtz-Fittig, Fittig).",
  whyItMatters:
    "10 questions: two from 2024, two from 2025 and six from 2026. The SN2 mechanism for chloromethane to methanol came in 2024, 2025 and 2026 (Exam 1), twice inside a 5-mark question that also wanted the order; 2026 Exam 2 asked the SN1 steps for 2-bromo-2-methylpropane with the Fittig reaction and chirality. 2-mark questions asked the Wurtz reaction (2025) and dehydrohalogenation (2026). Four MCQs asked enantiomers (2024), Saytzeff's product, a Grignard reagent with water, and elimination by a tertiary halide (all 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacha-sn-paths",
      name: "SN2 and SN1 mechanisms",
      intuition:
        "In SN2 the nucleophile pushes in from the back of the carbon while the halide is pushed out of the front, both in one move, so the rate depends on both and the carbon flips inside out like an umbrella in the wind. In SN1 the halide leaves first, slowly and alone; the flat carbocation it leaves behind is then caught quickly by the nucleophile from either side.",
      definition:
        "- **SN2 (substitution, nucleophilic, bimolecular): one step.** The nucleophile attacks the carbon from the side opposite the halogen.\n" +
        "- **SN2 transition state:** the carbon is partly bonded to both the incoming and the leaving group, and its three other bonds lie in one plane. No intermediate forms.\n" +
        "- **SN2 result:** configuration is inverted. Rate = k[RX][Nu⁻], second order. Reactivity: CH₃X > 1° > 2° > 3°, because bulky groups crowd the back of the carbon.\n" +
        "- **SN1 (substitution, nucleophilic, unimolecular) step 1, slow:** the C-X bond breaks and a carbocation forms. This step decides the rate.\n" +
        "- **SN1 step 2, fast:** the nucleophile attacks the carbocation.\n" +
        "- **SN1 result:** rate = k[RX], first order. Reactivity: 3° > 2° > 1°, the order of carbocation stability. It is carried out in polar protic solvents such as water or alcohol. Allylic and benzylic halides also react fast by SN1, as their carbocations are stabilised by resonance.\n" +
        "- **Halogen:** in both mechanisms R-I > R-Br > R-Cl, much greater than R-F.",
      table: {
        columns: ["Point", "SN2", "SN1"],
        rows: [
          { cells: ["Number of steps", "One", "Two: slow ionisation, then fast attack"] },
          { cells: ["Intermediate", "None, only a transition state", "Carbocation"] },
          { cells: ["Rate law and order", "k[RX][Nu⁻], second order", "k[RX], first order"] },
          { cells: ["Fastest substrate", "Methyl and primary halides", "Tertiary, allylic and benzylic halides"] },
          { cells: ["Optically active halide gives", "Inverted product", "Racemic mixture"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Write the two steps of the SN1 hydrolysis of 2-chloro-2-methylbutane, (CH₃)₂C(Cl)CH₂CH₃, and give the rate law.",
        steps: [
          "Step 1 (slow): \\((\\text{CH}_3)_2\\text{C(Cl)CH}_2\\text{CH}_3 \\rightarrow (\\text{CH}_3)_2\\text{C}^+\\text{CH}_2\\text{CH}_3 + \\text{Cl}^-\\), a tertiary carbocation.",
          "Step 2 (fast): \\((\\text{CH}_3)_2\\text{C}^+\\text{CH}_2\\text{CH}_3 + \\text{OH}^- \\rightarrow (\\text{CH}_3)_2\\text{C(OH)CH}_2\\text{CH}_3\\), 2-methylbutan-2-ol.",
          "Only the slow step sets the rate: rate = k[RCl].",
        ],
        answer: "Ionisation to the tertiary carbocation, then attack by OH⁻; rate = k[RCl], first order",
      },
      practiceSet: [
        { prompt: "Which reacts faster by SN2 with OH⁻, CH₃CH₂Br or (CH₃)₃CBr?", answer: "CH₃CH₂Br: the primary carbon is far less crowded" },
        { prompt: "Arrange primary, secondary and tertiary alkyl halides in order of SN1 reactivity.", answer: "Tertiary > secondary > primary" },
        { prompt: "Why does allyl chloride react quickly by SN1?", answer: "Its allylic carbocation is stabilised by resonance" },
        { prompt: "Which is more reactive in an SN2 reaction, CH₃CH₂I or CH₃CH₂Cl?", answer: "CH₃CH₂I: iodide is the better leaving group" },
      ],
      pyqExampleId: "2c59b062-4946-481d-b890-c68845b34e6b",
      traps: [
        {
          title: "Front-side attack in SN2",
          body: "The nucleophile comes in from the side OPPOSITE the halogen. Draw it on the far side in the transition state, with dotted partial bonds to both groups.",
        },
        {
          title: "Order left out",
          body: "Board questions often add \"mention the order\". SN2 is second order (rate depends on RX and the nucleophile); SN1 is first order. Without it, a mark is lost.",
        },
        {
          title: "SN1 steps swapped",
          body: "The SLOW step is the halide leaving to form the carbocation, and it comes first. Writing the nucleophile's attack as the slow step reverses the mechanism.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacha-optical",
      name: "Chirality, enantiomers and racemic mixtures",
      intuition:
        "Your left and right hands are mirror images, but you cannot lay one exactly on the other. A molecule with a carbon carrying four different groups is like that. Its two mirror-image forms turn plane polarised light by the same angle in opposite directions, so a half-and-half mixture shows no rotation at all.",
      definition:
        "- **Optical activity:** a compound that rotates the plane of plane polarised light is optically active; the angle is measured with a polarimeter. Dextrorotatory (d or +) turns it to the right, laevorotatory (l or -) to the left.\n" +
        "- **Chirality:** an object or molecule that cannot be superimposed on its mirror image is chiral; one that can is achiral. A carbon carrying four different groups (an asymmetric carbon, or stereocentre) usually makes a molecule chiral.\n" +
        "- **Enantiomers:** stereoisomers that are non-superimposable mirror images. They have identical physical properties except the direction in which they rotate plane polarised light.\n" +
        "- **Racemic mixture (racemic modification):** a mixture of two enantiomers in equal proportions. It is optically inactive, because the rotation by one is cancelled by the rotation by the other. It is written with dl or (±) before the name, for example (±)-butan-2-ol.\n" +
        "- **Racemisation:** turning one enantiomer into a racemic mixture. SN1 on an optically active halide gives racemisation (attack on both faces of the flat carbocation); SN2 gives inversion.",
      table: {
        columns: ["Term", "What it means", "Example"],
        rows: [
          { cells: ["Chiral", "Not superimposable on its mirror image", "2-Chlorobutane (C-2 carries H, Cl, CH₃, C₂H₅)"] },
          { cells: ["Achiral", "Superimposable on its mirror image", "2-Chloropropane (C-2 carries two CH₃ groups)"] },
          { cells: ["Enantiomers", "Non-superimposable mirror-image pair", "(+) and (-) forms of 2-chlorobutane"] },
          { cells: ["Racemic mixture", "Equal amounts of two enantiomers, rotation zero", "(±)-2-Chlorobutane"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which of these is chiral: 2-bromopentane or 3-bromopentane? Give the reason.",
        steps: [
          "2-Bromopentane: C-2 carries H, Br, CH₃ and CH₂CH₂CH₃, four different groups.",
          "3-Bromopentane: C-3 carries H, Br and two identical C₂H₅ groups, so it is not a stereocentre.",
        ],
        answer: "2-Bromopentane is chiral; 3-bromopentane is achiral",
      },
      practiceSet: [
        { prompt: "What is the optical rotation of a racemic mixture?", answer: "Zero: the two enantiomers cancel each other's rotation" },
        { prompt: "How is a racemic mixture shown in its name?", answer: "With the prefix dl or (±), as in (±)-2-chlorobutane" },
        { prompt: "An optically active alkyl halide reacts by SN2. What happens to its configuration?", answer: "It is inverted" },
        { prompt: "Name the instrument that measures the angle of rotation of plane polarised light.", answer: "A polarimeter" },
      ],
      pyqExampleId: "b0bacca8-c9ad-4cfa-a3eb-92d2c03ba510",
      traps: [
        {
          title: "Racemic mixture taken as the mirror-image pair",
          body: "Enantiomers are the two mirror-image MOLECULES; a racemic mixture is a 50:50 MIXTURE of them. In an MCQ on mirror images the hurried pick is \"racemic mixture\".",
        },
        {
          title: "Diastereomers confused with enantiomers",
          body: "Diastereomers are stereoisomers that are NOT mirror images of each other. Non-superimposable mirror images are enantiomers.",
        },
        {
          title: "Why a racemic mixture is inactive",
          body: "Each molecule in it IS optically active. The mixture shows no rotation only because equal amounts turn the light equally in opposite directions. Say this reason, not \"it has no chiral carbon\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacha-beta-elim",
      name: "Dehydrohalogenation and Saytzeff's rule",
      intuition:
        "In alcohol, KOH acts as a base rather than a nucleophile. It pulls off a hydrogen from the carbon next to the one holding the halogen, the halogen leaves at the same time, and a double bond forms between those two carbons. When there is a choice of hydrogens, the alkene with more alkyl groups on its double bond wins.",
      definition:
        "- **Dehydrohalogenation (β-elimination):** a haloalkane with a β-hydrogen, heated with alcoholic KOH, loses H from the β-carbon and X from the α-carbon to give an alkene.\n" +
        "- **General equation:** \\(\\text{R}{-}\\text{CH}_2{-}\\text{CH}_2{-}\\text{X} + \\text{KOH(alc)} \\xrightarrow{\\Delta} \\text{R}{-}\\text{CH}{=}\\text{CH}_2 + \\text{KX} + \\text{H}_2\\text{O}\\)\n" +
        "- **Saytzeff (Zaitsev) rule:** in dehydrohalogenation the preferred product is the alkene with the greater number of alkyl groups on the doubly bonded carbons.\n" +
        "- **Substitution or elimination:** a primary halide prefers SN2; a secondary halide gives SN2 or elimination depending on the base; a tertiary halide gives SN1 or elimination. A strong or bulky base tends to pull off a proton, so a tertiary halide with a strong base gives mainly the alkene.\n" +
        "- **Aqueous KOH** gives the alcohol by substitution; **alcoholic KOH** gives the alkene by elimination.",
      table: {
        columns: ["Haloalkane with alcoholic KOH, heat", "Major alkene", "Why"],
        rows: [
          { cells: ["1-Bromopropane", "Propene", "Only one kind of β-hydrogen"] },
          { cells: ["2-Bromo-2-methylbutane", "2-Methylbut-2-ene", "Three alkyl groups on the double bond"] },
          { cells: ["3-Bromopentane", "Pent-2-ene", "The two β-carbons are alike"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "2-Bromo-2-methylbutane is heated with alcoholic KOH. Name the two possible alkenes and the major one.",
        steps: [
          "The carbon holding Br has three β-carbons: two CH₃ groups and one CH₂.",
          "Losing H from a CH₃ gives \\(\\text{CH}_2{=}\\text{C(CH}_3)\\text{CH}_2\\text{CH}_3\\), 2-methylbut-1-ene, with two alkyl groups on the double bond.",
          "Losing H from the CH₂ gives \\((\\text{CH}_3)_2\\text{C}{=}\\text{CHCH}_3\\), 2-methylbut-2-ene, with three alkyl groups on the double bond.",
        ],
        answer: "2-Methylbut-2-ene is the major product (Saytzeff's rule); 2-methylbut-1-ene is the minor one",
      },
      practiceSet: [
        { prompt: "What does 2-chloropropane give with aqueous KOH, and with alcoholic KOH on heating?", answer: "Aqueous: propan-2-ol (substitution). Alcoholic: propene (elimination)" },
        { prompt: "Can bromomethane undergo dehydrohalogenation?", answer: "No: it has no β-carbon, so no β-hydrogen" },
        { prompt: "Why is dehydrohalogenation called β-elimination?", answer: "The hydrogen removed is on the β-carbon, next to the carbon holding the halogen" },
      ],
      pyqExampleId: "7faec1c2-604a-4cb4-a6de-c54f974e2526",
      traps: [
        {
          title: "Aqueous and alcoholic KOH swapped",
          body: "AQUEOUS KOH gives an ALCOHOL; ALCOHOLIC KOH on heating gives an ALKENE. Write the solvent and the heat sign over the arrow.",
        },
        {
          title: "The less substituted alkene as major",
          body: "In a Saytzeff MCQ the terminal alkene is always offered first. Count the alkyl groups on each possible double bond and pick the one with more.",
        },
        {
          title: "Substitution chosen for a tertiary halide with a strong base",
          body: "A crowded tertiary carbon blocks the nucleophile, so a strong base such as an alkoxide takes a β-hydrogen instead. The main product is the alkene, and the reaction is elimination, not substitution.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacha-metal-coupling",
      name: "Reactions with metals: Grignard reagent, Wurtz, Wurtz-Fittig and Fittig",
      intuition:
        "Sodium pulls the halogen off two molecules, and the two carbon groups left behind join together. Two alkyl groups give an alkane twice as long; an alkyl and an aryl give an alkylbenzene; two aryls give a biaryl. Magnesium instead gives RMgX, whose carbon grabs a proton from water to become a plain hydrocarbon.",
      definition:
        "- **Grignard reagent with a proton source:** \\(\\text{R}{-}\\text{MgX} + \\text{H}_2\\text{O} \\rightarrow \\text{R}{-}\\text{H} + \\text{Mg(OH)X}\\). Water, alcohols and amines all do this, giving the hydrocarbon of the R group.\n" +
        "- **Wurtz reaction:** alkyl halides with sodium in dry ether give a hydrocarbon with double the number of carbon atoms of the halide.\n" +
        "- **Wurtz-Fittig reaction:** an alkyl halide and an aryl halide with sodium in dry ether give an alkylarene: \\(\\text{C}_6\\text{H}_5\\text{X} + \\text{R}{-}\\text{X} + 2\\,\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{C}_6\\text{H}_5{-}\\text{R} + 2\\,\\text{NaX}\\).\n" +
        "- **Fittig reaction:** an aryl halide alone with sodium in dry ether joins two aryl groups: \\(2\\,\\text{C}_6\\text{H}_5\\text{X} + 2\\,\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{C}_6\\text{H}_5{-}\\text{C}_6\\text{H}_5 + 2\\,\\text{NaX}\\) (biphenyl, also called diphenyl).\n" +
        "- \"Explain with an example\" wants three things: one sentence saying what the reaction does, the general equation, and one real example with its product named.",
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
          "Bromobenzene and 1-bromobutane are heated together with sodium in dry ether. Name the reaction and the product. What forms if bromobenzene alone is used?",
        steps: [
          "One aryl halide and one alkyl halide with sodium: this is the Wurtz-Fittig reaction.",
          "\\(\\text{C}_6\\text{H}_5\\text{Br} + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{Br} + 2\\,\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_3 + 2\\,\\text{NaBr}\\)",
          "The product is butylbenzene.",
          "Bromobenzene alone gives the Fittig reaction: \\(2\\,\\text{C}_6\\text{H}_5\\text{Br} + 2\\,\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{C}_6\\text{H}_5{-}\\text{C}_6\\text{H}_5 + 2\\,\\text{NaBr}\\), biphenyl.",
        ],
        answer: "Wurtz-Fittig reaction, giving butylbenzene; bromobenzene alone gives biphenyl (Fittig reaction)",
      },
      selfCheckExample: {
        prompt: "Write the equation for ethylmagnesium bromide reacting with water, and name the organic product.",
        steps: [
          "The ethyl group takes the H of water: \\(\\text{C}_2\\text{H}_5\\text{MgBr} + \\text{H}_2\\text{O} \\rightarrow \\text{C}_2\\text{H}_6 + \\text{Mg(OH)Br}\\)",
        ],
        answer: "Ethane, C₂H₆",
      },
      practiceSet: [
        { prompt: "Name the alkane formed when 2-chlorobutane is heated with sodium in dry ether.", answer: "3,4-Dimethylhexane, CH₃CH₂CH(CH₃)CH(CH₃)CH₂CH₃" },
        { prompt: "What does methylmagnesium iodide give with ethanol?", answer: "Methane: an alcohol is a proton source" },
        { prompt: "Name the reaction in which two aryl halide molecules are joined by sodium in dry ether.", answer: "Fittig reaction" },
        { prompt: "Why must the ether be dry in the Wurtz reaction?", answer: "Sodium reacts with water, so moisture would use it up" },
      ],
      pyqExampleId: "18d34251-b623-4af8-840c-329f605ddf3c",
      traps: [
        {
          title: "Counting carbons in a Wurtz product",
          body: "The alkane has TWICE the carbons of one halide molecule: 1-bromopropane gives hexane, not propane or butane.",
        },
        {
          title: "Wurtz-Fittig called Fittig",
          body: "One aryl and one alkyl halide together is the WURTZ-FITTIG reaction. Two aryl halides alone is the Fittig reaction.",
        },
        {
          title: "Grignard reagent with water gives an alcohol",
          body: "Water only gives RMgX a proton: the product is the HYDROCARBON R-H, with the carbon skeleton of R. It is not an alcohol and not the alkyl halide again.",
        },
      ],
    },
  ],
};
