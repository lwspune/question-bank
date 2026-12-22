import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_SN_MEASURE_NOTE: SubtopicNote = {
  subtopicName: "National Income and its Measurement",
  title: "National Income and its Measurement",
  oneLineDefinition:
    "National income is the money value of all final goods and services a country produces in a year; it is measured as GDP, GNP, NDP or NNP, by adding value added, factor incomes or spending, without counting anything twice.",
  whyItMatters:
    "15 questions, almost the whole chapter. MCQs asked the reward of land and of capital, what saving is, what GDP is, which committee Mahalanobis chaired, which product leaves out or includes depreciation, who calculates national income in India, who estimated it before independence, and what the equilibrium of an economy needs (2024 to 2026). Written answers asked what double counting is (2025 and 2026) and what saving is with the factors that affect it (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxsn-gdp-family",
      name: "GDP, GNP, NDP and NNP",
      intuition:
        "Think of a family shop. What it sells in a year inside the town is like GDP. Add what a son working in Dubai sends home and you get something like GNP. Now take out the money spent to repair the shop's old fridge: what is left is the net figure.",
      definition:
        "- **Gross Domestic Product (GDP):** the money value of all **final** goods and services produced **within the borders** of a country in a year.\n" +
        "- **Gross National Product (GNP):** GDP plus the **net factor income from abroad** (what our people and firms earn abroad, less what foreigners earn here).\n" +
        "- **Depreciation:** the wear and tear of machines, buildings and tools, and the money spent to repair or replace them.\n" +
        "- **Gross** figures (GDP, GNP) **include** depreciation. **Net** figures (NDP, NNP) **leave it out**.\n" +
        "- **Net National Product (NNP)** is GNP less depreciation. NNP at factor cost is what is usually called **national income**.",
      formula: {
        label: "From GDP to NNP",
        latex: "\\text{GNP} = \\text{GDP} + \\text{NFIA}, \\qquad \\text{NNP} = \\text{GNP} - \\text{depreciation}",
        symbols: [
          { symbol: "\\(\\text{NFIA}\\)", meaning: "net factor income from abroad" },
          { symbol: "\\(\\text{NNP}\\)", meaning: "net national product, the national income" },
        ],
      },
      authoredExample: {
        prompt: "A country's GDP is Rs 8,000 crore. Its net factor income from abroad is Rs 300 crore and depreciation is Rs 700 crore. Find its GNP and NNP.",
        steps: [
          "Given: GDP = Rs 8,000 crore, NFIA = Rs 300 crore, depreciation = Rs 700 crore.",
          "\\(\\text{GNP} = \\text{GDP} + \\text{NFIA} = 8000 + 300 = 8300\\) crore rupees.",
          "\\(\\text{NNP} = \\text{GNP} - \\text{depreciation} = 8300 - 700 = 7600\\) crore rupees.",
        ],
        answer: "GNP = Rs 8,300 crore; NNP = Rs 7,600 crore",
      },
      selfCheckExample: {
        prompt: "GDP is Rs 12,000 crore, depreciation is Rs 1,500 crore and net factor income from abroad is minus Rs 400 crore. Find NDP and NNP.",
        steps: [
          "\\(\\text{NDP} = \\text{GDP} - \\text{depreciation} = 12000 - 1500 = 10500\\) crore rupees.",
          "\\(\\text{GNP} = 12000 + (-400) = 11600\\) crore rupees.",
          "\\(\\text{NNP} = 11600 - 1500 = 10100\\) crore rupees.",
        ],
        answer: "NDP = Rs 10,500 crore; NNP = Rs 10,100 crore",
      },
      practiceSet: [
        { prompt: "GNP is Rs 2,500 crore and depreciation is Rs 250 crore. What is NNP?", answer: "Rs 2,250 crore" },
        { prompt: "Which one leaves out depreciation: GDP or NDP?", answer: "NDP (net domestic product)" },
        { prompt: "Does GDP count the income our citizens earn in other countries?", answer: "No. GDP counts only what is produced within the country's borders; GNP adds net factor income from abroad" },
      ],
      pyqExampleId: "eb10cc1a-7abd-421b-b309-44499df0c3a0",
      traps: [
        {
          title: "Mixing up gross and net",
          body: "Gross means depreciation is still inside the figure; net means it has been taken out. So GNP includes depreciation, and NNP does not.",
        },
        {
          title: "GDP and GNP taken as the same",
          body: "GDP counts production inside the borders. GNP adds the net income earned from abroad. For a country whose people earn a lot abroad, GNP is larger than GDP.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxsn-methods",
      name: "Measuring national income without double counting",
      intuition:
        "If you weigh the cotton, then weigh the yarn made from that cotton, then weigh the cloth made from that yarn, and add all three, you have weighed the same cotton three times. National income must count each thing once.",
      definition:
        "**Factor incomes:** every factor of production earns a reward.\n" +
        "- Land earns **rent**; labour earns **wages**; capital earns **interest**; the entrepreneur earns **profit**.\n" +
        "**Three ways to measure national income:**\n" +
        "- **Product (value added) method:** add the value added at each stage of production, or the value of final goods only.\n" +
        "- **Income method:** add all factor incomes: rent, wages, interest and profit.\n" +
        "- **Expenditure method:** add all spending on final goods and services.\n" +
        "**Double counting** means counting the value of the same good more than once. It happens when the value of an **intermediate good** (one used up in making another good) is added again inside the value of the final good. To avoid it, count only **final goods**, or only the **value added** at each stage.",
      formula: {
        label: "Value added at one stage",
        latex: "\\text{value added} = \\text{value of output} - \\text{value of intermediate goods bought}",
      },
      authoredExample: {
        prompt: "A farmer sells cotton to a mill for Rs 400. The mill sells yarn made from it to a weaver for Rs 650. The weaver sells the cloth to a shop for Rs 900. What is the correct contribution to national income, and what would double counting give?",
        steps: [
          "Value added by the farmer = Rs 400 (no bought inputs taken here).",
          "Value added by the mill = 650 less 400 = Rs 250.",
          "Value added by the weaver = 900 less 650 = Rs 250.",
          "Total value added = 400 + 250 + 250 = Rs 900, which equals the value of the final good, the cloth.",
          "Adding all three sales, 400 + 650 + 900 = Rs 1,950, counts the cotton and the yarn more than once. That is double counting.",
        ],
        answer: "Rs 900 is counted; adding every sale (Rs 1,950) would be double counting",
      },
      selfCheckExample: {
        prompt: "In a small economy rent is Rs 30 crore, wages Rs 120 crore, interest Rs 25 crore and profit Rs 45 crore. Find the national income by the income method.",
        steps: [
          "Income method: national income = rent + wages + interest + profit.",
          "\\(30 + 120 + 25 + 45 = 220\\) crore rupees.",
        ],
        answer: "Rs 220 crore",
      },
      practiceSet: [
        { prompt: "What is the reward of the entrepreneur called?", answer: "Profit" },
        { prompt: "A baker buys flour for Rs 60 and sells the bread for Rs 95. What value does the baker add?", answer: "Rs 35" },
        { prompt: "Is the steel bought by a car maker a final good or an intermediate good?", answer: "An intermediate good: it is used up in making the car" },
      ],
      pyqExampleId: "8e714d4f-0cdd-4b05-a2d3-7e9e5510e48d",
      traps: [
        {
          title: "Rent for capital, interest for land",
          body: "The pairs are fixed: land gets rent, labour gets wages, capital gets interest, the entrepreneur gets profit. Mixed income is not the reward of any one factor.",
        },
        {
          title: "Defining double counting with no example",
          body: "A 2-mark answer on double counting needs the meaning, one example of an input counted twice, and how it is avoided: count only final goods or value added.",
        },
        {
          title: "Thinking double counting is about per capita income",
          body: "Double counting is a problem in measuring national income. Per capita income is only national income divided by population.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxsn-saving",
      name: "Saving, investment and capital formation",
      intuition:
        "A farmer who keeps back part of this year's harvest money can buy a pump next year. The money kept back is saving; buying the pump is investment; the pump itself is new capital.",
      definition:
        "- **Saving** is the part of income not spent on consumption.\n" +
        "- **Investment** is spending on new capital goods such as machines, buildings, roads and tools.\n" +
        "- **Capital formation** is the addition to the stock of capital. Savings make funds available; when they are invested, capital is formed.\n" +
        "- An economy is in **equilibrium** when **saving equals investment**: what people do not spend is used by others to build capital, so total demand matches total output.\n" +
        "**Factors that affect saving:**\n" +
        "- Level of income: more income leaves more to save.\n" +
        "- Habits: thrifty people save more.\n" +
        "- Size of the family: a big family spends more and saves less.\n" +
        "- Rate of interest and banks nearby: good returns and safe banks encourage saving.\n" +
        "- Prices: rising prices leave less to save.\n" +
        "- Future needs: old age, children's education and marriage.\n" +
        "- Government policy: tax relief on savings and social security.",
      formula: {
        label: "Saving and equilibrium",
        latex: "S = Y - C, \\qquad \\text{equilibrium: } S = I",
        symbols: [
          { symbol: "\\(S\\)", meaning: "saving" },
          { symbol: "\\(Y\\)", meaning: "income" },
          { symbol: "\\(C\\)", meaning: "consumption" },
          { symbol: "\\(I\\)", meaning: "investment" },
        ],
      },
      authoredExample: {
        prompt: "A family earns Rs 25,000 a month and spends Rs 21,500 on consumption. How much does it save, and what share of its income is that?",
        steps: [
          "Given: income \\(Y\\) = Rs 25,000, consumption \\(C\\) = Rs 21,500.",
          "\\(S = Y - C = 25000 - 21500 = 3500\\) rupees.",
          "Share saved \\(= \\frac{3500}{25000} \\times 100 = 14\\) per cent.",
        ],
        answer: "Rs 3,500 a month, which is 14 per cent of income",
      },
      selfCheckExample: {
        prompt: "A shopkeeper earns Rs 40,000 a month and saves Rs 6,000. How much does he spend on consumption?",
        steps: [
          "\\(C = Y - S\\).",
          "\\(C = 40000 - 6000 = 34000\\) rupees.",
        ],
        answer: "Rs 34,000",
      },
      practiceSet: [
        { prompt: "A worker earns Rs 18,000 a month and spends all of it. What is his saving?", answer: "Zero" },
        { prompt: "In equilibrium, saving is equal to what?", answer: "Investment" },
        { prompt: "Give two reasons why a family with a higher income can save more.", answer: "More is left after meeting needs, and it can keep money aside for future needs such as education" },
      ],
      pyqExampleId: "d3cd9db3-a7be-4951-b179-9ea2b44f6b85",
      traps: [
        {
          title: "Saving defined as consumption less saving",
          body: "Saving is income less consumption, \\(S = Y - C\\). An option that subtracts saving from consumption or consumption from production is wrong.",
        },
        {
          title: "Equilibrium as income equal to saving",
          body: "Equilibrium needs saving equal to investment. Income equal to saving would mean nobody consumes anything.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxsn-estimates",
      name: "Who estimated and who measures India's national income",
      intuition:
        "Before anyone can plan to raise a country's income, someone has to count it. In India that counting began with a freedom fighter, then a committee after independence, and now a government office.",
      definition:
        "- **Dadabhai Naoroji** made the first estimate of India's national income, for **1867-68**, in his book **Poverty and Un-British Rule in India**. He put the income per head at about Rs 20 a year.\n" +
        "- After independence, the **National Income Committee** was set up in **1949** with **Prof. P. C. Mahalanobis** as chairman. It made the first official estimates.\n" +
        "- Today national income is estimated by the **Central Statistical Office (CSO)**, now part of the National Statistical Office under the Ministry of Statistics and Programme Implementation.",
      table: {
        columns: ["Who", "What", "When"],
        rows: [
          {
            cells: ["Dadabhai Naoroji", "First estimate of India's national income", "For 1867-68, before independence"],
            noteAmber: "Board 2026 asked who calculated national income before independence: Dadabhai Naoroji.",
          },
          {
            cells: ["National Income Committee, chaired by P. C. Mahalanobis", "First official estimates after independence", "Set up in 1949"],
            noteAmber: "Board 2024 asked what was formed under Mahalanobis: the National Income Committee.",
          },
          {
            cells: ["Central Statistical Office (CSO)", "Estimates national income today", "Now within the National Statistical Office"],
            noteAmber: "Board 2025 asked who calculates national income in India: the Central Statistical Office, not the Planning Commission or NITI Aayog.",
          },
        ],
      },
      practiceSet: [
        { prompt: "In which book did Dadabhai Naoroji give his estimate of India's national income?", answer: "Poverty and Un-British Rule in India" },
        { prompt: "Who chaired the National Income Committee of 1949?", answer: "Prof. P. C. Mahalanobis" },
        { prompt: "Which office estimates India's national income today?", answer: "The Central Statistical Office (CSO)" },
      ],
      pyqExampleId: "0470210f-6422-4e2a-84bc-cd30b9caff2a",
      traps: [
        {
          title: "Planning Commission or NITI Aayog calculates national income",
          body: "Those bodies plan and advise. The counting is done by the Central Statistical Office.",
        },
        {
          title: "Mahalanobis taken as the first estimator",
          body: "The first estimate, before independence, was Dadabhai Naoroji's. Mahalanobis chaired the committee that made the first official estimates after independence.",
        },
      ],
    },
  ],
};
