import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_XIE_TRADE_NOTE: SubtopicNote = {
  subtopicName: "Trade, Reforms and Farm Schemes",
  title: "Trade, Reforms and Farm Schemes",
  oneLineDefinition:
    "The balance of trade and the balance of payments, the 1991 crisis and the export and investment schemes after it, and the dairy and organic farming schemes.",
  whyItMatters:
    "Six questions in the bank: one from the 2024 shifts and five from the 2025 shifts. One asks what the balance of trade is, three ask about the 1991 crisis and the export and investment schemes that came after it, and two ask about farm schemes. The one hard question asks who first chaired the Foreign Investment Promotion Board, so the names of offices are worth learning exactly.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslxietr-balance",
      name: "Balance of trade and balance of payments",
      intuition:
        "A country sells goods abroad and buys goods from abroad. The balance of trade is simply the gap between the two: exports bring money in, imports send money out.",
      definition:
        "- **Balance of trade**: the value of a country's **exports of goods** minus the value of its **imports of goods**, over a period.\n" +
        "- Exports bigger than imports: a **trade surplus**. Imports bigger than exports: a **trade deficit**.\n" +
        "- It counts **goods only** (visible trade). Services such as software or tourism are left out.\n\n" +
        "The **balance of payments** is the wider record of **all** money dealings with the rest of the world:\n" +
        "- **Current account**: trade in goods (the balance of trade), trade in services, and income and transfers such as money sent home by workers abroad.\n" +
        "- **Capital account**: loans, investment and other flows of capital.\n\n" +
        "**Speed move**: drop any option that calls the balance a ratio, a number or a count. It is always a **difference** of values.",
      formula: {
        label: "Balance of trade",
        latex: "\\(\\text{Balance of trade} = \\text{value of exports of goods} - \\text{value of imports of goods}\\)",
      },
      authoredExample: {
        prompt:
          "In a year a country exports goods worth ₹36 lakh crore and imports goods worth ₹52 lakh crore. Find its balance of trade and say whether it is a surplus or a deficit.",
        steps: [
          "Balance of trade = exports minus imports: \\(36 - 52 = -16\\) lakh crore.",
          "The result is negative, so imports are bigger than exports: a deficit.",
        ],
        answer: "A trade deficit of ₹16 lakh crore.",
      },
      pyqExampleId: "ea69f4a4-a375-4527-9994-840e4799c784",
      selfCheckExample: {
        prompt: "A country's exports of goods are worth ₹8,400 crore and its imports of goods ₹7,100 crore. What is its balance of trade?",
        steps: ["\\(8400 - 7100 = 1300\\).", "The result is positive, so exports are bigger: a surplus."],
        answer: "A trade surplus of ₹1,300 crore.",
      },
      practiceSet: [
        {
          prompt: "A country imports goods worth ₹2,500 crore and exports goods worth ₹1,900 crore. What is its balance of trade?",
          answer: "A trade deficit of ₹600 crore",
        },
        {
          prompt: "Does money earned from software services sold abroad enter a country's balance of trade?",
          answer: "No. The balance of trade counts goods only; services go into the current account of the balance of payments.",
        },
        { prompt: "In which account of the balance of payments is the balance of trade recorded?", answer: "The current account" },
      ],
      traps: [
        {
          title: "A difference, not a ratio or a count",
          body: "Defining the balance of trade as a **ratio** of exports to imports, or as the **number** of exports, is wrong. It is the **difference** between the values of exports and imports of goods.",
        },
        {
          title: "Trade is not the whole balance of payments",
          body: "Treating the balance of trade and the balance of payments as the same thing is wrong. The balance of trade covers **goods only**; the balance of payments also covers services, income, transfers and capital.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxietr-reforms",
      name: "The 1991 crisis and the export and investment schemes",
      intuition:
        "In 1991 India nearly ran out of foreign money to pay for its imports. SSC asks about the steps taken that year and about the investment and export bodies that came after.",
      definition:
        "The **1991 crisis**:\n" +
        "- India's foreign exchange reserves fell so low that they could pay for only about **two weeks of imports**.\n" +
        "- **Immediate steps** (July 1991): the **rupee was devalued** against foreign currencies, in two steps; India **pledged gold** abroad and took a loan from the **IMF**.\n" +
        "- Then came the **New Economic Policy** of **liberalisation, privatisation and globalisation**, under Prime Minister **P. V. Narasimha Rao** and Finance Minister **Manmohan Singh**.\n" +
        "- **Devaluation** lowers the rupee's value, so Indian goods get cheaper abroad and imports get dearer. **Revaluation** is the opposite.\n\n" +
        "Bodies and schemes that followed:\n" +
        "- The **Foreign Investment Promotion Board** (FIPB), set up in **1991** in the Prime Minister's Office and chaired at first by the **Principal Secretary to the Prime Minister**. It later moved to the Finance Ministry and was abolished in **2017**.\n" +
        "- The **Merchandise Exports from India Scheme** (MEIS), part of the **Foreign Trade Policy 2015-20**, from **1 April 2015**. It rewarded exporters of goods and was replaced by **RoDTEP** in 2021.",
      table: {
        columns: ["Item", "Year", "Key fact"],
        rows: [
          { cells: ["Devaluation of the rupee", "1991", "The immediate answer to the crisis"] },
          { cells: ["New Economic Policy", "1991", "Liberalisation, privatisation, globalisation"] },
          { cells: ["FIPB", "1991", "First chaired by the Principal Secretary to the Prime Minister"], pyqExampleId: "3762758c-2df0-4a25-a21c-da6566711db7" },
          { cells: ["MEIS", "2015", "Rewards for goods exports, Foreign Trade Policy 2015-20"], pyqExampleId: "3581be21-2ec5-4c09-8c4b-f769177f7d36" },
          { cells: ["RoDTEP", "2021", "Replaced MEIS"] },
        ],
      },
      pyqExampleId: "9e059808-af08-44fe-932d-7e0a518295f4",
      selfCheckExample: {
        prompt: "Which scheme of the Foreign Trade Policy 2015-20 rewarded exporters of goods, and which scheme replaced it?",
        steps: [
          "The goods-export reward scheme of that policy was the Merchandise Exports from India Scheme (MEIS), from April 2015.",
          "RoDTEP replaced it in 2021.",
        ],
        answer: "MEIS; it was replaced by RoDTEP.",
      },
      practiceSet: [
        { prompt: "In which office was India's Foreign Investment Promotion Board first placed in 1991?", answer: "The Prime Minister's Office" },
        { prompt: "What does a devaluation of the rupee do to the price of Indian goods abroad?", answer: "It makes them cheaper" },
        { prompt: "Who was India's Finance Minister when the 1991 reforms began?", answer: "Manmohan Singh" },
      ],
      traps: [
        {
          title: "Devaluation, not revaluation",
          body: "Saying India **revalued** the rupee in 1991 is wrong. It **devalued** the rupee, which made exports cheaper and imports dearer.",
        },
        {
          title: "The FIPB was not led by a minister at first",
          body: "Naming the **Finance Minister** as the first head of the FIPB is wrong. It began in the Prime Minister's Office under the **Principal Secretary to the Prime Minister**.",
        },
        {
          title: "MEIS dates from 2015",
          body: "Placing MEIS in the 1990s or early 2000s is wrong. It began on **1 April 2015**, with the Foreign Trade Policy 2015-20.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxietr-farm",
      name: "Operation Flood and organic farming missions",
      intuition:
        "Farm schemes are asked by their year and their purpose. Operation Flood is the old one, about milk; the organic missions are new, about how crops are grown and sold.",
      definition:
        "- **Operation Flood**: launched in **1970** by the **National Dairy Development Board** (NDDB, set up in 1965 at Anand, Gujarat), led by **Verghese Kurien**. It linked village milk cooperatives to city markets and brought the **White Revolution**. Kurien is called the Father of the White Revolution.\n" +
        "- **MOVCDNER**, the **Mission Organic Value Chain Development for North Eastern Region**: a scheme of the **Ministry of Agriculture and Farmers Welfare**, begun in **2015-16**, that helps farmers of the **north-eastern states** grow, certify, process and sell **organic** produce.\n" +
        "- **Paramparagat Krishi Vikas Yojana** (2015): the organic farming scheme for the rest of India.\n" +
        "- **Sikkim** was declared India's first fully organic state in **2016**.\n\n" +
        "Revolutions SSC pairs with a product: **Green** (food grains), **White** (milk), **Blue** (fish), **Yellow** (oilseeds).\n\n" +
        "**Speed move**: the letters NER at the end of a scheme's name stand for the **North Eastern Region**.",
      table: {
        columns: ["Name", "About"],
        rows: [
          { cells: ["Operation Flood", "1970; milk, the NDDB and Verghese Kurien"] },
          { cells: ["MOVCDNER", "2015-16; organic farming in the north-eastern states"], pyqExampleId: "32621580-5f91-4f64-81cf-71bfb5b1c17a" },
          { cells: ["Paramparagat Krishi Vikas Yojana", "2015; organic farming in the rest of India"] },
          { cells: ["Green Revolution", "Food grains"] },
          { cells: ["White Revolution", "Milk"] },
          { cells: ["Blue Revolution", "Fish"] },
          { cells: ["Yellow Revolution", "Oilseeds"] },
        ],
      },
      pyqExampleId: "0dfe1304-9f7e-48f6-b1d3-db98a55390d7",
      selfCheckExample: {
        prompt: "Which ministry runs MOVCDNER, and which part of India does it cover?",
        steps: [
          "MOVCDNER is a farming mission, so it sits with the Ministry of Agriculture and Farmers Welfare.",
          "NER in its name stands for the North Eastern Region.",
        ],
        answer: "The Ministry of Agriculture and Farmers Welfare; the north-eastern states.",
      },
      practiceSet: [
        { prompt: "Which body launched Operation Flood?", answer: "The National Dairy Development Board (NDDB)" },
        { prompt: "Which product is linked with the Blue Revolution in India?", answer: "Fish" },
        { prompt: "Which state was declared India's first fully organic state in 2016?", answer: "Sikkim" },
      ],
      traps: [
        {
          title: "Operation Flood is about milk, not water",
          body: "Reading **Operation Flood** as a flood-control or irrigation scheme is wrong. It was a **dairy** programme that brought the **White Revolution**.",
        },
        {
          title: "MOVCDNER is farming, not defence",
          body: "Linking MOVCDNER to defence, electric vehicles or energy is wrong. It is an **agriculture** mission for **organic** produce in the North East.",
        },
      ],
    },
  ],
};
