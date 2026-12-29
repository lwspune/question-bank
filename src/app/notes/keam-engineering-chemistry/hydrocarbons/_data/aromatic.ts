import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_HC_AROMATIC_NOTE: SubtopicNote = {
  subtopicName: "Aromatic Hydrocarbons",
  title: "Aromatic Hydrocarbons",
  oneLineDefinition:
    "The rule for an aromatic ring, and ring systems that cause cancer.",
  whyItMatters:
    "5 questions: 3 from KEAM Pharmacy and 2 from KEAM Engineering (both from 2026). Count the pi electrons.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kechc-huckel",
      name: "Aromaticity",
      intuition:
        "A flat ring with the right number of moving electrons is unusually stable. That number follows a simple rule.",
      definition:
        "- **Aromatic**: ring, planar, fully conjugated, and \\(4n+2\\) \\(\\pi\\) electrons: 2, 6, 10, 14.\n" +
        "- \\(4n\\) \\(\\pi\\) electrons in a planar conjugated ring: antiaromatic.\n" +
        "- An \\(sp^3\\) carbon in the ring breaks the conjugation: not aromatic.\n" +
        "- A positive carbon adds 0 electrons, a negative carbon adds 2.\n" +
        "- Aromatic ions: \\(\\mathrm{C_3H_3^+}\\) (2), \\(\\mathrm{C_5H_5^-}\\) (6), \\(\\mathrm{C_7H_7^+}\\) (6).",
      formula: {
        label: "Huckel's rule",
        latex: "\\pi\\ \\text{electrons}=4n+2",
      },
      authoredExample: {
        prompt: "Is the cyclopentadienyl anion \\(\\mathrm{C_5H_5^-}\\) aromatic?",
        steps: [
          "Two double bonds give 4, the negative carbon gives 2: 6 in all.",
        ],
        answer: "Yes",
      },
      selfCheckExample: {
        prompt: "Is cyclobutadiene aromatic?",
        steps: [
          "4 \\(\\pi\\) electrons is \\(4n\\) with \\(n=1\\).",
        ],
        answer: "No, it is antiaromatic",
      },
      practiceSet: [
        { prompt: "\\(\\pi\\) electrons in naphthalene?", answer: "10" },
        { prompt: "\\(\\pi\\) electrons in \\(\\mathrm{C_3H_3^+}\\)?", answer: "2" },
        { prompt: "Is cyclohexene aromatic?", answer: "no" },
        { prompt: "Value of \\(n\\) for benzene?", answer: "1" },
      ],
      pyqExampleId: "fb606818-cf96-4f67-a71e-60ed51adcef9",
      traps: [
        {
          title: "Cation or anion",
          body: "The five-membered ring is aromatic as an anion, the seven-membered ring as a cation. Exchanging the charges gives 4 or 8 electrons.",
        },
        {
          title: "Eight electrons",
          body: "Cyclooctatetraene has alternate double bonds, but 8 electrons and a bent ring. It is not aromatic.",
        },
        {
          title: "One \\(sp^3\\) carbon",
          body: "Cyclopentadiene itself is not aromatic. Check every ring carbon before counting.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kechc-toxic",
      name: "Carcinogenic hydrocarbons and benzene reactions",
      intuition:
        "Compounds with more than two benzene rings joined side by side can damage DNA. They form when tobacco, coal or petrol burns badly.",
      definition:
        "- Carcinogenic: 1,2-benzanthracene, 1,2-benzpyrene, 3-methylcholanthrene, 1,2,5,6-dibenzanthracene.\n" +
        "- Benzene gives **substitution**, not addition: nitration, halogenation, sulphonation, Friel-Crafts.\n" +
        "- Ortho and para directing: \\(\\mathrm{-OH}\\), \\(\\mathrm{-NH_2}\\), \\(\\mathrm{-OCH_3}\\), \\(\\mathrm{-CH_3}\\), halogens.\n" +
        "- Meta directing: \\(\\mathrm{-NO_2}\\), \\(\\mathrm{-CN}\\), \\(\\mathrm{-CHO}\\), \\(\\mathrm{-COOH}\\), \\(\\mathrm{-SO_3H}\\).\n" +
        "- Halogens are the exception: they deactivate the ring but direct to ortho and para.",
      visualizationSlug: "cet-directing-effects",
      formula: {
        label: "Nitration",
        latex: "C_6H_6+HNO_3\\xrightarrow{H_2SO_4}C_6H_5NO_2+H_2O",
      },
      authoredExample: {
        prompt: "Where does the second group go when nitrobenzene is brominated?",
        steps: [
          "The nitro group pulls electrons out of the ring, mostly from ortho and para.",
        ],
        answer: "Meta",
      },
      selfCheckExample: {
        prompt: "Which product is mainly expected from the bromination of toluene with \\(\\mathrm{FeBr_3}\\)?",
        steps: [
          "The methyl group directs to ortho and para.",
        ],
        answer: "o- and p-bromotoluene",
      },
      practiceSet: [
        { prompt: "Attacking species in nitration?", answer: "\\(\\mathrm{NO_2^+}\\)" },
        { prompt: "Is cyclohexane carcinogenic by this rule?", answer: "no" },
        { prompt: "Direction of the hydroxyl group?", answer: "ortho and para" },
        { prompt: "Catalyst in Friel-Crafts alkylation?", answer: "anhydrous \\(\\mathrm{AlCl_3}\\)" },
      ],
      pyqExampleId: "2f68585f-b05e-4b34-a2fc-60cf08dcf91a",
      traps: [
        {
          title: "Single rings and chains",
          body: "Pentyne and cyclohexane in the list have no joined benzene rings. Two of the five names can be crossed out at once.",
        },
        {
          title: "Halogens",
          body: "Halogens slow down the reaction but still direct to ortho and para.",
        },
      ],
    },
  ],
};
