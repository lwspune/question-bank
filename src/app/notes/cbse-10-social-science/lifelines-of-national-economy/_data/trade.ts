import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_LL_TRADE_NOTE: SubtopicNote = {
  subtopicName: "International Trade and Tourism",
  title: "International Trade and Tourism",
  oneLineDefinition:
    "Trade exchanges goods between places and countries, and tourism earns money and foreign exchange like a trade.",
  whyItMatters:
    "9 questions. Board papers of 2022 and 2023 asked features of India's international trade, tourism as a trade and a tourism passage, and the NCERT exercise asks trade terms and how trade has changed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxll-trade-basics",
      name: "Trade, its levels and the balance",
      intuition:
        "Buy from the village shop, from another state, or from another country: three levels, and the last has a scoreboard.",
      definition:
        "- **Trade:** exchange of goods among people, states and countries. **Market:** where it happens.\n" +
        "- **Local** (cities, towns, villages), **state level** (between states), **international** (between countries, by sea, air or land).\n" +
        "- **Components:** export and import. **Balance of trade** is their difference.\n" +
        "- **Favourable:** exports more than imports. **Unfavourable:** imports more than exports.\n" +
        "- International trade is the **economic barometer**: its growth shows prosperity. No country can do without it, as resources are tied to places.",
      formula: {
        label: "Balance of trade",
        latex: "\\text{balance} = \\text{exports} - \\text{imports}",
      },
      authoredExample: {
        prompt: "A country exports goods worth Rs 800 crore and imports Rs 950 crore. State its balance of trade and its kind. (2 marks)",
        steps: [
          "Balance = 800 minus 950 = minus 150 crore.",
          "Imports exceed exports, so it is unfavourable.",
        ],
        answer: "A deficit of Rs 150 crore: unfavourable.",
      },
      selfCheckExample: {
        prompt: "What is trade between two states of one country called here?",
        steps: ["It lies between local and international."],
        answer: "State level trade",
      },
      practiceSet: [
        { prompt: "When is the balance of trade favourable?", answer: "When exports are worth more than imports" },
        { prompt: "Why is international trade called a barometer?", answer: "Its growth shows the economic prosperity of a country." },
      ],
      pyqExampleId: "c41948f4-0477-43a7-9cc4-1f17f9791984",
      traps: [
        {
          title: "Favourable taken as high trade",
          body: "Favourable means exports exceed imports, however large the trade is.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxll-trade-features",
      name: "India's international trade",
      intuition:
        "List what goes out, what comes in, who India trades with and the new export: software.",
      definition:
        "- Trade relations with **all major trading blocks** and every region.\n" +
        "- **Exports:** gems and jewellery, chemicals and related products, agriculture and allied products.\n" +
        "- **Imports:** petroleum crude and products, gems and jewellery, chemicals, base metals, electronic items, machinery, agriculture and allied products.\n" +
        "- India is a **software giant** and earns much foreign exchange from information technology.",
      formula: {
        label: "Answer in four parts",
        latex: "\\text{partners} + \\text{exports} + \\text{imports} + \\text{software}",
      },
      authoredExample: {
        prompt: "Why does a rise in world oil prices hurt India's balance of trade? (2 marks)",
        steps: [
          "Petroleum crude and products are a major import.",
          "A higher price raises the import bill and widens the gap if exports do not rise.",
        ],
        answer: "Imports cost more, so the balance worsens.",
      },
      selfCheckExample: {
        prompt: "Name two goods that India both exports and imports.",
        steps: ["Compare the two lists."],
        answer: "Gems and jewellery, and chemicals (farm products also count)",
      },
      practiceSet: [
        { prompt: "Which industry gives India large software exports?", answer: "Information technology" },
        { prompt: "Name one major import of India used for fuel.", answer: "Crude petroleum" },
      ],
      pyqExampleId: "4c901708-34f8-4eca-b169-d65c113281a1",
      traps: [
        {
          title: "Software left out",
          body: "IT exports are a named strength. Add it as a point of its own.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxll-tourism",
      name: "Tourism as a trade",
      intuition:
        "A visitor pays for the room, the meal, the guide and the handicraft. Money enters without any goods being shipped.",
      definition:
        "- Grown greatly in three decades; **over 15 million** people are directly engaged.\n" +
        "- Promotes **national integration**, supports **local handicrafts and culture**, builds **international understanding**.\n" +
        "- Kinds: heritage, eco, adventure, cultural, medical, business.\n" +
        "- Vast potential everywhere; efforts to promote more kinds.\n" +
        "- Earns foreign exchange from foreign tourists.",
      formula: {
        label: "Gains",
        latex: "\\text{jobs} + \\text{foreign exchange} + \\text{handicrafts} + \\text{unity}",
      },
      authoredExample: {
        prompt: "How can tourism help a region of weavers near an old fort? (3 marks)",
        steps: [
          "Visitors buy their cloth, so handicraft incomes rise.",
          "Hotels, guides and transport create more jobs.",
          "Pride in the fort and local culture helps keep them alive.",
        ],
        answer: "Sales, jobs and preservation of culture.",
      },
      selfCheckExample: {
        prompt: "A patient travels to India for surgery. What kind of tourism is this?",
        steps: ["It is about health."],
        answer: "Medical tourism",
      },
      practiceSet: [
        { prompt: "About how many people are directly engaged in tourism?", answer: "More than 15 million" },
        { prompt: "Name two kinds of tourism besides heritage.", answer: "Eco and adventure tourism (cultural, medical, business also count)" },
      ],
      pyqExampleId: "a1c25fce-df4c-4d75-b972-86893ea9a69f",
      traps: [
        {
          title: "Passage parts answered from memory only",
          body: "Lift the point the passage gives, then add one of your own for a two mark part.",
        },
      ],
    },
  ],
};
