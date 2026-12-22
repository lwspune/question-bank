import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GL_INTERLINKING_NOTE: SubtopicNote = {
  subtopicName: "Interlinking Production Across Countries",
  title: "Interlinking Production Across Countries",
  oneLineDefinition:
    "MNCs link production across countries in three ways: joint production with local companies, buying up local companies, and placing orders with small producers.",
  whyItMatters:
    "1 question. A 2026 written question asked what benefits a local company gets when a multinational company produces jointly with it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxgl-joint-and-buyouts",
      name: "Joint production and the other routes MNCs use",
      intuition:
        "An MNC can enter a country like a partner, like a buyer or like a customer. As a partner it works with a local firm; as a buyer it takes the firm over; as a customer it gives orders to small workshops. Each route links production in two countries.",
      definition:
        "**Where MNCs set up:** close to markets, where skilled and unskilled labour is available at low cost, where other factors of production are assured, and where government policies look after their interests.\n" +
        "**Three routes:**\n" +
        "- **Joint production** with a local company. The benefit to the local company is **two-fold**: the MNC can provide **money for additional investments**, like new machines for faster production, and it might bring the **latest technology** for production.\n" +
        "- **Buying up local companies** and then expanding production, the **most common route**. Example: **Cargill Foods**, a large American MNC, bought **Parakh Foods**, with its marketing network and four oil refineries; Cargill became the largest producer of edible oil in India.\n" +
        "- **Placing orders with small producers** in industries like garments, footwear and sports items. The MNC sets the price, quality, delivery and labour conditions, and sells the goods under its own brand.",
      formula: {
        label: "Two-fold benefit of joint production",
        latex: "\\text{Money for new investment} + \\text{Latest technology}",
      },
      authoredExample: {
        prompt: "How did Cargill Foods spread its production in India?",
        steps: [
          "Cargill Foods, a very large American MNC, bought over a smaller Indian company, Parakh Foods.",
          "Parakh had a large marketing network and four oil refineries, whose control passed to Cargill.",
          "So Cargill used the most common route for MNC investment: buying up a local company and then expanding production.",
        ],
        answer: "By buying up Parakh Foods and expanding its production, which made Cargill the largest producer of edible oil in India.",
      },
      selfCheckExample: {
        prompt: "Name three industries in which MNCs place orders with a large number of small producers.",
        steps: ["The book names industries where production is done by many small producers around the world."],
        answer: "Garments, footwear and sports items.",
      },
      practiceSet: [
        {
          prompt: "What is the most common route for MNC investment?",
          answer: "Buying up local companies and then expanding production.",
        },
        {
          prompt: "Give two conditions an MNC looks for before setting up production in a country.",
          answer: "Any two: closeness to markets, cheap skilled and unskilled labour, assured supply of other factors of production, and government policies that look after its interests.",
        },
        {
          prompt: "Why are many top MNCs said to have great power and influence?",
          answer: "Because their wealth exceeds the entire budgets of many developing country governments.",
        },
      ],
      pyqExampleId: "b691bf42-5f37-458c-8d95-9967935e5ec6",
      traps: [
        {
          title: "Benefits to the MNC instead of the local company",
          body: "When the question asks what the local company gains, write the money for new investment and the latest technology. Lower costs and more profit are the MNC's gains, not the local partner's.",
        },
        {
          title: "Joint production and buying up are the same",
          body: "In joint production the local company stays and works with the MNC. When an MNC buys up a local company, control passes to the MNC, as Parakh's refineries passed to Cargill.",
        },
      ],
    },
  ],
};
