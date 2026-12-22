import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BC_LEVELS_NOTE: SubtopicNote = {
  subtopicName: "Levels of Biodiversity",
  title: "Levels of Biodiversity: Genetic, Species and Ecosystem",
  oneLineDefinition:
    "The three linked levels at which life varies: genes within one species, the number and spread of species in a place, and the kinds of ecosystems in a region, with the book's Indian examples.",
  whyItMatters:
    "9 questions, all from the 2026 shifts. Four ask whether an example is intraspecific (Rauwolfia, the mango varieties, the analogy with interspecific diversity, the wrong statement on genetic diversity), three test the three levels, richness with evenness and India against Norway, and two read a pie chart of known species.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbc-genetic",
      name: "Genetic (intraspecific) diversity",
      intuition:
        "Walk through an Indian fruit market in May. Alphonso, Kesar, Langda and Totapuri look and taste different, yet every one is the same species, Mangifera indica. That spread of forms inside one species is genetic diversity. It lives in the genes and their alleles, not in a count of species.",
      definition:
        "**Genetic diversity** is the **intraspecific** level: diversity in the number and kinds of genes and chromosomes, and variation in genes and their **alleles** within one species.\n\n" +
        "- It covers variation **within a population** and **between populations** adapted to local conditions.\n" +
        "- **Allelic genes** cause individual differences within a species; **subspecies and races** are examples.\n" +
        "- India has about **1000 varieties of mango** and **50,000 varieties of rice** or wheat.\n" +
        "- **Rauwolfia serpentina**, a Himalayan medicinal plant, makes **reserpine**; its potency and concentration change from one range to another.\n" +
        "- It is essential for a healthy breeding population, paves the way for evolution and helps a species last in changing conditions.",
      table: {
        columns: ["Example", "What varies", "Level"],
        rows: [
          {
            cells: ["Mango in India, about 1000 varieties", "Forms of one species", "Genetic (intraspecific)"],
            noteAmber: "22 April 2026 Shift II: the mango varieties are intraspecific diversity. 'Intra-generic' is not one of the book's levels.",
            pyqExampleId: "412e77f8-d5e4-4372-bd8d-5f9843a1de2c",
          },
          { cells: ["Rice or wheat, about 50,000 varieties", "Forms of one species", "Genetic (intraspecific)"] },
          { cells: ["Rauwolfia serpentina in the Himalayas", "Strength and amount of reserpine", "Genetic (intraspecific)"] },
          {
            cells: ["Subspecies and races", "Groups inside one species", "Genetic (intraspecific)"],
            noteAmber: "25 April 2026 Shift II: the false statement was 'genetic diversity is interspecific diversity'.",
            pyqExampleId: "637bb198-a118-4d6f-8e34-7e3b1b30d658",
          },
        ],
      },
      pyqExampleId: "320e182f-13a8-4429-8ab4-1e6b1152ec4e",
      selfCheckExample: {
        prompt: "Farmer P grows seven varieties of tomato that differ in size and colour. Farmer Q grows tomato, brinjal and chilli. Which level of biodiversity does each farm show more of?",
        steps: [
          "Seven tomato varieties are all one species, so P shows variation inside a species.",
          "Tomato, brinjal and chilli are three different species, so Q shows variation between species.",
        ],
        answer: "P shows genetic (intraspecific) diversity; Q shows species (interspecific) diversity.",
      },
      practiceSet: [
        { prompt: "Two races of the same species differ in colour. Is this genetic or species diversity?", answer: "Genetic diversity" },
        { prompt: "Which active chemical of Rauwolfia serpentina changes in strength from place to place?", answer: "Reserpine" },
        { prompt: "Complete the pair: species diversity is to interspecific as ecosystem diversity is to ____.", answer: "Ecological" },
        { prompt: "Why does a breeding population need genetic diversity?", answer: "It raises the chance that the species survives changing conditions, since the best adapted can survive" },
      ],
      traps: [
        {
          title: "Intra means within; inter means between",
          body: "Genetic diversity is **intraspecific**. An option calling it **interspecific** is the wrong statement in a 'which is INCORRECT' question. Options such as 'intergeneric' or 'intra-generic' are not levels in the book at all.",
        },
        {
          title: "Many varieties is still one species",
          body: "A hurried student sees '1000 varieties' and thinks of many species, so picks **interspecific**. The varieties belong to one species, so the answer is **intraspecific**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-species-ecosystem",
      name: "Species and ecosystem diversity",
      intuition:
        "Count the kinds of trees in a natural forest and you measure species diversity. Count the kinds of places in a whole region (desert, mangrove, grassland, wetland) and you measure ecosystem diversity. Genes, species and ecosystems sit one inside the other, which is why the book calls the levels hierarchical.",
      definition:
        "The three **hierarchical and interrelated** levels are **genetic** (intraspecific), **species** (interspecific, community) and **ecosystem** (ecological) diversity.\n\n" +
        "- **Species diversity:** the number of plant and animal species in a region. It has two parts: **species richness** (how many kinds) and **species evenness** (how many individuals of each kind).\n" +
        "- Amphibians are more diverse in the **Western Ghats** than in the Eastern Ghats; an undisturbed tropical forest is far richer than a monoculture timber plantation.\n" +
        "- India is **one among 15 nations** rich in species diversity, not the only one.\n" +
        "- **Ecosystem diversity:** the kinds of ecosystems or habitats in a given geographical area. It is **very high in India** (deserts, rain forests, deciduous forests, estuaries, wetlands, grasslands) and **quite low in Norway**.\n" +
        "- Within India, the **Western Ghats** show great ecosystem diversity; **Ladakh** and the **Rann of Kutch** do not show such variety.\n" +
        "- In a chart of known species, **animals** are the largest group, then **plants**, **fungi**, **protists**, and **eubacteria** the fewest.",
      table: {
        columns: ["Level", "Also called", "Book example"],
        rows: [
          { cells: ["Genetic", "Intraspecific", "About 1000 mango varieties"] },
          {
            cells: ["Species", "Interspecific (community)", "More amphibian species in the Western Ghats than the Eastern Ghats"],
            noteAmber: "26 April 2026 Shift I: richness plus evenness is right; 'India is the only country rich in species diversity' is wrong.",
            pyqExampleId: "6dbc02c3-1a1b-473d-8d9a-2651e91d8f16",
          },
          {
            cells: ["Ecosystem", "Ecological", "India high and Norway low; the Western Ghats above Ladakh and the Rann of Kutch"],
            noteAmber: "25 April 2026 Shift I: the statement putting India low and Norway high was the false one.",
            pyqExampleId: "97b4ccd5-2dc6-41bd-8678-bf5a8bc10eb1",
          },
        ],
      },
      pyqExampleId: "6dd98696-95cf-4794-a627-12325d8f3215",
      selfCheckExample: {
        prompt: "Forest X has 20 tree species with 50 trees of each. Forest Y has the same 20 species, but 900 of its 1000 trees belong to one species. Which forest has the greater species diversity, and which part of species diversity decides it?",
        steps: [
          "Richness: both forests have 20 species, so richness is equal.",
          "Evenness: X has 1000 trees spread equally; in Y one species holds 900 of 1000, so the rest share only 100.",
          "With equal richness, the forest with the higher evenness has the greater species diversity.",
        ],
        answer: "Forest X, because of its higher species evenness.",
      },
      practiceSet: [
        { prompt: "Which two measures make up species diversity?", answer: "Species richness and species evenness" },
        { prompt: "Which Indian region shows great ecosystem diversity, unlike Ladakh and the Rann of Kutch?", answer: "The Western Ghats" },
        { prompt: "Which country does the book name as having low ecosystem diversity?", answer: "Norway" },
        { prompt: "In a chart of known species, which group is largest and which is smallest?", answer: "Animals are largest; eubacteria are smallest" },
      ],
      traps: [
        {
          title: "India high, Norway low",
          body: "A two-statement question may swap the countries. **India** has very high ecosystem diversity and **Norway** quite low. A statement saying the reverse is false even if the second statement on the Western Ghats is true.",
        },
        {
          title: "One of 15, never 'the only'",
          body: "'India is the only country rich in species diversity' sounds patriotic and is false. India is **one among 15** such nations.",
        },
        {
          title: "Made-up level sets",
          body: "Option sets like 'genetic, somatic and environmental' or 'geographic, climatic and aquatic' borrow real words but are not the levels. The levels are **intraspecific, interspecific and ecological**.",
        },
      ],
    },
  ],
};
