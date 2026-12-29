import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_HA_CLASSES_NOTE: SubtopicNote = {
  subtopicName: "Classes, Bond and Preparation",
  title: "Classes, Bond and Preparation",
  oneLineDefinition:
    "Kinds of halide, the strength of the C-X bond, and how aryl halides are made and react.",
  whyItMatters:
    "5 questions, all of them EASY.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccha-class",
      name: "Classification and the C-X bond",
      intuition:
        "The class depends on the carbon that carries the halogen, not on what else is in the molecule.",
      definition:
        "- **Alkyl**: \\(sp^3\\) carbon in a chain. **Allylic**: \\(sp^3\\) carbon next to C=C. **Benzylic**: \\(sp^3\\) carbon next to a benzene ring.\n" +
        "- **Vinylic**: \\(sp^2\\) carbon of C=C. **Aryl**: \\(sp^2\\) carbon of the ring.\n" +
        "- In aryl and vinyl halides the lone pair of X is in **resonance**, so the bond is **shorter and stronger**.\n" +
        "- C-Cl: 177 pm in \\(\\mathrm{CH_3Cl}\\), 169 pm in \\(\\mathrm{C_6H_5Cl}\\).\n" +
        "- Bond length: C-F < C-Cl < C-Br < C-I. Reactivity goes the same way: R-I is the most reactive.",
      formula: {
        label: "C-Cl bond",
        latex: "\\mathrm{CH_3Cl\\ (sp^3,\\ 177\\,pm)\\quad C_6H_5Cl\\ (sp^2,\\ 169\\,pm)}",
      },
      authoredExample: {
        prompt: "Classify \\(\\mathrm{CH_2=CH-CH_2-Cl}\\) and \\(\\mathrm{CH_2=CH-Cl}\\).",
        steps: [
          "First: Cl on an sp³ carbon next to C=C.",
          "Second: Cl on the C=C carbon itself.",
        ],
        answer: "Allylic and vinylic",
      },
      selfCheckExample: {
        prompt: "Which halide is hardest to replace: benzyl chloride, chlorobenzene or ethyl chloride?",
        steps: [
          "Resonance strengthens the bond in the aryl halide.",
        ],
        answer: "Chlorobenzene",
      },
      practiceSet: [
        { prompt: "Hybridisation of the C-X carbon in an aryl halide?", answer: "\\(sp^2\\)" },
        { prompt: "Longest: C-F, C-Cl or C-I?", answer: "C-I" },
        { prompt: "Class of \\(\\mathrm{C_6H_5CH_2Br}\\)?", answer: "benzylic" },
        { prompt: "More reactive: R-I or R-Cl?", answer: "R-I" },
      ],
      pyqExampleId: "b62199b7-a6bc-4d3e-b440-33eda9569b63",
      traps: [
        {
          title: "Aryl because of the ring",
          body: "The compound has a benzene ring, but Cl sits on the carbon outside it. That makes it benzylic.",
        },
        {
          title: "Alkyl is not wrong, but not best",
          body: "The carbon is \\(sp^3\\), so alkyl looks fine. The more exact class is the one wanted.",
        },
        {
          title: "Turned round",
          body: "The question describes the bond in methyl chloride **compared to** chlorobenzene. It is longer and weaker. \"Shorter and stronger\" describes chlorobenzene.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccha-arenes",
      name: "Haloarenes and DDT",
      intuition:
        "An aryl halide does not lose its halogen easily. Its ring, however, still takes electrophiles, at the ortho and para positions.",
      definition:
        "- **Make \\(\\mathrm{C_6H_5Cl}\\)**: benzene + \\(\\mathrm{Cl_2}\\) with \\(\\mathrm{FeCl_3}\\), or aniline to diazonium salt, then \\(\\mathrm{Cu_2Cl_2}\\) (**Sandmeyer**) or Cu powder (**Gattermann**).\n" +
        "- **Not from phenol**: its C-O bond has partial double bond character.\n" +
        "- Ring reactions are **electrophilic substitution**. Halogen is ortho-para directing but slows the ring down.\n" +
        "- **Dow process**: NaOH, 623 K, 300 atm gives phenol. \\(\\mathrm{NO_2}\\) at ortho or para makes it easier.\n" +
        "- **DDT**: first chlorinated organic insecticide (1939, Paul Muller). Made from chloral and chlorobenzene. Not broken down in nature.",
      visualizationSlug: "cet-directing-effects",
      formula: {
        label: "Sandmeyer",
        latex: "\\mathrm{C_6H_5N_2^+Cl^-\\ \\xrightarrow{Cu_2Cl_2/HCl}\\ C_6H_5Cl+N_2}",
      },
      authoredExample: {
        prompt: "Chlorobenzene is nitrated. Name the two main products.",
        steps: [
          "Cl directs to ortho and para.",
        ],
        answer: "1-chloro-2-nitrobenzene and 1-chloro-4-nitrobenzene",
      },
      selfCheckExample: {
        prompt: "Which reacts more easily with NaOH: chlorobenzene or 2,4,6-trinitrochlorobenzene?",
        steps: [
          "Three nitro groups pull electrons from the ring.",
        ],
        answer: "2,4,6-trinitrochlorobenzene, with warm water alone",
      },
      practiceSet: [
        { prompt: "Lewis acid for bromination of benzene?", answer: "\\(\\mathrm{FeBr_3}\\) or \\(\\mathrm{AlBr_3}\\)" },
        { prompt: "Main product: ortho or para?", answer: "para" },
        { prompt: "Uses of DDT: kills which insects first?", answer: "mosquitoes and lice" },
        { prompt: "Reagent of the Sandmeyer reaction?", answer: "copper(I) chloride and HCl" },
      ],
      pyqExampleId: "a495973d-32c1-4df1-b6ed-c771d4031ebf",
      traps: [
        {
          title: "Bromine in place of chlorine",
          body: "Bromine does not push chlorine out. It takes the place of a hydrogen, and chlorine stays.",
        },
        {
          title: "Nucleophilic by habit",
          body: "Most reactions of halides are nucleophilic. A Lewis acid with a halogen means an electrophile and attack by the ring.",
        },
        {
          title: "Gammaxene",
          body: "BHC, or gammaxene, is an insecticide too, but it came after DDT.",
        },
      ],
    },
  ],
};
