import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_AM_BASICITY_NOTE: SubtopicNote = {
  subtopicName: "Amines: Structure, Preparation and Basicity",
  title: "Amines: Structure, Preparation and Basicity",
  oneLineDefinition:
    "The shape and classes of amines, how they are made (Gabriel's synthesis above all), and how the groups on nitrogen decide which amine is the stronger base.",
  whyItMatters:
    "This page has 6 of the chapter's 14 questions, two of them MODERATE. One asks the shape of trimethylamine, two ask what Gabriel's synthesis makes, and three rank basic strength: ethylamines against aniline, aniline against its relatives, and the strongest base in water.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcam-structure",
      name: "Structure and classes of amines",
      intuition:
        "An amine is ammonia with one or more hydrogens replaced by carbon groups. Its nitrogen keeps ammonia's shape: three bonds and a lone pair spread out roughly like a tetrahedron, so the atoms themselves form a low pyramid with nitrogen at the top. The class depends on how many carbon groups sit on the nitrogen.",
      definition:
        "- **Primary (1°)**: one carbon group on N, R-NH₂. **Secondary (2°)**: two, R₂NH. **Tertiary (3°)**: three, R₃N.\n" +
        "- Unlike alcohols, the class counts groups on the NITROGEN, not on the carbon: (CH₃)₃C-NH₂ is a primary amine.\n" +
        "- Nitrogen is sp³ hybridised: three σ bonds and one lone pair in four sp³ orbitals. The lone pair squeezes the bonds a little, so the C-N-C angle is about 108° and the molecule is **pyramidal**.\n" +
        "- **Aryl amines** have N on a benzene ring (aniline, C₆H₅NH₂); **benzylamine**, C₆H₅CH₂NH₂, has a CH₂ between them and behaves as an aliphatic amine.\n" +
        "- Amines are named as alkanamines: CH₃CH₂NH₂ is ethanamine, (CH₃)₂NH is N-methylmethanamine.",
      table: {
        columns: ["Amine", "Class"],
        rows: [
          { cells: ["CH₃CH₂NH₂ (ethanamine)", "Primary"] },
          { cells: ["(CH₃)₂NH (N-methylmethanamine)", "Secondary"] },
          { cells: ["C₆H₅N(CH₃)₂ (N,N-dimethylaniline)", "Tertiary, aryl"] },
          { cells: ["(CH₃)₃C-NH₂ (2-methylpropan-2-amine)", "Primary"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the hybridisation of nitrogen in ethanamine, and roughly what is the H-N-H angle?",
        steps: ["Three bonds and one lone pair: four electron groups, sp³; the lone pair closes the angle slightly below 109.5°."],
        answer: "sp³, a little under the tetrahedral angle",
      },
      practiceSet: [
        { prompt: "Is (CH₃)₃C-NH₂ a primary, secondary or tertiary amine?", answer: "Primary" },
        { prompt: "How many lone pairs does the nitrogen of an amine carry?", answer: "One" },
        { prompt: "Is benzylamine an aryl or an aliphatic amine?", answer: "Aliphatic" },
      ],
      pyqExampleId: "6aaa8e23-9359-46ef-902f-235a3e9aab5d",
      traps: [
        {
          title: "Count groups on N, not on C",
          body: "tert-Butylamine has a tertiary carbon but only one group on nitrogen, so it is a primary amine. Alcohols are classed the other way.",
        },
        {
          title: "Electron geometry is not molecular shape",
          body: "The four electron groups point to the corners of a tetrahedron, but only three are atoms. The shape named by the atoms is a pyramid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcam-preparation",
      name: "Making amines",
      intuition:
        "Most routes to an amine either reduce a nitrogen compound (a nitro group, a nitrile, an amide) or put a carbon group onto nitrogen. Putting carbon groups onto ammonia is hard to stop after one, so you get a mixture. Gabriel's trick is to use a nitrogen that has room for only one group.",
      definition:
        "- **Reduction of nitro compounds**: Sn or Fe with HCl, or H₂ with Ni or Pd. Nitrobenzene gives aniline.\n" +
        "- **Ammonolysis of alkyl halides**: NH₃ with R-X gives a mixture of 1°, 2° and 3° amines and the quaternary salt.\n" +
        "- **Reduction of nitriles** (LiAlH₄ or H₂/Ni) gives a primary amine with one carbon more than the halide used to make the nitrile; **reduction of amides** with LiAlH₄ gives an amine with the same carbons.\n" +
        "- **Gabriel phthalimide synthesis**: phthalimide with KOH gives potassium phthalimide; this is alkylated by R-X, and hydrolysis (or hydrazine) frees R-NH₂. The nitrogen takes only one alkyl group, so the product is a pure primary amine. It cannot make aryl amines, because aryl halides do not substitute.\n" +
        "- **Hoffmann bromamide degradation**: an amide with Br₂ and NaOH gives a primary amine with ONE CARBON FEWER.",
      table: {
        columns: ["Method", "Product"],
        rows: [
          { cells: ["C₆H₅NO₂ + Sn/HCl", "Aniline"] },
          { cells: ["R-X + NH₃", "Mixture of amines"] },
          { cells: ["R-CN + LiAlH₄", "R-CH₂NH₂"] },
          { cells: ["R-CONH₂ + Br₂ + NaOH", "R-NH₂ (one carbon fewer)"] },
          { cells: ["Potassium phthalimide + R-X, then hydrolysis", "R-NH₂"] },
        ],
      },
      selfCheckExample: {
        prompt: "Propanamide is treated with Br₂ and NaOH. Which amine forms?",
        steps: ["Hoffmann bromamide degradation removes the carbonyl carbon."],
        answer: "Ethanamine, CH₃CH₂NH₂",
      },
      practiceSet: [
        { prompt: "Which reagent pair reduces nitrobenzene to aniline?", answer: "Sn or Fe with HCl" },
        { prompt: "Why can Gabriel's synthesis not make aniline?", answer: "Aryl halides do not undergo nucleophilic substitution" },
        { prompt: "What does ethanenitrile give with LiAlH₄?", answer: "Ethanamine" },
      ],
      pyqExampleId: "630413a2-c5cf-4070-91bf-04b746589445",
      traps: [
        {
          title: "Hoffmann loses a carbon, nitrile reduction keeps them all",
          body: "Hoffmann's amide degradation gives an amine one carbon shorter than the amide. Reducing a nitrile keeps every carbon, the CN carbon becoming CH₂NH₂.",
        },
        {
          title: "Ammonolysis does not stop at one",
          body: "The amine formed is itself a nucleophile and reacts again with the alkyl halide, so a mixture forms unless ammonia is in large excess.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcam-basicity",
      name: "Basic strength of amines",
      intuition:
        "An amine is a base because its nitrogen lone pair can take an H⁺. Anything that makes the lone pair more available makes a stronger base: alkyl groups push electrons onto N. Anything that pulls the lone pair away weakens it: a benzene ring spreads it into the ring, and an electron-withdrawing group drains it. In water, how well the ammonium ion is surrounded by water also counts.",
      definition:
        "- A stronger base has a larger Kb and a SMALLER pKb.\n" +
        "- **Aliphatic amines are stronger bases than ammonia** (alkyl groups push electrons onto N).\n" +
        "- **Aryl amines are much weaker** than ammonia: in aniline the lone pair is delocalised into the ring.\n" +
        "- Groups that withdraw electrons (–NO₂, –CN, a carbonyl) weaken an amine; electron-releasing groups on N or on the ring strengthen it.\n" +
        "- **In the gas phase** the order is 3° > 2° > 1° (pure inductive effect).\n" +
        "- **In water** three effects mix: the inductive push, hydrogen bonding of the ion with water (best for 1°), and crowding (worst for 3°). Methylamines: 2° > 1° > 3° > NH₃. Ethylamines: 2° > 3° > 1° > NH₃.",
      table: {
        columns: ["Base", "pKb in water"],
        rows: [
          { cells: ["(C₂H₅)₂NH", "3.00"] },
          { cells: ["(C₂H₅)₃N", "3.25"] },
          { cells: ["(CH₃)₂NH", "3.27"] },
          { cells: ["C₂H₅NH₂", "3.29"] },
          { cells: ["CH₃NH₂", "3.38"] },
          { cells: ["(CH₃)₃N", "4.22"] },
          { cells: ["NH₃", "4.75"] },
          { cells: ["C₆H₅NH₂", "9.38"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is the weaker base: 4-nitroaniline or 4-methylaniline?",
        steps: [
          "A para nitro group pulls the lone pair further into the ring.",
          "A para methyl group pushes electrons back towards nitrogen.",
        ],
        answer: "4-Nitroaniline",
      },
      practiceSet: [
        { prompt: "Is ammonia or methylamine the stronger base?", answer: "Methylamine" },
        { prompt: "Does a stronger base have a higher or lower pKb?", answer: "Lower" },
        { prompt: "Which methylamine is the weakest base in water?", answer: "Trimethylamine" },
      ],
      pyqExampleId: "9f202112-1667-4518-88cc-06bd9dd7dd40",
      traps: [
        {
          title: "Tertiary is not the strongest in water",
          body: "Three alkyl groups push the most electrons, but the crowded tertiary ammonium ion is poorly hydrated. In water the secondary amine is strongest in both the methyl and the ethyl series.",
        },
        {
          title: "Every aliphatic amine beats ammonia",
          body: "Even trimethylamine, the weakest of the methylamines in water, is a stronger base than ammonia. Only aryl amines and amines carrying electron-withdrawing groups fall below it.",
        },
        {
          title: "Benzylamine is not an aryl amine",
          body: "Its nitrogen sits on a CH₂, not on the ring, so its lone pair is not delocalised and it is about as basic as an aliphatic amine.",
        },
      ],
    },
  ],
};
