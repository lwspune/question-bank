import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_UU_COLONIAL_NOTE: SubtopicNote = {
  subtopicName: "Growth of Colonial Cities",
  title: "Growth of Colonial Cities",
  oneLineDefinition:
    "Under British rule the three presidency cities, Bombay, Madras and Calcutta, grew from trading posts into the biggest cities of India.",
  whyItMatters:
    "1 question: a 2026 MCQ asked which country gave Bombay to the British.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxuu-presidency-cities",
      name: "Bombay and the presidency cities",
      intuition:
        "A wedding gift of a few small islands turned, over two centuries, into India's busiest port. That is the story of Bombay.",
      definition:
        "- The British built their power in India from **trading posts on the coast**. Three of them grew into the **presidency cities**: **Bombay, Madras and Calcutta**.\n" +
        "- **Bombay** was a group of **seven islands** under **Portuguese** control.\n" +
        "- In **1661** Portugal gave Bombay to England as part of the **dowry** of the Portuguese princess **Catherine of Braganza** on her marriage to the English King **Charles II**.\n" +
        "- The king soon handed it to the **East India Company**, which shifted its main base on the west coast from **Surat** to Bombay.\n" +
        "- Bombay became a major port, first for cotton textiles from Gujarat and later for raw materials such as cotton and opium. It also became the capital of the Bombay Presidency.\n" +
        "- **Madras** grew around **Fort St George**, and **Calcutta** around **Fort William**.",
      table: {
        columns: ["Presidency city", "How it grew"],
        rows: [
          {
            cells: ["Bombay", "Given by Portugal as a dowry, then a port of the Company"],
            noteAmber: "Board 2026 asked who gave Bombay to the British: Portugal.",
          },
          { cells: ["Madras", "Grew around Fort St George"] },
          { cells: ["Calcutta", "Grew around Fort William"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did Bombay grow into a big city under the British?",
        steps: [
          "The East India Company moved its western base from Surat to Bombay.",
          "Bombay became a major port, first for cotton textiles from Gujarat.",
          "It became the capital of the Bombay Presidency, so trade, offices and people gathered there.",
        ],
        answer: "Trade, its port and its role as a capital of the presidency.",
      },
      practiceSet: [
        { prompt: "How many islands made up early Bombay?", answer: "Seven" },
        { prompt: "Name the three presidency cities of British India.", answer: "Bombay, Madras and Calcutta" },
        { prompt: "Around which fort did Madras grow?", answer: "Fort St George" },
      ],
      pyqExampleId: "799b83a7-7d24-47c3-a2be-728335e860cf",
      traps: [
        {
          title: "Picking France or Spain",
          body: "Bombay was a Portuguese possession, and Portugal gave it to the English king. France and Spain had nothing to do with it.",
        },
        {
          title: "The Company received it directly",
          body: "Bombay first went to King Charles II as a dowry. The king then passed it to the East India Company.",
        },
        {
          title: "Option \"India\"",
          body: "There was no Indian state of that name to hand it over. The islands were held by Portugal.",
        },
      ],
    },
  ],
};
