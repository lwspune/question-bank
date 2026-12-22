import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_HA_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions",
  title: "Reactions: SN1 and SN2, Optical Activity, Sodium and Magnesium",
  oneLineDefinition:
    "Haloalkanes are replaced by nucleophiles through the one-step SN2 or the two-step SN1 path, the result is read with the language of optical activity and chirality, they join with sodium (Wurtz, Fittig) and form Grignard reagents with magnesium, and aryl halides resist substitution.",
  whyItMatters:
    "11 questions, the busiest page of the chapter: three from 2020, one from 2023, four from 2025 and three from 2026. The mechanism of SN1 or SN2 was asked in 2020 (a question and its OR) and again in 2025, and an SN2 reactivity order in 2026. Named equations came every year: Wurtz (2020, 2026), Fittig (2023, 2025) and a Grignard reagent (2025). The 2025 paper asked the definitions of optical activity and chirality, 2026 the word enantiomers, and 2026 why aryl halides are less reactive than alkyl halides.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcha-sn-paths",
      name: "SN2 and SN1: steps, rate law and the order of reactivity",
      intuition:
        "SN2 is a single push: the nucleophile comes in from the back of the carbon while the halide leaves from the front, so both must meet and the rate depends on both. A crowded carbon blocks that back door. SN1 is a wait and then a rush: the halide first leaves on its own, slowly, and the flat carbocation it leaves is grabbed quickly by any nucleophile. A carbon that forms a stable carbocation makes the wait short.",
      definition:
        "- **SN2, one step:** \\(\\text{HO}^- + \\text{CH}_3\\text{Cl} \\rightarrow [\\text{HO}\\cdots\\text{CH}_3\\cdots\\text{Cl}]^- \\rightarrow \\text{HO}{-}\\text{CH}_3 + \\text{Cl}^-\\). The nucleophile attacks from the side opposite the halogen; in the transition state the carbon is bonded to five atoms at once, and the C-OH bond forms as the C-Cl bond breaks.\n" +
        "- **SN2 result:** rate = k[RX][Nu⁻] (second order), the configuration is inverted, and the reactivity order is CH₃X > 1° > 2° > 3°, because bulky groups hinder the approaching nucleophile.\n" +
        "- **SN1 step I (slow, rate determining):** the C-X bond ionises to a planar carbocation and a halide ion.\n" +
        "- **SN1 step II (fast):** the nucleophile attacks the carbocation from either face.\n" +
        "- **SN1 result:** rate = k[RX] (first order); carried out in polar protic solvents such as water, alcohol or acetic acid; reactivity 3° > 2° > 1°, the order of carbocation stability; an optically active halide gives a racemic mixture. Allylic and benzylic halides react fast by SN1 because their carbocations are stabilised by resonance.\n" +
        "- **The halogen:** for the same alkyl group, R-I > R-Br > R-Cl > R-F in both paths.",
      table: {
        columns: ["Point", "SN2", "SN1"],
        rows: [
          {
            cells: ["Number of steps", "One, through a transition state", "Two, through a carbocation"],
            pyqExampleId: "c42e10d1-dc8f-4ac1-abc4-541da3a724dd",
            noteAmber: "Board 2020 asked the SN2 mechanism; its OR asked the SN1 mechanism.",
          },
          { cells: ["Rate law", "k[RX][Nu⁻], second order", "k[RX], first order"] },
          {
            cells: ["Fastest substrate", "Methyl, then primary", "Tertiary, also allylic and benzylic"],
            pyqExampleId: "0d352cb9-c6ca-484c-94f1-128faf815f60",
            noteAmber: "Board 2026 asked three bromides in increasing order of SN2 reactivity: tertiary first, primary last.",
          },
          { cells: ["Effect on an optically active halide", "Inversion of configuration", "Racemisation"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange 1-chloropropane, 2-chloro-2-methylpropane and 2-chloropropane in increasing order of reactivity towards SN1, and give the reason.",
        steps: [
          "1-Chloropropane is primary, 2-chloropropane is secondary, 2-chloro-2-methylpropane is tertiary.",
          "SN1 goes through a carbocation, and stability runs tertiary > secondary > primary.",
          "So the order of SN1 reactivity is the order of carbocation stability.",
        ],
        answer: "1-Chloropropane < 2-chloropropane < 2-chloro-2-methylpropane",
      },
      practiceSet: [
        { prompt: "Write the rate law for the SN2 reaction of iodoethane with cyanide ion.", answer: "Rate = k[CH₃CH₂I][CN⁻], second order" },
        { prompt: "Which of CH₃CH₂CH₂I and (CH₃)₃CI reacts faster by SN2?", answer: "CH₃CH₂CH₂I: it is primary and less hindered at the back" },
        { prompt: "State the hybridisation of the carbon bonded to Br in benzyl bromide.", answer: "sp³ (the CH₂ carbon joined to the ring)" },
        { prompt: "Why does allyl chloride react quickly by SN1 although it is a primary halide?", answer: "Its carbocation is stabilised by resonance" },
      ],
      pyqExampleId: "c16b4d5e-8452-4e06-b61e-29ab8bce453b",
      traps: [
        {
          title: "Mechanism answered with the rate law alone",
          body: "\"Explain the mechanism\" wants the steps: for SN1 the slow ionisation and the fast attack, each with its equation; for SN2 the back attack and the transition state. Add the rate law, the stereochemistry and the reactivity order after the steps.",
        },
        {
          title: "SN1 and SN2 orders swapped",
          body: "SN2 is fastest for METHYL and PRIMARY halides (least crowding). SN1 is fastest for TERTIARY halides (most stable carbocation). An increasing order for SN2 therefore starts with the tertiary halide.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcha-optical-terms",
      name: "Optical activity, chirality and enantiomers",
      intuition:
        "Hold a glove up to a mirror: the reflection is a glove for the other hand, and no turning makes the two fit over each other. Some molecules behave the same way. When one carbon carries four different groups, the molecule and its reflection are two separate compounds, and they twist plane polarised light by equal angles but in opposite senses.",
      definition:
        "- **Optical activity:** the property of a compound of rotating the plane of plane polarised light. The angle is measured with a **polarimeter**.\n" +
        "- **Dextrorotatory (d or +):** rotates the plane to the right, clockwise. **Laevorotatory (l or -):** rotates it to the left, anticlockwise.\n" +
        "- **Chirality:** the property of a molecule of being non-superimposable on its mirror image. A chiral molecule is optically active; a molecule superimposable on its mirror image is **achiral**.\n" +
        "- **Asymmetric (chiral) carbon:** a carbon bonded to four different groups. One such carbon makes the molecule chiral.\n" +
        "- **Enantiomers:** stereoisomers related as non-superimposable mirror images. They have the same melting point, boiling point and refractive index, and differ only in the direction in which they rotate plane polarised light.\n" +
        "- **Racemic mixture:** equal amounts of the two enantiomers; its rotation is zero. Turning one enantiomer into a racemic mixture is **racemisation**.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          { cells: ["Chiral", "Not superimposable on its mirror image", "2-Bromopentane, CH₃CHBrCH₂CH₂CH₃"] },
          { cells: ["Achiral", "Superimposable on its mirror image", "3-Bromopentane, CH₃CH₂CHBrCH₂CH₃"] },
          {
            cells: ["Enantiomers", "A pair of non-superimposable mirror images", "(+) and (-) 2-bromopentane"],
            pyqExampleId: "842a9e6c-c36f-4071-bdaa-0ebc77af62bd",
            noteAmber: "Board 2026 asked this word as a fill in the blank.",
          },
          { cells: ["Racemic mixture", "Equal amounts of both enantiomers, zero rotation", "(±) 2-bromopentane"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is 2-iodobutane chiral? Is 2-iodo-2-methylpropane chiral? Give the reason for each.",
        steps: [
          "In CH₃CHICH₂CH₃, carbon 2 carries H, I, CH₃ and C₂H₅: four different groups, so it is an asymmetric carbon.",
          "In (CH₃)₃CI the carbon holding I carries three identical CH₃ groups, so no carbon has four different groups.",
        ],
        answer: "2-Iodobutane is chiral; 2-iodo-2-methylpropane is achiral",
      },
      practiceSet: [
        { prompt: "Name the instrument used to measure the angle of optical rotation.", answer: "A polarimeter" },
        { prompt: "What is the optical rotation of a racemic mixture?", answer: "Zero: the rotations of the two enantiomers cancel" },
        { prompt: "In which property do a pair of enantiomers differ?", answer: "Only in the direction of rotation of plane polarised light" },
      ],
      pyqExampleId: "82cd9108-5d03-453f-93ce-5bc41f99ba7e",
      traps: [
        {
          title: "Chirality defined as having a carbon",
          body: "Chirality is NON-SUPERIMPOSABILITY on the mirror image. A carbon with four different groups is a common cause of it, not the definition. Write the definition first, then the asymmetric carbon as an example.",
        },
        {
          title: "Enantiomers given different boiling points",
          body: "Enantiomers have the SAME melting point, boiling point and refractive index. They differ only in the direction they rotate plane polarised light.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcha-na-mg",
      name: "With metals: Wurtz, Fittig, Wurtz-Fittig and Grignard reagents",
      intuition:
        "Sodium strips the halogen off two molecules and the two carbon groups bond to each other, so the chain doubles. Magnesium does something different: it slips in between carbon and halogen and gives a reagent with a carbon-metal bond. Both need dry ether, because water destroys sodium and destroys a Grignard reagent.",
      definition:
        "- **Wurtz reaction:** an alkyl halide with sodium in dry ether gives an alkane with double the number of carbon atoms.\n" +
        "- **Fittig reaction:** an aryl halide alone with sodium in dry ether joins two aryl groups: chlorobenzene gives biphenyl (diphenyl), C₆H₅-C₆H₅.\n" +
        "- **Wurtz-Fittig reaction:** mix one alkyl halide with one aryl halide, add sodium in dry ether, and the alkyl group lands on the ring (bromobenzene with bromoethane gives ethylbenzene).\n" +
        "- **Grignard reagent, RMgX:** a haloalkane with magnesium in dry ether. The C-Mg bond is covalent but highly polar, and the Mg-X bond is essentially ionic. Examples: methylmagnesium bromide CH₃MgBr, ethylmagnesium iodide CH₃CH₂MgI.\n" +
        "- A Grignard reagent reacts with any source of a proton, even water, alcohols or amines, to give a hydrocarbon: \\(\\text{RMgX} + \\text{H}_2\\text{O} \\rightarrow \\text{RH} + \\text{Mg(OH)X}\\). So even traces of moisture must be kept away.",
      formula: {
        label: "Wurtz reaction",
        latex: "2\\,\\text{R}{-}\\text{X} + 2\\,\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{R}{-}\\text{R} + 2\\,\\text{NaX}",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl group (an aryl group in the Fittig reaction)" },
          { symbol: "\\(\\text{X}\\)", meaning: "Cl, Br or I" },
        ],
      },
      authoredExample: {
        prompt: "1-Bromopropane is heated with sodium in dry ether. Write the equation, name the reaction and the product.",
        steps: [
          "Sodium joins two propyl groups, so the product has twice the carbons of one halide: 3 + 3 = 6.",
          "\\(2\\,\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} + 2\\,\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{CH}_3(\\text{CH}_2)_4\\text{CH}_3 + 2\\,\\text{NaBr}\\)",
        ],
        answer: "Wurtz reaction; the product is hexane",
      },
      selfCheckExample: {
        prompt: "Write the equation for preparing a Grignard reagent from 2-bromopropane, and the product when that reagent meets water.",
        steps: [
          "\\((\\text{CH}_3)_2\\text{CHBr} + \\text{Mg} \\xrightarrow{\\text{dry ether}} (\\text{CH}_3)_2\\text{CHMgBr}\\)",
          "\\((\\text{CH}_3)_2\\text{CHMgBr} + \\text{H}_2\\text{O} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_3 + \\text{Mg(OH)Br}\\)",
        ],
        answer: "Isopropylmagnesium bromide forms; with water it gives propane",
      },
      practiceSet: [
        { prompt: "Name the alkane formed when 1-chlorobutane is heated with sodium in dry ether.", answer: "Octane, CH₃(CH₂)₆CH₃" },
        { prompt: "Chlorobenzene and chloromethane are heated together with sodium in dry ether. Name the reaction and the product.", answer: "Wurtz-Fittig reaction; toluene, C₆H₅CH₃" },
        { prompt: "Name the product when 4-bromotoluene alone is heated with sodium in dry ether.", answer: "4,4'-Dimethylbiphenyl, by the Fittig reaction" },
        { prompt: "Why is a Grignard reagent made in dry ether?", answer: "Even traces of water turn it into a hydrocarbon" },
      ],
      pyqExampleId: "eadea08f-ab5b-42c4-b94a-4b28daf8ddbf",
      traps: [
        {
          title: "Fittig and Wurtz-Fittig confused",
          body: "Two ARYL halides with sodium is the Fittig reaction (biphenyl). One aryl and one ALKYL halide with sodium is the Wurtz-Fittig reaction (an alkylbenzene). Two alkyl halides is the Wurtz reaction.",
        },
        {
          title: "Unbalanced sodium equations",
          body: "Wurtz and Fittig equations need TWO halide molecules and TWO sodium atoms, giving two NaX. Writing R-X + Na loses the equation mark.",
        },
        {
          title: "Grignard reagent written as R-Mg",
          body: "The reagent keeps the halogen: RMgX, for example CH₃MgBr. Also write 'dry ether' over the arrow when you make it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcha-aryl-slow",
      name: "Why aryl halides resist nucleophilic substitution",
      intuition:
        "In chlorobenzene the chlorine is not just hanging on a carbon: its lone pair spreads into the ring, so the C-Cl bond is partly double and also short. Breaking it is hard, a phenyl cation would get no help from resonance, and a nucleophile rich in electrons is pushed away by the electron cloud of the ring.",
      definition:
        "- **Resonance:** the lone pair on the halogen is delocalised into the ring, so the C-X bond gets partial double bond character and is harder to break.\n" +
        "- **Hybridisation:** the carbon holding X is sp² in a haloarene but sp³ in a haloalkane. The sp² carbon has more s character, is more electronegative and holds the bond pair more tightly, so the C-Cl bond is shorter: 169 pm in a haloarene against 177 pm in a haloalkane.\n" +
        "- **Phenyl cation:** a phenyl cation formed by ionisation is not stabilised by resonance, so the SN1 path is ruled out.\n" +
        "- **Repulsion:** the electron-rich nucleophile is less likely to approach the electron-rich ring.\n" +
        "- **Forcing it:** chlorobenzene gives phenol only on heating with aqueous NaOH at 623 K and 300 atm. A -NO₂ group at the ortho or para position makes the reaction easier; at the meta position it has no effect.",
      table: {
        columns: ["Point", "Chloroalkane", "Chlorobenzene"],
        rows: [
          { cells: ["Carbon holding Cl", "sp³", "sp²"] },
          { cells: ["C-Cl bond length", "177 pm", "169 pm"] },
          { cells: ["Partial double bond from resonance", "No", "Yes"] },
          { cells: ["Cation on losing Cl⁻", "Alkyl carbocation, stable if tertiary", "Phenyl cation, not resonance stabilised"] },
          { cells: ["Replacement of Cl by OH", "Aqueous KOH", "Aqueous NaOH at 623 K and 300 atm"] },
        ],
      },
      selfCheckExample: {
        prompt: "Of 2,4-dinitrochlorobenzene and chlorobenzene, which is replaced more easily by OH⁻? Give the reason.",
        steps: [
          "The -NO₂ groups are electron withdrawing and sit at the ortho and para positions to Cl.",
          "Electron withdrawing groups at ortho and para positions increase the reactivity of a haloarene.",
        ],
        answer: "2,4-Dinitrochlorobenzene, because its ortho and para -NO₂ groups make substitution easier",
      },
      practiceSet: [
        { prompt: "Give the conditions for converting chlorobenzene into phenol with aqueous NaOH.", answer: "623 K and 300 atmospheres" },
        { prompt: "Why is the SN1 path ruled out for chlorobenzene?", answer: "The phenyl cation would not be stabilised by resonance" },
        { prompt: "Does a -NO₂ group at the meta position speed up the substitution of chlorobenzene?", answer: "No: it has no effect at the meta position" },
      ],
      pyqExampleId: "ca25587b-d69c-48d0-93be-88dd4fb62c18",
      traps: [
        {
          title: "One reason for a full question",
          body: "An 'analyse' or 'explain' question on aryl halides wants several reasons, one a line: resonance, sp² carbon with a shorter bond, the unstable phenyl cation and repulsion of the nucleophile. One reason earns part of the marks.",
        },
        {
          title: "Shorter bond called weaker",
          body: "The C-Cl bond in chlorobenzene is SHORTER (169 pm) than in a chloroalkane (177 pm), and a shorter bond is HARDER to break. That is why the aryl halide is less reactive.",
        },
      ],
    },
  ],
};
