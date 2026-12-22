import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AP_NOMENCLATURE_NOTE: SubtopicNote = {
  subtopicName: "Nomenclature",
  title: "Common Names and IUPAC Names of Alcohols: n, iso, sec and tert",
  oneLineDefinition:
    "A common name is the alkyl group's name plus the word alcohol (isopropyl alcohol); the IUPAC name takes the longest chain carrying the OH, numbers it from the end nearer the OH and ends in -ol (propan-2-ol).",
  whyItMatters:
    "2 questions: a one-mark very short answer in 2023 asked the IUPAC name of isobutyl alcohol, and a 2025 Section B question asked the structural formulas of isopropyl alcohol and sec-butyl alcohol. The 2020 long answers also opened with the structures of tert-butyl and isobutyl alcohol.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcap-alkyl-prefixes",
      name: "Turning a common name into a structure and an IUPAC name",
      intuition:
        "The prefix in a common name tells you where the OH sits. n means a straight chain with OH at the end; iso means the chain ends in a (CH₃)₂CH- fork; sec means OH on an inner carbon of a straight chain; tert means OH on a carbon that holds three carbon groups. Draw that, then name the drawing.",
      definition:
        "- **n-alkyl alcohol:** straight chain, OH on the end carbon. n-Butyl alcohol is CH₃CH₂CH₂CH₂OH, butan-1-ol.\n" +
        "- **iso-alkyl alcohol:** the far end of the chain is (CH₃)₂CH-. Isobutyl alcohol is (CH₃)₂CHCH₂OH, 2-methylpropan-1-ol.\n" +
        "- **sec-alkyl alcohol:** OH on a carbon joined to two carbons of a straight chain.\n" +
        "- **tert-alkyl alcohol:** OH on a carbon joined to three carbons. tert-Butyl alcohol is (CH₃)₃COH, 2-methylpropan-2-ol.\n" +
        "- **IUPAC steps:** pick the longest chain that contains the OH carbon; number it so the OH carbon gets the lowest number; name the branches with their numbers; end with -an-n-ol.\n" +
        "- **Structural formula:** give every carbon four bonds; a condensed formula such as CH₃CH(OH)CH₃ is accepted.",
      authoredExample: {
        prompt: "Write the structural formula and the IUPAC name of (a) n-butyl alcohol and (b) tert-butyl alcohol.",
        steps: [
          "(a) n means a straight chain of four carbons with OH at the end: \\(\\text{CH}_3\\text{-CH}_2\\text{-CH}_2\\text{-CH}_2\\text{-OH}\\).",
          "(a) Number from the OH end: the OH is on carbon 1, so the name is butan-1-ol.",
          "(b) tert means the OH carbon carries three methyl groups: \\((\\text{CH}_3)_3\\text{C-OH}\\).",
          "(b) The longest chain through the OH carbon has three carbons with OH on carbon 2 and a methyl on carbon 2: 2-methylpropan-2-ol.",
        ],
        answer: "(a) CH₃CH₂CH₂CH₂OH, butan-1-ol; (b) (CH₃)₃COH, 2-methylpropan-2-ol",
      },
      selfCheckExample: {
        prompt: "Give the IUPAC name of CH₃CH₂CH(CH₃)CH₂OH.",
        steps: [
          "The longest chain through the OH carbon has four carbons: CH₂OH, CH, CH₂, CH₃.",
          "Number from the CH₂OH end: the OH is on carbon 1 and the methyl branch on carbon 2.",
        ],
        answer: "2-Methylbutan-1-ol",
      },
      practiceSet: [
        { prompt: "Give the common name of propan-1-ol.", answer: "n-Propyl alcohol" },
        { prompt: "Write the structural formula of 3-methylbutan-2-ol.", answer: "\\(\\text{CH}_3\\text{-CH(OH)-CH(CH}_3\\text{)-CH}_3\\)" },
        { prompt: "Give the IUPAC name of CH₃OH, and its common name.", answer: "Methanol; methyl alcohol" },
        { prompt: "Give the IUPAC name of (CH₃)₃CCH₂OH.", answer: "2,2-Dimethylpropan-1-ol" },
      ],
      pyqExampleId: "58f01c70-b13b-4c0f-9723-f9e078843ae8",
      traps: [
        {
          title: "Isobutyl and tert-butyl alcohol swapped",
          body: "Isobutyl alcohol, (CH₃)₂CHCH₂OH, is 2-methylpropan-1-ol with OH on the end carbon. tert-Butyl alcohol, (CH₃)₃COH, is 2-methylpropan-2-ol. The same carbons, a different OH carbon.",
        },
        {
          title: "Numbering from the branch end",
          body: "The OH carbon gets the lowest number, not the methyl branch. (CH₃)₂CHCH₂OH is 2-methylpropan-1-ol, never 2-methylpropan-3-ol.",
        },
        {
          title: "A chain that skips the OH carbon",
          body: "The parent chain must pass through the carbon that carries the OH, even when a longer chain exists elsewhere in the molecule.",
        },
      ],
    },
  ],
};
