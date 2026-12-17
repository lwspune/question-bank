import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_SM_TRIBAL_NOTE: SubtopicNote = {
  subtopicName: "Tribal Movements in the Pre-independence Period",
  title: "Tribal Movements: Uprisings Against the British and the Right over Forests",
  oneLineDefinition:
    "When the British took away the tribal people's right to a livelihood from the forests, tribes in Chota Nagpur, Orissa, Maharashtra and Bihar rose in revolt, and the struggle for forest rights continues today.",
  whyItMatters:
    "Two questions: a 2026 board concept map asking the place of the Ramoshi, Gond, Kolam and Munda uprisings, and the textbook's \"explain the concept: tribal movement\". The same tribe and region pairs are asked on the Types of Movements page too (2022, 2025 and 2026), so learn the table by heart.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspsm-tribal-uprisings",
      name: "Tribal uprisings and their regions",
      intuition:
        "The forest was the tribal people's home and their source of living. When the British government cut them off from it, they had nothing to lose by revolting, and revolts broke out region by region.",
      definition:
        "**Cause:** in the pre-independence period, the British government **deprived tribal people of their right to livelihood on forest resources**.\n\n" +
        "**The uprisings, region by region:**\n" +
        "- **Kolam** from **Chota Nagpur**\n" +
        "- **Gond** from **Orissa**\n" +
        "- **Koli, Bhilla and Ramoshi** from **Maharashtra**\n" +
        "- **Santhal and Munda** from **Bihar**\n\n" +
        "Seven tribes, four regions. Maharashtra has three tribes, Bihar two, and Chota Nagpur and Orissa one each.",
      table: {
        columns: ["Tribe", "Region"],
        rows: [
          { cells: ["Kolam", "Chota Nagpur"], pyqExampleId: "85cdfd60-ef04-42d0-bd6b-229f81059c8a", noteAmber: "Board 2026 asked the place of the Ramoshi, Gond, Kolam and Munda uprisings." },
          { cells: ["Gond", "Orissa"] },
          { cells: ["Koli, Bhilla and Ramoshi", "Maharashtra"] },
          { cells: ["Santhal and Munda", "Bihar"] },
        ],
      },
      pyqExampleId: "85cdfd60-ef04-42d0-bd6b-229f81059c8a",
      selfCheckExample: {
        prompt: "Which tribes from Maharashtra rose against British rule in the pre-independence period?",
        steps: [
          "The book names three tribes from Maharashtra.",
          "They are the Koli, the Bhilla and the Ramoshi.",
        ],
        answer: "Koli, Bhilla and Ramoshi.",
      },
      practiceSet: [
        { prompt: "The Santhal uprising came from which region?", answer: "Bihar" },
        { prompt: "Why did tribal people rise against the British?", answer: "The British government deprived them of their right to livelihood on forest resources" },
        { prompt: "How many tribes does the book name in the pre-independence uprisings?", answer: "Seven: Kolam, Gond, Koli, Bhilla, Ramoshi, Santhal and Munda" },
      ],
      traps: [
        {
          title: "Orissa and Chota Nagpur are easy to swap",
          body: "The **Gond** rose in **Orissa**; the **Kolam** rose in **Chota Nagpur**. Swapping these two is the commonest slip in the concept map.",
        },
        {
          title: "Fill every box of the concept map",
          body: "A concept map with four blanks carries a mark for each box. Write the region for every tribe; for Maharashtra and Bihar, write all the tribes the book names (Koli, Bhilla, Ramoshi; Santhal, Munda).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspsm-tribal-today",
      name: "The tribal struggle continues: the right over forests",
      intuition:
        "The revolts ended long ago, but the problem behind them did not. Tribal people still want what the British took away: the right to live on and from the forest.",
      definition:
        "**The tribal struggle has continued since those years.** Tribals in India face several problems.\n" +
        "- **One major problem:** they are **denied right over forests**.\n" +
        "- **The main demand of the tribal movement:** their **right over forests should be accepted**.\n" +
        "- They should be allowed to **collect the products of forests**.\n" +
        "- They should also have **the right to cultivate on forest land**.\n\n" +
        "To explain the concept \"tribal movement\", write three parts: the cause of the uprisings before independence, the tribes and their regions, and the main demand of the movement today.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Since independence", "The tribal struggle has continued"] },
          { cells: ["Major problem today", "Tribals are denied right over forests"] },
          { cells: ["Main demand", "Their right over forests should be accepted"], pyqExampleId: "9a2d4e21-3e11-479e-81b9-98c83bb0369d" },
          { cells: ["What the right includes", "Collecting the products of forests and cultivating on forest land"] },
        ],
      },
      pyqExampleId: "9a2d4e21-3e11-479e-81b9-98c83bb0369d",
      selfCheckExample: {
        prompt: "A tribal family wants to grow crops on forest land. Which demand of the tribal movement covers this?",
        steps: [
          "The main demand of the tribal movement is that their right over forests should be accepted.",
          "This right includes collecting forest products and the right to cultivate on forest land.",
        ],
        answer: "The right to cultivate on forest land, part of the demand that their right over forests be accepted.",
      },
      practiceSet: [
        { prompt: "Name one major problem that tribals in India face today.", answer: "They are denied right over forests" },
        { prompt: "Besides cultivating forest land, what else should tribals be allowed to do in forests?", answer: "Collect the products of forests" },
        { prompt: "Is \"the right to cultivate on forest land\" a demand of the farmers' movement or the tribal movement?", answer: "The tribal movement" },
      ],
      traps: [
        {
          title: "Forest land is the tribal demand",
          body: "In the MCQ on the main demand of the farmers' movement, \"right to cultivate on the forest land\" is a distractor. It is the demand of the **tribal** movement.",
        },
      ],
    },
  ],
};
