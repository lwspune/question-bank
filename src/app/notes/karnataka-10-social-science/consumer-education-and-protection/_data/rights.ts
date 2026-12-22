import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_CE_RIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Consumer Rights and Education",
  title: "Consumer Rights and Consumer Education",
  oneLineDefinition:
    "A consumer is anyone who buys goods or services for use; consumer education teaches people their rights so that sellers cannot cheat them, and World Consumer Rights Day on 15 March spreads that awareness.",
  whyItMatters:
    "3 questions: an MCQ on the date of World Consumers Day (2024), a 1-mark answer on why teleshopping is popular (2024), and a 2-mark answer on why World Consumers' Rights Day falls on 15th March (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxce-consumer-rights",
      name: "Consumer rights and World Consumer Rights Day",
      intuition:
        "A buyer standing alone at a shop counter is weak: the seller knows more about the product. Rights, and knowing them, put the buyer on an equal footing.",
      definition:
        "- A **consumer** is a person who buys goods or hires services for his or her own use.\n" +
        "- **Consumer education** makes buyers aware of their rights and duties, so that they are not cheated by poor quality, short weight, adulteration or high prices.\n" +
        "- On **15 March 1962**, **President John F. Kennedy** of the USA declared the basic rights of consumers in the US Congress.\n" +
        "- To mark that day, **15 March** is observed every year as **World Consumer Rights Day**, to make consumers aware of their rights.\n" +
        "- India also observes **24 December** as **National Consumer Day**.",
      table: {
        columns: ["Right", "What it gives the consumer"],
        rows: [
          { cells: ["Right to safety", "Protection from goods and services that harm life or health"] },
          { cells: ["Right to information", "Full details of quality, quantity, price, date of manufacture and expiry"] },
          { cells: ["Right to choose", "Freedom to pick from many products at fair prices"] },
          { cells: ["Right to be heard", "A hearing for the consumer's complaint"] },
          { cells: ["Right to seek redressal", "Compensation when the consumer has been cheated"] },
          { cells: ["Right to consumer education", "Knowledge of rights and of how to use them"] },
        ],
      },
      selfCheckExample: {
        prompt: "A shopkeeper refuses to tell Meena the expiry date of a packet of medicine. Which of her rights is denied?",
        steps: [
          "The expiry date is a detail about the product.",
          "Knowing such details is the right to information.",
        ],
        answer: "The right to information",
      },
      practiceSet: [
        { prompt: "Which day is observed as National Consumer Day in India?", answer: "24 December" },
        { prompt: "Which US President first declared the basic rights of consumers before the US Congress?", answer: "John F. Kennedy" },
        { prompt: "Which right allows a cheated consumer to get compensation?", answer: "The right to seek redressal" },
        { prompt: "What is consumer education?", answer: "Making consumers aware of their rights and duties so that they are not cheated" },
      ],
      pyqExampleId: "3a97bc39-0b48-40e0-935b-d87c3f240d7c",
      traps: [
        {
          title: "Mixing up the special days",
          body: "World Consumer Rights Day falls in March. Human Rights Day is in December, World Environment Day in June and World Population Day in July. Learn the four together.",
        },
        {
          title: "Mixing up the world day and India's day",
          body: "The world day is in March. India's own National Consumer Day is in December, on the 24th.",
        },
        {
          title: "Giving the date without the reason",
          body: "When asked why the day falls on that date, name the event: John F. Kennedy's declaration of consumer rights in the US Congress, and add that the day spreads awareness of those rights.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxce-teleshopping",
      name: "Teleshopping and the careful consumer",
      intuition:
        "You see a mixer on a television advertisement, phone the number, and it arrives at your door two days later. No travel, no queue. That ease is why teleshopping has grown, and also why the buyer must be careful.",
      definition:
        "- **Teleshopping** is buying goods seen on **television or the internet** and ordering them by **phone, SMS or internet**.\n" +
        "- **Why it is popular:** the consumer orders while sitting at home, the goods are **delivered at the door**, payment can often be made **after delivery**, and it **saves time and effort**.\n" +
        "- **Care needed:** the consumer cannot touch or check the goods before ordering, so the bill, the warranty and the seller's address must be kept in case of a complaint.",
      formula: {
        label: "Why teleshopping grew",
        latex: "\\text{Order from home} + \\text{delivery at the door} + \\text{pay on delivery} \\rightarrow \\text{Saves time and effort}",
      },
      authoredExample: {
        prompt: "A working woman in Bengaluru orders a pressure cooker after seeing it on a television channel. Give two reasons why she chose teleshopping, and one care she should take.",
        steps: [
          "She could order it by phone without going to a shop, which saves her time.",
          "The cooker is delivered at her door, and she can pay when it arrives.",
          "She should keep the bill and the warranty card, so that she can complain if it is defective.",
        ],
        answer: "It saves time and brings goods to the door; she should keep the bill and warranty",
      },
      selfCheckExample: {
        prompt: "Why must a teleshopping buyer be more careful than a buyer in a shop?",
        steps: [
          "In a shop the buyer sees and checks the goods before paying.",
          "In teleshopping the goods are ordered from a picture, without checking them.",
        ],
        answer: "The buyer cannot check the goods before ordering, so the bill and warranty must be kept",
      },
      practiceSet: [
        { prompt: "What is teleshopping?", answer: "Buying goods seen on television or the internet by ordering through phone, SMS or internet" },
        { prompt: "Give one advantage of teleshopping.", answer: "Goods are delivered at the door, which saves time and effort" },
      ],
      pyqExampleId: "02d2195f-f796-435c-b68d-97d62097bd93",
      traps: [
        {
          title: "Calling teleshopping a television programme",
          body: "Teleshopping is a way of BUYING: goods seen on television or the internet are ordered by phone, SMS or internet.",
        },
        {
          title: "Leaving out what the consumer gains",
          body: "The question asks why it is popular, so name the gain: shopping from home, delivery at the door, saving time and effort.",
        },
      ],
    },
  ],
};
