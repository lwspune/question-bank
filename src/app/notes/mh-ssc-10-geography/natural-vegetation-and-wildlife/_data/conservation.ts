import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_NV_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Conservation of Vegetation and Wildlife",
  title: "Conservation of Vegetation and Wildlife: Degradation and Protection",
  oneLineDefinition:
    "Smuggling of wild animals, slash and burn farming (Roca), deforestation, poaching and pollution are destroying the forests and wildlife of Brazil and India, so both need national parks, sanctuaries and reserves.",
  whyItMatters:
    "Eight questions, four of them from board papers, all long answers: the major causes of forest degradation in India and Brazil (2020 and 2024) and the environmental issues faced by the two countries (2025 and 2026). Name causes for both countries, and give Brazil's 2016 figure.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssynv-degradation",
      name: "Causes of forest degradation in Brazil and India",
      intuition:
        "A forest is lost in many small ways at once: cut for farms, burnt for a few years of crops, emptied of its animals by smugglers and poachers, poisoned by pollution.",
      definition:
        "**Brazil:** degradation of the environment is happening due to\n" +
        "- **illegal smuggling of wild animals**,\n" +
        "- **slash and burn agriculture (Roca)**,\n" +
        "- **deforestation**, and\n" +
        "- **pollution**.\n" +
        "Many **endemic species** are on the verge of getting extinct because of these issues. A survey done in **2016** found that approximately **5831 sq. km** of land under forests in Brazil had already degraded in that year.\n\n" +
        "**Roca:** in Brazil, **shifting agriculture** is called Roca. The land under forests is **cleared by cutting and burning**, and **subsistence** agriculture is followed on that patch for the next few years.\n\n" +
        "**India:** many species of wildlife are on the verge of extinction because of **poaching, pollution and rapidly occurring deforestation**, for example **cheetahs**. The number of **tigers** is decreasing day by day, and the situation is similar for **elephants**.",
      table: {
        columns: ["Cause", "Brazil", "India"],
        rows: [
          { cells: ["Deforestation", "Yes", "Yes, rapidly occurring"], pyqExampleId: "fb47694f-2706-439c-aa2f-ef9a9f2fc0ee" },
          { cells: ["Pollution", "Yes", "Yes"] },
          { cells: ["Killing or taking animals", "Illegal smuggling of wild animals", "Poaching"] },
          { cells: ["Slash and burn agriculture (Roca)", "Yes", "Not listed among India's causes"] },
          { cells: ["Result", "Endemic species near extinction; about 5831 sq. km degraded in 2016", "Species near extinction, such as cheetahs"] },
        ],
      },
      pyqExampleId: "fb47694f-2706-439c-aa2f-ef9a9f2fc0ee",
      selfCheckExample: {
        prompt: "What is Roca, and how is it done?",
        steps: [
          "Roca is the name of shifting agriculture in Brazil.",
          "Forest land is cleared by cutting and burning, and subsistence agriculture is followed there for a few years.",
        ],
        answer: "Roca is shifting agriculture in Brazil: forest land is cleared by cutting and burning, and subsistence farming is done on it for the next few years.",
      },
      practiceSet: [
        { prompt: "Name one Indian animal the book gives as an example of a species near extinction.", answer: "The cheetah" },
        { prompt: "Name three causes of wildlife loss in India.", answer: "Poaching, pollution and rapidly occurring deforestation" },
        { prompt: "What is happening to endemic species in Brazil?", answer: "Many are on the verge of getting extinct" },
      ],
      traps: [
        {
          title: "Both countries, or half marks",
          body: "\"Causes of degradation in Brazil and India\" needs causes for **each**. Brazil: smuggling, Roca, deforestation, pollution. India: poaching, pollution, deforestation.",
        },
        {
          title: "Roca is shifting, not permanent, farming",
          body: "In Roca the cleared patch is farmed only **for the next few years**, for **subsistence**. Calling it plantation farming is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssynv-protection",
      name: "Environmental issues and the need for conservation",
      intuition:
        "Both countries are losing the same things: trees and the animals that live in them. Brazil's loss matters to the whole Earth, because its rainforests help clean the air.",
      definition:
        "**Environmental issues both countries face:** loss of forests and loss of wildlife.\n" +
        "- **Brazil:** smuggling of wild animals, Roca, deforestation and pollution; endemic species near extinction; about 5831 sq. km of forest degraded in 2016.\n" +
        "- **India:** poaching, pollution and rapid deforestation; species such as cheetahs near extinction; tigers and elephants decreasing.\n\n" +
        "**Why Brazil too needs conservation:** its evergreen rainforests release a large amount of oxygen and help reduce carbon dioxide, so they are the **'lungs of the world'**; Brazil also has the greatest diversity of wildlife and plants.\n\n" +
        "**What India has done:** the Government of India has set up a number of **national parks, wildlife sanctuaries, bird sanctuaries and biosphere reserves** for the protection of wildlife and forests.",
      table: {
        columns: ["Point", "Brazil", "India"],
        rows: [
          { cells: ["Main issues", "Smuggling, Roca, deforestation, pollution", "Poaching, pollution, deforestation"], pyqExampleId: "4e0cefd6-7516-4a72-84e7-650c7691ef9e" },
          { cells: ["What is at risk", "Endemic species; the 'lungs of the world'", "Cheetahs (example); tigers and elephants decreasing"] },
          { cells: ["Protection", "Needs conservation like India", "National parks, wildlife and bird sanctuaries, biosphere reserves"] },
        ],
      },
      pyqExampleId: "4e0cefd6-7516-4a72-84e7-650c7691ef9e",
      selfCheckExample: {
        prompt: "Name four kinds of protected areas the Government of India has set up for wildlife and forests.",
        steps: [
          "The book lists what the Government has set up to protect wildlife and forests.",
        ],
        answer: "National parks, wildlife sanctuaries, bird sanctuaries and biosphere reserves.",
      },
      practiceSet: [
        { prompt: "Why does the world need Brazil's rainforests to be conserved?", answer: "They release a large amount of oxygen and help reduce carbon dioxide: they are the 'lungs of the world'" },
        { prompt: "How much forest land in Brazil had degraded in 2016, as per the survey in the book?", answer: "Approximately 5831 sq. km" },
        { prompt: "Which two large animals of India are named as decreasing day by day?", answer: "Tigers and elephants" },
      ],
      traps: [
        {
          title: "Stay with the book's issues",
          body: "Answer with the issues the chapter names: **smuggling, Roca, deforestation and pollution** for Brazil, **poaching, pollution and deforestation** for India, plus the species at risk. Write them for **both** countries, point by point.",
        },
      ],
    },
  ],
};
