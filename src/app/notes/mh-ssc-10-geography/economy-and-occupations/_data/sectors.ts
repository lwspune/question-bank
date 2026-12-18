import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_EO_SECTORS_NOTE: SubtopicNote = {
  subtopicName: "Primary, Secondary and Tertiary Activities",
  title: "Primary, Secondary and Tertiary Activities: Who Works Where, and the Trade of India and Brazil",
  oneLineDefinition:
    "Economic activities fall into three sectors: primary (taking from nature), secondary (making goods) and tertiary (services such as trade, transport and teaching).",
  whyItMatters:
    "Fifteen questions, thirteen of them from board papers: reading the share of population engaged in each sector from the 2016 pie charts and bar graph (2024 and 2025), Brazil's dependence on tertiary activities (2025), the odd man out among primary activities (2025), India as a major trading partner (2024) and Brazil's trading partners (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyeo-classify",
      name: "Classifying activities into three sectors",
      intuition:
        "Ask what the person does with nature. Taking it straight from the land or sea is primary; changing it into a new product is secondary; serving people without making a product is tertiary.",
      definition:
        "- **Primary activities** take things directly from nature: **agriculture, mining, fishing**, animal rearing.\n" +
        "- **Secondary activities** turn raw materials into new products: **industries and manufacturing**, construction.\n" +
        "- **Tertiary activities** provide **services**: trade, transport, teaching, broadcasting, tourism, lodging.\n\n" +
        "The book's activity table, classified:",
      table: {
        columns: ["Activity", "Sector"],
        rows: [
          { cells: ["Bee-keeping, extracting iron ore, rice production", "Primary"] },
          { cells: ["Coir and rope making, jaggery making, producing blades of the plough, construction, automobile production", "Secondary"] },
          { cells: ["Television broadcasting, teaching, driving buses, providing lodging and boarding", "Tertiary"], pyqExampleId: "9f61dd29-d7b3-4c26-8c5a-f18d5f040bc1", noteAmber: "Board 2025: tourism was the odd man out among primary activities." },
        ],
      },
      pyqExampleId: "9f61dd29-d7b3-4c26-8c5a-f18d5f040bc1",
      selfCheckExample: {
        prompt: "Classify into sectors: bee-keeping, automobile production, driving buses.",
        steps: [
          "Bee-keeping takes honey from nature: primary.",
          "Automobile production makes a new product in a factory: secondary.",
          "Driving buses is a transport service: tertiary.",
        ],
        answer: "Bee-keeping: primary; automobile production: secondary; driving buses: tertiary.",
      },
      practiceSet: [
        { prompt: "Name the three sectors shown in the book's graph of national income.", answer: "Primary, secondary and tertiary" },
        { prompt: "Is jaggery making a primary or a secondary activity?", answer: "Secondary (sugarcane is made into a new product)" },
        { prompt: "Is teaching a secondary or a tertiary activity?", answer: "Tertiary (a service)" },
      ],
      traps: [
        {
          title: "Processing is secondary",
          body: "Jaggery making and coir making start from farm produce, but they make a **new product**, so they are **secondary**. Only growing the sugarcane or the coconut is primary.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyeo-workforce",
      name: "Percentage of population engaged in each sector (2016)",
      intuition:
        "Compare where people work with what their work earns. In India half the people work in the primary sector, which earns less than a fifth of the income.",
      definition:
        "The bottom pie charts of figure 8.2 (and the right-hand bars of the exercise graph, Q.4) show the **percentage of population engaged** in each sector in 2016.\n\n" +
        "- **India:** the **primary** sector engages the most people (48.8%) but gives only 17% of GDP. It contributes **less to GDP but more to population**.\n" +
        "- **Brazil:** the **tertiary** sector engages the most people (71%) and gives 67% of GDP. Only 10% work in the primary sector.\n" +
        "- So **India has a higher percentage of population in primary activities** than Brazil.\n" +
        "- **Can we say Brazil is an agrarian economy like India?** No. In Brazil the primary sector gives only 5.5% of GDP and engages 10% of the people; Brazil lives mainly on its services.",
      table: {
        columns: ["Sector (population engaged, 2016)", "Brazil", "India"],
        rows: [
          { cells: ["Primary", "10%", "48.8%"], pyqExampleId: "fc8c025c-e038-44f2-bf02-3c59f2830baa", noteAmber: "Board 2024 asked India's sector that gives less to GDP but engages more people: primary." },
          { cells: ["Secondary", "19%", "24.3%"], pyqExampleId: "d97b1a00-cc04-4f87-b880-a53432e97a50", noteAmber: "Board 2024 asked in which sector 19% of Brazil's population is engaged." },
          { cells: ["Tertiary", "71%", "26.9%"], pyqExampleId: "0ffdcee8-d4eb-4c47-8fb9-e679d5b0d11d", noteAmber: "Board 2025 asked India's tertiary share of population: 26.9%." },
        ],
      },
      pyqExampleId: "d501d1f7-61d4-4002-95d2-14ac984883e4",
      selfCheckExample: {
        prompt: "What percentage of Brazil's population works in the tertiary sector, and what share of GDP does that sector give?",
        steps: [
          "Bottom pie for Brazil: tertiary \\(= 71\\%\\) of the population.",
          "Top pie for Brazil: tertiary \\(= 67\\%\\) of GDP.",
        ],
        answer: "71 per cent of the population; 67 per cent of GDP.",
      },
      practiceSet: [
        { prompt: "What percentage of India's population is engaged in the secondary sector?", answer: "24.3 per cent" },
        { prompt: "In which sector is the largest share of India's population engaged?", answer: "The primary sector (48.8 per cent)" },
        { prompt: "Can Brazil be called an agrarian economy like India? Give one reason.", answer: "No. Its primary sector gives only 5.5 per cent of GDP and engages only 10 per cent of its people" },
      ],
      traps: [
        {
          title: "People or income?",
          body: "Check the title of each pie or bar before you read it. India's 48.8 is people engaged in the primary sector; India's primary share of GDP is only 17.",
        },
        {
          title: "Brazil's small numbers",
          body: "In Brazil 10% work in the primary sector and 19% in the secondary sector. Swapping the two is a common slip.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyeo-tertiary-trade",
      name: "Tertiary activities and the trade of India and Brazil",
      intuition:
        "Trade is a service: it moves goods between countries. A country that sells more than it buys has a favourable balance of trade.",
      definition:
        "**Brazil depends mainly on tertiary activities:** it has a strong and rapidly growing service sector, which gives 67% of its GDP and engages 71% of its people.\n\n" +
        "**Balance of trade** is the difference between the value of a country's exports and imports. It is **favourable** when exports exceed imports and **unfavourable** when imports exceed exports. In the book's table for 2009-10 to 2012-13, **Brazil's exports exceeded its imports in every year** (favourable), while **India's imports exceeded its exports** (unfavourable).\n\n" +
        "Trade makes up about **25% of Brazil's GDP** (figure 8.5 compares it with India).\n\n" +
        "**Indo-Brazil ties:** through **BRICS**, Brazil has a strategic partnership with India, with agreements for bilateral investment. Indian companies have invested in Brazil in IT, pharmaceuticals, energy, agri-business, mining, engineering and auto sectors; Brazilian companies have invested in India in automobiles, IT, mining, energy, biofuels and footwear. India has switched to **GST**; Brazil adopted the system from **1984**.",
      table: {
        columns: ["Trade", "India", "Brazil"],
        rows: [
          { cells: ["Main exports", "Tea, mangoes, coffee, spices, leather and leather goods, iron ore, cotton and silk textiles", "Iron ore, coffee, cocoa, cotton, sugar, tobacco, oranges, bananas"], pyqExampleId: "f78a85f2-f4dc-4185-b500-ce123457dd70", noteAmber: "Board 2024 asked why India is a major trading partner for other countries." },
          { cells: ["Main imports", "Petroleum, machines, pearls and precious stones, gold and silver, paper, medicines", "Machinery, chemical products, fertilisers, wheat, heavy vehicles, mineral oil and lubricants"] },
          { cells: ["Major trading partners", "The UK, the USA, Germany, Japan, China, Russia", "Germany, the USA, Canada, Italy, Argentina, Saudi Arabia, India"] },
          { cells: ["Balance of trade, 2009-10 to 2012-13", "Unfavourable (imports more)", "Favourable (exports more)"] },
        ],
      },
      pyqExampleId: "c1a9cd65-76e4-48ab-a5fe-fcd9eb2f05db",
      selfCheckExample: {
        prompt: "A country's imports were more than its exports in every year of a table. What type is its balance of trade, and which of India and Brazil fits this in the book?",
        steps: [
          "Imports more than exports makes the balance of trade unfavourable.",
          "In the book's table India's imports exceed its exports in all four years.",
        ],
        answer: "Unfavourable; India.",
      },
      practiceSet: [
        { prompt: "Name three goods that India mainly exports.", answer: "Any three: tea, mangoes, coffee, spices, leather and leather goods, iron ore, cotton and silk textiles" },
        { prompt: "Name three goods that Brazil mainly imports.", answer: "Any three: machinery, chemical products, fertilisers, wheat, heavy vehicles, mineral oil and lubricants" },
        { prompt: "On which activities does the economy of Brazil mainly depend?", answer: "Tertiary activities" },
        { prompt: "Through which bloc has Brazil opened a strategic partnership with India?", answer: "BRICS" },
      ],
      traps: [
        {
          title: "Each country's partners from its own list",
          body: "The book lists Brazil's major trading partners as Germany, the USA, Canada, Italy, Argentina, Saudi Arabia and India. China is in **India's** list, not Brazil's. For an odd man out on Brazil's partners, check every option against Brazil's list.",
        },
        {
          title: "Favourable means exports more",
          body: "Brazil's exports exceeded its imports in all the years of the table, so its balance of trade is **favourable**. India's is **unfavourable**. Do not reverse them.",
        },
      ],
    },
  ],
};
