import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_AM_BASIC_NOTE: SubtopicNote = {
  subtopicName: "Basic Strength of Amines",
  title: "Basic Strength of Amines",
  oneLineDefinition:
    "Order of basic strength in water for alkyl amines and for amines with a benzene ring.",
  whyItMatters:
    "10 questions: 2 from KEAM Pharmacy and 8 from KEAM Engineering (6 of them MODERATE, one third of the chapter).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecam-alkyl",
      name: "Alkyl amines in water",
      intuition:
        "Alkyl groups push electrons to nitrogen. But water must also reach the ion to steady it, and three groups block the way.",
      definition:
        "- **Methyl** in water: \\(\\mathrm{(CH_3)_2NH}>\\mathrm{CH_3NH_2}>\\mathrm{(CH_3)_3N}>\\mathrm{NH_3}\\).\n" +
        "- **Ethyl** in water: \\(\\mathrm{(C_2H_5)_2NH}>\\mathrm{(C_2H_5)_3N}>\\mathrm{C_2H_5NH_2}>\\mathrm{NH_3}\\).\n" +
        "- In the gas phase: \\(3^\\circ>2^\\circ>1^\\circ>\\) ammonia.\n" +
        "- \\(pK_b\\): diethylamine 3.00, triethylamine 3.25, dimethylamine 3.27, ethanamine 3.29, methanamine 3.38, trimethylamine 4.22, ammonia 4.75.\n" +
        "- Small \\(pK_b\\) means strong base.",
      visualizationSlug: "neet-amine-basicity",
      formula: {
        label: "Methyl amines in water",
        latex: "2^\\circ>1^\\circ>3^\\circ>NH_3",
      },
      authoredExample: {
        prompt: "Which is the stronger base in water: triethylamine or ethanamine?",
        steps: [
          "For ethyl groups the order is 2, 3, 1.",
        ],
        answer: "Triethylamine",
      },
      selfCheckExample: {
        prompt: "Arrange ammonia, methanamine and trimethylamine in the gas phase, strongest first.",
        steps: [
          "Only the push of the alkyl groups counts.",
        ],
        answer: "Trimethylamine, methanamine, ammonia",
      },
      practiceSet: [
        { prompt: "Strongest of the three methylamines in water?", answer: "dimethylamine" },
        { prompt: "Stronger base: pKb 3 or pKb 5?", answer: "pKb 3" },
        { prompt: "Weaker than all alkyl amines: which simple compound?", answer: "ammonia" },
        { prompt: "Strongest in the gas phase: primary, secondary or tertiary?", answer: "tertiary" },
      ],
      pyqExampleId: "f06ea80c-ea80-4359-94dc-8ed02dd506e2",
      traps: [
        {
          title: "Water or gas",
          body: "The order with trimethylamine first is right only in the gas phase. Look for the word \"aqueous\".",
        },
        {
          title: "Methyl and ethyl differ",
          body: "The last two change places: 2, 1, 3 for methyl and 2, 3, 1 for ethyl.",
        },
        {
          title: "Lowest pKb",
          body: "Lowest \\(pK_b\\) is the strongest base and highest is the weakest. Both questions have been asked.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecam-aryl",
      name: "Amines with a benzene ring",
      intuition:
        "In aniline the lone pair of nitrogen moves into the ring. It is less free to take a proton.",
      definition:
        "- \\(pK_b\\): benzylamine 4.70, N,N-dimethylaniline 8.92, N-methylaniline 9.30, aniline 9.38.\n" +
        "- Order: alkyl amines \\(>\\) benzylamine \\(>\\) N,N-dimethylaniline \\(>\\) N-methylaniline \\(>\\) aniline.\n" +
        "- Benzylamine has \\(\\mathrm{CH_2}\\) between ring and nitrogen, so its lone pair is free.\n" +
        "- On the ring: \\(\\mathrm{-CH_3}\\) and \\(\\mathrm{-OCH_3}\\) in para raise the strength, \\(\\mathrm{-NO_2}\\) lowers it.",
      visualizationSlug: "jee-amine-basicity",
      formula: {
        label: "Three groups of bases",
        latex: "\\text{alkyl}>NH_3>\\text{aryl}",
      },
      authoredExample: {
        prompt: "Arrange aniline, p-nitroaniline and p-toluidine in increasing basic strength.",
        steps: [
          "Nitro pulls, methyl pushes.",
        ],
        answer: "p-Nitroaniline < aniline < p-toluidine",
      },
      selfCheckExample: {
        prompt: "Which has the larger \\(pK_b\\): ethanamine or aniline?",
        steps: [
          "The weaker base has the larger value.",
        ],
        answer: "Aniline",
      },
      practiceSet: [
        { prompt: "Is diphenylamine weaker than aniline?", answer: "yes" },
        { prompt: "Stronger: benzylamine or aniline?", answer: "benzylamine" },
        { prompt: "Weakest: aniline or N-methylaniline?", answer: "aniline" },
        { prompt: "Stronger: ammonia or aniline?", answer: "ammonia" },
      ],
      pyqExampleId: "70696659-e2e4-4085-8326-a9faa3a184ae",
      traps: [
        {
          title: "Benzyl is not phenyl",
          body: "Phenylmethanamine contains a ring but behaves like an alkyl amine. It comes first in a list of anilines.",
        },
        {
          title: "Order of the methyl anilines",
          body: "Two methyl groups are above one here: N,N-dimethylaniline is stronger than N-methylaniline. The exchanged order is printed.",
        },
      ],
    },
  ],
};
