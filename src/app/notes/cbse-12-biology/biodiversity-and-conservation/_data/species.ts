import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_BC_SPECIES_NOTE: SubtopicNote = {
  subtopicName: "Species Numbers and Patterns of Biodiversity",
  title: "Species Numbers and Patterns of Biodiversity",
  oneLineDefinition:
    "Biodiversity exists at the genetic, species and ecological levels; about 1.5 million species are described, diversity falls from the equator to the poles, and species richness rises with area up to a limit.",
  whyItMatters:
    "35 questions, 30 of them from board papers: six in 2022, five in 2023, seven each in 2024 and 2025, and five in 2026. The board asks for India's share of species, the reasons the tropics are richest, and Humboldt's species-area equation and graph.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbbc-levels",
      name: "Levels of biodiversity",
      intuition:
        "Diversity is not just the number of species: it is also the variety within one species and the variety of whole ecosystems.",
      definition:
        "- **Biodiversity** is the combined diversity at all levels of biological organisation, from macromolecules within cells to biomes. The term was popularised by the sociobiologist **Edward Wilson**.\n" +
        "- **Genetic diversity:** a single species may show high diversity at the genetic level over its range. The medicinal plant **Rauwolfia vomitoria** in different Himalayan ranges varies in the potency and concentration of **reserpine**. India has **more than 50,000** genetically different strains of **rice** and **1,000 varieties of mango**.\n" +
        "- **Species diversity:** diversity at the species level, for example the **Western Ghats** have greater **amphibian** species diversity than the Eastern Ghats.\n" +
        "- **Ecological diversity:** at the ecosystem level, India, with deserts, rain forests, mangroves, coral reefs, wetlands, estuaries and alpine meadows, has greater ecosystem diversity than a Scandinavian country like **Norway**.\n" +
        "- Millions of years of evolution built this diversity; it could be lost in less than two centuries at present rates of species loss.",
      table: {
        columns: ["Level", "NCERT's example"],
        rows: [
          {
            cells: ["Genetic", "Rauwolfia vomitoria varying in reserpine across the Himalayan ranges"],
            pyqExampleId: "b3c1cdbc-079b-466c-acef-343980be0d76",
            noteAmber: "Board 2026: the three levels, with an example each.",
          },
          { cells: ["Species", "More amphibian species in the Western Ghats than in the Eastern Ghats"] },
          { cells: ["Ecological", "India's many ecosystems compared with Norway's"] },
        ],
      },
      selfCheckExample: {
        prompt: "Wheat plants of a single species grown across India differ in grain size and disease resistance from region to region. Which level of biodiversity is this, and why?",
        steps: [
          "All the varieties belong to one species.",
          "Variation within a single species is genetic diversity.",
        ],
        answer: "Genetic diversity, as it is variation within one species",
      },
      practiceSet: [
        { prompt: "Who popularised the term biodiversity?", answer: "The sociobiologist Edward Wilson" },
        { prompt: "Name the three important levels of biodiversity.", answer: "Genetic, species and ecological diversity" },
      ],
      pyqExampleId: "98c901d2-8e4a-4255-a640-ea8de55377d7",
      traps: [
        {
          title: "Variation within one species is genetic",
          body: "Rauwolfia vomitoria plants of one species differing in reserpine across Himalayan ranges show genetic diversity; more amphibian species in the Western Ghats than the Eastern Ghats is species diversity.",
        },
        {
          title: "Ecological diversity compares ecosystems",
          body: "India's deserts, rain forests, mangroves, reefs, wetlands, estuaries and alpine meadows make its ecosystem diversity greater than Norway's.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbc-numbers",
      name: "How many species, and India's share",
      intuition:
        "We can count what has been named, but most species, especially in the tropics, are still unnamed.",
      definition:
        "- According to the **IUCN (2004)**, slightly **more than 1.5 million** plant and animal species have been described; how many remain undiscovered is unclear.\n" +
        "- Inventories are more complete in temperate than in tropical countries. Biologists compare the **temperate-tropical species richness** of an exhaustively studied group of insects and **extrapolate** the ratio to other groups to estimate the total. Extreme estimates run from 20 to 50 million; **Robert May's** conservative, scientifically sound estimate is about **7 million**.\n" +
        "- **More than 70 per cent** of recorded species are **animals**; plants (including algae, fungi, bryophytes, gymnosperms and angiosperms) are **no more than 22 per cent**. **Insects** are more than **70 per cent of animals**: 7 of every 10 animals. **Fungi** have more species than fishes, amphibians, reptiles and mammals combined.\n" +
        "- These estimates give **no figures for prokaryotes**: conventional taxonomic methods are not suitable for microbes and many are not culturable. By biochemical or molecular criteria their diversity may run into millions.\n" +
        "- India has only **2.4 per cent** of the world's land area but **8.1 per cent** of global species diversity, making it one of the **12 mega diversity countries**. Nearly **45,000 plant** species and twice as many animals are recorded. By May's estimate only 22 per cent of species are recorded, so India may have **more than 1,00,000 plant** and **3,00,000 animal** species still undescribed.",
      table: {
        columns: ["Group", "Share of recorded species"],
        rows: [
          {
            cells: ["Animals", "More than 70 per cent of all species"],
            pyqExampleId: "bb6fac6e-ae69-4a04-b582-43d0e69bb61a",
            noteAmber: "Board 2025: a pie chart of global biodiversity by major taxa.",
          },
          { cells: ["Plants (including algae, fungi, bryophytes, gymnosperms, angiosperms)", "No more than 22 per cent"] },
          { cells: ["Insects", "More than 70 per cent of all animals"] },
          { cells: ["Prokaryotes", "No figure: conventional methods cannot identify them"] },
        ],
      },
      selfCheckExample: {
        prompt: "If only 22 per cent of all species have been recorded, and a country has recorded 10,000 species of beetles, about how many might it really have?",
        steps: [
          "Recorded species are about 22 per cent of the total.",
          "10,000 / 0.22 is about 45,000.",
        ],
        answer: "About 45,000 species of beetles",
      },
      practiceSet: [
        { prompt: "What is Robert May's estimate of global species diversity?", answer: "About 7 million" },
        { prompt: "Which single group has more species than fishes, amphibians, reptiles and mammals combined?", answer: "Fungi" },
        { prompt: "Why are prokaryotes left out of species estimates?", answer: "Conventional taxonomic methods cannot identify microbial species and many cannot be cultured" },
      ],
      pyqExampleId: "231637c9-9190-4dde-ad66-602cb32db00d",
      traps: [
        {
          title: "Described is not existing",
          body: "About 1.5 million species are described; May estimates about 7 million exist.",
        },
        {
          title: "No count for prokaryotes",
          body: "Biologists are not sure how many prokaryotic species exist, because conventional methods fail for microbes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbc-latitude",
      name: "Latitudinal gradient: why the tropics are richest",
      intuition:
        "The tropics have had the longest undisturbed time, the steadiest climate and the most sunlight, and all three favour more species.",
      definition:
        "- Species diversity generally **decreases from the equator towards the poles**. With very few exceptions the **tropics (23.5° N to 23.5° S)** have more species than temperate or polar areas.\n" +
        "- **Colombia**, near the equator, has nearly **1,400** bird species; **New York** at 41° N has **105**; **Greenland** at 71° N only **56**. India, mostly tropical, has more than **1,200** bird species.\n" +
        "- A tropical forest in **Ecuador** has up to **10 times** as many vascular plant species as an equal temperate forest in the Midwest of the USA.\n" +
        "- The **Amazonian rain forest** has the **greatest biodiversity on earth**: more than 40,000 species of plants, 3,000 of fishes, 1,300 of birds, 427 of mammals, 427 of amphibians, 378 of reptiles and more than 1,25,000 invertebrates, with perhaps two million insect species yet to be named.",
      table: {
        columns: ["Hypothesis", "Why it gives the tropics more species"],
        rows: [
          {
            cells: ["Evolutionary time", "Speciation is a function of time; the tropics escaped the frequent glaciations of temperate regions and stayed undisturbed for millions of years"],
            pyqExampleId: "8fc6adbc-b6bd-427d-8a57-36ecc857c6cd",
            noteAmber: "Board 2024: how biologists explain the richness of the tropics.",
          },
          { cells: ["Constant environment", "Less seasonal, more constant and predictable conditions promote niche specialisation"] },
          { cells: ["More solar energy", "More energy gives higher productivity, which may add to diversity indirectly"] },
        ],
      },
      selfCheckExample: {
        prompt: "Region P lies at 10° N and region Q at 60° N. Which is likely to hold more species, and give one reason NCERT offers.",
        steps: [
          "P is in the tropics (between 23.5° N and 23.5° S); Q is far north of them.",
          "Species diversity generally falls from the equator to the poles, for example because the tropics get more solar energy and so higher productivity.",
        ],
        answer: "Region P; for example, more solar energy there gives higher productivity",
      },
      practiceSet: [
        { prompt: "Which region on earth has the greatest biodiversity?", answer: "The Amazonian rain forest in South America" },
        { prompt: "How many bird species does Greenland have, per NCERT?", answer: "Only 56" },
      ],
      pyqExampleId: "827628ce-b3f9-4358-a0fd-593ad75e59f2",
      traps: [
        {
          title: "Give the reason behind evolutionary time",
          body: "The evolutionary-time hypothesis needs its reason: temperate regions had frequent glaciations in the past, while the tropics stayed relatively undisturbed for millions of years.",
        },
        {
          title: "Three hypotheses, not one",
          body: "Evolutionary time, a constant environment and more solar energy are all offered; NCERT does not pick one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cbbbc-speciesarea",
      name: "Species-area relationship",
      intuition:
        "Explore a bigger area and you find more species, but each extra stretch of land adds fewer new ones.",
      definition:
        "- During his explorations of South American jungles, the German naturalist **Alexander von Humboldt** observed that within a region **species richness increased with increasing explored area, but only up to a limit**.\n" +
        "- For a wide variety of taxa (angiosperm plants, birds, bats, freshwater fishes), richness against area is a **rectangular hyperbola**. On a **logarithmic scale** the relation is a **straight line**.\n" +
        "- The slope **Z** (regression coefficient) usually lies between **0.1 and 0.2**, whatever the taxonomic group or region: plants in Britain, birds in California and molluscs in New York state give amazingly similar slopes.\n" +
        "- For very large areas such as **entire continents** the slope is much **steeper**, Z between **0.6 and 1.2**. For frugivorous birds and mammals in the tropical forests of different continents, Z is **1.15**.",
      formula: {
        label: "Species-area relationship (log scale)",
        latex: "\\log S=\\log C+Z\\log A",
        symbols: [
          { symbol: "\\(S\\)", meaning: "Species richness" },
          { symbol: "\\(A\\)", meaning: "Area" },
          { symbol: "\\(Z\\)", meaning: "Slope of the line (regression coefficient)" },
          { symbol: "\\(C\\)", meaning: "Y-intercept" },
        ],
      },
      authoredExample: {
        prompt: "For a group of plants Z = 0.2. If the area surveyed is made 10 times larger, by what factor does the number of species rise?",
        steps: [
          "\\(\\log S\\) rises by \\(Z\\log 10=0.2\\times 1=0.2\\).",
          "So S is multiplied by \\(10^{0.2}\\), about 1.58.",
        ],
        answer: "About 1.6 times as many species",
      },
      selfCheckExample: {
        prompt: "One study of a small region finds Z = 0.15; another, across whole continents, finds Z = 1.1. Which result fits each scale, and what does the steeper slope mean?",
        steps: [
          "Within a region Z usually lies between 0.1 and 0.2, so 0.15 fits a small region.",
          "Across continents Z is 0.6 to 1.2, so 1.1 fits the continental study: species richness rises much faster with area there.",
        ],
        answer: "0.15 is regional, 1.1 continental; the steeper slope means species richness rises much faster with area",
      },
      practiceSet: [
        { prompt: "What shape is the species-area curve on ordinary axes?", answer: "A rectangular hyperbola" },
        { prompt: "Which naturalist first described the species-area relationship, and where did he explore?", answer: "Alexander von Humboldt, in the jungles of South America" },
      ],
      pyqExampleId: "bba361d1-b93b-4bb9-ae38-523238763729",
      traps: [
        {
          title: "Straight only on a log scale",
          body: "Species richness against area is a rectangular hyperbola; it becomes a straight line only when both are plotted on a logarithmic scale.",
        },
        {
          title: "Z is the slope, C the intercept",
          body: "In log S = log C + Z log A, Z is the regression coefficient (slope) and C the Y-intercept.",
        },
      ],
    },
  ],
};
