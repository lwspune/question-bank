import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BC_LEVELS_NOTE: SubtopicNote = {
  subtopicName: "Levels of Biodiversity",
  title: "Levels of Biodiversity: Genetic, Species and Ecosystem",
  oneLineDefinition:
    "The three levels at which the diversity of life is seen: genetic diversity within a species, species diversity in a region, and ecosystem diversity across a geographical area.",
  whyItMatters:
    "The exercise asks how genetic diversity affects the sustenance of a species, and the opening questions of the next pages lean on these three words. One definition and one Indian example per level is the whole answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbc-levels",
      name: "Genetic, species and ecosystem diversity",
      intuition:
        "Zoom out in three steps. Inside one species, no two rice plants carry quite the same genes. Across a forest, many species live side by side. Across a country, deserts, wetlands and rain forests sit next to each other. Each step is one level of biodiversity.",
      definition:
        "The three levels:\n" +
        "- **Genetic diversity** (intraspecific): variation in the number and types of genes and chromosomes, and in genes and their alleles within one species. Subspecies and races are examples. India has about **1000 varieties of mango** and **50,000 varieties of rice or wheat**. *Rauwolfia serpentina* in different Himalayan ranges varies in the potency of its active chemical, **reserpine**.\n" +
        "- **Species diversity** (interspecific): the number of species in a region. It covers **species richness** (variety of species) and **species evenness** (numbers of individuals of each). Amphibian diversity is higher in the **Western Ghats** than the Eastern Ghats; a natural tropical forest is far richer than a monoculture timber plantation. India is one of 15 nations rich in species diversity.\n" +
        "- **Ecosystem (ecological) diversity:** the variety of ecosystems in a geographical area. It is very high in **India** (deserts, rain forests, estuaries, wetlands, grasslands) and low in **Norway**; the Western Ghats show far more than Ladakh or the Rann of Kutch.\n\n" +
        "Why genetic diversity matters: the variations lead to individual differences, pave the way to evolution, and improve the chance that a species continues when the environment changes, because the best adapted survive. The **greater the diversity, the better the sustenance** of a species; it is essential for a healthy breeding population.",
      table: {
        columns: ["Level", "Within or between", "Example"],
        rows: [
          { cells: ["Genetic", "Within a species", "Rice varieties; reserpine in Rauwolfia serpentina"] },
          { cells: ["Species", "Between species in a region", "Amphibians of the Western Ghats against the Eastern Ghats"] },
          { cells: ["Ecosystem", "Between ecosystems in an area", "India (high) against Norway (low)"] },
        ],
      },
      pyqExampleId: "0fdf386e-dfc3-4b8e-a8af-d1e721f122a4",
      selfCheckExample: {
        prompt: "The potency of reserpine in Rauwolfia serpentina differs from one Himalayan range to another. Which level of biodiversity does this show?",
        steps: [
          "All the plants belong to one species.",
          "The difference lies in the genes that control the chemical.",
        ],
        answer: "Genetic diversity.",
      },
      practiceSet: [
        { prompt: "What are species richness and species evenness?", answer: "Richness is the variety of species in an area; evenness is the number of individuals of each species" },
        { prompt: "Which level of biodiversity is intraspecific?", answer: "Genetic diversity" },
        { prompt: "Give an example of a country with low ecosystem diversity.", answer: "Norway" },
        { prompt: "Why is genetic diversity essential for a species?", answer: "It helps the species survive changing conditions, since some individuals are better adapted, and it keeps a healthy breeding population" },
      ],
      traps: [
        {
          title: "Intra is within, inter is between",
          body: "Genetic diversity is **intra**specific (within one species); species diversity is **inter**specific (between species).",
        },
      ],
    },
  ],
};
