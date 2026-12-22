import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_AG_ECONOMY_NOTE: SubtopicNote = {
  subtopicName: "Agriculture and the National Economy",
  title: "Agriculture, the National Economy and Globalisation",
  oneLineDefinition:
    "Agriculture is the backbone of India's economy because it feeds the country, gives work to most people and supplies raw material to industry, and since the 1990s globalisation has brought Indian farmers both new markets and new competition.",
  whyItMatters:
    "1 question so far: a 2024 short note on the impact of globalisation on Indian agriculture. The present NCERT chapter no longer has this part, but the Bihar paper still asks it, so learn a short note with both sides.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxag-backbone",
      name: "Why agriculture is the backbone of the economy",
      intuition:
        "Take farming away and the cloth mill has no cotton, the sugar mill no cane, the shop no rice, and most village families no work. That is why a fall in farming pulls the rest of the economy down with it.",
      definition:
        "- Agriculture gives a living to **more than 60 per cent** of India's people.\n" +
        "- It produces the **food** the country eats and the **raw materials** for industries: cotton for textiles, sugarcane for sugar, jute for sacks, tea and coffee for processing.\n" +
        "- Its **share in the national income (GDP)** has been falling since Independence, but its share in jobs is still very high.\n" +
        "- A fall in farm output hurts **other parts of the economy** too, which is why the government keeps trying to raise it.",
      authoredExample: {
        prompt: "Give two reasons why agriculture is called the backbone of the Indian economy.",
        steps: [
          "Reason 1: it gives a living to more than 60 per cent of the people.",
          "Reason 2: it supplies food for the nation and raw material such as cotton and sugarcane to industries.",
        ],
        answer: "It employs most of the people, and it supplies food and raw material to industry",
      },
      selfCheckExample: {
        prompt: "Agriculture's share in India's GDP has fallen. Why is that still a worry?",
        steps: [
          "Most people still depend on farming for their living.",
          "A fall in farming also cuts the raw material and demand that other sectors depend on.",
        ],
        answer: "Because most people depend on it and a fall in farming drags other sectors down",
      },
      practiceSet: [
        { prompt: "Name one industry that depends on agriculture for its raw material.", answer: "The cotton textile industry (or sugar, jute)" },
        { prompt: "Has agriculture's share in India's GDP risen or fallen since Independence?", answer: "Fallen" },
      ],
      traps: [
        {
          title: "Falling GDP share means farming no longer matters",
          body: "Its share of income has fallen, but more than 60 per cent of people still live by farming. Its importance for jobs is still very high.",
        },
        {
          title: "Only food in the answer",
          body: "Add the second role: agriculture supplies raw material to industries. A one-sided answer loses a mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxag-globalisation",
      name: "Impact of globalisation on Indian agriculture",
      intuition:
        "Globalisation opened the doors of India's farm market both ways. A tea or spice grower can now sell abroad. But cheap farm goods from abroad can also come in, and a small farmer has to compete with farmers in rich countries whose governments support them heavily.",
      definition:
        "- **Not new:** in colonial times Indian **spices** were sent abroad, and the British took **cotton** from India's cotton belt for their mills. In **Champaran in 1917**, farmers protested against being forced to grow **indigo**.\n" +
        "**Since the 1990s, the good side:**\n" +
        "- Indian farm goods such as tea, coffee, spices and rice reached **world markets**.\n" +
        "- Farmers got **new seeds, machines and technology**, and some moved to high-value commercial and export crops.\n" +
        "**The hard side:**\n" +
        "- Indian farmers face **competition** from rich countries whose farming is **highly subsidised**, so their crops are often cheaper.\n" +
        "- Crop prices began to move with **world prices**, which is risky for small and marginal farmers.\n" +
        "- Many small farmers fell into **debt**.\n" +
        "**Way forward:** support small and marginal farmers, move from cereals to **high-value crops**, and use **organic farming** to cut the harm of too many chemicals.",
      authoredExample: {
        prompt: "Write a short note on the effect of globalisation on a small cotton farmer in India.",
        steps: [
          "Good side: the farmer can sell to a wider market and use better seeds and machines.",
          "Hard side: imported cotton from countries with large farm subsidies can be cheaper, so the price falls.",
          "Result: costs rise and prices swing with the world market, and a small farmer may fall into debt.",
          "Conclusion: such a farmer needs support such as credit, a fair price and insurance to compete.",
        ],
        answer: "New markets and technology on one side; cheap imports, price swings and debt on the other, so the farmer needs support",
      },
      selfCheckExample: {
        prompt: "Why can Indian farm products find it hard to compete with those of developed countries?",
        steps: [
          "Farming in developed countries is highly subsidised by their governments.",
          "So their crops can be sold at lower prices than Indian crops.",
        ],
        answer: "Because farming in developed countries is highly subsidised, so their produce is cheaper",
      },
      practiceSet: [
        { prompt: "Which crop were Champaran farmers forced to grow in 1917?", answer: "Indigo" },
        { prompt: "Which Indian farm goods were exported in colonial times?", answer: "Spices and cotton" },
        { prompt: "Name one way forward for Indian farming under globalisation.", answer: "Grow high-value crops (or organic farming, or support for small farmers)" },
      ],
      pyqExampleId: "1ad4e646-c71c-4206-821c-50389085a702",
      traps: [
        {
          title: "A short note with only one side",
          body: "\"Impact\" means both the gains and the losses. Write two or three points on each, then one line of conclusion.",
        },
        {
          title: "Globalisation began in the 1990s",
          body: "Farm trade with the world is old: spices and cotton left India in colonial times. The 1990s opened the market much wider.",
        },
        {
          title: "Rich countries' crops are cheaper because of better soil",
          body: "The reason to write is subsidies: governments in developed countries support their farmers heavily, so their crops can be sold cheaply.",
        },
      ],
    },
  ],
};
