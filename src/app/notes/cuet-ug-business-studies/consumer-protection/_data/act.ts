import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_CP_ACT_NOTE: SubtopicNote = {
  subtopicName: "The Consumer Protection Act and Redressal",
  title: "The Consumer Protection Act and Redressal",
  oneLineDefinition:
    "Who is a consumer and who can complain under the Consumer Protection Act 2019, the reliefs available, and the three-tier redressal machinery.",
  whyItMatters:
    "This page has 7 questions from 2023, 2024 and 2025, 5 EASY and 2 MODERATE. Five came in 2023 from one passage on the three commissions, their limits and the appeals between them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetscp-complaint",
      name: "Who is a consumer and who can complain",
      intuition:
        "The Act protects people who pay for what they get. Someone who gets a thing free, or buys it to resell, is not a consumer in the eyes of the Act.",
      definition:
        "- **Consumer:** a person who **buys goods or hires services for a consideration** (a price paid or promised), and any user of them with the buyer's approval. A person who obtains goods **free**, without consideration, or buys them **for resale** or a commercial purpose, is **not a consumer**.\n" +
        "- **Who can file a complaint:** any consumer; a registered consumers' association; the Central or a State government; one or more consumers on behalf of many with the same interest; and the **legal heir** or representative of a deceased consumer.\n" +
        "- **Reliefs available:** **removal of the defect** in goods or deficiency in service; **replacement** of the defective product; **refund** of the price paid; **compensation** for loss or injury; **punitive damages** in suitable cases; discontinuing an unfair trade practice; withdrawing hazardous goods from sale; and paying for corrective advertisement.",
      table: {
        columns: ["Person", "Consumer under the Act?"],
        rows: [
          { cells: ["Buys a phone for own use", "Yes"] },
          { cells: ["Uses that phone with the buyer's approval", "Yes"] },
          { cells: ["Buys phones to resell them", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "A trader buys 100 ceiling fans to sell in his shop, and 10 turn out defective. Can he complain as a consumer under the Act?",
        steps: ["He bought the fans for resale, a commercial purpose."],
        answer: "No, a person who buys for resale is not a consumer",
      },
      practiceSet: [
        { prompt: "Can a registered consumers' association file a complaint?", answer: "Yes" },
        { prompt: "Name two reliefs a consumer court can order.", answer: "Any two of: removal of defect, replacement, refund, compensation, punitive damages" },
        { prompt: "What must a buyer pay to count as a consumer?", answer: "A consideration (a price paid or promised)" },
      ],
      pyqExampleId: "f65a165b-bb65-4259-a227-fb824e4cc5a6",
      traps: [
        {
          title: "Resale is not consumption",
          body: "Goods bought to resell, or for a commercial purpose, do not make the buyer a consumer under the Act.",
        },
        {
          title: "Users count too",
          body: "A family member who uses a product with the buyer's approval is also a consumer, though he did not pay himself.",
        },
        {
          title: "Punitive damages are possible",
          body: "Besides compensation for loss, a consumer court can order punitive damages to punish a seller.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetscp-machinery",
      name: "Redressal machinery",
      intuition:
        "Consumer courts work in three tiers, like ordinary courts: district, state and national. Which one hears a complaint depends on how much was paid, and a party unhappy with an order can appeal upward.",
      definition:
        "- The Consumer Protection Act **2019** sets up a **three-tier** machinery: the **District Commission**, the **State Commission** and the **National Commission**. (Under the old 1986 Act the district body was called the District Forum.)\n" +
        "- **Jurisdiction as the book gives it,** by the value of goods or services **paid as consideration**: District Commission up to ₹1 crore; State Commission above ₹1 crore and up to ₹10 crore; National Commission above ₹10 crore.\n" +
        "- **Appeals:** an appeal against an order of the **District Commission** must be filed **within 45 days** of the order; against the **State Commission**, the appeal lies with the **National Commission** within **30 days**; against the **National Commission**, with the **Supreme Court** within **30 days**.",
      table: {
        columns: ["Body", "Hears complaints (book limits)", "Appeal against its order goes to"],
        rows: [
          { cells: ["District Commission", "Up to ₹1 crore", "The next tier, within 45 days"] },
          { cells: ["State Commission", "Above ₹1 crore up to ₹10 crore", "National Commission, within 30 days"] },
          { cells: ["National Commission", "Above ₹10 crore", "Supreme Court, within 30 days"] },
        ],
      },
      selfCheckExample: {
        prompt: "A hospital service worth ₹15 crore was found deficient. Which body hears the complaint, using the book's limits?",
        steps: ["₹15 crore is above ₹10 crore."],
        answer: "The National Commission",
      },
      practiceSet: [
        { prompt: "How many tiers does the redressal machinery have?", answer: "Three: District, State and National Commissions" },
        { prompt: "Within how many days must an appeal against a State Commission order be filed?", answer: "30 days" },
        { prompt: "Which body hears an appeal against a National Commission order?", answer: "The Supreme Court" },
      ],
      pyqExampleId: "6b1ce7e0-d73c-475f-8efe-8dda4c4b7e7d",
      traps: [
        {
          title: "Book limits versus current limits",
          body: "CUET has keyed the book's limits of ₹1 crore and ₹10 crore. Since December 2021 the limits are ₹50 lakh for the District Commission and ₹2 crore for the State Commission; answer with the book's figures unless a question says otherwise.",
        },
        {
          title: "Value paid, not loss claimed",
          body: "Jurisdiction depends on the value of goods or services paid as consideration, not on the compensation the consumer asks for.",
        },
        {
          title: "Forum became Commission",
          body: "The 2019 Act calls the district body the District Commission; District Forum was its name under the 1986 Act.",
        },
      ],
    },
  ],
};
