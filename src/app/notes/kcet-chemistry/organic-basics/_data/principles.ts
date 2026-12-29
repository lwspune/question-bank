import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_OG_PRINCIPLES_NOTE: SubtopicNote = {
  subtopicName: "Intermediates and Aromaticity",
  title: "Intermediates and Aromaticity",
  oneLineDefinition:
    "What a bond gives when it breaks, and which rings are aromatic.",
  whyItMatters:
    "2 questions, from 2025 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccog-intermediates",
      name: "Bond breaking and intermediates",
      intuition:
        "A shared pair can split evenly or go to one side. Even splitting gives radicals and uneven splitting gives ions.",
      definition:
        "- **Homolytic**: one electron each. Gives **free radicals**. Needs light, heat or peroxide.\n" +
        "- **Heterolytic** (heteropolar): both electrons to one atom. Gives a **carbocation** or a **carbanion**. Needs a polar solvent.\n" +
        "- Stability of carbocations and radicals: tertiary > secondary > primary > methyl.\n" +
        "- Stability of carbanions: the reverse order.\n" +
        "- **Electrophile**: takes a pair (\\(\\mathrm{NO_2^+}\\), \\(\\mathrm{BF_3}\\)). **Nucleophile**: gives a pair (\\(\\mathrm{CN^-}\\), \\(\\mathrm{NH_3}\\)).",
      visualizationSlug: "neet-carbocation-stability",
      formula: {
        label: "Carbocation stability",
        latex: "\\mathrm{3^\\circ>2^\\circ>1^\\circ>CH_3^+}",
      },
      authoredExample: {
        prompt: "The C-Br bond in tert-butyl bromide breaks in water. Which ions form?",
        steps: [
          "Bromine is more electronegative and takes the pair.",
        ],
        answer: "Tertiary butyl carbocation and bromide ion",
      },
      selfCheckExample: {
        prompt: "Which intermediate forms when chlorine reacts with methane in sunlight?",
        steps: [
          "Light splits the chlorine molecule evenly.",
        ],
        answer: "Free radicals",
      },
      practiceSet: [
        { prompt: "Hybridisation of a carbocation carbon?", answer: "\\(sp^2\\)" },
        { prompt: "Is \\(\\mathrm{NH_3}\\) an electrophile or a nucleophile?", answer: "nucleophile" },
        { prompt: "Most stable: primary or tertiary carbocation?", answer: "tertiary" },
        { prompt: "Electrons around the carbon of a carbanion?", answer: "8" },
      ],
      pyqExampleId: "435bb122-26fa-4f53-9dee-c631685ebdad",
      traps: [
        {
          title: "Only one kind of ion",
          body: "\"Cations only\" and \"anions only\" were both offered. Uneven breaking always makes a positive and a negative part.",
        },
        {
          title: "Homo and hetero mixed up",
          body: "Homo means same, so each atom gets the same share. Free radicals belong to homolytic breaking.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccog-aromatic",
      name: "Aromatic, antiaromatic or neither",
      intuition:
        "A ring is extra stable when its pi electrons fill the levels exactly. That happens at 2, 6, 10 and 14 electrons.",
      definition:
        "- Four tests: **cyclic, planar, fully conjugated**, and \\((4n+2)\\) pi electrons.\n" +
        "- \\(4n\\) pi electrons in a planar conjugated ring: **antiaromatic**, unstable.\n" +
        "- One \\(sp^3\\) carbon in the ring: not aromatic.\n" +
        "- Each double bond gives 2. A negative carbon gives 2. A positive carbon gives 0.\n" +
        "- Aromatic: benzene, naphthalene, \\(\\mathrm{C_5H_5^-}\\), \\(\\mathrm{C_7H_7^+}\\), \\(\\mathrm{C_3H_3^+}\\). Antiaromatic: \\(\\mathrm{C_5H_5^+}\\), cyclobutadiene.",
      formula: {
        label: "Huckel's rule",
        latex: "\\pi\\text{ electrons}=4n+2=2,\\,6,\\,10,\\,14\\dots",
      },
      authoredExample: {
        prompt: "Is the cyclopropenyl cation \\(\\mathrm{C_3H_3^+}\\) aromatic?",
        steps: [
          "One double bond gives 2 electrons, the positive carbon gives 0.",
          "\\(2=4(0)+2\\).",
        ],
        answer: "Yes",
      },
      selfCheckExample: {
        prompt: "How many pi electrons has phenanthrene, with three fused rings and 7 double bonds?",
        steps: [
          "\\(7\\times2\\).",
        ],
        answer: "14, aromatic",
      },
      practiceSet: [
        { prompt: "Pi electrons in benzene?", answer: "6" },
        { prompt: "Pi electrons in \\(\\mathrm{C_5H_5^-}\\)?", answer: "6" },
        { prompt: "Is cyclohexene aromatic?", answer: "no" },
        { prompt: "Is cyclobutadiene aromatic or antiaromatic?", answer: "antiaromatic" },
      ],
      pyqExampleId: "91273335-c8e7-4308-a36f-ad4c6343ee59",
      traps: [
        {
          title: "Cation or anion",
          body: "The five-membered ring appeared twice, once with \\(+\\) and once with \\(-\\). With \\(-\\) it has 6 pi electrons, with \\(+\\) only 4.",
        },
        {
          title: "Seven-membered ring",
          body: "It looks unusual, but the tropylium cation has three double bonds and an empty orbital: 6 electrons, aromatic.",
        },
      ],
    },
  ],
};
