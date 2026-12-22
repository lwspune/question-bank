import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_MC_FORMAL_NOTE: SubtopicNote = {
  subtopicName: "Formal Sector Credit in India",
  title: "Formal and Informal Credit, the RBI and Self Help Groups",
  oneLineDefinition:
    "Formal loans come from banks and cooperatives under the Reserve Bank of India's watch; informal loans come from moneylenders, traders, employers, relatives and friends, usually at much higher interest.",
  whyItMatters:
    "6 questions, the most of any page. An MCQ in 2024 and a match pair in 2025 ask which source of credit is formal; written answers ask for formal and informal sources (2025), the functions of the Reserve Bank of India (2023) and why formal credit must expand (2024); and a 2026 blank asks where the poor meet most of their credit needs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxmc-sources",
      name: "Formal and informal sources of credit",
      intuition:
        "Think of who you can borrow from. A bank asks for papers and security but charges little. The village moneylender knows you and asks for nothing, but the interest he charges can eat up your earnings.",
      definition:
        "- **Formal sources:** **banks** and **cooperative societies**. They are supervised by the **Reserve Bank of India**.\n" +
        "- **Informal sources:** **moneylenders, traders, employers, relatives and friends**. No organisation supervises them; they lend at whatever rate they choose.\n" +
        "- Most informal lenders charge **much higher interest**, so the cost of an informal loan is higher.\n" +
        "- **Who gets what:** in urban areas, 84 per cent of the loans of **poor** households are from informal sources, while 83 per cent of the loans of **rich** households are from formal sources. A similar pattern holds in rural areas.\n" +
        "- The formal sector still meets only **about half** of the credit needs of rural people.",
      table: {
        columns: ["Feature", "Formal sources", "Informal sources"],
        rows: [
          { cells: ["Lenders", "Banks and cooperative societies", "Moneylenders, traders, employers, relatives, friends"] },
          { cells: ["Supervised by", "Reserve Bank of India", "No one"] },
          { cells: ["Interest rate", "Lower", "Much higher"] },
          { cells: ["Collateral and documents", "Needed for a bank loan", "Often not needed, as the lender knows the borrower"] },
          { cells: ["Records", "Banks report their lending to the RBI", "Moneylenders keep no records and may use unfair means to recover"] },
          { cells: ["Mostly used by", "Richer households", "Poor households"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two formal sources of credit.", answer: "Banks and cooperative societies" },
        { prompt: "Which of these is a formal source of credit: a moneylender, a cooperative society, an employer?", answer: "A cooperative society" },
        { prompt: "Who supervises the formal sources of credit in India?", answer: "The Reserve Bank of India" },
        { prompt: "Why do the poor depend more on informal lenders?", answer: "Banks need collateral and documents the poor often lack, while informal lenders know them personally and lend without collateral" },
      ],
      pyqExampleId: "cd0f2bcc-4152-4d11-8c69-fd0c8914d076",
      traps: [
        {
          title: "Putting employers among formal lenders",
          body: "Employers, like relatives, friends, traders and moneylenders, are informal sources. Only banks and cooperatives are formal.",
        },
        {
          title: "Thinking cooperatives are informal",
          body: "A cooperative society is a formal source of cheap credit, just like a bank, even though its members are ordinary villagers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxmc-salim-swapna",
      name: "Credit: Salim's case and Swapna's case",
      intuition:
        "The same loan can lift one person and sink another. What decides it is the risk. If the business goes well the loan is repaid with profit; if the crop fails the loan keeps growing.",
      definition:
        "- **Credit (loan)** is an agreement in which the **lender** gives the **borrower** money, goods or services in return for a **promise of future payment**.\n" +
        "- **Salim**, a shoe maker, took leather on credit from his supplier and a cash advance from a large trader for a festival order. He delivered on time, made a profit and repaid. Credit helped him meet the **working capital** needs of production.\n" +
        "- **Swapna**, a small farmer with three acres of groundnut, borrowed from a **moneylender**. Pests destroyed the crop, she could not repay, and she had to sell part of her land. This is a **debt trap**.\n" +
        "- In rural areas the main demand for credit is for **crop production**, and repayment depends on the income from the crop.\n" +
        "- Whether credit is useful depends on the **risks** in the situation and whether there is **support in case of loss**.\n" +
        "- Poor households, like Swapna's, meet **most of their credit needs from informal sources** such as moneylenders, traders and relatives.",
      table: {
        columns: ["Question", "Salim", "Swapna"],
        rows: [
          { cells: ["Why credit was needed", "To buy raw material and pay workers for a big order", "To meet the costs of cultivation"] },
          { cells: ["Source of the loan", "Leather supplier and a large trader", "A moneylender"] },
          { cells: ["The risk", "Failing to finish the order on time", "Crop failure from pests"] },
          { cells: ["The outcome", "Profit, loan repaid, earnings up", "Debt grew, part of the land sold"] },
          { cells: ["Effect of credit", "Positive: it raised earnings", "Negative: a debt trap"] },
        ],
      },
      practiceSet: [
        { prompt: "What is a debt trap?", answer: "A situation where a borrower cannot repay a loan, the debt keeps growing, and getting out of it is very painful" },
        { prompt: "What is the main demand for credit in rural areas?", answer: "Credit for crop production" },
        { prompt: "On what two things does the usefulness of credit depend?", answer: "The risks in the situation and whether there is some support in case of loss" },
        { prompt: "Fill in the blank: Credit for buying raw material and paying wages is used to meet ________ needs.", answer: "working capital" },
      ],
      pyqExampleId: "5f2705b6-25f8-45f6-85c2-acb22722eb0b",
      traps: [
        {
          title: "Writing formal instead of informal",
          body: "Most loans of poor households come from informal sources: moneylenders, traders, relatives and friends. Formal loans go mostly to richer households.",
        },
        {
          title: "Calling all credit good",
          body: "Credit helps when the borrower's income rises. In a high risk case, as with a crop failure, it can leave the borrower worse off than before.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxmc-rbi",
      name: "How the Reserve Bank of India supervises banks",
      intuition:
        "Banks lend out the money people trust them with. Someone has to make sure they keep enough cash, lend fairly and report honestly. In India that watchman is the Reserve Bank of India.",
      definition:
        "Functions of the RBI to write as points:\n" +
        "- It **supervises the functioning of formal sources** of loans, such as banks and cooperatives.\n" +
        "- It sees that banks **maintain a minimum cash balance** out of the deposits they receive, and monitors that they actually do.\n" +
        "- It sees that banks give loans not only to profit making businesses and traders but also to **small cultivators, small scale industries and small borrowers**.\n" +
        "- Banks must **periodically report** to the RBI how much they lend, to whom and at what interest rate.\n" +
        "- It **issues currency notes** on behalf of the central government.",
      formula: {
        label: "What the RBI checks",
        latex: "\\text{Cash balance} + \\text{Who gets loans} + \\text{Regular reports}",
      },
      authoredExample: {
        prompt: "Why is it necessary for the Reserve Bank of India to supervise banks?",
        steps: [
          "Banks lend out depositors' money, so they must keep enough cash to pay depositors who come to withdraw.",
          "Without a check, banks might lend only to big, profitable businesses and leave out small farmers and small borrowers.",
          "Regular reports to the RBI show how much is lent, to whom and at what rate, so unfair lending can be caught.",
        ],
        answer: "To keep depositors' money safe and to make sure credit also reaches small borrowers on fair terms",
      },
      practiceSet: [
        { prompt: "Fill in the blank: ________ issues currency notes on behalf of the central government.", answer: "The Reserve Bank of India" },
        { prompt: "Name two groups of small borrowers the RBI wants banks to lend to.", answer: "Small cultivators and small scale industries" },
        { prompt: "What information do banks have to submit to the RBI?", answer: "How much they are lending, to whom, and at what interest rate" },
      ],
      pyqExampleId: "f003f1dc-98b5-493b-aca9-5fc7ca3afcd2",
      traps: [
        {
          title: "Saying the RBI lends to farmers",
          body: "The RBI does not lend to the public. It supervises the banks that do, and sees that they also lend to small cultivators.",
        },
        {
          title: "Thinking the RBI controls moneylenders",
          body: "No organisation supervises informal lenders. The RBI supervises only formal sources: banks and cooperatives.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxmc-expand-credit",
      name: "Why formal credit must expand",
      intuition:
        "A loan should leave the borrower better off. When interest is very high, most of what the borrower earns goes back to the lender, and the loan becomes a burden instead of a help.",
      definition:
        "Write the answer as a chain of causes and effects:\n" +
        "- Informal lenders charge **much higher interest**, so the **cost of borrowing** is high.\n" +
        "- A **larger part of the borrower's earnings** goes in repaying the loan, leaving **less income** for the family.\n" +
        "- Sometimes the amount to repay is **more than the borrower's income**, which leads to **rising debt** and a **debt trap**.\n" +
        "- People who wish to **start an enterprise** may not borrow at all because borrowing costs so much.\n" +
        "- So **banks and cooperatives need to lend more**, especially in **rural areas**, so that dependence on informal credit falls.\n" +
        "- Formal credit must also be **shared more equally**, so the **poor** benefit from cheaper loans.\n" +
        "- **Cheap and affordable credit is crucial for the country's development**: people can grow crops, do business and set up small scale industries.",
      formula: {
        label: "Simple interest",
        latex: "\\text{Interest} = \\text{Principal} \\times \\text{Rate} \\times \\text{Time}",
      },
      authoredExample: {
        prompt: "A farmer borrows Rs 10,000 for 6 months. A moneylender charges 4% a month; a bank charges 9% a year. Compare the interest and say what it shows.",
        steps: [
          "Moneylender: Rs 10,000 × 4% × 6 months = Rs 2,400.",
          "Bank: Rs 10,000 × 9% × half a year = Rs 450.",
          "The informal loan costs Rs 2,400 minus Rs 450 = Rs 1,950 more.",
          "That extra amount comes out of the farmer's earnings, so formal credit leaves the farmer with more income.",
        ],
        answer: "Rs 2,400 against Rs 450: the informal loan costs Rs 1,950 more, which is why formal credit must reach more people",
      },
      selfCheckExample: {
        prompt: "A weaver borrows Rs 5,000 for one year at 2% a month from a trader. A bank would charge 10% a year. How much does the weaver lose by borrowing from the trader?",
        steps: [
          "Trader: 2% a month for 12 months is 24% a year, so Rs 5,000 × 24% = Rs 1,200.",
          "Bank: Rs 5,000 × 10% = Rs 500.",
          "Extra cost: Rs 1,200 minus Rs 500 = Rs 700.",
        ],
        answer: "Rs 700",
      },
      practiceSet: [
        { prompt: "Fill in the blank: ________ costs of borrowing increase the debt burden.", answer: "High" },
        { prompt: "How does a high interest rate reduce a borrower's income?", answer: "A larger part of the earnings goes in repaying the loan, so less is left for the borrower" },
        { prompt: "Why is cheap and affordable credit crucial for the country's development?", answer: "It lets people grow crops, do business and set up small scale industries, which raises incomes" },
      ],
      pyqExampleId: "75d96e85-2341-4c8d-9bfc-c2250e389d3e",
      traps: [
        {
          title: "Saying expand credit without saying why",
          body: "Marks go to the reasons: high cost of informal loans, less income left, the debt trap, and cheap credit for development. Write each as a point.",
        },
        {
          title: "Forgetting the poor",
          body: "Expanding formal credit is not enough on its own. It must also be shared more equally, because today richer households get most formal loans.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxmc-shg",
      name: "Self Help Groups for the poor",
      intuition:
        "One poor woman has no collateral, so no bank will lend to her. Twenty women who save together and stand guarantee for each other are a different matter. The group does what one person alone cannot.",
      definition:
        "- A **Self Help Group (SHG)** organises the rural poor, **mostly women**, into small groups that **pool their savings**.\n" +
        "- A typical SHG has **15 to 20 members** from one neighbourhood, who meet and save regularly; savings per member range from **Rs 25 to Rs 100 or more**.\n" +
        "- Members take **small loans from the group**, at an interest rate **lower than the moneylender's**.\n" +
        "- After **a year or two** of regular saving, the group can get a **bank loan in the group's name**, meant to create **self employment**.\n" +
        "- The **group decides** the purpose, amount, interest and repayment of each loan, and the **group is responsible** for repayment. So banks lend to SHGs **without collateral**.\n" +
        "- SHGs also give women a platform to discuss **health, nutrition and domestic violence**.\n" +
        "- **Grameen Bank of Bangladesh**, started in the **1970s** and founded by **Professor Muhammad Yunus** (Nobel Peace Prize **2006**), lends to the poor; almost all its borrowers are women.",
      formula: {
        label: "How an SHG reaches a bank loan",
        latex: "\\text{Regular group savings} \\rightarrow \\text{Small loans inside the group} \\rightarrow \\text{Bank loan to the group}",
      },
      authoredExample: {
        prompt: "What is the basic idea behind Self Help Groups for the poor? Answer in points.",
        steps: [
          "Poor women in one neighbourhood form a group and save small amounts regularly.",
          "Members borrow from the group at a lower interest rate than the moneylender's.",
          "After a year or two of regular saving, the bank lends to the group without collateral, because the group takes responsibility for repayment.",
          "Members use the loans for self employment and become financially self reliant.",
        ],
        answer: "Pooling savings and group responsibility let the poor get cheap credit without collateral",
      },
      practiceSet: [
        { prompt: "In an SHG, who takes most decisions about savings and loans?", answer: "The members of the group" },
        { prompt: "How many members does a typical SHG have?", answer: "15 to 20 members" },
        { prompt: "Who founded Grameen Bank of Bangladesh?", answer: "Professor Muhammad Yunus" },
      ],
      traps: [
        {
          title: "Saying the bank runs the SHG",
          body: "Most decisions about savings and loans are taken by the group members, not by the bank or any outside organisation.",
        },
        {
          title: "Thinking SHGs need collateral",
          body: "The point of an SHG is to overcome the lack of collateral. Banks lend because the whole group is responsible for repayment.",
        },
      ],
    },
  ],
};
