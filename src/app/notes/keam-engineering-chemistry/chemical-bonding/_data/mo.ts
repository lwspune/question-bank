import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CB_MO_NOTE: SubtopicNote = {
  subtopicName: "Molecular Orbitals and Hydrogen Bonding",
  title: "Molecular Orbitals and Hydrogen Bonding",
  oneLineDefinition:
    "Bond order and magnetism from molecular orbitals, and hydrogen bonds between and inside molecules.",
  whyItMatters:
    "6 questions: 1 from KEAM Pharmacy and 5 from KEAM Engineering (4 of them from 2024). Four of the five are about oxygen or carbon molecules.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keccb-orbital",
      name: "Molecular orbital theory",
      intuition:
        "Electrons fill orbitals that belong to the whole molecule. This explains why oxygen is attracted by a magnet, which a Lewis structure cannot do.",
      definition:
        "- Bond order \\(=\\dfrac{N_b-N_a}{2}\\).\n" +
        "- Up to \\(\\mathrm{N_2}\\) the order is \\(\\sigma2s,\\sigma^*2s,\\pi2p,\\sigma2p_z,\\pi^*2p,\\sigma^*2p_z\\). In \\(\\mathrm{O_2}\\) and \\(\\mathrm{F_2}\\) \\(\\sigma2p_z\\) lies below \\(\\pi2p\\).\n" +
        "- \\(\\mathrm{O_2}\\): order 2, two unpaired electrons in \\(\\pi^*2p\\), **paramagnetic**.\n" +
        "- \\(\\mathrm{N_2}\\): order 3, \\(\\mathrm{F_2}\\): order 1, \\(\\mathrm{H_2}\\): order 1, all diamagnetic.\n" +
        "- \\(\\mathrm{C_2}\\): order 2, diamagnetic, and both bonds are \\(\\pi\\).\n" +
        "- \\(\\mathrm{B_2}\\): order 1, paramagnetic.",
      visualizationSlug: "jee-mo-diagram",
      formula: {
        label: "Bond order",
        latex: "\\text{B.O.}=\\dfrac{N_b-N_a}{2}",
      },
      authoredExample: {
        prompt: "Find the bond order of \\(\\mathrm{N_2^+}\\).",
        steps: [
          "\\(\\mathrm{N_2}\\) has 8 bonding and 2 antibonding valence electrons.",
          "One bonding electron is removed: \\(\\dfrac{7-2}{2}\\).",
        ],
        answer: "2.5",
      },
      selfCheckExample: {
        prompt: "Find the bond order of \\(\\mathrm{O_2^+}\\).",
        steps: [
          "8 bonding and 3 antibonding valence electrons.",
        ],
        answer: "2.5",
      },
      practiceSet: [
        { prompt: "Bond order of \\(\\mathrm{F_2}\\)?", answer: "1" },
        { prompt: "Unpaired electrons in \\(\\mathrm{O_2}\\)?", answer: "2" },
        { prompt: "Bond order of \\(\\mathrm{He_2}\\)?", answer: "0" },
        { prompt: "Is \\(\\mathrm{N_2}\\) paramagnetic?", answer: "no" },
      ],
      pyqExampleId: "270bb691-d0fd-49ac-b656-d0dfa4464060",
      traps: [
        {
          title: "Oxygen by its Lewis structure",
          body: "The Lewis structure of oxygen pairs all electrons and suggests that it is diamagnetic. The molecular orbital result is the right one.",
        },
        {
          title: "Double bond with no sigma",
          body: "In \\(\\mathrm{C_2}\\) the four outer electrons are all in \\(\\pi2p\\) orbitals. \\(\\mathrm{O_2}\\) also has order 2, but with one \\(\\sigma\\) and one \\(\\pi\\) bond.",
        },
        {
          title: "More than two in one orbital",
          body: "\\(\\sigma\\) holds 2 and the \\(\\pi\\) pair holds 4. Options with \\(\\sigma^3\\) or \\(\\pi^5\\) can be crossed out at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keccb-hbond",
      name: "Hydrogen bonding",
      intuition:
        "Hydrogen joined to F, O or N is so positive that it attracts a lone pair on another atom. Where that atom sits decides the type.",
      definition:
        "- **Intermolecular**: between molecules, as in \\(\\mathrm{H_2O}\\), \\(\\mathrm{HF}\\), \\(\\mathrm{NH_3}\\) and p-nitrophenol. It raises the boiling point.\n" +
        "- **Intramolecular**: inside one molecule, as in o-nitrophenol and salicylaldehyde. It lowers the boiling point compared with the para isomer.\n" +
        "- For the second type the two groups must be neighbours.",
      visualizationSlug: "hyd-water-hydrogen-bonding",
      formula: {
        label: "Condition",
        latex: "X-H\\cdots Y,\\quad X,Y=F,O,N",
      },
      authoredExample: {
        prompt: "Which boils at the lower temperature: o-nitrophenol or p-nitrophenol?",
        steps: [
          "The ortho form makes its hydrogen bond inside the molecule.",
          "Its molecules hold each other less, so it is volatile in steam.",
        ],
        answer: "o-nitrophenol",
      },
      selfCheckExample: {
        prompt: "Why does \\(\\mathrm{H_2O}\\) boil far above \\(\\mathrm{H_2S}\\)?",
        steps: [
          "Oxygen forms strong hydrogen bonds between molecules, sulphur does not.",
        ],
        answer: "Intermolecular hydrogen bonding",
      },
      practiceSet: [
        { prompt: "Type of hydrogen bond in ammonia?", answer: "intermolecular" },
        { prompt: "Type in salicylaldehyde?", answer: "intramolecular" },
        { prompt: "Atoms that form hydrogen bonds?", answer: "F, O, N" },
        { prompt: "Steam volatile: ortho or para nitrophenol?", answer: "ortho" },
      ],
      pyqExampleId: "1d248d6b-8883-411a-844d-aa7295da5869",
      traps: [
        {
          title: "o-Cresol",
          body: "Its methyl group has no lone pair, so there is no bond inside the molecule. Ortho alone is not enough.",
        },
        {
          title: "HF is strongest but not internal",
          body: "Hydrogen fluoride has strong hydrogen bonds between molecules. Read \"intra\" or \"inter\" carefully.",
        },
      ],
    },
  ],
};
