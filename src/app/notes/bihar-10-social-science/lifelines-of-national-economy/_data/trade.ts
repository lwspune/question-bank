import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_LL_TRADE_NOTE: SubtopicNote = {
  subtopicName: "International Trade and Tourism",
  title: "International Trade and Tourism",
  oneLineDefinition:
    "International trade is trade between two countries, carried through ports, airports and land routes; its balance is the difference between exports and imports, and tourism too earns India foreign exchange.",
  whyItMatters:
    "1 question. A 2024 MCQ asked which port exports the most tea. Learn the meaning of trade and the balance of trade, and which port sends out which goods.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxll-trade",
      name: "Trade, the balance of trade, and ports by what they export",
      intuition:
        "Tea grows in Assam and north Bengal, far from the sea. It travels down to the nearest big port on the Hooghly, Kolkata, and leaves India from there. A port exports what its hinterland produces.",
      definition:
        "- **Trade:** the exchange of goods among people, states and countries. Trade between **two countries** is **international trade**, by sea, air or land.\n" +
        "- **Balance of trade:** the difference between a country's exports and imports. Exports more than imports is a **favourable** balance; imports more than exports is an **unfavourable** balance.\n" +
        "- India exports gems and jewellery, chemicals, agricultural products and software; it imports crude petroleum, gems, chemicals, base metals, electronic items and machinery.\n" +
        "- **Kolkata** is an inland riverine port on the Hooghly serving the rich hinterland of the **Ganga-Brahmaputra basin**, which includes the tea gardens of Assam and north Bengal.\n" +
        "- **Tourism as a trade:** it earns foreign exchange, gives jobs to more than 15 million people directly, supports local handicrafts and promotes national integration.",
      table: {
        columns: ["Port", "Main export or role"],
        rows: [
          {
            cells: ["Kolkata", "Largest tea exporting port, serving Assam and north Bengal"],
            noteAmber: "Board 2024 asked which is the largest tea exporting port in India.",
          },
          { cells: ["Marmagao", "Iron ore, about half of India's iron ore export"] },
          { cells: ["New Mangalore", "Iron ore concentrates from the Kudremukh mines"] },
          { cells: ["Paradip", "Iron ore"] },
          { cells: ["Mumbai", "The biggest port, with a natural harbour"] },
        ],
      },
      pyqExampleId: "f6471a42-17b1-46dc-bc4c-931445b003b2",
      practiceSet: [
        { prompt: "What is international trade?", answer: "Trade between two countries, by sea, air or land routes." },
        {
          prompt: "A country exports goods worth more than it imports. What kind of balance of trade does it have?",
          answer: "A favourable balance of trade",
        },
        { prompt: "Name two ways in which tourism helps India.", answer: "It earns foreign exchange and gives jobs; it also supports local handicrafts and national integration." },
      ],
      traps: [
        {
          title: "Kochi or Mumbai for tea",
          body: "Kochi sends out some tea from south India, and Mumbai is the biggest port overall. But the largest tea exports leave through Kolkata, the port nearest the gardens of Assam and north Bengal.",
        },
        {
          title: "Balance of trade as the total of trade",
          body: "Balance of trade is the difference between exports and imports, not their sum. It is favourable only when exports are larger.",
        },
      ],
    },
  ],
};
