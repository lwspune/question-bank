import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EE_ENERGY_FLOW_NOTE: SubtopicNote = {
  subtopicName: "Energy Flow",
  title: "Energy Flow, Trophic Levels and Food Chains",
  oneLineDefinition:
    "How the sun's energy enters through producers and moves one way through the trophic levels, the three kinds of food chain, food webs, and Lindeman's 10% law.",
  whyItMatters:
    "Five questions. The 2026 board paper asked a 10% law sum: how much of 5000 J reaches the secondary consumers. The exercise asks the trophic level of zooplankton, what secondary consumers are, the share of PAR in sunlight, and food chain against food web.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbee-trophic-levels",
      name: "Trophic levels, food chains and food webs",
      intuition:
        "Every animal eats plants or eats something that ate plants. Count the steps from the plant and you get the trophic level. A food chain follows one line of eating; in nature the lines cross, because most animals eat more than one thing, and the crossing lines make a food web.",
      definition:
        "Producers and consumers:\n" +
        "- **Producers** (autotrophs) make food from inorganic materials using sunlight: herbaceous and woody plants on land, **phytoplankton** and algae in water.\n" +
        "- **Consumers** (heterotrophs): **primary consumers** (herbivores) eat plants, **secondary consumers** (carnivores) eat herbivores, **tertiary consumers** eat carnivores.\n" +
        "- Energy flows **one way**: sun, producers, consumers. It cannot go back and is used only once.\n\n" +
        "Food chains:\n" +
        "- Food chains are always **straight** and usually have **four or five** trophic levels.\n" +
        "- Three types: **grazing**, **detritus** and **parasitic**.\n" +
        "- **Grazing food chain (GFC):** begins with producers, for example grass, deer, leopard.\n" +
        "- **Detritus food chain (DFC):** begins with **dead organic matter**; its decomposers (fungi and bacteria) are **saprotrophs**.\n" +
        "- Food chains do not exist in isolation; they interconnect to form a **food web**, which keeps the ecosystem **stable**.",
      table: {
        columns: ["Trophic level", "Organisms", "Examples"],
        rows: [
          { cells: ["First", "Producers (photoautotrophs)", "Phytoplankton, grass, trees"] },
          {
            cells: ["Second", "Primary consumers (herbivores)", "Zooplankton, grasshopper, cow"],
            pyqExampleId: "31cdb1b1-dc10-48ed-9c3f-cc4700ae685d",
          },
          {
            cells: ["Third", "Secondary consumers (carnivores)", "Birds, fish, wolf"],
            pyqExampleId: "44a38f13-fcd0-409a-b037-31936e3c0c55",
          },
          { cells: ["Fourth", "Tertiary consumers (top carnivores)", "Man, lion"] },
        ],
      },
      pyqExampleId: "3168e74b-4ed0-41ae-afb7-cca69d9920d2",
      selfCheckExample: {
        prompt: "In a pond, fish eat zooplankton that feed on phytoplankton. Give the trophic level of each.",
        steps: [
          "Phytoplankton make food by photosynthesis: producers.",
          "Zooplankton eat producers; fish eat zooplankton.",
        ],
        answer: "Phytoplankton first, zooplankton second, fish third trophic level.",
      },
      practiceSet: [
        { prompt: "Name the three types of food chain.", answer: "Grazing, detritus and parasitic" },
        { prompt: "With what does a detritus food chain begin?", answer: "Dead organic matter (detritus)" },
        { prompt: "Which organisms are the producers in an aquatic ecosystem?", answer: "Phytoplankton and algae" },
        { prompt: "Why is the flow of energy called unidirectional?", answer: "It goes from the sun to producers to consumers and can never go back; energy is used only once" },
      ],
      traps: [
        {
          title: "Distinguish on the same points",
          body: "In food chain against food web, compare on matching points: **straight line or network**, **one or several trophic levels per organism**, **less or more stable**. Points that do not pair up lose marks.",
        },
        {
          title: "Zooplankton are consumers",
          body: "**Phyto**plankton are producers (first level); **zoo**plankton are herbivores (second level).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbee-ten-percent",
      name: "Solar energy and the 10% law",
      intuition:
        "Only a sliver of sunlight ends up in plants, and at each step up the chain most energy is lost as heat. So each level gets about a tenth of the one below. That is why there are rarely more than four or five levels: there is not enough energy left at the top.",
      definition:
        "Energy into the ecosystem:\n" +
        "- The **sun** is the only source of energy for all ecosystems except the **deep-sea** ones.\n" +
        "- Of the incident solar radiation, **less than 50%** is **photosynthetically active radiation (PAR)**.\n" +
        "- Plants capture only **2 to 10% of the PAR**, and this sustains the whole living world.\n\n" +
        "The 10% law:\n" +
        "- Given by **R. Lindeman (1942)**: only **10% of the energy** is transferred to each trophic level as net energy from the previous level. The rest is lost, mostly as **heat**.\n" +
        "- So the number of trophic levels is limited, and **shorter food chains** have more energy available at the top.",
      formula: {
        label: "Energy at the next trophic level",
        latex: "E_{n+1} = \\frac{10}{100} \\times E_n",
        symbols: [
          { symbol: "\\(E_n\\)", meaning: "energy at one trophic level" },
          { symbol: "\\(E_{n+1}\\)", meaning: "energy passed to the next trophic level" },
        ],
      },
      authoredExample: {
        prompt: "Producers in a grassland fix 20,000 J. How much energy reaches the tertiary consumers?",
        steps: [
          "Primary consumers: \\(\\frac{10}{100} \\times 20000 = 2000\\) J.",
          "Secondary consumers: \\(\\frac{10}{100} \\times 2000 = 200\\) J.",
          "Tertiary consumers: \\(\\frac{10}{100} \\times 200 = 20\\) J.",
        ],
        answer: "20 J, which is 0.1% of what the producers fixed.",
      },
      pyqExampleId: "e38145e3-8a9f-4b79-866b-7e9635407231",
      selfCheckExample: {
        prompt: "A herbivore level holds 300 J. How much did the producers hold, and how much will the secondary consumers get?",
        steps: [
          "Herbivores get 10% of the producers, so producers = 300 × 10 = 3000 J.",
          "Secondary consumers get 10% of 300 J.",
        ],
        answer: "Producers 3000 J; secondary consumers 30 J.",
      },
      practiceSet: [
        { prompt: "What share of incident solar radiation is photosynthetically active?", answer: "Less than 50%" },
        { prompt: "What share of PAR do plants capture?", answer: "2 to 10%" },
        { prompt: "Who gave the 10% law, and when?", answer: "R. Lindeman, in 1942" },
        { prompt: "1000 J reaches the producers. How much reaches the primary and secondary consumers?", answer: "100 J and 10 J" },
        { prompt: "Which ecosystems do not depend on the sun for energy?", answer: "Deep-sea ecosystems" },
      ],
      traps: [
        {
          title: "50% and 2 to 10% are different shares",
          body: "Less than **50% of sunlight** is PAR; plants capture only **2 to 10% of that PAR**. Do not give 2 to 10% as the share of PAR in sunlight.",
        },
        {
          title: "Take 10% at every step",
          body: "From producers to secondary consumers is **two** steps: 5000 J gives 500 J, then **50 J**. Stopping at 500 J answers for the herbivores.",
        },
      ],
    },
  ],
};
