import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_CR_MARKETPLACE_NOTE: SubtopicNote = {
  subtopicName: "The Consumer in the Marketplace",
  title: "The Consumer in the Marketplace: Why Rules Are Needed",
  oneLineDefinition:
    "A single buyer is weak in front of big, powerful sellers, so the market needs rules and regulations to protect the consumer from being cheated.",
  whyItMatters:
    "1 question, an MCQ in 2023 asking why the market needs rules and regulations for the consumer. The answer is protection; the wrong options turn the idea upside down.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxcr-exploitation",
      name: "How consumers are exploited, and why rules protect them",
      intuition:
        "Picture one shopper with a small purse facing a huge company with money, power and advertising. If something goes wrong, the seller says \"go elsewhere\". Rules are the shopper's shield.",
      definition:
        "- We take part in the market as **producers** (making goods or services) and as **consumers** (buying the final goods and services we need).\n" +
        "- **Individual consumers are often in a weak position.** When a buyer complains, the seller tries to put all the blame on the buyer, as if the seller has no duty once the sale is over.\n" +
        "- Markets are not fair when **producers are few and powerful** while consumers buy in small amounts and are scattered. Big companies can then manipulate the market.\n" +
        "- Sometimes **false information** is spread through the media to attract buyers. The book's examples: a company sold baby milk powder for years claiming it was better than mother's milk, and cigarette makers fought long court cases before accepting that their product could cause cancer.\n" +
        "- So **rules and regulations are needed to protect consumers** in the marketplace.",
      table: {
        columns: ["Unfair trade practice", "What it looks like"],
        rows: [
          { cells: ["Under-weighing", "The shopkeeper weighs out less than he should"] },
          { cells: ["Hidden charges", "The trader adds charges that were not mentioned before"] },
          { cells: ["Adulterated or defective goods", "Spoilt, mixed or faulty goods are sold"] },
          { cells: ["False claims", "Wrong information is spread through the media to attract buyers"] },
          {
            cells: ["Why rules are made", "To protect the consumer, who is weak against big sellers"],
            noteAmber: "Board 2023 asked this as an MCQ. Rules are for the consumer's protection, not for exploitation, attraction or unfair behaviour.",
            pyqExampleId: "01db0c32-917e-4d84-9007-d006ff7e4c0a",
          },
        ],
        caption: "The consumer movement is an effort to change the seller's attitude of \"if you did not like it, go elsewhere\".",
      },
      selfCheckExample: {
        prompt: "Give two ways in which a trader may cheat a buyer.",
        steps: [
          "He may weigh out less than he should.",
          "He may sell adulterated or defective goods, or add charges not told to the buyer before.",
        ],
        answer: "By under-weighing, and by selling adulterated or defective goods (or adding hidden charges)",
      },
      practiceSet: [
        { prompt: "Why are individual consumers said to be in a weak position in the market?", answer: "They buy in small amounts and are scattered, while sellers are big and powerful and shift the blame on to the buyer" },
        { prompt: "When do markets fail to work in a fair manner?", answer: "When producers are few and powerful and consumers buy in small amounts and are scattered" },
        { prompt: "Name one product whose makers had to accept, after long court cases, that it could cause cancer.", answer: "Cigarettes" },
        { prompt: "Name two ways in which consumers take part in the market.", answer: "As producers of goods and services, and as consumers who buy them" },
      ],
      pyqExampleId: "01db0c32-917e-4d84-9007-d006ff7e4c0a",
      traps: [
        {
          title: "Thinking rules exist to help sellers",
          body: "The rules of the market are made for the consumer's protection. They stop the seller from exploiting the buyer.",
        },
        {
          title: "Believing the buyer alone is to blame",
          body: "Sellers often say the buyer should have been careful. The book says this attitude is exactly what the consumer movement tries to change.",
        },
        {
          title: "Forgetting false advertising is exploitation",
          body: "Exploitation is not only short weight or bad goods. Spreading false claims through the media, like the baby milk powder case, is also exploitation.",
        },
      ],
    },
  ],
};
