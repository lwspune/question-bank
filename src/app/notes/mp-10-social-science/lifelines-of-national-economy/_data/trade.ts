import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_LL_TRADE_NOTE: SubtopicNote = {
  subtopicName: "International Trade and Tourism",
  title: "International Trade and Tourism",
  oneLineDefinition:
    "International trade is trade between two countries, and its balance is exports minus imports; most of India's trade by volume goes by sea, and tourism is a growing trade of its own.",
  whyItMatters:
    "1 question, from 2023: what share of India's trade moves through the seas. The terms on this page (balance of trade, favourable and unfavourable) are short answers that fit the same paper.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxll-trade",
      name: "Trade, international trade and the balance of trade",
      intuition:
        "No country has every resource it needs. India buys crude oil it lacks and sells jewellery and software it makes well. Count what goes out against what comes in, and you know whether the country earns or spends more.",
      definition:
        "- **Trade** is the exchange of goods among people, states and countries. The **market** is where the exchange happens.\n" +
        "- **Local trade** happens in cities, towns and villages; **state-level trade** between two or more states; **international trade** between two countries, by sea, air or land.\n" +
        "- A country's international trade is an index of its economic prosperity, so it is called the **economic barometer** of a country.\n" +
        "- **Balance of trade** = value of exports minus value of imports. **Favourable** when exports are more than imports; **unfavourable** when imports are more.\n" +
        "- About **95 per cent** of India's trade by **volume** (68 per cent by **value**) moves by sea.\n" +
        "- India has also become a **software giant**, earning large foreign exchange from information technology exports.",
      table: {
        columns: ["Term or item", "What the book says"],
        rows: [
          { cells: ["International trade", "Trade between two countries, by sea, air or land routes"] },
          { cells: ["Favourable balance of trade", "The value of exports is more than the value of imports"] },
          { cells: ["Unfavourable balance of trade", "The value of imports is more than the value of exports"] },
          { cells: ["Main exports", "Gems and jewellery, chemicals and related products, agriculture and allied products"] },
          {
            cells: [
              "Main imports",
              "Petroleum crude and products, gems and jewellery, chemicals, base metals, electronic items, machinery, agricultural products",
            ],
          },
          { cells: ["Share of trade by sea", "About 95 per cent by volume, 68 per cent by value"], noteAmber: "Board 2023 asked this share." },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a year a country exports goods worth ₹480 crore and imports goods worth ₹620 crore. Is its balance of trade favourable or unfavourable, and by how much?",
        steps: [
          "Balance of trade = exports minus imports = ₹480 crore minus ₹620 crore.",
          "That is minus ₹140 crore: imports are more than exports.",
        ],
        answer: "Unfavourable, by ₹140 crore.",
      },
      practiceSet: [
        {
          prompt: "Why is international trade called the economic barometer of a country?",
          answer: "Its growth is an index of the country's economic prosperity",
        },
        { prompt: "Name two items that India imports.", answer: "Any two of: petroleum crude, base metals, electronic items, machinery" },
        {
          prompt: "A country exports more than it imports. What kind of balance of trade does it have?",
          answer: "A favourable balance of trade",
        },
      ],
      pyqExampleId: "2a57f9b9-44bc-4909-b23e-731154ded336",
      traps: [
        {
          title: "Volume and value mixed up",
          body: "About 95 per cent is the share by volume (weight of goods). By value the share is 68 per cent. Say which one you mean.",
        },
        {
          title: "The balance the wrong way round",
          body: "Favourable means exports are more than imports. If imports are more, the balance is unfavourable.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxll-tourism",
      name: "Tourism as a trade",
      intuition:
        "A tourist who visits a fort buys a ticket, a meal, a ride and a handmade gift. Each of those is a job for someone local, which is why tourism counts as a trade.",
      definition:
        "- Tourism in India has grown a great deal over the last three decades. More than **15 million** people work directly in the tourism industry.\n" +
        "- Tourism **promotes national integration**, **supports local handicrafts and cultural pursuits**, and builds **international understanding** of our culture and heritage.\n" +
        "- Foreign tourists come for **heritage, eco, adventure, cultural, medical and business** tourism.",
      formula: {
        label: "What tourism gives",
        latex: "\\text{Jobs} + \\text{National integration} + \\text{Handicrafts} + \\text{International understanding}",
      },
      authoredExample: {
        prompt: "Write three ways in which tourism helps a country.",
        steps: [
          "It gives direct work to a large number of people (more than 15 million in India).",
          "It promotes national integration as people visit other parts of the country.",
          "It supports local handicrafts and cultural pursuits, and spreads understanding of our culture and heritage abroad.",
        ],
        answer: "Jobs, national integration, and support for handicrafts and cultural understanding.",
      },
      practiceSet: [
        { prompt: "Name three kinds of tourism that bring foreign tourists to India.", answer: "Any three of: heritage, eco, adventure, cultural, medical, business tourism" },
        { prompt: "How does tourism help local craftsmen?", answer: "Tourists buy local handicrafts, so it supports them" },
      ],
      traps: [
        {
          title: "Tourism is only fun",
          body: "In an answer, treat tourism as a trade: it earns money, gives jobs and supports handicrafts. Name those effects, not only sightseeing.",
        },
      ],
    },
  ],
};
