import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_EG_GREEN_NOTE: SubtopicNote = {
  subtopicName: "Green Revolution",
  title: "The Green Revolution",
  oneLineDefinition:
    "The Green Revolution was the sharp rise in the production of food grains, above all wheat and rice, that began in India in the 1960s through high-yielding seeds, fertilisers, irrigation and machines.",
  whyItMatters:
    "3 questions: a 2-mark question in 2023 on the factors that led to it, and two in 2024, an MCQ on the father of the Green Revolution in India and a 3-mark question on its pre-harvest and post-harvest technologies.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxeg-green-people",
      name: "What it was and the people behind it",
      intuition:
        "After independence India often had to buy food grains from abroad. New seeds that gave far more grain from the same field changed that, and a few scientists became famous for it.",
      definition:
        "- **Green Revolution:** a big increase in food grain production through new farm technology, from the **1960s**.\n" +
        "- It gave the biggest gains in **wheat**, then rice, and in states with good irrigation such as **Punjab, Haryana and western Uttar Pradesh**.\n" +
        "- **Dr. M. S. Swaminathan** led the bringing of high-yielding seeds to India and is called the **father of the Green Revolution in India**.\n" +
        "- **Norman Borlaug**, who developed high-yielding wheat in Mexico, is the father of the Green Revolution in the **world**.\n" +
        "- **Result:** India became self-sufficient in food grains and no longer had to depend on imports.",
      table: {
        columns: ["Person", "Known as"],
        rows: [
          { cells: ["Dr. M. S. Swaminathan", "Father of the Green Revolution in India"], pyqExampleId: "5bc3320a-46bb-4bc8-affd-210b3b6d7b29", noteAmber: "Board 2024 MCQ: the answer is Swaminathan. Borlaug is the world figure, Kurien the White Revolution." },
          { cells: ["Norman Borlaug", "Father of the Green Revolution in the world"] },
          { cells: ["Dr. Verghese Kurien", "Father of the White Revolution (milk)"] },
          { cells: ["Sir M. Visvesvaraya", "Engineer and Diwan of Mysore, builder of the KRS dam"] },
        ],
      },
      practiceSet: [
        { prompt: "Which food grain gained most from the Green Revolution?", answer: "Wheat" },
        { prompt: "Who is called the father of the Green Revolution in the world?", answer: "Norman Borlaug" },
        { prompt: "Name two states where the Green Revolution was most successful.", answer: "Punjab and Haryana (also western Uttar Pradesh)" },
      ],
      pyqExampleId: "5bc3320a-46bb-4bc8-affd-210b3b6d7b29",
      traps: [
        {
          title: "Borlaug for India",
          body: "Borlaug is the father of the Green Revolution in the world. For India the answer is Dr. M. S. Swaminathan.",
        },
        {
          title: "Kurien and the Green Revolution",
          body: "Verghese Kurien led the White Revolution in milk. The Green Revolution is about food grains.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxeg-green-factors",
      name: "The factors: pre-harvest and post-harvest technology",
      intuition:
        "A big harvest needs two things: the right inputs before the crop is cut, and a way to cut, store and sell it after. The Green Revolution improved both ends.",
      definition:
        "- **Pre-harvest technology** is what helps the crop grow: **high-yielding varieties (HYV) of seeds**, chemical fertilisers, pesticides, more irrigation, and tractors for ploughing and sowing.\n" +
        "- **Post-harvest technology** is what comes after the crop is ready: harvesters and threshers, **storage** in godowns and cold storage, transport, regulated markets and **support prices**.\n" +
        "- **Credit** from banks helped farmers buy these inputs.\n" +
        "- **Problems it left:** heavy use of fertilisers and water harmed the soil and lowered the water table, and the gains went mostly to a few regions and to bigger farmers.",
      table: {
        columns: ["Stage", "Technology", "How it helped"],
        rows: [
          { cells: ["Pre-harvest", "High-yielding seeds", "Much more grain from each plant"], pyqExampleId: "6243e535-b926-4cff-ba0f-259c956d10d4", noteAmber: "Board 2024 asked how pre-harvest and post-harvest technologies brought the Green Revolution (3 marks): give points under both headings." },
          { cells: ["Pre-harvest", "Fertilisers, pesticides, irrigation", "HYV seeds need these to give their full yield"] },
          { cells: ["Pre-harvest", "Tractors", "Faster ploughing and sowing"] },
          { cells: ["Post-harvest", "Harvesters and threshers", "Crop cut and separated quickly"] },
          { cells: ["Post-harvest", "Storage, transport, markets, support prices", "Grain kept safe and sold at a fair price"] },
        ],
      },
      practiceSet: [
        { prompt: "Give two pre-harvest technologies of the Green Revolution.", answer: "High-yielding varieties of seeds and chemical fertilisers (also pesticides, irrigation, tractors)" },
        { prompt: "Give two post-harvest technologies of the Green Revolution.", answer: "Threshers and storage godowns (also harvesters, transport, regulated markets, support prices)" },
        { prompt: "Write one harmful effect of the Green Revolution.", answer: "Overuse of fertilisers and water damaged the soil and lowered the water table" },
      ],
      pyqExampleId: "6243e535-b926-4cff-ba0f-259c956d10d4",
      traps: [
        {
          title: "Putting storage before the harvest",
          body: "Seeds, fertilisers, irrigation and ploughing come before the harvest. Harvesters, threshers, storage and markets come after it.",
        },
        {
          title: "Seeds alone",
          body: "HYV seeds give big yields only with enough water and fertiliser. A factors answer names the seeds and the inputs they need.",
        },
      ],
    },
  ],
};
