import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_MA_FORESTS_NOTE: SubtopicNote = {
  subtopicName: "Forests and Wildlife",
  title: "Forests and Wildlife: Who Uses Them and Who Saved Them",
  oneLineDefinition:
    "Forests are used by the people who live near them, the Forest Department, industries and nature lovers, and movements led by local people, such as the Bishnoi sacrifice and the Chipko movement, showed that forests are best saved with the help of those people.",
  whyItMatters:
    "3 questions. Two came in 2026: an MCQ on who led the Chipko movement and a written answer explaining the movement. The 2024 paper asked for two industries that depend on forests.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsma-stakeholders",
      name: "Stakeholders and forest-based industries",
      intuition:
        "A forest is like a big shared kitchen. The family that lives next to it needs firewood every day, a factory wants its wood by the truckload, the government holds the keys, and nature lovers want nothing touched. Each one is a stakeholder.",
      definition:
        "- A **stakeholder** is anyone who uses a forest or has an interest in it.\n" +
        "- **People living in or near forests** depend on them for firewood, fodder, fruit, leaves, bamboo and wood for their homes.\n" +
        "- **The Forest Department** of the government owns the forest land and controls its resources.\n" +
        "- **Industrialists** use forest produce as raw material, from tendu leaves for bidis to wood pulp for paper mills.\n" +
        "- **Nature and wildlife lovers** want the forest kept as it is, with its plants and animals safe.\n" +
        "- **Industries that depend on forests:** paper, timber and furniture, plywood, sports goods, lac, katha, rubber and bidi (tendu leaves).\n" +
        "- Cutting more than nature can replace, or planting only one kind of tree for industry, destroys the variety of plants and animals. Forests must be used so that they last.",
      table: {
        columns: ["Stakeholder", "What it wants from the forest"],
        rows: [
          { cells: ["Local people", "Firewood, fodder, fruit, bamboo and small timber for daily needs"] },
          { cells: ["Forest Department", "Control of the land and income from forest produce"] },
          { cells: ["Industrialists", "Cheap raw material such as wood, bamboo and tendu leaves"] },
          { cells: ["Nature and wildlife lovers", "The forest kept safe with all its plants and animals"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the government owns and controls forest land?", answer: "The Forest Department" },
        { prompt: "Name the forest leaf used to make bidis.", answer: "Tendu leaf" },
        { prompt: "Give two things that people living near a forest take from it every day.", answer: "Any two of: firewood, fodder, fruit, leaves, bamboo" },
      ],
      pyqExampleId: "53345564-4bc1-4604-8e17-60197fba8a16",
      traps: [
        {
          title: "Agriculture named as a forest industry",
          body: "Farming uses land, not forest produce. A forest-based industry takes its raw material from the forest: paper, timber, furniture, lac or bidi.",
        },
        {
          title: "Only three stakeholders written",
          body: "There are four stakeholders: local people, the Forest Department, industrialists and nature lovers. A list that leaves out local people misses the most important one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsma-chipko",
      name: "People's movements to save forests",
      intuition:
        "A guard at the gate cannot watch every tree in a forest, but the families who walk through it every day can. When those families stood up for their trees, the felling stopped.",
      definition:
        "- **The Bishnoi sacrifice (1731):** in **Khejrali village near Jodhpur in Rajasthan**, **Amrita Devi Bishnoi** and **363 others** gave their lives to protect **khejri trees**. The government now gives the **Amrita Devi Bishnoi National Award for Wildlife Conservation** in her memory.\n" +
        "- **The Chipko movement** (Chipko means \"to hug\"): it began in the **early 1970s** in **Reni village in Garhwal**, high in the Himalayas.\n" +
        "- A contractor was allowed to cut the trees near the village. While the men were away, the **women of the village went to the forest and hugged the trees**, and the workers could not cut them.\n" +
        "- It was led by **Chandi Prasad Bhatt** and spread by **Sunderlal Bahuguna**. It made the government rethink who should have a say in forests.\n" +
        "- **Arabari, West Bengal (1972):** forest officer **A. K. Banerjee** brought the villagers into the care of a damaged **sal forest**, giving them work and a share of the produce. The forest grew back.\n" +
        "- **The lesson:** forests are saved best when the **local people take part** in managing them.\n" +
        "- **A written answer** on the Chipko movement scores with four points: what Chipko means, where and when it began, what the women did, and who led it with its result.",
      table: {
        columns: ["Movement", "Place and time", "What happened"],
        rows: [
          { cells: ["Bishnoi sacrifice", "Khejrali, Rajasthan, 1731", "Amrita Devi and 363 others died saving khejri trees"] },
          { cells: ["Chipko movement", "Reni village, Garhwal, early 1970s", "Women hugged the trees; led by Chandi Prasad Bhatt and Sunderlal Bahuguna"], pyqExampleId: "483fbf50-6158-4bb2-9012-917efdaa8253", noteAmber: "Board 2026 asked: MCQ, under whose leadership the Chipko movement started" },
          { cells: ["Arabari forest", "West Bengal, 1972", "Villagers cared for a sal forest and shared its produce"] },
        ],
      },
      practiceSet: [
        { prompt: "Which trees did Amrita Devi Bishnoi give her life to protect?", answer: "Khejri trees" },
        { prompt: "What does the word Chipko mean?", answer: "To hug (to cling to)" },
        { prompt: "In which state is the Arabari forest, where villagers helped bring back a sal forest?", answer: "West Bengal" },
      ],
      pyqExampleId: "608724ca-e316-40cb-8e70-6491ee23b069",
      traps: [
        {
          title: "Amrita Devi Bishnoi named as the Chipko leader",
          body: "Amrita Devi Bishnoi died saving khejri trees in 1731, more than two hundred years before Chipko. The Chipko leaders were Chandi Prasad Bhatt and Sunderlal Bahuguna.",
        },
        {
          title: "Only one leader chosen",
          body: "When the options give both Chandi Prasad Bhatt and Sunderlal Bahuguna and also \"Both\", the answer is Both: one started it and the other spread it.",
        },
        {
          title: "Chipko placed in Rajasthan",
          body: "Chipko began in Reni village in Garhwal, in the Himalayas (now Uttarakhand). Rajasthan is where the Bishnoi sacrifice took place.",
        },
      ],
    },
  ],
};
