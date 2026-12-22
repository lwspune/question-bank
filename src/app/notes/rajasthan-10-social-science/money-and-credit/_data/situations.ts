import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_MC_SITUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Two Different Credit Situations",
  title: "Two Different Credit Situations: When a Loan Helps and When It Traps",
  oneLineDefinition:
    "The same loan can raise a borrower's earnings or sink the borrower into debt; it depends on the risk in the situation and on whether there is support in case of loss.",
  whyItMatters:
    "2 questions: 2025 asked a written answer analysing the credit problem of a poor village woman who had to sell land to repay a moneylender, and 2026 asked an MCQ on the largest source of credit among moneylenders, the government, relatives and friends, and landlords.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxmc-two-cases",
      name: "Salim and Swapna: credit that helps, credit that traps",
      intuition:
        "Salim borrows to fill a sure order and repays from the sale. Swapna borrows for a crop that fails and cannot repay. The loan is the same idea; the risk is not.",
      definition:
        "- **Salim (shoe maker):** he gets an order for 3,000 pairs of shoes before the festival season. He takes leather on credit from the supplier and an advance from the trader. He delivers on time, makes a good profit and repays. Credit met his **working capital** needs and **raised his earnings**.\n" +
        "- **Swapna (small farmer):** she borrows from a moneylender to grow groundnut on her three acres. Pests destroy the crop, she cannot repay, and the debt grows. Next year's normal crop is not enough to clear it, so she sells part of her land.\n" +
        "- **Debt trap:** credit pushes the borrower into a situation from which recovery is very painful. Swapna is worse off than before.\n" +
        "- In rural areas the main demand for credit is for **crop production**, and repayment depends on the income from farming. Whether credit helps depends on **the risks** and on **some support in case of loss**.",
      table: {
        columns: ["Point", "Salim", "Swapna"],
        rows: [
          { cells: ["Why credit was needed", "To pay workers and buy raw material for a big order", "To meet the costs of cultivation"] },
          { cells: ["The risk", "Low: the order was already in hand", "High: crops can fail from pests or weather"] },
          {
            cells: ["The outcome", "Profit, loan repaid, better off", "Debt grew, part of the land sold, worse off"],
            noteAmber: "Board 2025 gave a village woman who sold ancestral land to repay a moneylender, and asked for the credit problem of rural areas: Swapna's case.",
            pyqExampleId: "80d2e885-edad-4564-bcf5-37593babdbb3",
          },
        ],
      },
      practiceSet: [
        { prompt: "What is a debt trap?", answer: "A situation where credit pushes the borrower into a position from which recovery is very painful" },
        { prompt: "What is the main demand for credit in rural areas?", answer: "Credit for crop production" },
        { prompt: "On what two things does it depend whether credit will be useful?", answer: "On the risks in the situation and on whether there is support in case of loss" },
      ],
      selfCheckExample: {
        prompt: "Why is a farmer's loan riskier than a shoe maker's loan against a confirmed order?",
        steps: [
          "The shoe maker already has a buyer, so he can repay from the sale.",
          "The farmer's income depends on the harvest, which pests, drought or floods can destroy.",
          "If the crop fails, the farmer has no income to repay with, and the debt grows.",
        ],
        answer: "Because repaying a crop loan depends on a harvest that can fail, while the shoe maker's sale is already assured",
      },
      pyqExampleId: "80d2e885-edad-4564-bcf5-37593babdbb3",
      traps: [
        {
          title: "Credit is always good, or always bad",
          body: "The book's point is that it depends. For Salim credit was positive; for Swapna it became a debt trap.",
        },
        {
          title: "Only describing the story",
          body: "An \"analyse\" answer must go past the story: name the debt trap, say why the rural poor go to moneylenders, and say what is needed (cheap credit from banks and cooperatives).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxmc-rural-lenders",
      name: "Who lends to rural households",
      intuition:
        "A village family can borrow from a bank or a cooperative, or from a moneylender, a trader, a landlord or relatives. The first two are formal; the rest are informal.",
      definition:
        "- The book's graph gives the **sources of credit in rural India in 2019**.\n" +
        "- **Formal sources** (banks and cooperatives) gave the bigger part. **Commercial banks** alone gave **51 per cent**, the largest single source.\n" +
        "- Among the **informal** lenders, **moneylenders** were by far the largest, at **23 per cent**.\n" +
        "- The poorer the household, the more it depends on informal lenders, who charge much higher interest.",
      table: {
        columns: ["Source", "Type", "Share of rural credit, 2019"],
        rows: [
          { cells: ["Commercial banks", "Formal", "51 per cent"] },
          {
            cells: ["Moneylenders", "Informal", "23 per cent"],
            noteAmber: "Board 2026 asked the largest source with banks NOT among the options. Of moneylenders, the government, relatives and friends, and landlords, the answer is moneylenders.",
            pyqExampleId: "781f0f85-4948-4d22-8339-62abc883f459",
          },
          { cells: ["Cooperative banks and societies", "Formal", "10 per cent"] },
          { cells: ["Relatives and friends", "Informal", "7 per cent"] },
          { cells: ["Landlords", "Informal", "1 per cent"] },
        ],
        caption: "Other formal agencies gave 5 per cent and other informal agencies 3 per cent.",
      },
      practiceSet: [
        { prompt: "Name the two formal sources of credit.", answer: "Banks and cooperatives" },
        { prompt: "Name two informal lenders.", answer: "Any two: moneylenders, traders, employers, landlords, relatives and friends" },
        { prompt: "What share of rural credit came from cooperative banks and societies in 2019?", answer: "10 per cent" },
      ],
      selfCheckExample: {
        prompt: "In rural India in 2019, did more credit come from formal or informal sources?",
        steps: [
          "Formal: commercial banks 51, cooperatives 10 and other formal agencies 5, together 66 per cent.",
          "Informal: moneylenders 23, relatives and friends 7, other informal 3 and landlords 1, together 34 per cent.",
        ],
        answer: "From formal sources, about 66 per cent against 34 per cent",
      },
      pyqExampleId: "781f0f85-4948-4d22-8339-62abc883f459",
      traps: [
        {
          title: "Moneylenders as the largest source overall",
          body: "In the book's 2019 graph, commercial banks give the most rural credit. Moneylenders are the largest INFORMAL source. Read the options before you choose.",
        },
        {
          title: "Relatives and friends counted as formal",
          body: "Loans from relatives and friends are informal: no bank or cooperative is involved and the RBI does not supervise them.",
        },
      ],
    },
  ],
};
