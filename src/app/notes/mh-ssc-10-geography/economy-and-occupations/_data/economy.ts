import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_EO_ECONOMY_NOTE: SubtopicNote = {
  subtopicName: "Types of Economy and National Income",
  title: "Types of Economy and National Income: Mixed, Developing Economies of India and Brazil",
  oneLineDefinition:
    "India and Brazil are both mixed economies, with public and private ownership side by side, and both are developing economies whose per capita incomes are far below those of developed countries like the USA.",
  whyItMatters:
    "Twenty-one questions, seventeen of them from board papers: a line graph of India's exports to Brazil (2020), the developing type of both economies (2022), reading the 2016 sector shares in GDP from pie charts and a bar graph (2024 and 2025), and why India's per capita income is lower and why both have a mixed economy (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyeo-mixed",
      name: "A mixed economy",
      intuition:
        "Look at who owns the banks, the railways and the steel plants. If some belong to the government and some to private companies, the economy is mixed.",
      definition:
        "An economy depends on the **economic activities** carried out in a country. There are **3 types** of economic activities: primary, secondary and tertiary.\n\n" +
        "The book's table shows who owns each sector in Brazil. Most sectors are owned by **both the private and the public sector**; electricity production and the iron and steel industry are **largely public**.\n\n" +
        "- **Like the Indian economy, the Brazilian economy is also a mixed economy.**\n" +
        "- In a mixed economy, the **public (government) sector** and the **private sector** both own and run economic activities.\n" +
        "- Brazil is one of the **world giants of mining, agriculture and manufacturing**, with a **strong and rapidly growing service sector**. India is **still dependent on agriculture**, though its service sector is also increasing.",
      table: {
        columns: ["Sector in Brazil", "Ownership"],
        rows: [
          { cells: ["Banking", "Private and public both"], pyqExampleId: "c95d430c-6cb7-4edb-b548-d7b27b4fa94d", noteAmber: "Board 2026 asked why Brazil and India have a mixed economy." },
          { cells: ["Railways", "Private and public both"] },
          { cells: ["Airways", "Private and public both"] },
          { cells: ["Electricity production", "Largely public"] },
          { cells: ["Iron and steel industry", "Largely public"] },
          { cells: ["Health", "Private and public both"] },
          { cells: ["Education", "Largely public, little private"] },
          { cells: ["Telecommunications", "Private and public both"] },
        ],
      },
      pyqExampleId: "c95d430c-6cb7-4edb-b548-d7b27b4fa94d",
      selfCheckExample: {
        prompt: "In Brazil, who owns electricity production and the iron and steel industry?",
        steps: [
          "Read the ownership table for Brazil.",
          "Both rows say largely public.",
        ],
        answer: "They are largely in the public (government) sector.",
      },
      practiceSet: [
        { prompt: "Name two sectors of Brazil owned by both the private and the public sector.", answer: "Any two: banking, railways, airways, health, telecommunications" },
        { prompt: "What do we call an economy in which both the public and the private sector own and run economic activities?", answer: "A mixed economy" },
        { prompt: "Name the three types of economic activities.", answer: "Primary, secondary and tertiary" },
      ],
      traps: [
        {
          title: "Mixed means both sectors",
          body: "A reason on \"mixed economy in Brazil and India\" must say that the **public and the private sector work side by side**, with examples such as banking, railways and airways owned by both. Writing only \"the government helps\" misses the private half.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyeo-developing",
      name: "Developing economies and per capita income",
      intuition:
        "National income is the size of a country's whole cake; per capita income is one person's slice. A big cake shared by very many people still gives small slices.",
      definition:
        "- **Both the Indian and the Brazilian economies are developing economies.** They are progressing in **technological advancement, education and industry**.\n" +
        "- Their **per capita incomes are very low** compared with developed countries like the **USA**.\n" +
        "- The USA is a **developed** country: its population is well educated, and it has the strength of many **patents**, **modern technology** and **mechanical strength**.\n" +
        "- **India has a higher national income than Brazil**, yet **India's per capita income is lower** than Brazil's, because **India's size (population) is very large**.",
      table: {
        columns: ["Per capita income (US $)", "1960", "1980", "2000", "2016"],
        rows: [
          { cells: ["Brazil", "240", "2010", "3060", "8840"], pyqExampleId: "eed8bf19-2eb0-43d9-a930-ac0bb25eea9d", noteAmber: "Board 2026 asked why India's per capita income is less than Brazil's: massive population." },
          { cells: ["India", "90", "280", "450", "1680"] },
          { cells: ["USA", "3250", "14230", "37470", "56280"] },
        ],
      },
      pyqExampleId: "d65cbb0f-9b6f-4468-93e4-49726a6a598c",
      selfCheckExample: {
        prompt: "India's national income is higher than Brazil's. Why is India's per capita income still lower?",
        steps: [
          "Per capita income is the national income shared among all the people.",
          "India's population is very large, so each person's share is smaller.",
        ],
        answer: "Because of India's massive population.",
      },
      practiceSet: [
        { prompt: "Which country in the book's table had the highest per capita income in 2016, and how much?", answer: "The USA, 56280 US $" },
        { prompt: "What was India's per capita income in 2016?", answer: "1680 US $" },
        { prompt: "Name three strengths that make the USA a developed country.", answer: "Any three: a well-educated population, many patents, modern technology, mechanical strength" },
      ],
      traps: [
        {
          title: "Massive population, not low national income",
          body: "India's national income is **higher** than Brazil's. The reason for its lower per capita income is its **massive population**. \"Low national income\" is the trap option.",
        },
        {
          title: "Developing, not underdeveloped",
          body: "The book's word for India and Brazil is **developing**. Undeveloped, developed and highly developed are the wrong options.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyeo-gdp-share",
      name: "Contribution of sectors to GDP (2016)",
      intuition:
        "Split each country's income into three pieces: farming and mining, factories, and services. The biggest piece shows what the economy lives on.",
      definition:
        "Figure 8.2 of the book shows, for 2016, the **contribution of each sector to GDP** (top pie charts) and the percentage of population engaged (bottom pie charts, on the next page of these notes). The exercise bar graph (Q.4) shows the same figures as stacked bars.\n\n" +
        "- In **both** countries the **tertiary sector** gives the largest share of GDP.\n" +
        "- Brazil's tertiary share (67%) is **10 percentage points more** than India's (57%).\n" +
        "- Brazil's secondary share (27.5%) is a little **more** than India's (26%).\n" +
        "- India's primary share (17%) is about **three times** Brazil's (5.5%): India is still dependent on agriculture.",
      table: {
        columns: ["Sector (share of GDP, 2016)", "Brazil", "India"],
        rows: [
          { cells: ["Primary", "5.5%", "17%"], pyqExampleId: "1bee3e16-7e56-4da3-8e75-9f97a10656c5", noteAmber: "Board 2024 asked which country's primary share of national income is less: Brazil." },
          { cells: ["Secondary", "27.5%", "26%"], pyqExampleId: "7abd4227-97ff-4398-bff3-b91048397e15", noteAmber: "Board 2024 asked where the share of secondary activities in GDP is more: Brazil." },
          { cells: ["Tertiary", "67%", "57%"], pyqExampleId: "06a7b66f-e4d1-4fcf-9601-1716d1d5b993", noteAmber: "Board 2024 and 2025 asked how much more Brazil's tertiary share is: 10 per cent." },
        ],
      },
      pyqExampleId: "7abd4227-97ff-4398-bff3-b91048397e15",
      selfCheckExample: {
        prompt: "From the 2016 pie charts, how much more does India's primary sector contribute to GDP than Brazil's?",
        steps: [
          "India's primary share \\(= 17\\%\\); Brazil's \\(= 5.5\\%\\)",
          "Difference \\(= 17 - 5.5 = 11.5\\)",
        ],
        answer: "11.5 percentage points more.",
      },
      practiceSet: [
        { prompt: "What is the contribution of the secondary sector to Brazil's GDP?", answer: "27.5 per cent" },
        { prompt: "Which sector contributes the most to India's GDP?", answer: "The tertiary sector (57 per cent)" },
        { prompt: "Which country has the larger share of the primary sector in its GDP?", answer: "India (17 per cent against Brazil's 5.5 per cent)" },
      ],
      traps: [
        {
          title: "Read the right pie",
          body: "The top pies are **GDP**, the bottom pies are **population engaged**. 48.8 is India's primary share of **people**, not of GDP; India's primary share of GDP is 17.",
        },
        {
          title: "Name the sector and the country",
          body: "\"Which country's tertiary contribution is less?\" needs the country (India) and, for full marks, both figures (57 against 67).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssyeo-export-graph",
      name: "Reading the India and Brazil trade graph",
      intuition:
        "On a line graph of exports, a rising line means India sold more to Brazil that year; the gap between two points is the change.",
      definition:
        "Figure 8.6 of the book shows **India's exports to Brazil and imports from Brazil, 2008 to 2015**, in million US $. In it, exports were more than imports in every year **except 2009 and 2012**.\n\n" +
        "The board's 2020 paper gave this table of India's exports to Brazil (million US $):\n" +
        "- 2008: 3700, 2009: 2200, 2010: 4200\n" +
        "- 2011: 6100, 2012: 5000\n\n" +
        "**Simple line graph:** years on the X-axis at equal distances, value on the Y-axis with a suitable scale (for example 1 cm = 1000 million US $); plot each point and join them in order with straight lines; add the title, scale and index.",
      formula: {
        label: "Change between two years",
        latex: "\\text{Change} = \\text{Value in the later year} - \\text{Value in the earlier year}",
      },
      authoredExample: {
        prompt: "From the book's per capita income table, by how much did Brazil's per capita income rise from 2000 to 2016?",
        steps: [
          "Value in 2016 \\(= 8840\\) US $",
          "Value in 2000 \\(= 3060\\) US $",
          "Rise \\(= 8840 - 3060 = 5780\\)",
        ],
        answer: "It rose by 5780 US $.",
      },
      selfCheckExample: {
        prompt: "From the same table, by how much did India's per capita income rise from 1980 to 2016?",
        steps: [
          "Value in 2016 \\(= 1680\\) US $; value in 1980 \\(= 280\\) US $",
          "Rise \\(= 1680 - 280 = 1400\\)",
        ],
        answer: "It rose by 1400 US $.",
      },
      practiceSet: [
        { prompt: "In the board's 2020 table, in which year were India's exports to Brazil lowest?", answer: "2009 (2200 million US $)" },
        { prompt: "By how much did India's exports to Brazil fall from 2011 to 2012 in that table?", answer: "\\(6100 - 5000 = 1100\\) million US $ (a fall)" },
        { prompt: "In which years of the book's figure 8.6 were imports from Brazil more than exports to Brazil?", answer: "2009 and 2012" },
      ],
      pyqExampleId: "65c32d0b-8142-4521-800a-7041ee449309",
      traps: [
        {
          title: "Write the unit",
          body: "Trade values here are in **million US $**. A bare number loses the unit mark; write \"million US $\" every time.",
        },
        {
          title: "A fall is a change too",
          body: "If the later value is smaller, say the value **decreased** and give the amount, for example \"fell by 1100 million US $\". Do not write a minus amount as an increase.",
        },
      ],
    },
  ],
};
