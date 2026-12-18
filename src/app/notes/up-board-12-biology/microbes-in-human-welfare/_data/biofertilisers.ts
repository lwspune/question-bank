import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_MW_BIOFERTILISERS_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biofertilisers",
  title: "Microbes as Biofertilisers",
  oneLineDefinition:
    "Biofertilisers are organisms that enrich the soil: nitrogen-fixing bacteria, free-living or in root nodules, nitrogen-fixing cyanobacteria, and fungi that form mycorrhiza and pass phosphorus to plants.",
  whyItMatters:
    "17 UP Board questions, the most in this chapter, in every year from 2023 to 2026. The board asks what biofertilisers are and how they enrich the soil, names of nitrogen-fixing bacteria and cyanobacteria (asked again and again), the role of legumes, Rhizobium for a farmer, the difference from chemical fertilisers, and mycorrhiza twice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbmw-nfix",
      name: "Nitrogen-fixing bacteria and cyanobacteria",
      intuition:
        "Some microbes turn atmospheric nitrogen into forms plants can use: some inside root nodules, some free in the soil, some floating in paddy water and making their own food.",
      definition:
        "- Overuse of **chemical fertilisers** pollutes the environment, so there is pressure to switch to **organic farming**, the use of **biofertilisers**.\n" +
        "- **Biofertilisers** are organisms that **enrich the nutrient quality of the soil**. Their main sources are **bacteria, fungi and cyanobacteria**.\n" +
        "- **Rhizobium** forms **nodules on the roots of leguminous plants** by **symbiotic** association and fixes atmospheric nitrogen into organic forms the plant uses.\n" +
        "- **Azospirillum** and **Azotobacter** fix nitrogen while **free-living in the soil**.\n" +
        "- **Cyanobacteria** are **autotrophic** microbes of water and land, many of which fix nitrogen, e.g., **Anabaena, Nostoc, Oscillatoria**. In **paddy fields** they are an important biofertiliser. Blue-green algae also **add organic matter** to the soil.\n" +
        "- Commercial biofertilisers help farmers replenish soil nutrients and **reduce dependence on chemical fertilisers**.",
      table: {
        columns: ["Biofertiliser", "Examples", "Where it works"],
        rows: [
          {
            cells: ["Symbiotic bacteria", "Rhizobium", "Root nodules of legumes"],
          },
          { cells: ["Free-living bacteria", "Azospirillum, Azotobacter", "In the soil"] },
          {
            cells: ["Cyanobacteria", "Anabaena, Nostoc, Oscillatoria", "Water and land; paddy fields"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer grows rice in flooded fields and wants to cut down urea. Which group of biofertilisers suits the field, and give one example?",
        steps: [
          "Paddy fields are flooded, where cyanobacteria thrive.",
          "Cyanobacteria such as Anabaena fix nitrogen and are an important biofertiliser in paddy fields.",
        ],
        answer: "Cyanobacteria, such as Anabaena or Nostoc",
      },
      practiceSet: [
        { prompt: "Name two free-living nitrogen-fixing bacteria.", answer: "Azospirillum and Azotobacter" },
        { prompt: "What are the three main sources of biofertilisers?", answer: "Bacteria, fungi and cyanobacteria" },
        { prompt: "Besides nitrogen, what do blue-green algae add to the soil?", answer: "Organic matter" },
      ],
      pyqExampleId: "2466d4ff-4ffe-4d74-af95-7a6a5f214565",
      traps: [
        {
          title: "Rhizobium is not free-living",
          body: "Rhizobium fixes nitrogen in root nodules of legumes. Azospirillum and Azotobacter are the free-living ones.",
        },
        {
          title: "Cyanobacteria make their own food",
          body: "Anabaena, Nostoc and Oscillatoria are autotrophs that also fix nitrogen. Rhizobium fixes nitrogen but is not an autotroph.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbmw-mycorrhiza",
      name: "Mycorrhiza",
      intuition:
        "The fungus reaches into the soil like extra roots and hands the plant phosphorus; the plant grows stronger and hardier.",
      definition:
        "- Fungi form **symbiotic associations with plants** called **mycorrhiza**. Many members of the genus **Glomus** form mycorrhiza.\n" +
        "- The fungal partner **absorbs phosphorus** from the soil and **passes it to the plant**.\n" +
        "- Such plants also show **resistance to root-borne pathogens**, **tolerance to salinity and drought**, and an overall **increase in growth and development**.",
      table: {
        columns: ["Benefit to the plant", "Detail"],
        rows: [
          {
            cells: ["Phosphorus", "The fungus absorbs it from soil and passes it on"],
          },
          { cells: ["Protection", "Resistance to root-borne pathogens"] },
          { cells: ["Hardiness", "Tolerance to salinity and drought"] },
          { cells: ["Growth", "Overall increase in growth and development"] },
        ],
      },
      selfCheckExample: {
        prompt: "Crops in a dry, slightly salty field are given a Glomus biofertiliser. List two ways the crop gains.",
        steps: [
          "Glomus forms mycorrhiza; the fungus passes phosphorus from the soil to the plant.",
          "Plants with mycorrhiza also tolerate salinity and drought better.",
        ],
        answer: "More phosphorus from the soil, and better tolerance of drought and salinity",
      },
      practiceSet: [
        { prompt: "Name a genus of fungi that forms mycorrhiza.", answer: "Glomus" },
        { prompt: "Which nutrient does the mycorrhizal fungus pass to the plant?", answer: "Phosphorus" },
      ],
      pyqExampleId: "ffaa4c2a-e724-4ce3-a962-c36f7728f217",
      traps: [
        {
          title: "Mycorrhiza gives phosphorus, not nitrogen",
          body: "Glomus absorbs phosphorus for the plant. It does not fix atmospheric nitrogen.",
        },
        {
          title: "It is a fungus",
          body: "Mycorrhiza is an association of a fungus with plant roots. Do not list Glomus among the bacteria.",
        },
      ],
    },
  ],
};
