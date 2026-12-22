import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_EC_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Energy Flow",
  title: "Energy Flow",
  oneLineDefinition:
    "Energy enters through producers and passes one way up the trophic levels of grazing and detritus food chains, with only about a tenth reaching each next level.",
  whyItMatters:
    "1 question, a 2025 short answer: write each trophic level of a simple grazing food chain with examples. Learn the order of levels with one example at each, and know the detritus food chain and the 10 per cent law for longer answers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbec-trophic",
      name: "Trophic levels, grazing and detritus food chains, and the 10 per cent law",
      intuition:
        "Count from the plant. Whatever makes food from sunlight is level one, whatever eats it is level two, and each eater of an eater goes one level higher. At each step most of the energy is used up or lost, so the chain stays short.",
      definition:
        "- Apart from the **deep sea hydro-thermal ecosystem**, the **sun** is the only energy source of every ecosystem. Less than half of the sunlight is **photosynthetically active radiation (PAR)**, and plants capture only **2 to 10 per cent of the PAR**.\n" +
        "- Energy moves **one way**: sun, then producers, then consumers. To stay ordered against the **second law of thermodynamics**, an ecosystem needs a constant supply of energy.\n" +
        "- A **trophic level** is an organism's place in the food chain, fixed by what it eats. **First level: producers** (green plants). **Second: primary consumers**, the herbivores. **Third: secondary consumers**, the carnivores that eat herbivores (primary carnivores). A **fourth** level holds **tertiary consumers** (secondary carnivores).\n" +
        "- The **grazing food chain (GFC)** starts from living producers. The book's example is grass, goat, man.\n" +
        "- The **detritus food chain (DFC)** starts from **dead organic matter**. Its decomposers, mainly fungi and bacteria, are **saprotrophs**: they release enzymes onto dead matter and absorb the simple products.\n" +
        "- In **water** the GFC carries most of the energy; on **land** a much larger share flows through the DFC. The two chains join at some levels, and omnivores such as cockroaches and crows link them further, making a **food web**.\n" +
        "- **10 per cent law**: only about 10 per cent of the energy at one level passes to the next. This limits the number of levels in a grazing food chain.\n" +
        "- The mass of living matter at a level at one moment is its **standing crop**, measured as biomass or as number in a unit area; dry weight gives the more accurate biomass.",
      table: {
        columns: ["Trophic level", "Name", "Example in a paddy field"],
        rows: [
          { cells: ["First", "Producer", "Paddy (rice) plants"] },
          { cells: ["Second", "Primary consumer (herbivore)", "Field rat"] },
          { cells: ["Third", "Secondary consumer (primary carnivore)", "Rat snake"] },
          { cells: ["Fourth", "Tertiary consumer (secondary carnivore)", "Hawk"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a lake the chain is phytoplankton, then zooplankton, then small fish, then heron. If the phytoplankton hold 40,000 kJ, about how much energy reaches the small fish, and what trophic level are they?",
        steps: [
          "Zooplankton get about one tenth of 40,000 kJ: 4,000 kJ.",
          "Small fish get about one tenth of 4,000 kJ: 400 kJ.",
          "Counting from the phytoplankton as the first level, the small fish are at the third level.",
        ],
        answer: "About 400 kJ; the small fish are secondary consumers at the third trophic level",
      },
      practiceSet: [
        { prompt: "What does the detritus food chain begin with?", answer: "Dead organic matter (detritus)" },
        { prompt: "In a forest, which food chain carries the larger share of energy?", answer: "The detritus food chain" },
        { prompt: "Which ecosystem does not depend on the sun for its energy?", answer: "The deep sea hydro-thermal ecosystem" },
      ],
      pyqExampleId: "9bd17159-e250-4f6a-8cf5-d64082b7b73a",
      traps: [
        {
          title: "Count the producer as the first level",
          body: "Trophic levels start at the producers. A herbivore is at the second level and a carnivore that eats it at the third, never one lower.",
        },
        {
          title: "Grazing chain in water, detritus chain on land",
          body: "The GFC is the main path of energy in aquatic ecosystems, but on land much more energy flows through the DFC.",
        },
        {
          title: "Give an example at every level",
          body: "A short answer on trophic levels that names the levels but not an organism at each one loses marks. Write the chain with arrows and label each member.",
        },
      ],
    },
  ],
};
