import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_EC_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Energy Flow",
  title: "Energy Flow",
  oneLineDefinition:
    "Energy flows one way, from the sun to producers and on to consumers, through grazing and detritus food chains, and only about 10 per cent of it passes to each next trophic level.",
  whyItMatters:
    "10 UP Board questions, in 2024, 2025 and 2026. Energy flow with a diagram is asked four times, along with trophic levels, the food chain, the detritus food chain, the 10 per cent law, and an MCQ on a secondary consumer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbec-input",
      name: "Solar input, standing crop and the 10 per cent law",
      intuition:
        "Plants catch only a sliver of the sunlight, and every step up the food chain keeps only about a tenth of what came before.",
      definition:
        "- Except for the **deep sea hydro-thermal ecosystem**, the **sun is the only source of energy** for all ecosystems on Earth.\n" +
        "- Of the incident solar radiation, **less than 50 per cent** is **photosynthetically active radiation (PAR)**. Plants capture only **2-10 per cent of the PAR**, and this small amount sustains the entire living world.\n" +
        "- Plants and photosynthetic bacteria (**autotrophs**) fix the sun's energy to make food from simple inorganic materials; green plants are called **producers**. Energy flows **one way**: sun to producers to consumers.\n" +
        "- Ecosystems obey the **Second Law of thermodynamics**: they need a **constant supply of energy** to synthesise the molecules they require, to counteract the universal tendency towards **increasing disorderliness**.\n" +
        "- Each trophic level has a certain mass of living material at a particular time, the **standing crop**. It is measured as **biomass** or as **number in a unit area**; biomass as **dry weight** is more accurate.\n" +
        "- Energy **decreases at successive trophic levels**. The number of trophic levels in a grazing food chain is restricted by the **10 per cent law**: only about 10 per cent of the energy passes from one trophic level to the next.",
      table: {
        columns: ["Stage", "Share of energy"],
        rows: [
          {
            cells: ["Photosynthetically active radiation", "Less than 50 per cent of incident solar radiation"],
          },
          {
            cells: ["Captured by plants", "Only 2-10 per cent of the PAR"],
          },
          {
            cells: ["Passed to the next trophic level", "About 10 per cent (the 10 per cent law)"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Herbivores in a field hold 5,000 kJ of energy. Using the 10 per cent law, about how much reaches the secondary carnivores?",
        steps: [
          "Primary carnivores get about 10 per cent: 500 kJ.",
          "Secondary carnivores get about 10 per cent of that: 50 kJ.",
        ],
        answer: "About 50 kJ",
      },
      practiceSet: [
        { prompt: "Name the one kind of ecosystem whose energy does not come from the sun.", answer: "The deep sea hydro-thermal ecosystem" },
        { prompt: "What is the standing crop?", answer: "The mass of living material at a trophic level at a particular time" },
        { prompt: "Why is dry weight a better measure of biomass?", answer: "It is more accurate than fresh weight" },
      ],
      pyqExampleId: "b06613f0-1dd6-4c67-9776-758e4716750c",
      traps: [
        {
          title: "2-10 per cent of PAR, not of all sunlight",
          body: "Plants capture 2-10 per cent of the photosynthetically active radiation, which is itself less than half of the incident sunlight.",
        },
        {
          title: "Standing crop is not productivity",
          body: "Standing crop is the living mass present at one time; productivity is a rate of production.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbec-foodchains",
      name: "Grazing and detritus food chains",
      intuition:
        "One chain starts with a living plant being eaten; the other starts with something dead being broken down.",
      definition:
        "- No energy trapped in an organism stays there for ever: it is passed on to a consumer or the organism dies. **Death of an organism is the beginning of the detritus food chain**.\n" +
        "- A **grazing food chain (GFC)** starts with **living producers**: grass, goat, man.\n" +
        "- The **detritus food chain (DFC)** begins with **dead organic matter**. It is made of **decomposers**, heterotrophs that are mainly **fungi and bacteria**, also called **saprotrophs**. They secrete digestive enzymes that break dead matter into simple inorganic materials, which they absorb.\n" +
        "- In an **aquatic** ecosystem the **GFC is the major conduit** for energy flow. In a **terrestrial** ecosystem a **much larger fraction of energy flows through the DFC** than through the GFC.\n" +
        "- The DFC may be **connected to the GFC** at some levels: some DFC organisms are prey to GFC animals, and some animals, like cockroaches and crows, are **omnivores**. Such interconnections make a **food web**.",
      table: {
        columns: ["Feature", "Grazing food chain", "Detritus food chain"],
        rows: [
          {
            cells: ["Starts with", "Living producers, such as grass", "Dead organic matter (detritus)"],
          },
          {
            cells: ["Main organisms", "Producers and consumers", "Decomposers, mainly fungi and bacteria (saprotrophs)"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A crow eats both grain and dead animals. How does such an animal turn separate food chains into a food web?",
        steps: [
          "Eating grain puts the crow in a grazing food chain.",
          "Feeding on dead matter links it to the detritus food chain, so the chains interconnect into a web.",
        ],
        answer: "As an omnivore it links the grazing and detritus food chains, forming a food web",
      },
      practiceSet: [
        { prompt: "With what does a detritus food chain begin?", answer: "Dead organic matter (detritus)" },
        { prompt: "Why are decomposers called saprotrophs?", answer: "They obtain energy and nutrients by degrading dead organic matter" },
      ],
      pyqExampleId: "ac4cf5df-a4ab-42ab-8590-81f1a14d3a1a",
      traps: [
        {
          title: "Land runs on detritus",
          body: "In a terrestrial ecosystem a much larger fraction of energy flows through the detritus food chain; the grazing food chain dominates only in water.",
        },
        {
          title: "Zooplankton are not decomposers",
          body: "Zooplankton are consumers in a grazing food chain; the detritus food chain runs on fungi and bacteria.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbec-trophic",
      name: "Trophic levels",
      intuition:
        "An animal's trophic level is set by what it eats, not by what kind of animal it is.",
      definition:
        "- All animals depend on plants, directly or indirectly, for food, so they are **consumers** (heterotrophs).\n" +
        "- Animals that feed on producers are **primary consumers**, the herbivores: insects, birds and mammals on land, and molluscs in water.\n" +
        "- Animals that eat the herbivores are **primary carnivores**, though they are **secondary consumers**; those that eat primary carnivores are **secondary carnivores**.\n" +
        "- The place an organism occupies in a food chain, by its source of food, is its **trophic level**. Producers are at the **first** trophic level, herbivores (primary consumers) at the **second**, carnivores (secondary consumers) at the **third**.\n" +
        "- Organisms at each trophic level depend on those at the lower level for their energy.\n" +
        "- The animal at the end of a grazing food chain, eaten by no other animal, is the **top carnivore**. **Detritivores** such as the earthworm break down detritus and belong to the **detritus food chain**.",
      table: {
        columns: ["Trophic level", "Who occupies it"],
        rows: [
          { cells: ["First", "Producers: green plants, phytoplankton"] },
          {
            cells: ["Second", "Herbivores (primary consumers), such as zooplankton in a lake"],
          },
          { cells: ["Third", "Primary carnivores (secondary consumers)"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the chain grass, goat, man, name the trophic level and the kind of consumer each member is.",
        steps: [
          "Grass is the producer, at the first trophic level.",
          "The goat eats the producer: primary consumer, second trophic level.",
          "Man eats the goat: secondary consumer, third trophic level.",
        ],
        answer: "Grass: producer (first); goat: primary consumer (second); man: secondary consumer (third)",
      },
      practiceSet: [
        { prompt: "Give the herbivores NCERT names for aquatic ecosystems.", answer: "Molluscs" },
        { prompt: "What is a primary carnivore called as a consumer?", answer: "A secondary consumer" },
      ],
      pyqExampleId: "9b23e5ea-1b1c-4b2f-9dd8-c992fc7ce737",
      traps: [
        {
          title: "Primary carnivore, secondary consumer",
          body: "An animal that eats herbivores is a primary carnivore but a secondary consumer, at the third trophic level.",
        },
        {
          title: "Producers have the largest population",
          body: "In most ecosystems the producers at the first trophic level are the most numerous. A single big tree carrying many insects is the exception.",
        },
      ],
    },
  ],
};
