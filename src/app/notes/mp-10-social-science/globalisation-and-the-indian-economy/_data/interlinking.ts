import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GL_INTERLINKING_NOTE: SubtopicNote = {
  subtopicName: "Interlinking Production Across Countries",
  title: "Interlinking Production Across Countries",
  oneLineDefinition:
    "MNCs tie production in many countries together by working with local companies, buying them up, or placing orders with small producers, so production in far-apart places becomes interlinked.",
  whyItMatters:
    "2 questions: a 2-mark OR in 2023 asked the names of two multinational companies, and a 2026 MCQ asked the name for investment made by MNCs. Learn the book's examples with one line each, because the same names also serve as evidence in any longer MNC answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxgl-mnc-routes",
      name: "How MNCs spread and link production",
      intuition:
        "An MNC does not always build its own factory. Sometimes it teams up with a local firm, sometimes it simply buys one, and sometimes it just orders goods from hundreds of small workshops and sells them under its own brand. Each way pulls a distant place into its chain.",
      definition:
        "- **Joint production with a local company.** The local company gains in two ways: the MNC gives money for more investment (new machines for faster production), and it may bring the latest technology.\n" +
        "- **Buying up local companies** and then expanding production. This is the most common route. Cargill Foods, a very large American MNC, bought the Indian company Parakh Foods with its marketing network and four oil refineries. Cargill is now the largest producer of edible oil in India, with a capacity of 5 million pouches a day.\n" +
        "- **Placing orders with small producers.** Large MNCs in developed countries order garments, footwear and sports items from small producers around the world and sell them under their own brand names. They decide the price, quality, delivery and labour conditions.\n" +
        "- Many top MNCs have wealth larger than the whole budget of a developing country's government, which gives them great power.\n" +
        "- The money an MNC spends on assets such as land, buildings, machines and other equipment is its investment. **Investment made by MNCs is called foreign investment**, made in the hope that these assets will earn profits.\n" +
        "- Result: production in widely spread places gets **interlinked**.",
      table: {
        columns: ["MNC", "What the book tells about it"],
        rows: [
          { cells: ["Ford Motors", "American car maker with production in over 26 countries; came to India in 1995 and spent Rs 1700 crore on a plant near Chennai with Mahindra and Mahindra"] },
          { cells: ["Cargill Foods", "American MNC that bought Parakh Foods and became India's largest edible oil producer"] },
          { cells: ["Nike, Coca-Cola, Pepsi, Honda, Nokia", "Major MNCs that are American, Japanese or European"] },
          { cells: ["Tata Motors, Infosys", "Indian companies that became MNCs themselves"] },
        ],
      },
      practiceSet: [
        { prompt: "Which Indian company did Cargill Foods buy?", answer: "Parakh Foods" },
        { prompt: "Name two ways in which a local company gains from joint production with an MNC.", answer: "The MNC gives money for more investment (new machines), and it brings the latest technology" },
        { prompt: "Name two goods that large MNCs get made by small producers around the world.", answer: "Any two of garments, footwear, sports items" },
      ],
      pyqExampleId: "9b7dda4d-63a8-4f01-a16e-b51168525639",
      traps: [
        {
          title: "Ford Motors as an Indian company",
          body: "Ford Motors is American. In India it set up its plant in collaboration with Mahindra and Mahindra, an Indian maker of jeeps and trucks. Mahindra is the partner, Ford is the MNC.",
        },
        {
          title: "Thinking MNCs always build new factories",
          body: "The most common route for MNC investment is buying up local companies and then expanding them, as Cargill did with Parakh Foods.",
        },
      ],
    },
  ],
};
