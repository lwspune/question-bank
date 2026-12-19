import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AM_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Amines",
  title: "Preparing Amines: Hoffmann Bromamide Degradation",
  oneLineDefinition:
    "An amide heated with Br₂ and KOH (or NaOH) gives a primary amine with one carbon fewer (Hoffmann bromamide degradation); amines also come from reducing nitro compounds, nitriles and amides.",
  whyItMatters:
    "2 questions: one from 2023 and one from 2026. The 2023 MCQ asks what acetamide gives with Br₂/KOH, and 2026 asks the reaction that makes methylamine. Both are Hoffmann bromamide.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcam-hofmann",
      name: "Hoffmann bromamide and other methods",
      intuition:
        "In the Hoffmann reaction the C=O carbon of the amide leaves as carbonate, so the amine that is left has one carbon less. It is the one method here that shortens the chain.",
      definition:
        "- **Hoffmann bromamide degradation:** \\(\\text{RCONH}_2 + \\text{Br}_2 + 4\\text{KOH} \\rightarrow \\text{RNH}_2 + \\text{K}_2\\text{CO}_3 + 2\\text{KBr} + 2\\text{H}_2\\text{O}\\). One carbon fewer; gives only primary amines.\n" +
        "- Acetamide → methylamine; benzamide → aniline.\n" +
        "- **Reduction of nitro compounds:** nitrobenzene with Sn/HCl or Fe/HCl gives aniline.\n" +
        "- **Reduction of nitriles:** RCN with LiAlH₄ or H₂/Ni gives RCH₂NH₂ (one carbon MORE than the alkyl halide used to make the nitrile).\n" +
        "- **Gabriel phthalimide synthesis:** pure primary aliphatic amines; not for aryl amines.",
      table: {
        columns: ["Start", "Reagent", "Amine formed"],
        rows: [
          { cells: ["CH₃CONH₂", "Br₂ + KOH", "CH₃NH₂ (one C fewer)"] },
          { cells: ["C₆H₅NO₂", "Sn + HCl", "C₆H₅NH₂"] },
          { cells: ["CH₃CN", "LiAlH₄", "CH₃CH₂NH₂"] },
          { cells: ["CH₃CONH₂", "LiAlH₄", "CH₃CH₂NH₂ (same C)"] },
        ],
      },
      practiceSet: [
        { prompt: "What does propanamide give with Br₂ and KOH?", answer: "Ethylamine" },
        { prompt: "Which amide gives aniline in the Hoffmann reaction?", answer: "Benzamide" },
        { prompt: "What does nitrobenzene give with Sn and HCl?", answer: "Aniline" },
      ],
      pyqExampleId: "9bf73464-8e5e-45e2-967a-19e9040317c9",
      traps: [
        {
          title: "Keeping the carbon count in Hoffmann",
          body: "Hoffmann bromamide REMOVES one carbon: acetamide (2 C) gives methylamine (1 C). Reducing acetamide with LiAlH₄ keeps both carbons and gives ethylamine.",
        },
        {
          title: "Mixing up the named reactions",
          body: "Wurtz joins alkyl halides, Friedel-Crafts alkylates benzene, Kolbe makes salicylic acid. Only Hoffmann bromamide makes an amine.",
        },
      ],
    },
  ],
};
