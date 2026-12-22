import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GL_FAIR_NOTE: SubtopicNote = {
  subtopicName: "The Struggle for a Fair Globalisation",
  title: "The Struggle for a Fair Globalisation",
  oneLineDefinition:
    "Globalisation has not helped everyone, and the trade in farm goods shows why: rich countries pay their farmers huge sums, so fair globalisation needs the government and people's organisations to act.",
  whyItMatters:
    "1 question. A 2026 one-line answer asked why American farmers can sell their farm products at abnormally low prices.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxgl-making-it-fair",
      name: "Unfair trade in farm goods, and steps to a fairer globalisation",
      intuition:
        "If one runner in a race gets a bicycle, the race is not fair however equal the rules look. US farmers get the bicycle: money from their government. Fair globalisation asks how to give everyone a fair start.",
      definition:
        "- In the **US**, agriculture is about **1 per cent** of GDP and a tiny **0.5 per cent** of total employment. Yet this small group of farmers gets **massive sums of money** from the US government for production and for exports.\n" +
        "- Because of this money, **US farmers can sell their farm products at abnormally low prices**. The surplus is sold in other countries at low prices, hurting farmers there.\n" +
        "- Developing countries ask: we reduced trade barriers as WTO rules say, but you keep paying your farmers; is this free and fair trade?\n" +
        "- Not everyone has gained from globalisation. People with **education, skill and wealth** used the new chances best. **Fair globalisation** would create opportunities for all and share the benefits better.",
      table: {
        columns: ["Who can act", "What it can do"],
        rows: [
          {
            cells: ["The government", "Ensure labour laws are properly implemented and workers get their rights"],
            noteAmber: "Board 2026 asked why US farmers can sell farm goods so cheaply.",
            pyqExampleId: "aa86956f-beb9-452f-b644-f1098934ceb1",
          },
          { cells: ["The government", "Support small producers until they are strong enough to compete, using trade and investment barriers if necessary"] },
          { cells: ["The government", "Negotiate at the WTO for fairer rules and join other developing countries against the domination of developed countries"] },
          { cells: ["People's organisations", "Massive campaigns and representation have influenced decisions on trade and investment at the WTO"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which people have made the best use of the opportunities of globalisation?",
        steps: ["The book says the gains have not been shared by all.", "Those with education, skill and wealth gained most."],
        answer: "People with education, skill and wealth.",
      },
      practiceSet: [
        {
          prompt: "What share of total employment in the US is in agriculture?",
          answer: "About 0.5 per cent.",
        },
        {
          prompt: "How are farmers in other countries hurt by cheap US farm goods?",
          answer: "The US surplus is sold in their markets at low prices, so they cannot get a fair price for their own produce.",
        },
        {
          prompt: "What would fair globalisation do?",
          answer: "Create opportunities for all, and make sure the benefits of globalisation are shared better.",
        },
      ],
      pyqExampleId: "aa86956f-beb9-452f-b644-f1098934ceb1",
      traps: [
        {
          title: "US farmers are just more efficient",
          body: "The book's reason is the massive money they receive from their government for production and exports. Write the subsidy, not better seeds or machines.",
        },
        {
          title: "Only the government can make it fair",
          body: "The book also credits people's organisations: their campaigns have influenced decisions at the WTO. Add them for a complete answer.",
        },
      ],
    },
  ],
};
