import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_OG_EFFECTS_NOTE: SubtopicNote = {
  subtopicName: "Electronic Effects and Carbocations",
  title: "Electronic Effects and Carbocations",
  oneLineDefinition:
    "Groups that push or pull electrons, and which carbocation is more stable.",
  whyItMatters:
    "6 questions: 2 from KEAM Pharmacy and 4 from KEAM Engineering (all EASY). Learn two short lists of groups.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecog-push",
      name: "Electron-donating and withdrawing groups",
      intuition:
        "A group can push electrons towards the rest of the molecule or pull them away. This changes acidity, basicity and where a reagent attacks.",
      definition:
        "- **Donating**: \\(\\mathrm{-CH_3}\\) (+I), \\(\\mathrm{-OH}\\), \\(\\mathrm{-OCH_3}\\), \\(\\mathrm{-NH_2}\\) (+R).\n" +
        "- **Withdrawing**: \\(\\mathrm{-NO_2}\\), \\(\\mathrm{-CN}\\), \\(\\mathrm{-CHO}\\), \\(\\mathrm{-COOH}\\), \\(\\mathrm{-COOR}\\), \\(\\mathrm{-SO_3H}\\).\n" +
        "- Halogens pull by \\(-I\\) (F strongest) and push weakly by \\(+R\\).\n" +
        "- The inductive effect is permanent and fades with distance.\n" +
        "- Hyperconjugation and resonance are permanent.\n" +
        "- The electromeric effect is temporary, but when it opposes the inductive effect it wins.",
      formula: {
        label: "Inductive pull",
        latex: "-NO_2>-CN>-F>-Cl>-Br>-I",
      },
      authoredExample: {
        prompt: "Sort \\(\\mathrm{-NH_2}\\), \\(\\mathrm{-CHO}\\) and \\(\\mathrm{-C_2H_5}\\) into donating and withdrawing.",
        steps: [
          "N has a lone pair to give. Alkyl groups push. The C=O of an aldehyde pulls.",
        ],
        answer: "Donating: \\(\\mathrm{-NH_2}\\) and \\(\\mathrm{-C_2H_5}\\). Withdrawing: \\(\\mathrm{-CHO}\\)",
      },
      selfCheckExample: {
        prompt: "Which is the stronger acid: \\(\\mathrm{FCH_2COOH}\\) or \\(\\mathrm{ClCH_2COOH}\\)?",
        steps: [
          "F pulls more strongly.",
        ],
        answer: "\\(\\mathrm{FCH_2COOH}\\)",
      },
      practiceSet: [
        { prompt: "Is the electromeric effect permanent?", answer: "no" },
        { prompt: "Nitro group: donating or withdrawing?", answer: "withdrawing" },
        { prompt: "Effect that fades along the chain?", answer: "inductive" },
        { prompt: "Alkyl groups: +I or −I?", answer: "+I" },
      ],
      pyqExampleId: "d66c3d80-8efe-45c8-80e9-97bfb64f483c",
      traps: [
        {
          title: "Oxygen pulls, but the group gives",
          body: "Oxygen is electronegative, yet \\(\\mathrm{-OCH_3}\\) donates its lone pair by resonance. It is counted as donating.",
        },
        {
          title: "Two effects against each other",
          body: "The electromeric effect is stronger than the inductive effect. The statement with the reverse is the false one.",
        },
        {
          title: "Phenoxy group",
          body: "\\(\\mathrm{-OC_6H_5}\\) also gives electrons by resonance. When a methyl group stands in the same list, methyl is the answer KEAM takes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecog-cation",
      name: "Stability of carbocations",
      intuition:
        "A positive carbon is helped by neighbours that push electrons to it. More alkyl groups mean more help.",
      definition:
        "- \\(3^\\circ>2^\\circ>1^\\circ>\\) methyl.\n" +
        "- Allyl and benzyl are stabilised by resonance.\n" +
        "- Count the \\(\\alpha\\)-hydrogens: more of them give more hyperconjugation.\n" +
        "- The degree is that of the carbon with the charge, not of the most branched carbon.\n" +
        "- Free radicals follow the same order. Carbanions follow the opposite.",
      visualizationSlug: "neet-carbocation-stability",
      formula: {
        label: "Order",
        latex: "3^\\circ>2^\\circ>1^\\circ>CH_3^+",
      },
      authoredExample: {
        prompt: "Which is more stable: \\(\\mathrm{CH_3CH_2^+}\\) or \\(\\mathrm{(CH_3)_2CH^+}\\)?",
        steps: [
          "3 \\(\\alpha\\)-hydrogens against 6.",
        ],
        answer: "\\(\\mathrm{(CH_3)_2CH^+}\\)",
      },
      selfCheckExample: {
        prompt: "How many \\(\\alpha\\)-hydrogens has the tert-butyl cation?",
        steps: [
          "Three methyl groups.",
        ],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Degree of the propyl cation with the charge on C1?", answer: "primary" },
        { prompt: "More stable: benzyl or ethyl cation?", answer: "benzyl" },
        { prompt: "Least stable of methyl and isopropyl cation?", answer: "methyl" },
        { prompt: "Hybridisation of the positive carbon?", answer: "\\(sp^2\\)" },
      ],
      pyqExampleId: "835ae62a-2841-45ec-aba3-f57063334d32",
      traps: [
        {
          title: "A branch next door",
          body: "If the charge is on a \\(\\mathrm{CH_2}\\) group, the cation is primary, even when the next carbon is branched.",
        },
        {
          title: "Order of the labels",
          body: "Arrange the ions first and only then turn them into (i), (ii), (iii). All five options use the same labels.",
        },
      ],
    },
  ],
};
