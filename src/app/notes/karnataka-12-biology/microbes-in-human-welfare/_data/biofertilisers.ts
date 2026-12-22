import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MW_BIOFERTILISERS_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biofertilisers",
  title: "Microbes as Biofertilisers",
  oneLineDefinition:
    "Biofertilisers are organisms that enrich the soil's nutrients: nitrogen-fixing bacteria and cyanobacteria add nitrogen, and mycorrhizal fungi such as Glomus bring phosphorus to the plant.",
  whyItMatters:
    "2 questions: a 5-mark description of the role of microbes as biofertilisers in 2024, and a 2025 fill in the blank on the genus that forms mycorrhiza and absorbs phosphorus (Glomus).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmw-nfixers",
      name: "Nitrogen fixers: Rhizobium, free-living bacteria and cyanobacteria",
      intuition:
        "Air is mostly nitrogen, but plants cannot use it as gas. These microbes turn it into forms the plant can take up, so the farmer needs to buy less fertiliser.",
      definition:
        "- Overuse of **chemical fertilisers** has added greatly to pollution, so there is pressure to switch to **organic farming**, that is, to **biofertilisers**.\n" +
        "- **Biofertilisers** are organisms that **enrich the nutrient quality of the soil**. Their main sources are **bacteria, fungi and cyanobacteria**.\n" +
        "- **Symbiotic bacteria:** **Rhizobium** forms **nodules** on the roots of **leguminous plants** and fixes atmospheric nitrogen into **organic forms** the plant uses.\n" +
        "- **Free-living bacteria** in the soil, such as **Azospirillum and Azotobacter**, also fix atmospheric nitrogen and enrich the soil.\n" +
        "- **Cyanobacteria** are **autotrophic** microbes of water and land; many fix nitrogen, for example **Anabaena, Nostoc and Oscillatoria**. In **paddy fields** they are an important biofertiliser, and these blue-green algae also **add organic matter** to the soil.\n" +
        "- **Fungi** form **mycorrhiza** with roots and supply phosphorus (next concept).\n" +
        "- Farmers in India now buy biofertilisers to **replenish soil nutrients** and **depend less on chemical fertilisers**.",
      table: {
        columns: ["Group", "Examples", "What it gives the soil or plant"],
        rows: [
          {
            cells: ["Symbiotic bacteria", "Rhizobium in legume root nodules", "Fixed nitrogen in organic forms"],
            pyqExampleId: "ab8e2381-cde9-4199-82b3-09a26d90ab85",
            noteAmber: "Board 2024 asked the whole role of microbes as biofertilisers for 5 marks.",
          },
          { cells: ["Free-living bacteria", "Azospirillum, Azotobacter", "Nitrogen fixed in the soil"] },
          { cells: ["Cyanobacteria", "Anabaena, Nostoc, Oscillatoria", "Fixed nitrogen and organic matter, mainly in paddy fields"] },
          { cells: ["Mycorrhizal fungi", "Glomus", "Phosphorus absorbed from the soil"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two neighbours grow gram (a legume) and wheat on the same kind of soil. The gram farmer uses less nitrogen fertiliser. Explain why.",
        steps: [
          "Gram is a leguminous plant, so Rhizobium forms nodules on its roots.",
          "Rhizobium fixes atmospheric nitrogen into organic forms that the gram plant uses as nutrient.",
          "Wheat has no such root nodules, so its nitrogen must come from the soil or from fertiliser.",
        ],
        answer: "Rhizobium in the root nodules of gram fixes atmospheric nitrogen for the plant; wheat has no nodules",
      },
      practiceSet: [
        { prompt: "Name a bacterium that fixes nitrogen while free-living in the soil.", answer: "Azotobacter or Azospirillum" },
        { prompt: "In fields of which crop do cyanobacteria serve as an important biofertiliser?", answer: "Paddy (rice)" },
        { prompt: "Give two nitrogen-fixing cyanobacteria.", answer: "Any two of Anabaena, Nostoc and Oscillatoria" },
      ],
      pyqExampleId: "ab8e2381-cde9-4199-82b3-09a26d90ab85",
      traps: [
        {
          title: "Symbiotic versus free-living",
          body: "Rhizobium fixes nitrogen only in the root nodules of legumes. Azotobacter and Azospirillum do it while free-living in the soil. Do not put them in one group.",
        },
        {
          title: "A 5-mark answer needs all three sources",
          body: "Bacteria, fungi and cyanobacteria are the three main sources. An answer that describes only Rhizobium covers one of them and loses most of the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabmw-mycorrhiza",
      name: "Mycorrhiza and Glomus",
      intuition:
        "The fungus and the root live as partners: the fungus collects phosphorus from the soil and hands it to the plant, and the plant ends up tougher as well as better fed.",
      definition:
        "- **Mycorrhiza** is a **symbiotic association** of a **fungus** with the **roots** of a plant.\n" +
        "- Many members of the genus **Glomus** form mycorrhiza.\n" +
        "- The fungal partner **absorbs phosphorus** from the soil and **passes it to the plant**.\n" +
        "- Plants with mycorrhiza also show **resistance to root-borne pathogens**, **tolerance to salinity and drought**, and an **overall increase in growth and development**.",
      table: {
        columns: ["Benefit to the plant", "From mycorrhiza"],
        rows: [
          {
            cells: ["Nutrient", "Phosphorus absorbed by the fungus and passed on"],
            pyqExampleId: "cacff089-eb1f-487b-b2c6-80f6e5a44956",
            noteAmber: "Board 2025 asked the genus as a fill in the blank: Glomus.",
          },
          { cells: ["Protection", "Resistance to root-borne pathogens"] },
          { cells: ["Stress", "Tolerance to salinity and drought"] },
          { cells: ["Growth", "Overall increase in growth and development"] },
        ],
      },
      selfCheckExample: {
        prompt: "Apart from getting phosphorus, list three ways a plant with mycorrhiza does better than one without it.",
        steps: [
          "NCERT lists the extra benefits of the association after the phosphorus supply.",
          "They are resistance to root-borne pathogens, tolerance to salinity and drought, and better overall growth.",
        ],
        answer: "It resists root-borne pathogens, tolerates salinity and drought, and grows and develops better overall",
      },
      practiceSet: [
        { prompt: "What is mycorrhiza?", answer: "A symbiotic association between a fungus and the roots of a plant" },
        { prompt: "Which three groups of organisms are the main sources of biofertilisers?", answer: "Bacteria, fungi and cyanobacteria" },
      ],
      pyqExampleId: "cacff089-eb1f-487b-b2c6-80f6e5a44956",
      traps: [
        {
          title: "Glomus, not Trichophyton",
          body: "The blank's word list also gives Trichophyton, another fungus. Trichophyton causes ringworm; Glomus forms mycorrhiza.",
        },
        {
          title: "Phosphorus, not nitrogen",
          body: "The mycorrhizal fungus brings phosphorus to the plant. Nitrogen fixing belongs to Rhizobium, the free-living bacteria and the cyanobacteria.",
        },
      ],
    },
  ],
};
