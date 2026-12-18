import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_RP_VARIATION_NOTE: SubtopicNote = {
  subtopicName: "Reproduction and Variation",
  title: "Reproduction and Variation",
  oneLineDefinition:
    "Reproduction copies the parent's DNA, but never perfectly; the small differences (variations) let some individuals survive a change in their surroundings and are the raw material of evolution.",
  whyItMatters:
    "1 question: an essay on the importance of variation in reproduction (2025). Learn why copying is not exact, why sexual reproduction adds more variation, and four reasons variation matters.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsrp-variation",
      name: "Why variation matters",
      intuition:
        "Photocopy a page a thousand times and tiny smudges creep in. DNA copying is the same. Most smudges do nothing, but if the world changes, a smudge that happens to help can decide who survives.",
      definition:
        "- Reproduction makes **copies of DNA**. Copying is never absolutely accurate, so offspring show small **variations**.\n" +
        "- **Sexual reproduction** gives more variation, because DNA from two parents is combined, differently each time.\n" +
        "- Consistent copying keeps a species' body design stable; the small variations let it change slowly.\n" +
        "- **Example:** if the water a population of bacteria lives in suddenly warms up, most may die, but any heat-resistant variants survive and the population goes on.",
      table: {
        columns: ["Importance", "What it means"],
        rows: [
          { cells: ["Survival of the species", "If the surroundings change, individuals with a helpful variation survive, so the species does not die out"] },
          { cells: ["Adaptation", "Useful variations help organisms suit their surroundings better"] },
          { cells: ["Basis of evolution", "Variations add up over generations; nature selects the useful ones, giving new species"] },
          { cells: ["Use to humans", "Better crop and animal varieties are bred by selecting variations"] },
        ],
      },
      practiceSet: [
        { prompt: "Why do offspring show variation even in asexual reproduction?", answer: "DNA copying is never absolutely accurate" },
        { prompt: "Why does sexual reproduction give more variation?", answer: "DNA from two parents combines, differently each time" },
        { prompt: "How does variation help a species survive?", answer: "If conditions change, some individuals have a variation that lets them survive" },
      ],
      pyqExampleId: "304cbcb1-573d-468e-aa93-e6c070cd0d0f",
      traps: [
        {
          title: "Variation only in sexual reproduction",
          body: "Asexual offspring also vary a little, because DNA copying is not perfect. Sexual reproduction just adds MORE variation.",
        },
        {
          title: "An essay with no example",
          body: "Give a concrete case, such as heat-resistant bacteria surviving when water warms. Marks go to reasons backed by an example.",
        },
      ],
    },
  ],
};
