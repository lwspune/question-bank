import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EC_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Energy Flow",
  title: "Energy Flow",
  oneLineDefinition:
    "Energy from the sun enters through producers and flows one way through trophic levels, along grazing food chains that start with living plants and detritus food chains that start with dead matter.",
  whyItMatters:
    "3 questions. The 2025 paper asked for a linear diagram of the trophic levels; the 2026 paper asked whether a sparrow can sit at more than one trophic level, and had a one-word part on the food chain that begins with dead organic matter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbec-foodchain",
      name: "Trophic levels, the grazing food chain and the detritus food chain",
      intuition:
        "Write the chain as a row of arrows, each arrow pointing from the eaten to the eater. The first box is always a green plant or dead matter, and every box you add is one trophic level higher.",
      definition:
        "- Except for the **deep sea hydro-thermal ecosystem**, the **sun** is the only source of energy for all ecosystems. Of the sunlight falling on earth, less than half is **photosynthetically active radiation (PAR)**, and plants capture only **2 to 10 per cent of the PAR**.\n" +
        "- Energy flows **unidirectionally**: from the sun to producers and then to consumers. Ecosystems obey the **second law of thermodynamics**, so they need a constant supply of energy.\n" +
        "- A **trophic level** is the specific place an organism holds in a food chain according to its source of food. **1st**: producers (plants). **2nd**: primary consumers (herbivores). **3rd**: secondary consumers (carnivores). **4th**: tertiary consumers (top carnivores).\n" +
        "- **Linear representation**: write the levels in a row joined by arrows, from producer to top carnivore, and put an organism under each.\n" +
        "- **Grazing food chain (GFC)**: begins with living green plants. **Detritus food chain (DFC)**: begins with **dead organic matter**. Its decomposers are heterotrophs, mainly **fungi and bacteria**, also called **saprotrophs**: they secrete digestive enzymes onto dead matter and absorb the simple products.\n" +
        "- In an **aquatic** ecosystem the **GFC** is the major path of energy flow; in a **terrestrial** ecosystem a much larger part of energy flows through the **DFC**.\n" +
        "- Only about **10 per cent** of the energy at one trophic level passes to the next (the 10 per cent law), so a grazing food chain has only a few levels.",
      table: {
        columns: ["Trophic level", "Who is there", "Example in a Narmada river chain"],
        rows: [
          { cells: ["1st", "Producer", "Phytoplankton"] },
          { cells: ["2nd", "Primary consumer (herbivore)", "Zooplankton"] },
          { cells: ["3rd", "Secondary consumer (carnivore)", "Small fish"] },
          { cells: ["4th", "Tertiary consumer (top carnivore)", "Crocodile or fishing eagle"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the Kanha meadow chain grass, then chital deer, then tiger, give the trophic level of each member and name the kind of food chain.",
        steps: [
          "Grass is the green producer: 1st trophic level.",
          "Chital eat the grass: primary consumers, 2nd trophic level.",
          "The tiger eats the chital: secondary consumer, 3rd trophic level.",
          "The chain starts with a living plant, so it is a grazing food chain.",
        ],
        answer: "Grass 1st, chital 2nd, tiger 3rd; a grazing food chain",
      },
      practiceSet: [
        { prompt: "Name the food chain that begins with living green plants.", answer: "Grazing food chain (GFC)" },
        { prompt: "Why are decomposers called saprotrophs?", answer: "They secrete digestive enzymes onto dead matter and absorb the simple products" },
        { prompt: "In which kind of ecosystem does most energy flow through the detritus food chain?", answer: "A terrestrial ecosystem" },
      ],
      pyqExampleId: "af37046a-8432-46de-a90d-dbcbd32cebbc",
      traps: [
        {
          title: "The arrow points to the eater",
          body: "In a food chain the arrow shows the direction of energy flow, from the organism eaten to the one that eats it. Arrows drawn the other way make the diagram wrong.",
        },
        {
          title: "Detritus food chain starts with dead matter",
          body: "A one-word answer for the chain that begins with dead organic matter is the detritus food chain, not the decomposer chain or the grazing food chain.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbec-twolevels",
      name: "One species at more than one trophic level, and the food web",
      intuition:
        "A level is a job, not a name tag. When a crow pecks grain it is doing a herbivore's job; when it snatches a lizard it is doing a carnivore's job. The same bird holds two places on the same day.",
      definition:
        "- A **trophic level represents a functional level, not a species as such**. A species may occupy **more than one trophic level** in the same ecosystem at the same time.\n" +
        "- NCERT's example is the **sparrow**: it is a **primary consumer** when it eats seeds, fruits and peas, and a **secondary consumer** when it eats insects and worms.\n" +
        "- Grazing and detritus food chains are joined at some levels. Some organisms of the DFC are prey to animals of the GFC, and in a natural ecosystem animals like **cockroaches and crows** are **omnivores**. These natural links among food chains make a **food web**.\n" +
        "- Because one species can work at several levels, a simple chain or a pyramid cannot show it fully; this is one limitation of ecological pyramids.",
      table: {
        columns: ["Organism", "Lower level when it eats", "Higher level when it eats"],
        rows: [
          { cells: ["Sparrow", "Seeds, fruits, peas (primary consumer)", "Insects, worms (secondary consumer)"] },
          { cells: ["Crow", "Grain and fruit (primary consumer)", "Lizards and insects (secondary or higher)"] },
          { cells: ["Human", "Rice, vegetables (primary consumer)", "Fish or meat (secondary or higher)"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bear eats berries in the morning and fish in the evening. Is it at one trophic level or more, and which?",
        steps: [
          "Berries are produce of plants, so eating them makes the bear a primary consumer.",
          "Fish are animals, so eating them puts the bear at a higher level, as a secondary or tertiary consumer.",
        ],
        answer: "More than one: a primary consumer on berries and a secondary or higher consumer on fish",
      },
      practiceSet: [
        { prompt: "Is a trophic level a species or a function?", answer: "A function: one species can hold more than one trophic level" },
        { prompt: "What is formed by the natural links among food chains?", answer: "A food web" },
      ],
      pyqExampleId: "3ee0d7c7-83bc-4b5d-99c7-08a7a12af529",
      traps: [
        {
          title: "Give the food at each level",
          body: "Saying 'yes, a sparrow is at more than one level' earns half the marks. Write what it eats as a primary consumer and what it eats as a secondary consumer.",
        },
        {
          title: "Omnivores link chains, they do not break them",
          body: "An omnivore is not outside the food chain. It joins grazing and detritus chains into a food web.",
        },
      ],
    },
  ],
};
