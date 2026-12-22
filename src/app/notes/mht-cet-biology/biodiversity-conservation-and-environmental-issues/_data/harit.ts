import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BC_HARIT_NOTE: SubtopicNote = {
  subtopicName: "Mission Harit Maharashtra",
  title: "Mission Harit Maharashtra and the Miyawaki Method",
  oneLineDefinition:
    "Maharashtra's 2016 drive to plant 50 crore trees in four years, its helpline and app, its yearly sapling counts, and the Miyawaki method of dense native planting used in its pilot plantations.",
  whyItMatters:
    "1 question, from the 23 April 2026 Shift I paper: which department ran the Miyawaki pilot plantations with the State Forest Department. Learn the two departments together, and the book's few numbers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbc-harit",
      name: "Mission Harit Maharashtra and Miyawaki forests",
      intuition:
        "Most plantation drives scatter saplings and wait decades. A Miyawaki plot packs native saplings so close, in layers, that they race each other upward towards the light, and a small dense forest stands within a few years.",
      definition:
        "- In **2016** the Government of Maharashtra took up a project to plant **50 crore trees in four years**, with yearly targets for each district, in line with the National Forest Policy's aim of **33%** forest cover.\n" +
        "- A 24 hour toll free helpline **1926, 'Hello Forest'**, gives information on planting and protection; the Forest Department's app **'My Plants'** records the number, species and place of each plantation.\n" +
        "- Saplings planted: **2.87 crore (2016)**, **5.17 crore (2017)** and **15.17 crore (2018)**; the **2019** target of **33 crore** was launched at **Anandwan, Warora**.\n" +
        "- The drive adopted the Japanese **Miyawaki method**. The **State Forest Department and the Social Forestry Department** ran pilot plantations in districts such as **Beed, Hingoli, Pune, Jalgaon and Aurangabad**.\n" +
        "- **Miyawaki method (Dr Akira Miyawaki):** developed from Japan's old shrine groves. After a soil test the land is dug and mixed with local biomass and humus; native saplings are planted **close together in layers**, so little sunlight reaches the soil and moisture stays. Growth is faster upward than sideways, and the forest grows about **ten times faster** than naturally, needing **3 years** of care.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Target and start", "50 crore trees in four years, from 2016"] },
          { cells: ["Helpline", "1926, Hello Forest"] },
          { cells: ["App", "My Plants"] },
          { cells: ["Pilot Miyawaki plantations run by", "State Forest Department and Social Forestry Department"] },
          { cells: ["Miyawaki forest growth", "About ten times faster; 3 years of care"] },
        ],
      },
      pyqExampleId: "70dfd0d5-4e96-45c1-83ba-bf243eeec6f7",
      selfCheckExample: {
        prompt: "Using the book's yearly counts, how many crore saplings were planted in 2016, 2017 and 2018 together?",
        steps: [
          "2016: 2.87 crore; 2017: 5.17 crore; 2018: 15.17 crore.",
          "2.87 + 5.17 = 8.04.",
          "8.04 + 15.17 = 23.21.",
        ],
        answer: "23.21 crore saplings.",
      },
      practiceSet: [
        { prompt: "How many trees did Mission Harit Maharashtra aim to plant, and in how many years?", answer: "50 crore trees in four years" },
        { prompt: "What is the Hello Forest helpline number?", answer: "1926" },
        { prompt: "Where was the 2019 plantation drive of 33 crore saplings launched?", answer: "Anandwan, Warora" },
        { prompt: "Why are Miyawaki saplings planted close together?", answer: "So little sunlight reaches the soil, moisture is kept, and the plants grow fast upward" },
      ],
      traps: [
        {
          title: "Social Forestry, not forest rangers",
          body: "'Forest rangers' and 'agricultural universities' sound right for tree planting. The book names the **Social Forestry Department**, with the State Forest Department, for the Miyawaki pilots.",
        },
      ],
    },
  ],
};
