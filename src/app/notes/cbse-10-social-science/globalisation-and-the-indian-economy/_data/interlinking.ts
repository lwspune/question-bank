import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GL_INTERLINKING_NOTE: SubtopicNote = {
  subtopicName: "Interlinking Production Across Countries",
  title: "Interlinking Production: How Multinationals Tie Countries Together",
  oneLineDefinition:
    "Through joint ventures, takeovers, orders to small producers and new factories, MNCs link production in places far apart.",
  whyItMatters:
    "13 questions, seven of them from board papers, in 2022, 2023 and 2026. The board asked for written answers on the ways of interlinking and MCQs on joint production and on Cargill Foods.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxgl-ways",
      name: "The ways a multinational links production",
      intuition:
        "A big company can build its own unit, share one with a local firm, buy a local firm or simply place orders with small ones.",
      definition:
        "- MNCs look for places **close to markets**, with **low cost skilled and unskilled labour**, assured **factors of production** and helpful **government policies**.\n" +
        "- **Investment** is money spent on land, buildings and machines. When an MNC spends it abroad it is **foreign investment**.\n" +
        "- **Joint production** with a local company.\n" +
        "- **Buying local companies** and expanding them: the **most common route**. **Cargill Foods** (American) bought **Parakh Foods**, with four oil refineries and a well known brand, and became India's largest maker of edible oil.\n" +
        "- **Orders to small producers** of garments, footwear and sports goods, sold under the MNC's own brand. The MNC fixes price, quality, delivery and labour conditions.",
      authoredExample: {
        prompt: "A foreign shoe brand enters India without building its own factory. Describe two ways in which it could link production here to its global business.",
        steps: [
          "It could buy an Indian shoe firm and enlarge it, taking over its brand name and dealers.",
          "Or it could order shoes from small workshops, fix the price and quality, and sell them under its own label.",
          "In both cases production in India is now tied to a company that works in many countries.",
        ],
        answer: "Buying a local firm or ordering from small producers, both of which connect Indian production with the world",
      },
      selfCheckExample: {
        prompt: "Which route lets an MNC control a product made by many small sellers without owning their units?",
        steps: ["Small producers supply goods on order.", "The MNC sets price, quality and delivery and sells under its brand."],
        answer: "Placing orders with small producers",
      },
      practiceSet: [
        { prompt: "Which Indian firm did Cargill Foods buy?", answer: "Parakh Foods" },
        { prompt: "What is the most common route of MNC investment?", answer: "Buying up local companies and expanding production" },
        { prompt: "Name two industries where MNCs order from small producers.", answer: "Any two: garments, footwear, sports goods" },
      ],
      pyqExampleId: "606b2c1a-f4e2-442e-abb8-47783e5470b1",
      traps: [
        {
          title: "Choosing new factories as the most common route",
          body: "The book says the most common route is **buying up local companies**.",
        },
        {
          title: "Forgetting examples",
          body: "An \"explain with examples\" answer needs cases: Cargill and Parakh, or garment orders under a foreign brand.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgl-joint",
      name: "Who gains what from a joint venture",
      intuition:
        "Two companies work together: each side brings something and each side gets something. Read the question to see whose gain it asks for.",
      definition:
        "- For the **local company**, the MNC can bring **money** for extra investment, such as new machines, and the **latest technology**.\n" +
        "- For the **MNC**, the partner offers a way into the local market and local production, and the MNC has great power over price and terms.",
      table: {
        columns: ["Question asks the benefit to", "Look for this option"],
        rows: [
          {
            cells: ["Local company", "Money and technology from the MNC"],
            noteAmber: "Board 2023 asked both sides in MCQs. Read the words \"local company\" or \"MNC\" before you tick.",
            pyqExampleId: "0e8cbf33-8338-45ba-993f-03ee74f54bde",
          },
          { cells: ["MNC", "Control over how the product is made and priced"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the two things a local firm can gain from a joint venture with an MNC.", answer: "Money for investment and the latest technology" },
        { prompt: "What is money spent by an MNC to buy land, buildings or machines called?", answer: "Foreign investment" },
      ],
      selfCheckExample: {
        prompt: "A small Indian dairy teams up with a foreign company that brings new chilling machines. What has the Indian dairy gained?",
        steps: ["New machines mean extra investment from the partner.", "They also bring newer technology."],
        answer: "Money for investment and modern technology",
      },
      pyqExampleId: "0e8cbf33-8338-45ba-993f-03ee74f54bde",
      traps: [
        {
          title: "Mixing up whose benefit is asked",
          body: "Technology flows **to** the local firm. Do not choose it as the gain of the MNC.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgl-ford",
      name: "Ford Motors near Chennai",
      intuition:
        "One case from the book covers investment, joint production, exports and supply of parts.",
      definition:
        "- Ford Motors, an American car maker with production in **26 countries**, came to India in **1995**.\n" +
        "- It spent **Rs 1,700 crore** on a large plant near **Chennai**, with **Mahindra and Mahindra**.\n" +
        "- In **2017** it sold **88,000** cars in India and exported **1,81,000** cars to South Africa, Mexico, Brazil and the United States.\n" +
        "- It wants India as a **component supplying base** for its plants across the world.",
      table: {
        columns: ["What Ford does", "Link it creates"],
        rows: [
          { cells: ["Invests Rs 1,700 crore in a plant", "Foreign investment in India"] },
          { cells: ["Works with Mahindra and Mahindra", "Joint production with a local firm"] },
          {
            cells: ["Makes and sells cars in India", "Large market plus low production cost"],
            noteAmber: "The book asks how Ford taps both the large market and the lower cost: answer with both parts.",
            pyqExampleId: "c9dbd8bd-b65c-484c-b978-6e6fceecf703",
          },
          { cells: ["Exports cars and parts", "Indian production joined to other countries"] },
        ],
      },
      practiceSet: [
        { prompt: "In which year did Ford Motors come to India?", answer: "1995" },
        { prompt: "With which Indian firm did Ford work?", answer: "Mahindra and Mahindra" },
        { prompt: "Which was larger in 2017, Ford's sales in India or its exports from India?", answer: "Exports: 1,81,000 against 88,000" },
      ],
      selfCheckExample: {
        prompt: "Using the book's 2017 figures, how many Ford cars did India make for sale at home and abroad together?",
        steps: ["Home sales: 88,000.", "Exports: 1,81,000.", "Total: 88,000 plus 1,81,000 is 2,69,000."],
        answer: "2,69,000 cars",
      },
      pyqExampleId: "c9dbd8bd-b65c-484c-b978-6e6fceecf703",
      traps: [
        {
          title: "Calling Ford's Indian partner Tata",
          body: "Ford's partner in this case was **Mahindra and Mahindra**.",
        },
      ],
    },
  ],
};
