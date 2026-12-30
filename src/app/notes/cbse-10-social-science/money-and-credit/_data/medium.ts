import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MC_MEDIUM_NOTE: SubtopicNote = {
  subtopicName: "Money as a Medium of Exchange",
  title: "Money as a Medium of Exchange: Why We Stopped Swapping Goods",
  oneLineDefinition:
    "Money is the middle step in a deal: you sell for money and buy with money, so you never need a partner who wants exactly your goods.",
  whyItMatters:
    "8 questions, five of them from board papers. The board asked how double coincidence of wants arises (2022), how money makes exchange easier (2023), and in 2025 both an MCQ on what solves the problem and a three-point answer on money as a medium of exchange.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxmc-coincidence",
      name: "Barter and the double coincidence of wants",
      intuition:
        "Picture a basket maker who needs cooking oil. Under barter he must meet an oil seller who happens to need a basket that very day.",
      definition:
        "- **Barter:** one good is handed over directly for another. **No money** is used.\n" +
        "- **Double coincidence of wants:** each side must want what the other is offering. What one wishes to sell is exactly what the other wishes to buy.\n" +
        "- It is therefore an **essential feature** of barter, and finding such a pair of people is hard.\n" +
        "- Barter has not vanished completely: a farm worker paid in grain, or two farmers who exchange days of work, are doing it.",
      table: {
        columns: ["Situation", "Does the deal happen?", "Why"],
        rows: [
          {
            cells: ["Basket maker wants oil; oil seller wants a basket", "Yes", "Both wants match"],
            noteAmber: "Board 2022 asked how double coincidence of wants arises. Say: in barter, where both sides must want each other's goods.",
            pyqExampleId: "3c8381a4-5d0e-40b2-b2e4-66073a897c48",
          },
          { cells: ["Basket maker wants oil; oil seller wants cloth", "No", "Only one side wants the other's good"] },
          { cells: ["Basket maker sells for money, then buys oil", "Yes", "Money removes the need for a match"] },
        ],
      },
      practiceSet: [
        { prompt: "What is barter?", answer: "Exchange of goods directly for goods, without money" },
        { prompt: "Give one example of wages paid through barter.", answer: "A farm labourer paid in foodgrain at harvest time" },
        { prompt: "Why is barter hard to carry out?", answer: "Because it needs two people who each want what the other has" },
      ],
      selfCheckExample: {
        "prompt": "Which of these is barter: a tailor stitching a shirt in return for a sack of rice, or a tailor selling a shirt for 300 rupees and buying rice?",
        "steps": [
          "In the first case a service is exchanged directly for a good.",
          "No money changes hands, so it is barter.",
          "In the second case money comes in between."
        ],
        "answer": "Only the first is barter"
      },
      pyqExampleId: "3c8381a4-5d0e-40b2-b2e4-66073a897c48",
      traps: [
        {
          title: "Writing only half the idea",
          body: "Saying \"one person wants the other's goods\" is not enough. **Both** must want each other's goods.",
        },
        {
          title: "Answering \"more trade\" or \"awareness\" as the cure",
          body: "The cure is **money**. In one board MCQ the correct option was wider circulation of currency.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmc-exchange",
      name: "How money makes exchange easier (writing the answer)",
      intuition:
        "An answer on this needs the idea, its effect and one story of your own. Money sits in the middle of the deal and splits it into selling and buying.",
      definition:
        "Points to choose from, one for each mark:\n" +
        "- Money is an **intermediate step**, so it is called a **medium of exchange**.\n" +
        "- A person with money can easily get any good or service, so everyone likes to be paid in money.\n" +
        "- It **removes the need for double coincidence of wants**.\n" +
        "- It serves every day: buying goods, paying for services, or a promise to pay later.\n" +
        "- The rupee is **authorised by the government**, so it cannot be refused in settling a transaction in India.",
      authoredExample: {
        "prompt": "A carpenter has a stool and wants shoes. The shoemaker wants cloth, and the weaver wants a stool. Compare what happens with and without money.",
        "steps": [
          "Without money the carpenter cannot swap with the shoemaker, who does not want a stool.",
          "He would first swap the stool with the weaver for cloth, and then swap the cloth with the shoemaker: two deals, and only if both agree.",
          "With money he sells the stool to anyone who wants it and pays the shoemaker.",
          "He need not know what the shoemaker wants."
        ],
        "answer": "Barter forces him to hunt for a chain of matching wants; money lets him sell and buy separately"
      },
      selfCheckExample: {
        prompt: "Why does a worker prefer wages in money to wages in wheat?",
        steps: [
          "Money can be exchanged easily for any good or service.",
          "Wheat would first have to be exchanged, with someone who wants wheat and has what the worker needs.",
        ],
        answer: "Money buys anything directly; wheat needs a matching partner",
      },
      practiceSet: [
        { prompt: "What name is given to money because it stands between selling and buying?", answer: "A medium of exchange" },
        { prompt: "Name two kinds of daily transactions that use money.", answer: "Any two: buying goods, paying for services, promising to pay later" },
      ],
      pyqExampleId: "d1e4b05d-7cc4-4db1-a2b3-ae488af97f1f",
      traps: [
        {
          title: "Three points that say the same thing",
          body: "\"No double coincidence\" written three ways earns one mark. Give different points: medium of exchange, no matching needed, easy to use for any purchase.",
        },
        {
          title: "No example when the question asks for one",
          body: "\"Explain with examples\" needs a small story: who sells what for money and what he buys with it.",
        },
      ],
    },
  ],
};
