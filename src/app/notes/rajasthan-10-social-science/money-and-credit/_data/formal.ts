import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_MC_FORMAL_NOTE: SubtopicNote = {
  subtopicName: "Formal Sector Credit in India",
  title: "Formal Sector Credit: Cooperatives, Banks and the RBI",
  oneLineDefinition:
    "Formal credit comes from banks and cooperatives under the watch of the Reserve Bank of India; informal credit comes from moneylenders, traders and others whom nobody supervises.",
  whyItMatters:
    "1 question: a written answer in 2026 on how cooperative societies work. The NCERT exercises also ask the differences between formal and informal credit and why cheap credit matters, so learn both as points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxmc-cooperatives",
      name: "How a cooperative society works",
      intuition:
        "Alone, a small farmer's savings are too little for a bank to bother with. Put together with two thousand other farmers' savings, they become a guarantee strong enough to borrow a large loan for all of them.",
      definition:
        "- Besides banks, **cooperative societies** are the other major source of **cheap credit in rural areas**.\n" +
        "- Members of a cooperative **pool their resources** for cooperation in certain areas. There are farmers' cooperatives, weavers' cooperatives, industrial workers' cooperatives and others.\n" +
        "- The cooperative **accepts deposits from its members**.\n" +
        "- Using these **deposits as collateral**, it takes a **large loan from a bank**.\n" +
        "- It uses these funds to **give loans to its members**. When those loans are repaid, another round of lending can take place.\n" +
        "- The book's example, the Krishak Cooperative, has 2300 farmer members and gives loans for farm implements, cultivation and agricultural trade, fishery, house building and other needs.",
      formula: {
        label: "The cooperative's cycle",
        latex: "\\text{members' deposits} \\rightarrow \\text{collateral for a bank loan} \\rightarrow \\text{loans to members} \\rightarrow \\text{repaid, lent again}",
      },
      authoredExample: {
        prompt: "A weavers' cooperative in a town wants to help its members buy new looms. How can it raise the money and lend it?",
        steps: [
          "The weavers who are members deposit their savings with the cooperative.",
          "The cooperative offers these pooled deposits to a bank as collateral and takes a large loan.",
          "It lends this money to its members to buy looms, at a reasonable rate.",
          "As the members repay, the money is lent again to others.",
        ],
        answer: "By pooling members' deposits, using them as collateral for a bank loan, and lending that money to members in rounds",
      },
      selfCheckExample: {
        prompt: "Why can a cooperative get a large bank loan when its individual members cannot?",
        steps: [
          "One poor member has little to offer as collateral.",
          "The cooperative offers the pooled deposits of all its members as collateral.",
        ],
        answer: "Because the members' pooled deposits serve as collateral for the bank",
      },
      practiceSet: [
        { prompt: "Name two types of cooperatives.", answer: "Any two: farmers' cooperatives, weavers' cooperatives, industrial workers' cooperatives" },
        { prompt: "What does a cooperative use as collateral for its bank loan?", answer: "The deposits of its members" },
      ],
      pyqExampleId: "9075357d-58d9-4e2d-964c-dea3610fd408",
      traps: [
        {
          title: "Leaving the members out",
          body: "A cooperative is formed by its members, who pool their resources. Start the answer with the members and their deposits, not with the bank.",
        },
        {
          title: "Skipping the collateral step",
          body: "The key link in the answer is that members' deposits become collateral for the bank loan. Without it the answer does not explain how the cooperative gets its funds.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxmc-formal-informal",
      name: "Formal against informal credit, and the RBI",
      intuition:
        "A bank loan comes with rules someone checks. A moneylender's loan comes with whatever terms the moneylender likes. That difference decides the cost of borrowing.",
      definition:
        "- **Formal sector loans:** from **banks and cooperatives**. The **Reserve Bank of India supervises** them: it checks that banks keep a minimum cash balance and that they lend not only to profit-making businesses but also to small cultivators, small-scale industries and small borrowers. Banks report to the RBI how much they lend, to whom and at what rate.\n" +
        "- **Informal sector loans:** from **moneylenders, traders, employers, relatives and friends**. **No organisation supervises** them. They lend at any interest rate they choose and may use unfair means to get their money back.\n" +
        "- Informal lenders mostly charge **much higher interest**, so more of the borrower's income goes in repaying, and the debt can become a trap.\n" +
        "- So **banks and cooperatives need to lend more**, especially in rural areas, and formal credit must reach the **poor** too, not only the richer households. **Cheap and affordable credit** is crucial for the country's development.",
      formula: {
        label: "The difference in one line",
        latex: "\\text{formal: supervised by RBI, cheaper} \\quad \\text{informal: unsupervised, costlier}",
      },
      authoredExample: {
        prompt: "Give three differences between formal and informal sources of credit.",
        steps: [
          "Lenders: formal means banks and cooperatives; informal means moneylenders, traders, relatives and friends.",
          "Supervision: the RBI supervises formal lenders; nobody supervises informal lenders.",
          "Cost: formal loans carry lower interest; most informal lenders charge much higher interest.",
        ],
        answer: "They differ in who lends, whether the RBI supervises them, and how much interest they charge",
      },
      selfCheckExample: {
        prompt: "Why do the rural poor still borrow from moneylenders?",
        steps: [
          "Banks are not present everywhere in rural India.",
          "Bank loans need documents and collateral, which the poor often lack.",
          "The moneylender knows them personally and lends without collateral, even before an old loan is repaid.",
        ],
        answer: "Because banks are far away and need documents and collateral, while the moneylender lends without them",
      },
      practiceSet: [
        { prompt: "Which institution supervises the formal sources of loans in India?", answer: "The Reserve Bank of India" },
        { prompt: "Why is cheap and affordable credit important for the country?", answer: "It lets people grow crops, run businesses and set up small industries, which is crucial for development" },
      ],
      traps: [
        {
          title: "The RBI supervises moneylenders",
          body: "It does not. The RBI supervises banks and cooperatives. No organisation supervises informal lenders.",
        },
        {
          title: "Thinking formal credit already reaches everyone",
          body: "Today the richer households get most of the formal credit while the poor depend on informal lenders. The book asks for formal credit to be shared more equally.",
        },
      ],
    },
  ],
};
