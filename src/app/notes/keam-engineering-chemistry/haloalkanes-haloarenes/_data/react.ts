import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_HA_REACT_NOTE: SubtopicNote = {
  subtopicName: "Substitution and Elimination",
  title: "Substitution and Elimination",
  oneLineDefinition:
    "SN1 and SN2, ambident nucleophiles, elimination, and reactions on the ring.",
  whyItMatters:
    "17 questions: 5 from KEAM Pharmacy and 12 from KEAM Engineering (3 of them MODERATE). Crowding against stability decides.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecha-sn",
      name: "SN1 and SN2 reactions",
      intuition:
        "In one step the nucleophile must reach the carbon from behind, so space matters. In two steps a carbocation forms first, so its stability matters.",
      definition:
        "- **SN2**: one step, inversion. Methyl \\(>1^\\circ>2^\\circ>3^\\circ\\).\n" +
        "- **SN1**: two steps, racemic mixture, flat \\(sp^2\\) carbocation. \\(3^\\circ>2^\\circ>1^\\circ\\).\n" +
        "- Allylic and benzylic halides are fast in both.\n" +
        "- Leaving group: \\(\\mathrm{I^-}>\\mathrm{Br^-}>\\mathrm{Cl^-}>\\mathrm{F^-}\\).\n" +
        "- Polar protic solvents help SN1, strong nucleophiles help SN2.",
      visualizationSlug: "cet-sn1-vs-sn2",
      formula: {
        label: "Rates",
        latex: "S_N2=k[RX][Nu],\\qquad S_N1=k[RX]",
      },
      authoredExample: {
        prompt: "Which reacts faster by SN2 with NaOH: 1-iodobutane or 1-chlorobutane?",
        steps: [
          "Both are primary. Iodide leaves more easily.",
        ],
        answer: "1-iodobutane",
      },
      selfCheckExample: {
        prompt: "Arrange 2-chlorobutane, 1-chlorobutane and 2-chloro-2-methylpropane for SN1, fastest first.",
        steps: [
          "Tertiary, then secondary, then primary.",
        ],
        answer: "2-chloro-2-methylpropane, 2-chlorobutane, 1-chlorobutane",
      },
      practiceSet: [
        { prompt: "Inversion belongs to which reaction?", answer: "SN2" },
        { prompt: "Hybridisation of a carbocation?", answer: "\\(sp^2\\)" },
        { prompt: "SN1 depends on the nucleophile concentration?", answer: "no" },
        { prompt: "Best leaving halide?", answer: "iodide" },
      ],
      pyqExampleId: "07143273-f2b1-42b2-b91d-cf8bae9e913e",
      traps: [
        {
          title: "Two opposite orders",
          body: "The order for SN1 is the SN2 order turned round. The reversed order can be an option, so read the subscript.",
        },
        {
          title: "Phenyl groups on the carbon",
          body: "A single phenyl speeds up SN2, but two groups on the carbon crowd it. Count the groups, then compare their size.",
        },
        {
          title: "Name by the carbon, not by the chain",
          body: "2-bromo-2-methyl compounds are tertiary. The length of the chain is of little importance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecha-ambident",
      name: "Ambident nucleophiles",
      intuition:
        "Some nucleophiles have two atoms that can attack. The metal ion decides which one is free.",
      definition:
        "- \\(\\mathrm{CN^-}\\): KCN gives **nitriles** \\(\\mathrm{RCN}\\), AgCN gives **isocyanides** \\(\\mathrm{RNC}\\).\n" +
        "- \\(\\mathrm{NO_2^-}\\): \\(\\mathrm{KNO_2}\\) gives alkyl **nitrites** \\(\\mathrm{RONO}\\), \\(\\mathrm{AgNO_2}\\) gives **nitroalkanes** \\(\\mathrm{RNO_2}\\).\n" +
        "- KCN and \\(\\mathrm{KNO_2}\\) are ionic. In the silver salts the bond to silver is covalent, so nitrogen attacks.\n" +
        "- \\(\\mathrm{OH^-}\\), \\(\\mathrm{I^-}\\) and \\(\\mathrm{CH_3O^-}\\) attack through one atom only.",
      formula: {
        label: "Silver salts attack by nitrogen",
        latex: "RX+AgNO_2\\rightarrow R{-}NO_2+AgX",
      },
      authoredExample: {
        prompt: "Which product forms from bromoethane and KCN, and which with AgCN?",
        steps: [
          "Carbon attacks from the ionic salt, nitrogen from the silver salt.",
        ],
        answer: "Propanenitrile and ethyl isocyanide",
      },
      selfCheckExample: {
        prompt: "Ethyl iodide is treated with \\(\\mathrm{KNO_2}\\). Name the product.",
        steps: [
          "Oxygen attacks.",
        ],
        answer: "Ethyl nitrite",
      },
      practiceSet: [
        { prompt: "Is thiocyanate ambident?", answer: "yes" },
        { prompt: "Is ammonia ambident?", answer: "no" },
        { prompt: "Reagent for an isocyanide from RX?", answer: "AgCN" },
        { prompt: "Carbons in the nitrile from 1-bromopropane?", answer: "4" },
      ],
      pyqExampleId: "ddf3b3cf-7cf1-4d86-8199-f6bedb8de1fb",
      traps: [
        {
          title: "Peroxide first",
          body: "With peroxide HBr adds so that Br goes to the end carbon. Forgetting it leads to 2-nitropropane, which is printed.",
        },
        {
          title: "Two oxygen atoms",
          body: "Acetate has two oxygens, but they are the same kind of atom. It is not counted as ambident.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecha-elimination",
      name: "Elimination",
      intuition:
        "A strong base in alcohol takes a hydrogen from the next carbon. The halide then loses HX and becomes an alkene.",
      definition:
        "- Alcoholic KOH, heat: elimination. Aqueous KOH: substitution.\n" +
        "- **Zaitsev**: the more substituted alkene is the main product.\n" +
        "- Rate: \\(3^\\circ>2^\\circ>1^\\circ\\).\n" +
        "- A tertiary halide with a strong base gives mainly the alkene.",
      visualizationSlug: "cet-saytzeff-elimination",
      formula: {
        label: "Beta-elimination",
        latex: "R{-}CH_2{-}CH_2X\\xrightarrow{\\text{alc. KOH}}R{-}CH{=}CH_2+HX",
      },
      authoredExample: {
        prompt: "Name the main alkene from 2-bromobutane and alcoholic KOH.",
        steps: [
          "H can leave from C1 or C3. C3 gives the more substituted alkene.",
        ],
        answer: "But-2-ene",
      },
      selfCheckExample: {
        prompt: "How many alkenes can form from 2-bromo-2-methylbutane?",
        steps: [
          "H from a methyl group or from the \\(\\mathrm{CH_2}\\) group.",
        ],
        answer: "2; 2-methylbut-2-ene is the main one",
      },
      practiceSet: [
        { prompt: "Reagent for elimination?", answer: "alcoholic KOH" },
        { prompt: "Main product of 1-bromobutane with it?", answer: "but-1-ene" },
        { prompt: "Fastest elimination: primary or tertiary?", answer: "tertiary" },
        { prompt: "Can methyl bromide eliminate?", answer: "no" },
      ],
      pyqExampleId: "0393b72c-bf1c-46c6-a52e-4a9381a023aa",
      traps: [
        {
          title: "Alcoholic or aqueous",
          body: "One word changes the product from an alkene to an alcohol.",
        },
        {
          title: "Pent-1-ene is minor",
          body: "From 2-bromopentane the main product is pent-2-ene. The statement with pent-1-ene is the false one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecha-arene",
      name: "Reactions of haloarenes",
      intuition:
        "In chlorobenzene the C-Cl bond has some double bond character. So the halogen hardly leaves, unless another group pulls electrons away.",
      definition:
        "- **Nucleophilic** substitution is hard: 623 K and 300 atm with NaOH.\n" +
        "- \\(\\mathrm{-NO_2}\\) in **ortho** or **para** makes it much easier, meta has little effect. More nitro groups: easier.\n" +
        "- **Electrophilic** substitution: goes to ortho and para, more slowly than in benzene.\n" +
        "- Chlorination: \\(\\mathrm{Cl_2}\\) with \\(\\mathrm{FeCl_3}\\). Nitration: conc. \\(\\mathrm{HNO_3}\\) and \\(\\mathrm{H_2SO_4}\\).",
      formula: {
        label: "Ease of losing chlorine",
        latex: "2,4,6\\text{-trinitro}>2,4\\text{-dinitro}>4\\text{-nitro}>\\text{chlorobenzene}",
      },
      authoredExample: {
        prompt: "What forms when 2,4,6-trinitrochlorobenzene is warmed with water?",
        steps: [
          "Three nitro groups make the chlorine leave easily.",
        ],
        answer: "2,4,6-trinitrophenol, picric acid",
      },
      selfCheckExample: {
        prompt: "Which electrophile attacks in the nitration of chlorobenzene?",
        steps: [
          "It forms from the two acids.",
        ],
        answer: "\\(\\mathrm{NO_2^+}\\)",
      },
      practiceSet: [
        { prompt: "Directing effect of chlorine?", answer: "ortho and para" },
        { prompt: "Activating or deactivating: chlorine on a ring?", answer: "deactivating" },
        { prompt: "Nitro group in meta: big help?", answer: "no" },
        { prompt: "Hybridisation of the ring carbon with Cl?", answer: "\\(sp^2\\)" },
      ],
      pyqExampleId: "7433caf8-7f48-4018-9bf3-01c270264a46",
      traps: [
        {
          title: "Two halogens, one ring",
          body: "In the reaction with \\(\\mathrm{Cl_2}\\) and \\(\\mathrm{FeCl_3}\\) a ring hydrogen is replaced, not the chlorine. That is electrophilic substitution.",
        },
        {
          title: "Meta nitro",
          body: "The negative charge reaches only the ortho and para positions. A nitro group in meta cannot take it.",
        },
      ],
    },
  ],
};
