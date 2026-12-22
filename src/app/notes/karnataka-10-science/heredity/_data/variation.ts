import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_HE_VARIATION_NOTE: SubtopicNote = {
  subtopicName: "Accumulation of Variation",
  title: "Variation, Natural Selection and Genetic Drift",
  oneLineDefinition:
    "Copying of DNA during reproduction is never perfect, so every generation carries small differences; nature lets the useful differences survive and spread, and in a small population chance alone can also change which differences remain.",
  whyItMatters:
    "1 question: a 2023 written question with grasshoppers of two colours living in a green zone, asking where genetic drift is more likely and why natural selection matters in evolution. It is a thinking question, so answer each part with a reason.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktshe-selection",
      name: "Natural selection and genetic drift",
      intuition:
        "Imagine a class photo taken every year for a hundred years. No two children are exactly alike, and the ones who suit the place best stay on in larger numbers. Slowly the whole photo changes. That slow change is evolution.",
      definition:
        "- **Variation:** offspring are never exact copies. Small changes in DNA copying and in sexual reproduction give each generation new differences.\n" +
        "- Some variations help an organism **survive** in its surroundings; others do not. All of them are passed on only if the organism lives to reproduce.\n" +
        "- **Natural selection:** the surroundings decide which variations survive. Animals hidden from their enemies, or better at finding food, leave more young, so their kind becomes common over many generations.\n" +
        "- **Genetic drift:** a change in a population that comes from **chance**, not from any use of the trait. An accident (a flood, a fire, an animal trampling bushes) can wipe out many members, and the few left decide the next generation. Drift has its biggest effect in **small populations**.\n" +
        "- Both natural selection and genetic drift change the mix of variations in a population, and so both lead to evolution.",
      formula: {
        label: "How a population changes",
        latex: "\\text{variation} \\rightarrow \\text{selection or chance} \\rightarrow \\text{changed population}",
      },
      authoredExample: {
        prompt: "A bush with dark brown bark is home to 300 pale moths and 300 dark moths. Birds spot pale moths on the dark bark easily. What will the moth population look like after many generations, and which process is this?",
        steps: [
          "Pale moths stand out on dark bark, so birds eat more of them.",
          "Dark moths are hidden, so more of them live to lay eggs.",
          "Each generation then has more dark moths than the last.",
        ],
        answer: "Most moths will be dark. This is natural selection: the surroundings favour the hidden colour.",
      },
      selfCheckExample: {
        prompt: "A small group of 20 rats lives on an island. A storm drowns 15 of them, all by bad luck. The 5 that are left are mostly black. Why are most rats on the island black a few years later?",
        steps: [
          "The storm did not pick the rats by colour: it was chance.",
          "Only the survivors could breed, and most of them were black.",
        ],
        answer: "Genetic drift: a chance accident in a small population changed the mix of colours.",
      },
      practiceSet: [
        { prompt: "Name the process in which a chance accident changes a small population.", answer: "Genetic drift" },
        { prompt: "Why do offspring show variation even in the same family?", answer: "DNA copying is not perfect, and sexual reproduction mixes the DNA of two parents" },
        { prompt: "In which kind of population does genetic drift have a bigger effect: a large one or a small one?", answer: "A small one" },
      ],
      traps: [
        {
          title: "Drift and selection treated as one",
          body: "Natural selection favours a useful trait, such as a colour that hides an animal. Genetic drift is change by chance, with no use behind it. A reason that mixes the two loses the mark.",
        },
        {
          title: "Answer without a reason",
          body: "A situation question asks \"Why?\". Name the process and then give the cause in one line: who survives, and what helped or what accident happened.",
        },
      ],
    },
  ],
};
