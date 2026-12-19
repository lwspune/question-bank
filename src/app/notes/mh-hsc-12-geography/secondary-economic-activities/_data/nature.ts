import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_SE_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Nature of Secondary Economic Activities",
  title: "What Secondary Activities Are",
  oneLineDefinition:
    "How secondary activities add value to primary products, why weight decides whether a factory sits near its raw material or its market, and how workers are motivated.",
  whyItMatters:
    "Nine questions, four from board papers: all four come from one 2024 passage on economic motivation, a topic the present textbook does not cover.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgse-secondary-nature",
      name: "Secondary activities and weight",
      intuition:
        "A factory takes what farms, mines and forests produce and turns it into something worth more. Where the factory stands depends on which is heavier: what goes in or what comes out.",
      definition:
        "The products of **primary** activities are the **raw materials** of **secondary** activities. They are processed into finished products for consumers, so secondary activities **add value** to natural resources. They include **manufacturing, processing and construction**. The place where this conversion happens is a **factory**.\n\n" +
        "- **Weight-losing industries**: the raw material is **bulky** and the product **lighter**, so they locate **near the raw material**. Sugarcane loses weight and sugar after harvest, so **sugar mills** stand near the cane fields.\n" +
        "- **Weight-gaining industries**: the raw material is **lighter** and the product **heavier and bulkier**, so they locate **near the market**. A cake weighs more than its raw materials, so **bakeries** are in cities.\n" +
        "- An industry tied to neither, such as **honey processing**, can be set up in the village or the city.",
      table: {
        columns: ["Basis", "Primary activities", "Secondary activities"],
        rows: [
          { cells: ["What they do", "Obtain products from nature", "Process them into finished goods"] },
          { cells: ["Examples", "Farming, mining, fishing", "Manufacturing, processing, construction"] },
          { cells: ["Value", "Raw material", "Value added"], pyqExampleId: "5b294244-41f8-41d4-ac6e-ef703bdd2c70" },
        ],
      },
      pyqExampleId: "73aaa3c8-b697-4982-8ea0-a55fe5b5dba5",
      selfCheckExample: {
        prompt: "A farmer has just cut his sugarcane. Should he send it to a far mill or the nearest one, and why?",
        steps: ["Sugarcane loses weight and sugar as time passes after harvest."],
        answer: "The nearest mill, because delay reduces its weight and sugar content.",
      },
      practiceSet: [
        { prompt: "What is the place called where primary products are made into final products?", answer: "A factory" },
        { prompt: "Name the three kinds of secondary activity.", answer: "Manufacturing, processing and construction" },
        { prompt: "Where is a weight-gaining industry located?", answer: "Near the market" },
      ],
      traps: [
        {
          title: "Bakery goes to the market",
          body: "A bakery's product is **heavier** than its raw material, so it is **weight-gaining** and belongs in the **city**, not the village where flour and sugar are cheap.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgse-economic-motivation",
      name: "Economic motivation",
      intuition:
        "Workers produce more when the extra effort is rewarded with money or a better post.",
      definition:
        "**Economic motivation** is the use of money and money's worth to make workers and capitalists work more enthusiastically, so that **production increases**. Capitalists want more production to earn more **profit**.\n\n" +
        "- A **bonus** is given for work finished **before the deadline**.\n" +
        "- **Extra allowances** or remuneration are given when production is **more than expected** and quality is maintained, so that **dissatisfaction** does not arise among workers.\n" +
        "- **Promotion** is also an economic incentive.\n" +
        "- Other motives are the desire for power, fame, service and patriotism, but economic motivation is the most important.\n\n" +
        "**Skilled workers** have training or experience, do precise work, are fewer and earn more. **Unskilled workers** do simple manual work, are many and earn less.",
      table: {
        columns: ["Incentive", "Given for"],
        rows: [
          { cells: ["Bonus", "Work done before the deadline"], pyqExampleId: "a24d91a2-7114-422d-8522-c0b0dc195db2" },
          { cells: ["Extra allowance", "Production above target with quality kept"] },
          { cells: ["Promotion", "Good work"] },
        ],
      },
      pyqExampleId: "19781e13-15ba-4497-b5bf-38ba608fe9fa",
      selfCheckExample: {
        prompt: "Why does a capitalist want production to increase?",
        steps: ["Think about what he earns from the extra goods."],
        answer: "To earn more profit.",
      },
      practiceSet: [
        { prompt: "Why are extra allowances given to workers?", answer: "So that dissatisfaction does not arise and they keep working enthusiastically" },
        { prompt: "Name one non-economic motive for work.", answer: "Any one of power, fame, service and patriotism" },
        { prompt: "Who earns more: skilled or unskilled workers?", answer: "Skilled workers" },
      ],
      traps: [
        {
          title: "Quality is part of the condition",
          body: "Extra allowance is for production **above target with quality maintained**. Writing only \"more production\" leaves out half the condition.",
        },
      ],
    },
  ],
};
