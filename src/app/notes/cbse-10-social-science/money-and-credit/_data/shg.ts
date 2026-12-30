import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MC_SHG_NOTE: SubtopicNote = {
  subtopicName: "Self-Help Groups for the Poor",
  title: "Self-Help Groups for the Poor: Saving Together, Borrowing Together",
  oneLineDefinition:
    "A Self-Help Group is a small group, mostly of rural women, that saves regularly, lends to its members and later borrows from a bank without collateral.",
  whyItMatters:
    "16 questions, thirteen of them from board papers, in every year from 2022 to 2026. Nearly all are written answers: how the group works, why it is useful for rural development and how it gets money; 2023 asked who takes the decisions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxmc-shg-working",
      name: "How a Self-Help Group works",
      intuition:
        "Each member puts aside a little, the pooled money is lent within the group, and a record of steady saving opens the door to a bank.",
      definition:
        "- Usually **15 to 20 members**, often from one neighbourhood, who **meet and save regularly**.\n" +
        "- Saving per member: **25 to 100 rupees or more**, as each can manage.\n" +
        "- Members take **small loans** from the savings. The interest is **less than a moneylender's**.\n" +
        "- After **a year or two** of regular saving, the group can get a **bank loan in the group's name**, without collateral.\n" +
        "- **Members decide** the purpose, amount, interest and repayment schedule.\n" +
        "- The **group is responsible** for repayment; a default by one member is followed up by the others.",
      table: {
        columns: ["Stage", "What the group does"],
        rows: [
          { cells: ["1. Form", "15 to 20 members of a neighbourhood come together"] },
          { cells: ["2. Save", "Regular small savings are pooled"] },
          { cells: ["3. Lend inside", "Members borrow from the pool at moderate interest"] },
          {
            cells: ["4. Borrow from a bank", "Loan in the group's name after a year or two, for self-employment"],
            noteAmber: "Board 2026 asked how a Self-Help Group works. Cover all the stages in order.",
            pyqExampleId: "ac395326-f7c6-4e3e-8b45-05f168b9ac18",
          },
          { cells: ["5. Repay", "The whole group answers for repayment"] },
        ],
      },
      practiceSet: [
        { prompt: "How many members does a typical group have?", answer: "15 to 20" },
        { prompt: "Who decides which member gets a loan?", answer: "The group members themselves" },
        { prompt: "After how long of regular saving does a group become eligible for a bank loan?", answer: "A year or two" },
      ],
      selfCheckExample: {
        prompt: "Eighteen women save 60 rupees each every month. How much does the group collect in a year, and what can they then do?",
        steps: [
          "Each month: 18 times 60 is 1,080 rupees.",
          "In a year: 12 times 1,080 is 12,960 rupees.",
          "They can lend it among members, and regular saving makes them eligible for a bank loan.",
        ],
        answer: "12,960 rupees; small loans to members and later a bank loan in the group's name",
      },
      pyqExampleId: "ac395326-f7c6-4e3e-8b45-05f168b9ac18",
      traps: [
        {
          title: "Saying the bank loan goes to each woman separately",
          body: "The bank sanctions it **in the name of the group**.",
        },
        {
          title: "Saying a bank officer or an NGO decides",
          body: "Most important decisions on savings and loans are taken by the **members**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmc-shg-role",
      name: "Why these groups matter (building blocks)",
      intuition:
        "A group does what one poor person cannot: it gives security to the lender and confidence to the member.",
      definition:
        "- They **solve the problem of no collateral**, because the group stands behind each loan.\n" +
        "- They give **timely, reasonably priced loans** and cut dependence on moneylenders.\n" +
        "- Loans can **release mortgaged land**, meet **working capital**, build housing or buy assets like a **sewing machine, handloom or cattle**.\n" +
        "- They help women become **financially self-reliant**.\n" +
        "- Meetings give a **platform** for issues such as **health, nutrition and domestic violence**.\n" +
        "- The book calls them **building blocks** of organisation of the rural poor.\n" +
        "- **Grameen Bank** of Bangladesh, begun in the 1970s, shows that poor women are reliable borrowers: over 9 million members in about 81,600 villages in 2018. Its founder **Muhammad Yunus** got the 2006 Nobel Peace Prize.",
      authoredExample: {
        prompt: "A woman who sells pickles has no land. Explain how joining a Self-Help Group could change her business.",
        steps: [
          "She saves small sums regularly with other women.",
          "She takes a small loan from the group to buy jars and ingredients, at less interest than a moneylender charges.",
          "Once the group gets a bank loan, she can buy better equipment and expand, without pledging any asset.",
          "The group's meetings give her support and a voice in the neighbourhood.",
        ],
        answer: "Cheap credit without collateral, more income and greater self-reliance",
      },
      selfCheckExample: {
        prompt: "Why are banks willing to lend to poor women in a group but not singly?",
        steps: [
          "A single woman has no collateral.",
          "In a group, members decide and the group is responsible for repayment and follows up defaults.",
        ],
        answer: "The group's joint responsibility takes the place of collateral",
      },
      practiceSet: [
        { prompt: "Name two assets a group loan can buy.", answer: "Any two: sewing machine, handloom, cattle" },
        { prompt: "Name two social issues discussed in group meetings.", answer: "Any two: health, nutrition, domestic violence" },
        { prompt: "Which country is Grameen Bank in?", answer: "Bangladesh" },
      ],
      pyqExampleId: "0bdf3325-2ccd-4ff3-8ba2-f9da76f4647f",
      traps: [
        {
          title: "Writing only about money",
          body: "Add the social side: self-reliance of women and a platform to act on health, nutrition and violence at home.",
        },
      ],
    },
  ],
};
