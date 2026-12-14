import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OE_DARWINISM_NOTE: SubtopicNote = {
  subtopicName: "Darwinism",
  title: "Darwinism: Natural Selection and Its Drawbacks",
  oneLineDefinition:
    "Darwin's theory of the origin of species by natural selection: its five points, the influences on Darwin, and the drawbacks that later work exposed.",
  whyItMatters:
    "One question, from the 2025 board paper: four drawbacks of Darwinism. Learn the five steps of the theory and at least four drawbacks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscboe-darwinism",
      name: "Darwin's theory and its drawbacks",
      intuition:
        "More are born than can survive; they differ; the ones whose differences suit the place live and breed; over time the small differences pile up into a new species. What Darwin could not explain was where the differences came from.",
      definition:
        "Darwin travelled the world from **1831 to 1836** and published **On the Origin of Species by Means of Natural Selection** in **1859**. He was influenced by **C. Lyell** (geologist), by **Malthus** on population, and by breeders' **artificial selection**.\n\n" +
        "**Main points:**\n" +
        "- **Overproduction:** species produce more offspring than can survive (a salmon lays about 28 lakh eggs a season).\n" +
        "- **Struggle for existence:** for food, space, mates and escape from enemies.\n" +
        "- **Variations:** members of a species differ.\n" +
        "- **Natural selection:** those with favourable variations survive and breed (**survival of the fittest**, H. Spencer).\n" +
        "- **Origin of new species:** favourable variations accumulate over generations.\n\n" +
        "**Drawbacks:**\n" +
        "- He took minute fluctuating variations as the main factor, though these are not heritable.\n" +
        "- He did not separate **somatic from germinal** variations.\n" +
        "- He explained the **survival** of the fittest but not the **arrival** of the fittest.\n" +
        "- He could not explain the cause and inheritance of variations, vestigial organs or extinction.\n" +
        "- Intermediate forms were often missing; neutral flowers and **sterility of hybrids** were unexplained.",
      table: {
        columns: ["Step", "Meaning"],
        rows: [
          { cells: ["Overproduction", "More offspring than can survive"] },
          { cells: ["Struggle for existence", "Competition for limited resources"] },
          { cells: ["Variation", "Individuals differ"] },
          { cells: ["Natural selection", "The fittest survive and breed"] },
          { cells: ["Speciation", "Useful variations accumulate into a new species"] },
        ],
      },
      pyqExampleId: "5eb4f269-371f-4e6f-81db-54857c7eeaf5",
      selfCheckExample: {
        prompt: "Darwin explained why the fittest survive. What could he not explain about them?",
        steps: ["Selection acts on variations that already exist.", "Darwin did not know how new variations arise or are inherited."],
        answer: "The arrival of the fittest: the origin and inheritance of variations.",
      },
      practiceSet: [
        { prompt: "Who coined the phrase survival of the fittest?", answer: "Herbert Spencer" },
        { prompt: "In which year was On the Origin of Species published?", answer: "1859" },
        { prompt: "Give two drawbacks of Darwinism.", answer: "Any two: no distinction of somatic and germinal variations, could not explain arrival of the fittest, vestigial organs, sterility of hybrids" },
      ],
      traps: [
        {
          title: "Darwin had no genetics",
          body: "Most drawbacks come down to one gap: Darwin did not know **how variations arise and are inherited**. Mutation and genetics, added later, fill that gap in the modern synthetic theory.",
        },
      ],
    },
  ],
};
