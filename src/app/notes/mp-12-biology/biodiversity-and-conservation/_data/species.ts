import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_BC_SPECIES_NOTE: SubtopicNote = {
  subtopicName: "Species Numbers and Patterns of Biodiversity",
  title: "Levels of Biodiversity and Why the Tropics Are Richer",
  oneLineDefinition:
    "Biodiversity is the variety of life at every level of organisation, chiefly genetic, species and ecological; it is highest near the equator and falls towards the poles.",
  whyItMatters:
    "3 questions. The three levels of biodiversity were asked twice, in 2024 (an OR) and again in 2026 with its definition, and the 2026 OR asked three hypotheses for the greater diversity of the tropics.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbbc-levels",
      name: "Genetic, species and ecological diversity",
      intuition:
        "Look at life through three lenses: the genes inside one species, the number of species in a place, and the number of kinds of habitat in a country.",
      definition:
        "- **Biodiversity** means the variety of life taken together at **every level of biological organisation**, from the molecules inside a cell to whole biomes. **Edward Wilson**, a sociobiologist, made the word popular.\n" +
        "- **Genetic diversity:** one species varies at the gene level across its range. **Rauwolfia vomitoria** from different Himalayan ranges differs in the strength and amount of **reserpine** it makes. India has **over 50,000 strains of rice** and **1,000 varieties of mango**.\n" +
        "- **Species diversity:** the variety of species in an area. The **Western Ghats** have more **amphibian** species than the Eastern Ghats.\n" +
        "- **Ecological diversity:** the variety of ecosystems. Because it holds deserts and rain forests, mangroves and coral reefs, wetlands, estuaries and alpine meadows, **India** has more ecosystem diversity than **Norway**.\n" +
        "- Millions of years built this diversity, yet it could be lost in **less than two centuries** at today's rate of loss.",
      table: {
        columns: ["Level", "What varies", "Book's example"],
        rows: [
          {
            cells: ["Genetic diversity", "Genes within one species", "Rauwolfia vomitoria and its reserpine; 50,000 rice strains"],
            noteAmber: "Board 2024 asked for the three components of biodiversity: name all three levels.",
            pyqExampleId: "8f821c8e-ab09-4733-a3ae-fdfd2f84e39e",
          },
          { cells: ["Species diversity", "Number of species in an area", "Amphibians: Western Ghats more than Eastern Ghats"] },
          { cells: ["Ecological diversity", "Number of ecosystem types", "India compared with Norway"] },
        ],
      },
      selfCheckExample: {
        prompt: "Mango trees across India give about a thousand varieties of fruit, all of one species. Which level of biodiversity does this show, and why not species diversity?",
        steps: [
          "All the varieties belong to the same species, Mangifera indica.",
          "They differ in their genes, which shows up as different fruit.",
          "Variation within one species is genetic diversity; species diversity would need different species.",
        ],
        answer: "Genetic diversity, because the variation lies within a single species",
      },
      practiceSet: [
        { prompt: "Who popularised the term biodiversity?", answer: "The sociobiologist Edward Wilson" },
        { prompt: "Which chemical varies in potency in Rauwolfia vomitoria from different Himalayan ranges?", answer: "Reserpine" },
        { prompt: "India has more ecosystem types than which Scandinavian country, named by the book?", answer: "Norway" },
      ],
      pyqExampleId: "21ef769d-d4af-477c-8741-6b437f554985",
      traps: [
        {
          title: "Levels, not kinds of organism",
          body: "The three levels are genetic, species and ecological diversity. Writing 'plants, animals and microbes' is a common wrong answer.",
        },
        {
          title: "Define before you list",
          body: "A 2026-type question asks what biodiversity is and then its levels. Give the one-line definition first; the list alone takes only part of the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbbc-india",
      name: "How many species, and India's share",
      intuition:
        "India is a small slice of the world's land but a big slice of its life, which is why it counts as a megadiversity country.",
      definition:
        "- **IUCN (2004)** puts the species described so far at **slightly more than 1.5 million**; many more wait to be found, mostly in the **tropics**.\n" +
        "- **More than 70 per cent** of recorded species are **animals**, and plants make up **no more than 22 per cent**. Among animals, **insects** are over **70 per cent**: 7 of every 10 animals.\n" +
        "- **Fungi** have more species than fishes, amphibians, reptiles and mammals put together. Prokaryotes are not counted, as normal taxonomy cannot identify most of them.\n" +
        "- **India** has only **2.4 per cent** of the world's land but **8.1 per cent** of its species, so it is one of the **12 megadiversity countries**.\n" +
        "- About **45,000 plant species** and **twice as many animals** are recorded from India.\n" +
        "- Three of the world's **34 hotspots** cover India's richest regions: the **Western Ghats and Sri Lanka**, **Indo-Burma** and the **Himalaya**.",
      table: {
        columns: ["Fact", "Figure or name"],
        rows: [
          { cells: ["Species described in the world (IUCN 2004)", "Slightly more than 1.5 million"] },
          { cells: ["Share of animals among recorded species", "More than 70 per cent"] },
          { cells: ["India's share of land and of species", "2.4 per cent of land, 8.1 per cent of species"] },
          { cells: ["Plant species recorded in India", "About 45,000"] },
          {
            cells: ["Hotspots covering India", "Western Ghats and Sri Lanka, Indo-Burma, Himalaya"],
            noteAmber: "Board 2023 asked for the name of one hotspot of India.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "If India holds 8.1 per cent of the world's species on 2.4 per cent of its land, about how many times its 'fair share' of species does India hold?",
        steps: [
          "A fair share would match the land share, 2.4 per cent.",
          "Divide the species share by the land share: 8.1 divided by 2.4.",
          "8.1 / 2.4 = 3.375, so a little over three times.",
        ],
        answer: "About 3.4 times its land share",
      },
      practiceSet: [
        { prompt: "Which group of animals makes up more than 70 per cent of all animal species?", answer: "Insects" },
        { prompt: "How many megadiversity countries are there in the world, as the book counts them?", answer: "12" },
        { prompt: "About how many animal species are recorded from India, if plants are about 45,000 and animals twice as many?", answer: "About 90,000" },
      ],
      traps: [
        {
          title: "Write the hotspot in full",
          body: "The southern hotspot is 'Western Ghats and Sri Lanka', one hotspot shared by two places. The Eastern Ghats and the Thar desert are not hotspots.",
        },
        {
          title: "Fungi outnumber the vertebrates named",
          body: "Fungi have more species than fishes, amphibians, reptiles and mammals together. Do not pick mammals as a species-rich group.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbbc-tropics",
      name: "The latitudinal gradient and its three explanations",
      intuition:
        "Walk from the equator to the pole and the species thin out. The tropics have had more time, steadier weather and more sunshine.",
      definition:
        "- **Latitudinal gradient:** species diversity generally **falls from the equator towards the poles**. The tropics (**23.5° N to 23.5° S**) hold more species than temperate or polar areas.\n" +
        "- **Birds:** **Colombia**, near the equator, has nearly **1,400** species; **New York** (41° N) has **105**; **Greenland** (71° N) only **56**. **India**, mostly tropical, has **more than 1,200**.\n" +
        "- A tropical forest in **Ecuador** can have up to **10 times** the vascular plant species of a temperate forest of equal area.\n" +
        "- **Hypothesis 1, time:** speciation is a function of time. Temperate regions were glaciated again and again, while the tropics stayed **undisturbed for millions of years**, giving more time for species to form.\n" +
        "- **Hypothesis 2, constancy:** tropical environments are **less seasonal, more constant and predictable**, which promotes **niche specialisation**.\n" +
        "- **Hypothesis 3, energy:** the tropics get **more solar energy**, which raises **productivity** and may indirectly support more species.\n" +
        "- **Species-area relationship (Alexander von Humboldt):** species richness rises with area, up to a limit; the curve is a **rectangular hyperbola**. On a log scale it is a straight line, log S = log C + Z log A, with Z usually **0.1 to 0.2**, and **0.6 to 1.2** for whole continents.",
      table: {
        columns: ["Hypothesis", "Tropics", "Temperate regions"],
        rows: [
          {
            cells: ["Evolutionary time", "Undisturbed for millions of years", "Repeatedly glaciated"],
            noteAmber: "Board 2026 asked three hypotheses for the greater diversity of the tropics: one line for each row of this table.",
          },
          { cells: ["Constancy of environment", "Less seasonal, predictable; more niches", "Strongly seasonal"] },
          { cells: ["Solar energy", "More energy, higher productivity", "Less energy"] },
        ],
      },
      selfCheckExample: {
        prompt: "Greenland at 71° N has 56 bird species and Colombia near the equator has nearly 1,400. Roughly how many times richer in birds is Colombia, and which pattern does this show?",
        steps: [
          "Divide: 1,400 / 56 = 25.",
          "So Colombia has about 25 times as many bird species.",
          "Diversity falling with distance from the equator is the latitudinal gradient.",
        ],
        answer: "About 25 times; it shows the latitudinal gradient in diversity",
      },
      practiceSet: [
        { prompt: "Which naturalist described the species-area relationship?", answer: "Alexander von Humboldt" },
        { prompt: "What is the usual range of the slope Z in the species-area relationship for a region?", answer: "0.1 to 0.2" },
        { prompt: "How many bird species does India have, according to the book?", answer: "More than 1,200" },
      ],
      pyqExampleId: "418e77b2-f9bb-470a-ab93-e956ed231408",
      traps: [
        {
          title: "Name the cause, not just 'climate'",
          body: "Each hypothesis has a named idea: more evolutionary time, a constant environment with niche specialisation, and more solar energy. 'The climate is warm' earns no mark.",
        },
        {
          title: "Steeper slope for continents",
          body: "Z is 0.1 to 0.2 within a region but 0.6 to 1.2 across whole continents. Do not give one range for both.",
        },
      ],
    },
  ],
};
