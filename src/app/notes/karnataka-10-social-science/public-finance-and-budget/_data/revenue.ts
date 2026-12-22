import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_PF_REVENUE_NOTE: SubtopicNote = {
  subtopicName: "Public Expenditure and Revenue",
  title: "Public Expenditure, Taxes and Non-Tax Revenue",
  oneLineDefinition:
    "The government spends on plan (development) and non-plan (running) items, and earns from taxes, direct and indirect, and from non-tax sources such as the profits of the RBI and the Railways.",
  whyItMatters:
    "4 questions: the non-tax revenue of the Central Government as a 3-mark answer in 2023 and again in 2025, an MCQ on non-plan expenditure (2025) and an MCQ on direct tax (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxpf-plan-nonplan",
      name: "Plan and non-plan expenditure",
      intuition:
        "Some spending builds the future: a new dam, more schools. Other spending keeps the country running every year whatever happens: the army, interest on old loans, pensions. The first is plan spending, the second non-plan.",
      definition:
        "- **Public expenditure** is the money the government spends to meet the needs of the people and run the country.\n" +
        "- **Plan (development) expenditure:** spending on development schemes such as **agriculture, rural development, irrigation, energy, industry, transport, education and health**.\n" +
        "- **Non-plan expenditure:** the regular running costs outside development plans, such as **defence, interest payments, subsidies, pensions** and the cost of administration.",
      table: {
        columns: ["Type", "What it pays for", "Examples"],
        rows: [
          { cells: ["Plan expenditure", "Development schemes", "Agriculture, irrigation, transport, education"] },
          { cells: ["Non-plan expenditure", "Regular running of the country", "Defence, interest payments, subsidies, pensions"] },
        ],
      },
      practiceSet: [
        { prompt: "Is spending on interest payments plan or non-plan expenditure?", answer: "Non-plan expenditure" },
        { prompt: "Is spending on irrigation plan or non-plan expenditure?", answer: "Plan (development) expenditure" },
        { prompt: "Name two items of non-plan expenditure other than defence.", answer: "Interest payments and subsidies (also pensions)" },
      ],
      pyqExampleId: "d065e584-2525-4b79-8e0f-a38703e71246",
      traps: [
        {
          title: "Putting education under non-plan",
          body: "Education, transport and agriculture are development heads, so they are plan expenditure, even though the government spends on them every year.",
        },
        {
          title: "Thinking defence is development",
          body: "Defence is a running cost of the country, not a development scheme. It is the standard example of non-plan expenditure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxpf-direct-indirect",
      name: "Direct and indirect taxes",
      intuition:
        "Ask one question: who finally bears the tax? If the person taxed pays it from his own income, it is direct. If a seller adds it to the price and the buyer ends up paying, it is indirect.",
      definition:
        "- A **tax** is a **compulsory payment** made to the government, with no direct service promised in return.\n" +
        "- **Direct tax:** paid by the **same person on whom it is levied**; its burden cannot be shifted. Examples: **personal income tax, corporate tax** (a tax on the income of companies).\n" +
        "- **Indirect tax:** levied on goods and services; the seller pays it and **shifts the burden** to the buyer through the price. Examples: **Goods and Services Tax (GST), customs duties** on imports and exports.",
      table: {
        columns: ["Point", "Direct tax", "Indirect tax"],
        rows: [
          { cells: ["Levied on", "Income or wealth of a person or company", "Goods and services"] },
          { cells: ["Who bears it", "The person who pays it", "The buyer, through the price"] },
          { cells: ["Can the burden be shifted?", "No", "Yes"] },
          { cells: ["Examples", "Income tax, corporate tax", "GST, customs duties"] },
        ],
      },
      practiceSet: [
        { prompt: "Is income tax a direct or an indirect tax?", answer: "A direct tax" },
        { prompt: "Is the Goods and Services Tax direct or indirect?", answer: "Indirect" },
        { prompt: "What is corporate tax levied on?", answer: "The income (profits) of companies" },
      ],
      pyqExampleId: "97c086b6-8a9a-4bdd-9f0a-b90933c956bb",
      traps: [
        {
          title: "Calling GST a direct tax",
          body: "GST is collected by the seller and passed on in the price, so the buyer bears it. It is an indirect tax.",
        },
        {
          title: "Mixing customs with income tax",
          body: "Customs duties fall on goods crossing the border, so they are indirect. Income tax and corporate tax are the direct ones.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxpf-non-tax",
      name: "Non-tax revenue of the Central Government",
      intuition:
        "Not all government income comes from taxes. The government also owns businesses and offices that earn money, and it charges fees and fines. All of that is non-tax revenue.",
      definition:
        "Learn these six sources as six points:\n" +
        "- The **net profit of the Reserve Bank of India**.\n" +
        "- The **net profit of the Indian Railways**.\n" +
        "- The revenue of the **Departments of Posts and Telecommunications**.\n" +
        "- The revenue from **public sector industries**.\n" +
        "- The revenue from **coins and mints**.\n" +
        "- Various **fees, fines and penalties**.",
      table: {
        columns: ["Source", "Why it brings money"],
        rows: [
          { cells: ["Reserve Bank of India", "Its net profit goes to the Central Government"] },
          { cells: ["Indian Railways", "Its net profit is government income"] },
          { cells: ["Posts and Telecommunications", "Charges for postal and telecom services"] },
          { cells: ["Public sector industries", "Earnings of government-owned firms"] },
          { cells: ["Coins and mints", "Income from making coins"] },
          { cells: ["Fees, fines and penalties", "Paid for licences or as punishment"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the bank whose net profit is a non-tax revenue of the Central Government.", answer: "The Reserve Bank of India" },
        { prompt: "Is a traffic fine tax revenue or non-tax revenue?", answer: "Non-tax revenue" },
        { prompt: "Name two government departments whose earnings are non-tax revenue.", answer: "The Indian Railways and the Departments of Posts and Telecommunications" },
      ],
      pyqExampleId: "377ec47a-2b82-4462-8548-5967d7a0d4d0",
      traps: [
        {
          title: "Listing taxes as non-tax revenue",
          body: "Income tax, GST and customs duties are tax revenue. Non-tax revenue is profit, fees and fines.",
        },
        {
          title: "Three points for three marks, all vague",
          body: "Name each source exactly (RBI's net profit, Railways' net profit, Posts and Telecom, public sector industries, coins and mints, fees and fines). Writing five or six gives a safety margin.",
        },
      ],
    },
  ],
};
