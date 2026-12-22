import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GL_PRODUCTION_NOTE: SubtopicNote = {
  subtopicName: "Production Across Countries",
  title: "Production Across Countries",
  oneLineDefinition:
    "A multinational corporation (MNC) owns or controls production in more than one nation, and the money it spends on land, buildings and machines in another country is foreign investment.",
  whyItMatters:
    "4 questions. The 2023 paper had a blank on the name for large companies and a 2-mark answer on where MNCs set up production. In 2026 an MCQ asked the name for investment made by MNCs, and a 2-mark OR asked the meaning of a multinational company.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxgl-mnc-meaning",
      name: "What an MNC is",
      intuition:
        "Most shops and factories you know work in one place. A multinational is different: one company runs factories, offices or call centres in several countries at the same time, and moves each job to wherever it costs least.",
      definition:
        "- Until the middle of the twentieth century, production was mostly organised **within** countries. Only raw material, food stuff and finished goods crossed borders. Colonies such as India sent out raw materials and food stuff and bought finished goods.\n" +
        "- Then large companies called **multinational corporations (MNCs)** came up. An MNC is a company that **owns or controls production in more than one nation**.\n" +
        "- MNCs set up offices and factories where they get **cheap labour and other resources**, so that the cost of production is low and profits are high.\n" +
        "- The book's example: an MNC making industrial equipment designs it in research centres in the United States, gets the parts made in China, assembles them in Mexico and Eastern Europe, sells all over the world, and runs customer care from call centres in India. Not just the selling, the **production itself is spread across the globe**.",
      table: {
        columns: ["Country in the example", "What it gives the MNC"],
        rows: [
          { cells: ["United States", "Research centres where the product is designed"] },
          { cells: ["China", "A cheap place to manufacture the parts"] },
          { cells: ["Mexico and Eastern Europe", "Assembly close to the markets of the US and Europe"] },
          { cells: ["India", "Skilled engineers and educated English-speaking youth for customer care"] },
        ],
        caption: "Spreading production this way can save the MNC 50 to 60 per cent of its costs.",
      },
      practiceSet: [
        { prompt: "Until when was production mostly organised within countries?", answer: "Until the middle of the twentieth century" },
        { prompt: "Why do MNCs set up factories where labour is cheap?", answer: "To keep the cost of production low and earn greater profits" },
        { prompt: "In the book's example, which country gives the MNC its call centres?", answer: "India" },
      ],
      pyqExampleId: "dbfa5403-d5fb-4933-9f0f-c54e730877b5",
      traps: [
        {
          title: "Calling any big company an MNC",
          body: "Size alone does not make an MNC. The test is production in more than one nation. A huge company that works in one country only is not an MNC.",
        },
        {
          title: "Leaving out the reason",
          body: "A 2-mark meaning needs two parts: what an MNC is, and why it spreads out (cheap labour and resources, so costs fall and profits rise). One line alone gets one mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxgl-where-mncs-invest",
      name: "Where MNCs set up and foreign investment",
      intuition:
        "Before an MNC builds a factory abroad it checks four things, much like a family checking a new town before moving: are buyers nearby, are workers cheap, is everything else it needs on hand, and will the government be friendly?",
      definition:
        "- MNCs set up production where it is **close to the markets**.\n" +
        "- They want **skilled and unskilled labour** available at **low cost**.\n" +
        "- They want the **availability of other factors of production** to be assured.\n" +
        "- They also look for **government policies** that look after their interests.\n" +
        "- **Investment:** money spent to buy assets such as land, building, machines and other equipment, made in the hope that the assets earn profits.\n" +
        "- **Foreign investment:** investment made by MNCs.",
      table: {
        columns: ["What the MNC looks for", "Why it matters"],
        rows: [
          { cells: ["Closeness to markets", "Goods reach buyers quickly and cheaply"] },
          { cells: ["Low-cost skilled and unskilled labour", "Wages, the biggest running cost, stay low"] },
          { cells: ["Other factors of production assured", "Land, power and raw material are on hand"] },
          { cells: ["Friendly government policies", "Its interests are looked after"] },
        ],
      },
      practiceSet: [
        { prompt: "What is investment?", answer: "Money spent to buy assets such as land, building, machines and other equipment, in the hope of earning profits" },
        { prompt: "Fill in the blank: Investment made by MNCs is called ________ investment.", answer: "Foreign" },
        { prompt: "With what hope does an MNC buy land, buildings and machines in another country?", answer: "The hope that these assets will earn profits" },
      ],
      pyqExampleId: "e02fac53-b65b-480b-ae11-cc5b4afa830b",
      traps: [
        {
          title: "Picking portfolio investment",
          body: "The MCQ offers \"portfolio investments\" beside the right answer. Money an MNC puts into land, buildings and machines is foreign investment.",
        },
        {
          title: "Only cheap labour",
          body: "A 2-mark answer on where MNCs set up needs more than cheap labour. Add closeness to markets, other factors of production and government policies.",
        },
      ],
    },
  ],
};
