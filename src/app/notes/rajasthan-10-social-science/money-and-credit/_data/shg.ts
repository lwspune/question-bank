import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_MC_SHG_NOTE: SubtopicNote = {
  subtopicName: "Self-Help Groups for the Poor",
  title: "Self-Help Groups for the Poor",
  oneLineDefinition:
    "A self-help group is a small group of rural poor, mostly women, who save together, lend to one another and, after a year or two, borrow from a bank without collateral.",
  whyItMatters:
    "1 question: 2024 asked a written note with two parts, one on the self-help group and one on the cheque facility. Learn the SHG's numbers and its working as points.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxmc-shg-working",
      name: "How a self-help group works and why it helps",
      intuition:
        "A poor woman alone has no collateral, so a bank turns her away. Twenty such women who save every month and answer for each other's loans are a borrower the bank trusts.",
      definition:
        "- The idea is to organise the **rural poor, in particular women**, into small **Self Help Groups (SHGs)** and pool their savings.\n" +
        "- A typical SHG has **15 to 20 members**, usually from **one neighbourhood**, who meet and save regularly. Each saves from **Rs 25 to Rs 100 or more**, as they can.\n" +
        "- Members take **small loans from the group**. The group charges interest, but **less than a moneylender**.\n" +
        "- After **a year or two**, if the group saves regularly, it can get a **loan from a bank**. The loan is sanctioned **in the name of the group** and is meant to create **self-employment** for members.\n" +
        "- The **group decides** the purpose, amount, interest and repayment schedule, and the **group is responsible** for repayment. So banks lend to poor women in SHGs **even without collateral**.\n" +
        "- SHGs help women become **financially self-reliant**, and their meetings become a place to discuss health, nutrition and domestic violence.\n" +
        "- **Grameen Bank of Bangladesh**, started in the 1970s by **Professor Muhammad Yunus** (Nobel Peace Prize, 2006), is a famous success: almost all its borrowers are poor women.",
      table: {
        columns: ["Feature", "In a self-help group"],
        rows: [
          {
            cells: ["Members", "15 to 20, usually women from one neighbourhood"],
            noteAmber: "Board 2024 asked a note on the self-help group. Give its size, its saving, its loans and its bank link.",
            pyqExampleId: "5e99e59d-8acb-4627-97a0-0265b415b2ee",
          },
          { cells: ["Saving per member", "Rs 25 to Rs 100 or more"] },
          { cells: ["Loans to members", "Small loans from the group, at less interest than a moneylender"] },
          { cells: ["Bank loan", "After a year or two, in the group's name, for self-employment"] },
          { cells: ["Collateral", "Not needed: the group answers for repayment"] },
        ],
      },
      practiceSet: [
        { prompt: "How many members does a typical SHG have?", answer: "15 to 20" },
        { prompt: "In whose name is an SHG's bank loan sanctioned?", answer: "In the name of the group" },
        { prompt: "Who founded the Grameen Bank of Bangladesh?", answer: "Professor Muhammad Yunus" },
        { prompt: "Name two things an SHG loan can be used for.", answer: "Any two: releasing mortgaged land, seeds and fertilisers, raw materials like bamboo and cloth, housing materials, a sewing machine, handlooms, cattle" },
      ],
      selfCheckExample: {
        prompt: "Why are banks willing to lend to poor women organised in SHGs even though they have no collateral?",
        steps: [
          "The group decides each loan and is responsible for its repayment.",
          "If one member does not repay, the other members follow it up seriously.",
        ],
        answer: "Because the whole group takes responsibility for repayment, which works in place of collateral",
      },
      pyqExampleId: "5e99e59d-8acb-4627-97a0-0265b415b2ee",
      traps: [
        {
          title: "An SHG lends at a higher rate than a moneylender",
          body: "The group does charge interest, but less than a moneylender. That is one of its main benefits.",
        },
        {
          title: "A bank loan from the first month",
          body: "A group becomes eligible for a bank loan only after a year or two of regular saving.",
        },
        {
          title: "Only money benefits",
          body: "End an SHG note with its social side: women become self-reliant and discuss issues such as health and nutrition together.",
        },
      ],
    },
  ],
};
