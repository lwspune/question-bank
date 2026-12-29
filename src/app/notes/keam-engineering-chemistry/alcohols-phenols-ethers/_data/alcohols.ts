import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_AL_ALCOHOLS_NOTE: SubtopicNote = {
  subtopicName: "Alcohols: Names, Preparation and Boiling Points",
  title: "Alcohols: Names, Preparation and Boiling Points",
  oneLineDefinition:
    "Classes and names of alcohols and ethers, two ways to make alcohols, and hydrogen bonding.",
  whyItMatters:
    "19 questions: 8 from KEAM Pharmacy and 11 from KEAM Engineering (5 from 2025). Hydrogen bonding is asked four times.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecal-class",
      name: "Classification and names",
      intuition:
        "The carbon that carries the OH group decides the class. The ring or double bond next to it decides the special names.",
      definition:
        "- Primary \\(\\mathrm{-CH_2OH}\\), secondary \\(\\mathrm{R_2CHOH}\\), tertiary \\(\\mathrm{R_3COH}\\).\n" +
        "- **Allylic**: OH on the \\(sp^3\\) carbon next to C=C. **Benzylic**: next to a ring. **Vinylic**: on the C=C itself.\n" +
        "- Ethylene glycol: two primary OH. Glycerol: two primary and one secondary.\n" +
        "- Ethers are named as alkoxy compounds: \\(\\mathrm{C_6H_5OCH_3}\\) is methoxybenzene (anisole).\n" +
        "- The chain is chosen to carry the OH groups and numbered to give them the lowest numbers.\n" +
        "- \\(\\mathrm{C_6H_5OC_2H_5}\\) is ethoxybenzene (phenetole).\n" +
        "- In methanol the O-H bond is 96 pm long and the C-O bond 142 pm.",
      formula: {
        label: "Three classes",
        latex: "RCH_2OH\\ (1^\\circ),\\quad R_2CHOH\\ (2^\\circ),\\quad R_3COH\\ (3^\\circ)",
      },
      authoredExample: {
        prompt: "Name \\(\\mathrm{CH_3-CH(OH)-CH_2-CH_2OH}\\).",
        steps: [
          "Four carbons with OH on 1 and 3.",
        ],
        answer: "Butane-1,3-diol",
      },
      selfCheckExample: {
        prompt: "Is 2-phenylethanol, \\(\\mathrm{C_6H_5CH_2CH_2OH}\\), benzylic?",
        steps: [
          "OH is on the second carbon from the ring.",
        ],
        answer: "No, it is an ordinary primary alcohol",
      },
      practiceSet: [
        { prompt: "Class of propan-2-ol?", answer: "secondary" },
        { prompt: "Class of tert-butyl alcohol?", answer: "tertiary" },
        { prompt: "IUPAC name of anisole?", answer: "methoxybenzene" },
        { prompt: "Class of the OH in cyclohexanol?", answer: "secondary" },
      ],
      pyqExampleId: "e72753b7-1b31-4d10-8a85-67052e4951ab",
      traps: [
        {
          title: "1-Phenyl is not primary",
          body: "In 1-phenylethanol the 1 is only a position. The OH carbon has a ring and a methyl group on it, so the alcohol is secondary.",
        },
        {
          title: "Allylic or vinylic",
          body: "\\(\\mathrm{CH_2=CH-OH}\\) is vinylic. Allylic needs one \\(sp^3\\) carbon between the double bond and the oxygen.",
        },
        {
          title: "Numbering from the wrong end",
          body: "One KEAM list has no correct name: the right one is 5-ethylheptane-2,4-diol. The OH groups must get the lower pair of numbers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecal-prepare",
      name: "Preparation of alcohols",
      intuition:
        "Water can be added to an alkene in two directions, and a carbonyl group can take up hydrogen. The starting compound fixes the class of the alcohol.",
      definition:
        "- Acid with water: Markovnikov. Propene gives propan-2-ol.\n" +
        "- **Hydroboration** with \\(\\mathrm{B_2H_6}\\), then \\(\\mathrm{H_2O_2/OH^-}\\): the other way. Propene gives propan-1-ol.\n" +
        "- \\(\\mathrm{NaBH_4}\\) or \\(\\mathrm{LiAlH_4}\\): aldehyde to primary, ketone to secondary alcohol. Never tertiary.\n" +
        "- **Grignard**: methanal gives primary, other aldehydes secondary, ketones tertiary.\n" +
        "- \\(\\mathrm{LiAlH_4}\\) also reduces acids and esters to primary alcohols.",
      formula: {
        label: "Grignard with a ketone",
        latex: "R_2CO+R'MgX\\rightarrow R_2R'C{-}OH",
      },
      authoredExample: {
        prompt: "Which carbonyl compound and which Grignard reagent give 2-methylpropan-2-ol?",
        steps: [
          "It is a tertiary alcohol with three methyl groups.",
        ],
        answer: "Propanone and \\(\\mathrm{CH_3MgBr}\\)",
      },
      selfCheckExample: {
        prompt: "Name the alcohol from but-1-ene by hydroboration-oxidation.",
        steps: [
          "OH goes to the end carbon.",
        ],
        answer: "Butan-1-ol",
      },
      practiceSet: [
        { prompt: "Butanone reduced gives?", answer: "butan-2-ol" },
        { prompt: "Methanal with ethyl Grignard gives?", answer: "propan-1-ol" },
        { prompt: "Propene with water and acid gives?", answer: "propan-2-ol" },
        { prompt: "Ethanal reduced gives?", answer: "ethanol" },
      ],
      pyqExampleId: "927bae26-3383-4d2d-9232-75ce64eb9264",
      traps: [
        {
          title: "Tertiary by reduction",
          body: "A tertiary alcohol has no H on its OH carbon, so it cannot come from adding hydrogen to a C=O.",
        },
        {
          title: "2-Methylpropan-1-ol is primary",
          body: "The branch is on the next carbon. This alcohol can be made from an aldehyde.",
        },
        {
          title: "Water in which direction",
          body: "Hydroboration puts OH on the carbon with more hydrogens. The Markovnikov product is printed next to it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecal-boil",
      name: "Boiling points and hydrogen bonding",
      intuition:
        "An OH group links molecules by hydrogen bonds. Extra heat is needed to pull them apart.",
      definition:
        "- At similar mass: alcohol \\(>\\) aldehyde or ketone \\(>\\) haloalkane or ether \\(>\\) alkane (roughly).\n" +
        "- Ethers have no O-H, so their molecules do not hydrogen bond to each other. They can with water.\n" +
        "- Values in K: butan-1-ol 390, 1-chlorobutane 350, ethoxyethane 307.6, pentane 309.1.\n" +
        "- Longer chain: higher. More branching: lower. More OH groups: higher.\n" +
        "- In o-nitrophenol the hydrogen bond is inside one molecule (intramolecular). In p-nitrophenol it joins two molecules.",
      formula: {
        label: "Condition",
        latex: "O{-}H\\cdots O\\ \\text{needs H on oxygen}",
      },
      authoredExample: {
        prompt: "Arrange pentane, butan-1-ol and butanal in increasing boiling point.",
        steps: [
          "Alkane: weak forces. Aldehyde: dipoles. Alcohol: hydrogen bonds.",
        ],
        answer: "Pentane < butanal < butan-1-ol",
      },
      selfCheckExample: {
        prompt: "Which boils higher: ethylene glycol or propan-1-ol?",
        steps: [
          "Two OH groups form more hydrogen bonds.",
        ],
        answer: "Ethylene glycol",
      },
      practiceSet: [
        { prompt: "Higher: butan-1-ol or 2-methylpropan-2-ol?", answer: "butan-1-ol" },
        { prompt: "Force between ether molecules: hydrogen bonds?", answer: "no" },
        { prompt: "Is ethanol soluble in water?", answer: "yes, in all proportions" },
        { prompt: "Higher: ethanol or butan-1-ol?", answer: "butan-1-ol" },
      ],
      pyqExampleId: "83bf331b-c078-482c-975c-74153445f801",
      traps: [
        {
          title: "Close values",
          body: "For compounds that boil within a few kelvin of each other the exact number is needed. Fix the alcohol and the chloride first, and only two options remain.",
        },
        {
          title: "Oxygen is not enough",
          body: "An ether contains oxygen, but without H on it there is no hydrogen bond between its own molecules.",
        },
      ],
    },
  ],
};
