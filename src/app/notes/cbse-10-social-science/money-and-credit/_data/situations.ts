import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MC_SITUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Two Different Credit Situations",
  title: "Two Different Credit Situations: A Loan That Lifts, a Loan That Sinks",
  oneLineDefinition:
    "Credit is money, goods or services given now against a promise to pay later, and it can raise income or end in a debt trap.",
  whyItMatters:
    "12 questions, eight of them from board papers, at least one in each year from 2022 to 2026. The board has asked for the positive and the negative role of credit, its place in the rural economy, the debt trap statement and short cases where you pick the good source of loan.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxmc-positive",
      name: "Credit as a help (Salim)",
      intuition:
        "A loan is useful when the work it pays for brings in more than the loan costs, and on time.",
      definition:
        "- **Credit (loan):** an agreement where the lender gives money, goods or services for a promise of future payment.\n" +
        "- **Salim**, a shoe maker, has an order for **3,000 pairs** to be delivered in a month.\n" +
        "- He takes **leather on credit** from his supplier and a **cash advance** for 1,000 pairs from the trader.\n" +
        "- This meets his **working capital** needs. He delivers on time, earns a good profit and repays.\n" +
        "- In the village, crop loans for **seeds, fertilisers, pesticides, water, electricity and repairs** play the same role.",
      authoredExample: {
        "prompt": "Meena borrows 30,000 rupees to buy clay and paint for festival lamps. She pays 1,500 rupees as interest and sells the lamps for 48,000 rupees. She has no other cost. What did the credit do for her?",
        "steps": [
          "Money to be returned: 30,000 plus 1,500 is 31,500 rupees.",
          "Money left after repaying: 48,000 minus 31,500 is 16,500 rupees.",
          "Without the loan she could not have bought the material, so this earning would not exist."
        ],
        "answer": "Credit met her working capital needs and left her 16,500 rupees better off"
      },
      selfCheckExample: {
        prompt: "What could Salim's position be after several years of regular orders?",
        steps: [
          "He would repay each loan out of the sale.",
          "His profits would build up, so he would need to borrow less.",
          "He could hire more workers and expand.",
        ],
        answer: "Much better than now, provided no major loss comes",
      },
      practiceSet: [
        { prompt: "From whom did Salim get leather on credit?", answer: "From the leather supplier" },
        { prompt: "What is credit?", answer: "An agreement to get money, goods or services now against a promise of payment later" },
        { prompt: "What kind of need did Salim's credit meet?", answer: "Working capital needs of production" },
      ],
      pyqExampleId: "2543eaa2-2c58-475d-a9de-e988626ef5ce",
      traps: [
        {
          title: "Only one side of the role",
          body: "A question on the positive **and** negative role wants both, each with an example: Salim for the good side, Swapna for the bad.",
        },
        {
          title: "Calling an advance a gift",
          body: "The trader's advance is credit: Salim must supply the shoes against it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmc-debt-trap",
      name: "The debt trap (Swapna)",
      intuition:
        "If the income that was to repay the loan never comes, the loan grows, a new loan follows and the borrower sinks.",
      definition:
        "- **Swapna**, a small farmer, grows groundnut on **three acres** with a loan from a moneylender.\n" +
        "- **Pests** destroy the crop; costly pesticides do not help. She cannot repay and the debt grows.\n" +
        "- She borrows again. The next crop is normal, but the earnings are not enough for the old loan.\n" +
        "- She **sells part of her land**.\n" +
        "- **Debt trap:** credit pushes the borrower into a situation from which **recovery is very painful**.\n" +
        "- Whether credit helps depends on the **risks** and on **some support in case of loss**.",
      authoredExample: {
        "prompt": "A farmer borrows 10,000 rupees at 5 per cent a month (simple interest) for a year. His spoiled crop brings only 12,000 rupees, and he can use all of it to repay. How does the trap begin?",
        "steps": [
          "Interest each month is 5 per cent of 10,000, that is 500 rupees.",
          "Interest for 12 months is 12 times 500, that is 6,000 rupees, so he owes 16,000 rupees.",
          "After paying 12,000 rupees he still owes 4,000 rupees.",
          "He has nothing left for the next crop, so he must borrow again on top of the old debt."
        ],
        "answer": "A balance of 4,000 rupees remains and a fresh loan is needed: the start of a debt trap"
      },
      selfCheckExample: {
        prompt: "Why did moneylender credit plus crop failure hurt Swapna so badly? Give two reasons.",
        steps: [
          "Repaying a crop loan depends on the income from the crop, and hers failed.",
          "Informal loans carry high interest, so the unpaid sum grew quickly.",
          "She had no support to make up the loss.",
        ],
        answer: "The risk was high, the loan was costly and there was no support for the loss",
      },
      practiceSet: [
        { prompt: "What crop did Swapna grow?", answer: "Groundnut" },
        { prompt: "What did she have to sell to clear her debt?", answer: "A part of her land" },
        { prompt: "When do farmers usually repay crop loans?", answer: "After the harvest, some three to four months after buying inputs" },
      ],
      pyqExampleId: "02cc5fc5-1e94-42fa-a7b4-df0eb9fa6e53",
      traps: [
        {
          title: "Blaming credit itself",
          body: "The book's point is that credit is not good or bad by nature. It depends on the **risk** and the **support** available.",
        },
        {
          title: "Picking a friend or relative in a farm loan case",
          body: "Where the options include a **bank**, a formal lender at lower interest is the better source for a small farmer.",
        },
      ],
    },
  ],
};
