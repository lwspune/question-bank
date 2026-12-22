import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EC_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Energy Flow",
  title: "Energy Flow",
  oneLineDefinition:
    "Energy enters an ecosystem as sunlight trapped by producers and flows one way through consumers in grazing and detritus food chains, with only about a tenth passing to each next trophic level.",
  whyItMatters:
    "5 questions, two from Bihar Board papers of 2025 and three from 2026. MCQs asked the share of light plants capture, which animal is not a primary consumer, the other name of a secondary consumer and which organism can sit at more than one trophic level; a 2025 written answer asked the difference between a food chain and a food web.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbec-sunlight",
      name: "Sunlight, PAR and the 10 per cent law",
      intuition:
        "Sunlight is a huge income, but plants bank only a small part of it, and each animal that eats passes on only about a tenth of what it got. That is why a food chain runs out of energy after a few links.",
      definition:
        "- Except for the **deep sea hydro-thermal ecosystem**, the **sun is the only source of energy** for all ecosystems on Earth.\n" +
        "- Of the sunlight that falls, **less than 50 per cent** is **photosynthetically active radiation (PAR)**. Plants capture only **2 to 10 per cent of the PAR**, and this small amount keeps the whole living world going.\n" +
        "- Energy flows **one way**: sun to producers to consumers. Ecosystems obey the **second law of thermodynamics**, so they need a **constant supply of energy** to make their molecules against the natural tendency towards disorder.\n" +
        "- The energy at each trophic level is **less than at the level below**. The **10 per cent law** says only about 10 per cent of the energy passes from one trophic level to the next, which limits how many levels a grazing food chain can have.\n" +
        "- The living mass at a trophic level at a given time is the **standing crop**, measured as biomass or as number per unit area. Biomass as **dry weight** is the more accurate measure.",
      table: {
        columns: ["Stage", "Share of energy"],
        rows: [
          { cells: ["Sunlight reaching the ecosystem", "All of the incident radiation"] },
          { cells: ["Photosynthetically active radiation (PAR)", "Less than 50 per cent of the sunlight"] },
          { cells: ["Captured by plants", "2 to 10 per cent of the PAR"] },
          { cells: ["Passed to each next trophic level", "About 10 per cent"] },
        ],
      },
      selfCheckExample: {
        prompt: "The grasses of a meadow hold 75,000 J of energy. Using the 10 per cent law, how much reaches the herbivores, the primary carnivores and the secondary carnivores?",
        steps: [
          "Herbivores get 10 per cent of 75,000 J: 7,500 J.",
          "Primary carnivores get 10 per cent of 7,500 J: 750 J.",
          "Secondary carnivores get 10 per cent of 750 J: 75 J.",
        ],
        answer: "7,500 J, 750 J and 75 J",
      },
      practiceSet: [
        { prompt: "Name the one kind of ecosystem whose energy does not come from the sun.", answer: "The deep sea hydro-thermal ecosystem" },
        { prompt: "Which law of thermodynamics explains why an ecosystem needs a constant supply of energy?", answer: "The second law of thermodynamics" },
        { prompt: "Why is the number of trophic levels in a grazing food chain limited?", answer: "Only about 10 per cent of the energy passes to each next level, so little is left after a few levels" },
      ],
      pyqExampleId: "5d4b614b-d897-4473-a8e7-f1f0fe143346",
      traps: [
        {
          title: "10 per cent is the transfer, not the capture",
          body: "About 10 per cent passes from one trophic level to the next. The share of PAR that plants capture is a range, 2 to 10 per cent, so the option '10%' alone is the hurried pick.",
        },
        {
          title: "PAR is less than half the sunlight",
          body: "Less than 50 per cent of incident sunlight is PAR. Plants capture 2 to 10 per cent of the PAR, not of all the sunlight.",
        },
        {
          title: "The energy flow diagram carries marks",
          body: "When a long answer asks for energy flow with a diagram, draw the sun, then producers, herbivores and carnivores in boxes, arrows going one way up, heat lost at each level and dead matter going to decomposers. Label every box and arrow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbec-levels",
      name: "Consumers and trophic levels",
      intuition:
        "A trophic level is a step on the ladder of who eats whom. Plants stand on the first step, the plant eaters on the second, and the animals that eat plant eaters on the third.",
      definition:
        "- All animals depend on plants for food, directly or indirectly, so they are **consumers** (heterotrophs).\n" +
        "- Plant eaters are the **primary consumers** or **herbivores**. NCERT's examples are insects, birds and mammals in land ecosystems and molluscs in water; zooplankton graze on phytoplankton.\n" +
        "- Animals that eat herbivores are **carnivores**, more correctly **primary carnivores**, though they are **secondary consumers**.\n" +
        "- Animals that feed on primary carnivores are **secondary carnivores** (tertiary consumers).\n" +
        "- The place an organism holds in a food chain, set by what it eats, is its **trophic level**: producers first, herbivores second, carnivores third. Each level depends on the one below for its energy.",
      table: {
        columns: ["Trophic level", "Consumer name", "Carnivore name", "Example"],
        rows: [
          { cells: ["First", "Producer", "Not a carnivore", "Wheat plant, phytoplankton"] },
          { cells: ["Second", "Primary consumer", "Herbivore", "Rabbit, locust, zooplankton"] },
          { cells: ["Third", "Secondary consumer", "Primary carnivore", "Fox, frog"] },
          { cells: ["Fourth", "Tertiary consumer", "Secondary carnivore", "Eagle eating snakes"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the chain paddy plant, rat, cobra, eagle, give the trophic level and both names (consumer and carnivore) of the cobra.",
        steps: [
          "The paddy plant is the producer (first level) and the rat eats it (second level, primary consumer).",
          "The cobra eats the rat, a herbivore, so it is at the third level.",
        ],
        answer: "Third trophic level; secondary consumer and primary carnivore",
      },
      practiceSet: [
        { prompt: "Which animals does NCERT name as herbivores of aquatic ecosystems?", answer: "Molluscs" },
        { prompt: "What is the trophic level of a herbivore?", answer: "The second trophic level" },
        { prompt: "What are tertiary consumers also called?", answer: "Secondary carnivores" },
      ],
      pyqExampleId: "07cad9c2-fdfb-49c5-bd74-6fa61a912c78",
      traps: [
        {
          title: "Primary carnivore is a secondary consumer",
          body: "The word 'primary' moves when you switch names: an animal that eats herbivores is the first carnivore but the second consumer. Secondary carnivores are the tertiary consumers.",
        },
        {
          title: "A meat eater is never a primary consumer",
          body: "Primary consumers eat plants. In a list of cow, grasshopper, zooplankton and a flesh eater, the flesh eater is the odd one out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbec-chainweb",
      name: "Food chains, food webs and the detritus chain",
      intuition:
        "A food chain is one line of eating, like a single road. A food web is the whole road map of a district, where many roads cross. When one road is blocked, traffic can take another, which is why a web keeps an ecosystem steady.",
      definition:
        "- A **food chain** is a single series of organisms, each eaten by the next, along which energy passes. A **grazing food chain (GFC)** starts with living plants: grass, goat, man.\n" +
        "- The **detritus food chain (DFC)** starts with **dead organic matter** and is made of decomposers, mainly fungi and bacteria. Death of an organism is the start of the detritus food chain.\n" +
        "- In **water** the GFC is the main path of energy flow; on **land** a much larger share of energy flows through the DFC.\n" +
        "- The two chains join at some levels: some DFC organisms are eaten by GFC animals, and **omnivores** such as cockroaches and crows eat many kinds of food. These links turn chains into a **food web**.\n" +
        "- An animal that eats many kinds of food can sit at **more than one trophic level**. A fish that eats plankton, small animals and other fish can be a primary, secondary or tertiary consumer.\n" +
        "- **Primary producers** are green plants that make food from inorganic materials using sunlight (primary productivity). Consumers that build new tissue from the food they eat are sometimes called **secondary producers** (secondary productivity).",
      table: {
        columns: ["Point", "Food chain", "Food web"],
        rows: [
          { cells: ["What it is", "One straight series of who eats whom", "Many food chains joined together"] },
          { cells: ["Food of each organism", "One kind of food, one kind of enemy", "Many kinds of food and many enemies"] },
          { cells: ["Effect on the ecosystem", "Loss of one link breaks the chain", "Another food can be used, so the ecosystem stays stable"] },
          { cells: ["Example", "Grass, rabbit, fox", "Grass eaten by rabbit and deer, which are eaten by fox and tiger"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bear eats berries and also catches salmon that feed on small plant-eating fish. At which trophic levels can the bear sit, and what does such an animal turn food chains into?",
        steps: [
          "Eating berries makes the bear a primary consumer, at the second level.",
          "The small fish are at the second level and the salmon at the third, so eating salmon puts the bear at the fourth.",
          "An animal feeding at several levels joins separate chains together.",
        ],
        answer: "The second level and a higher one (the fourth); it links chains into a food web",
      },
      practiceSet: [
        { prompt: "With what does a detritus food chain begin?", answer: "Dead organic matter (detritus)" },
        { prompt: "In which kind of ecosystem does most energy flow through the detritus food chain?", answer: "A terrestrial (land) ecosystem" },
        { prompt: "Name two omnivores NCERT gives as linking food chains.", answer: "Cockroaches and crows" },
      ],
      pyqExampleId: "c5f0adc7-f5e4-48d0-95d6-4cfb5bd3ff3a",
      traps: [
        {
          title: "Phytoplankton and zooplankton have fixed levels",
          body: "Phytoplankton are always producers and zooplankton always primary consumers. An animal with a mixed diet, such as a fish, is the one that can occupy more than one trophic level.",
        },
        {
          title: "A 'distinguish' answer needs both sides",
          body: "Write each difference as a pair, one point for the food chain and the matching point for the food web, best as a table. A point on one side only earns nothing.",
        },
        {
          title: "Pick the parts you know in an 'any two' question",
          body: "The 2025 question offered food chain and food web, primary and secondary producer, and aestivation and hibernation, which is from Organisms and Populations. Answer the two this chapter teaches.",
        },
      ],
    },
  ],
};
