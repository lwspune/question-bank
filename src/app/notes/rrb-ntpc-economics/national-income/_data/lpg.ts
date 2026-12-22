import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_XNI_LPG_NOTE: SubtopicNote = {
  subtopicName: "Globalisation and LPG Reforms",
  title: "The 1991 Crisis and the LPG Reforms",
  oneLineDefinition:
    "The balance of payments crisis of 1991, the liberalisation, privatisation and globalisation that answered it, and what globalisation brought: foreign investment, outsourcing and Indian multinationals.",
  whyItMatters:
    "Nine questions in the bank: two on the 1991 crisis itself (the reserves and the devaluation), four on what the LPG reforms did and did not do, and three on globalisation and its outcomes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbxnilp-crisis",
      name: "The 1991 balance of payments crisis",
      intuition:
        "By 1991 India had borrowed heavily and was paying more for imports than it earned. When oil prices jumped and lenders lost faith, its foreign currency nearly ran out. The reforms began as the price of emergency loans.",
      definition:
        "- **Causes**: large government deficits, a jump in oil prices during the Gulf War, falling remittances from Gulf workers, and Indians abroad pulling money out.\n" +
        "- **How bad**: the foreign exchange reserves could pay for only about **two weeks** of imports.\n" +
        "- **Emergency steps**: the RBI **devalued the rupee in two steps, on 1 and 3 July 1991**, by about **18 to 19%** in all. India pledged gold to raise money, and borrowed from the **IMF** and the **World Bank**, which asked for reforms in return.\n" +
        "- **Who**: Prime Minister **P. V. Narasimha Rao** and Finance Minister **Manmohan Singh**.\n" +
        "- The **New Industrial Policy** and the Budget were both announced on **24 July 1991**.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Reserves at the low point", "About two weeks of imports"] },
          { cells: ["Devaluation", "Two steps, 1 and 3 July 1991, about 18%"], pyqExampleId: "3c7f1ef9-00bb-498f-8d7d-02d6e1ddbbf5" },
          { cells: ["Lenders", "IMF and World Bank"] },
          { cells: ["Prime Minister", "P. V. Narasimha Rao"] },
          { cells: ["Finance Minister", "Manmohan Singh"] },
          { cells: ["New Industrial Policy", "24 July 1991"] },
        ],
      },
      pyqExampleId: "e771133c-e056-416b-8a49-e4b315bdba7a",
      selfCheckExample: {
        prompt: "A country holds foreign exchange reserves of ₹12,000 crore and spends ₹26,000 crore a month on imports. For about how many weeks can the reserves pay for imports?",
        steps: [
          "Months of cover = 12,000 ÷ 26,000 ≈ 0.46 month.",
          "A month is about 4.3 weeks, so 0.46 × 4.3 ≈ 2 weeks.",
        ],
        answer: "About two weeks",
      },
      practiceSet: [
        { prompt: "Who was India's Finance Minister when the 1991 reforms began?", answer: "Manmohan Singh" },
        { prompt: "Who was India's Prime Minister when the 1991 reforms began?", answer: "P. V. Narasimha Rao" },
        { prompt: "On which date was the New Industrial Policy of 1991 announced?", answer: "24 July 1991" },
        { prompt: "From which two international bodies did India borrow in the 1991 crisis?", answer: "The IMF and the World Bank" },
        { prompt: "In how many steps was the rupee devalued in July 1991?", answer: "Two" },
      ],
      traps: [
        {
          title: "Two weeks, not two months",
          body: "At the worst point the reserves covered only about **two weeks** of imports. Options of one month or three months are far too comfortable for 1991.",
        },
        {
          title: "About 18 per cent in all",
          body: "The two July steps together cut the rupee's value by about **18 to 19%**. Neither step alone was that large, and 25% or 30% is too much.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxnilp-lpg",
      name: "Liberalisation, privatisation, globalisation",
      intuition:
        "The New Economic Policy of 1991 had three parts. Liberalisation loosened the state's grip, privatisation gave private firms more room, and globalisation opened India to the world. Every step opened or cut something; none tightened.",
      definition:
        "- **Liberalisation**: removing controls. Industrial licensing ended for most industries, interest rates were freed, and tax rates came down.\n" +
        "- **Privatisation**: more room for private firms, and **disinvestment**, the sale of part of the government's shares in public sector enterprises.\n" +
        "- **Globalisation**: linking with the world economy. Import duties were cut and quotas removed, **FDI** was liberalised, **foreign institutional investors** were allowed into the share market, and the rupee became **partly convertible** (1992), then fully convertible on the current account (1994).\n" +
        "- **Tax reform**: on the **Chelliah Committee's** advice, both **direct** taxes (income and corporate tax) and **indirect** taxes (customs and excise) were cut.\n" +
        "- **Banking reform** followed the **Narasimham Committee** (1991).\n" +
        "- Gains: a faster growing private sector, new technology and more foreign partnerships.",
      table: {
        columns: ["Part", "What it means", "Steps taken"],
        rows: [
          { cells: ["Liberalisation", "Removing state controls", "Licensing ended for most industries, lower tax rates"], pyqExampleId: "15043003-9b17-4143-8025-c540b31811b9" },
          { cells: ["Privatisation", "More room for private firms", "Disinvestment in public sector enterprises"] },
          { cells: ["Globalisation", "Opening to the world", "Lower import duties, FDI and FII allowed, rupee convertible"] },
        ],
      },
      tricks: [
        {
          title: "The NOT question is the one that tightens",
          body: "In a question asking which was NOT a result of the 1991 reforms, look for the option that **adds** a control: more restrictions, higher duties, more state pricing. The reforms only loosened.",
        },
      ],
      pyqExampleId: "25b85cc2-b1e3-4db1-81fe-a3126391aead",
      selfCheckExample: {
        prompt: "Which of these went against the 1991 reforms: cutting customs duty, selling part of the government's shares in a public sector company, or putting new quotas on imports?",
        steps: [
          "Cutting customs duty opened trade: globalisation.",
          "Selling government shares is disinvestment: privatisation.",
          "New import quotas tighten trade, the opposite of what the reforms did.",
        ],
        answer: "Putting new quotas on imports",
      },
      practiceSet: [
        { prompt: "What do the letters L, P and G stand for in India's 1991 reforms?", answer: "Liberalisation, Privatisation and Globalisation" },
        { prompt: "Which committee advised the tax reforms of the early 1990s?", answer: "The Chelliah Committee" },
        { prompt: "What is the sale of part of the government's shares in a public sector enterprise called?", answer: "Disinvestment" },
        { prompt: "In which year did the rupee become fully convertible on the current account?", answer: "1994" },
        { prompt: "Which committee's report of 1991 led the banking reforms?", answer: "The Narasimham Committee" },
      ],
      traps: [
        {
          title: "Foreign investors were let in",
          body: "In 1991 **foreign institutional investors** were **allowed** to buy Indian shares and bonds. An option saying foreign investment was made more restrictive describes the opposite.",
        },
        {
          title: "Taxes came down, both kinds",
          body: "The reforms lowered **direct** tax rates and **indirect** tax rates, customs duty included. Higher import duties belong to the years before 1991.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxnilp-global",
      name: "Globalisation and what it brought",
      intuition:
        "Globalisation ties countries together through trade, investment, technology and people. For India it brought foreign firms in, sent service work to Indian offices, and let Indian firms grow into multinationals themselves.",
      definition:
        "- **Globalisation**: the integration of a country's economy with the world economy.\n" +
        "- **Outsourcing**: a firm buys a regular service from an outside firm, often in another country. Call centres, software, accounts and medical transcription moved to India this way. NCERT calls it one of the important outcomes of globalisation.\n" +
        "- **FDI** (foreign direct investment): a foreign firm owns and runs a business here. **FII** or portfolio investment: a foreigner only buys shares or bonds.\n" +
        "- **Indian multinationals**: after the reforms, groups such as Tata and Reliance spread abroad, helped by globalisation and privatisation.\n" +
        "- **Glocalisation**: a global product changed to suit local tastes, such as a fast food chain's vegetarian menu in India.\n" +
        "- The **World Trade Organization** began on **1 January 1995** in place of **GATT**, and India is a founder member.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          { cells: ["Globalisation", "Integrating with the world economy", "Trade and investment across borders"], pyqExampleId: "8a78c0ac-087a-4d02-ae26-bcf2a1a96479" },
          { cells: ["Outsourcing", "Buying a regular service from outside", "A foreign bank's call centre in India"] },
          { cells: ["FDI", "Foreign firm owns and runs a business", "A foreign carmaker's factory in India"] },
          { cells: ["FII", "Foreigner buys shares or bonds only", "A foreign fund buying shares on an Indian exchange"] },
          { cells: ["Indian multinational", "Indian firm producing abroad", "Tata, Reliance"], pyqExampleId: "f0ba992f-bf7c-475e-8132-26916f5d1ef8" },
          { cells: ["Glocalisation", "Global product made local", "A vegetarian burger for Indian buyers"] },
        ],
      },
      pyqExampleId: "30899a42-a7f1-4b24-8fb2-8b57a9c0caac",
      selfCheckExample: {
        prompt: "A foreign company buys 60% of an Indian factory and runs it. A foreign fund buys 2% of another Indian company's shares on the stock exchange. Which is FDI and which is portfolio investment?",
        steps: [
          "Owning and running the factory is direct investment: FDI.",
          "Buying a small stake on the exchange without running the firm is portfolio (FII) investment.",
        ],
        answer: "The factory purchase is FDI; the share purchase is portfolio investment.",
      },
      practiceSet: [
        { prompt: "In which year did the World Trade Organization begin?", answer: "1995" },
        { prompt: "Which agreement did the WTO replace?", answer: "GATT" },
        { prompt: "What is it called when a global product is changed to suit local tastes?", answer: "Glocalisation" },
        { prompt: "A British firm has its accounts kept by a firm in Bengaluru. What is this called?", answer: "Outsourcing" },
      ],
      traps: [
        {
          title: "Policies are not outcomes",
          body: "Liberalisation and privatisation are the **policies** that went with globalisation. When a question asks for an **outcome** of globalisation, look for a result such as outsourcing.",
        },
        {
          title: "Glocalisation is the local twist",
          body: "Globalisation is the integration of economies. **Glocalisation** is only the adapting of a global product to a local market.",
        },
      ],
    },
  ],
};
