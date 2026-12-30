import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MC_TERMS_NOTE: SubtopicNote = {
  subtopicName: "Terms of Credit",
  title: "Terms of Credit: What a Loan Asks of You",
  oneLineDefinition:
    "The terms of credit are the interest rate, the collateral, the documents and the way of repaying, and they differ from borrower to borrower.",
  whyItMatters:
    "31 questions, fifteen of them from board papers, in every year from 2022 to 2026. The board asks you to explain the terms, to say what collateral is and why lenders want it, to read a house loan or a farmer's loan as a source, and in 2024 to answer sub-parts on a village cooperative.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxmc-four-terms",
      name: "The four terms, read from a loan",
      intuition:
        "Every loan comes with conditions. To answer a case, find each condition in the passage and name it.",
      definition:
        "- **Interest rate:** paid along with the **principal** (the sum borrowed). It is the cost of the credit.\n" +
        "- **Collateral:** an asset kept as security.\n" +
        "- **Documentation:** papers such as proof of employment and income.\n" +
        "- **Mode of repayment:** how and when the loan is returned.\n" +
        "- Together these four make the **terms of credit**. A borrower wants low interest, easy repayment, and less collateral and paperwork.\n" +
        "- The book's house loan: **Megha** borrows 5 lakh rupees from a bank at 12 per cent a year, repaid monthly over 10 years, against her salary papers, with the new house's papers as collateral.",
      table: {
        columns: ["Term", "In a house loan", "What a borrower looks for"],
        rows: [
          {
            cells: ["Interest rate", "A yearly rate on the sum borrowed", "Low"],
            noteAmber: "The board asked for the terms of credit in 2022, 2023 and 2026. Name each term and add one line on it.",
            pyqExampleId: "af88723c-e539-455e-9037-d7e11b0b5fb7",
          },
          { cells: ["Collateral", "Papers of the new house, kept by the bank", "Little or none"] },
          { cells: ["Documentation", "Employment records and salary proof", "Few papers"] },
          { cells: ["Mode of repayment", "Monthly instalments over many years", "Easy, suited to the income"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the principal of a loan?", answer: "The sum originally borrowed" },
        { prompt: "A lender asks for a salary slip before lending. Which term is this?", answer: "Documentation requirement" },
        { prompt: "A borrower returns a loan in 24 monthly parts. Which term is this?", answer: "Mode of repayment" },
      ],
      selfCheckExample: {
        "prompt": "Lender P charges 9 per cent a year, asks for land papers and wants repayment after harvest. Lender Q charges 4 per cent a month with no papers. Which term makes Q much costlier?",
        "steps": [
          "P: 9 per cent for a year.",
          "Q: 12 months at 4 per cent is 48 per cent a year.",
          "So the interest rate is the term that differs most."
        ],
        "answer": "The interest rate: about 48 per cent a year against 9 per cent"
      },
      pyqExampleId: "af88723c-e539-455e-9037-d7e11b0b5fb7",
      traps: [
        {
          title: "Listing the loan amount as a term",
          body: "The amount is the principal. The four terms are interest rate, collateral, documents and mode of repayment.",
        },
        {
          title: "Calling interest the collateral",
          body: "Interest is what the loan **costs**. Collateral is the asset that **secures** it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmc-collateral",
      name: "Collateral and why the poor are refused",
      intuition:
        "The lender wants something to fall back on. A person with nothing to offer is the one most likely to be turned away.",
      definition:
        "- **Collateral:** an asset the borrower **owns** (land, building, vehicle, livestock, bank deposits) used as a guarantee until the loan is repaid.\n" +
        "- If the borrower does not repay, the lender has the **right to sell** it.\n" +
        "- Banks may refuse a borrower for: **no collateral**, **no proper documents**, or a **high risk** that the loan will not be returned.\n" +
        "- Banks are also **not present everywhere** in rural India.\n" +
        "- So many poor people turn to informal lenders, who lend without collateral but charge very high interest.",
      authoredExample: {
        "prompt": "Three people ask a bank for a loan: one owns farmland with clear papers, one has a salary slip and a fixed deposit, and one has daily wage work and no property. Who is most likely to be refused, and why?",
        "steps": [
          "The farmer can offer land as collateral and can show papers.",
          "The salaried person can offer a bank deposit as collateral and can prove income.",
          "The daily wage worker has nothing to pledge and no proof of a regular income.",
          "The bank therefore sees a high risk of not getting its money back."
        ],
        "answer": "The daily wage worker: no collateral, no documents and an uncertain income"
      },
      selfCheckExample: {
        prompt: "Name the asset used as collateral if a farmer pledges two cows for a loan, and say what happens if he does not repay.",
        steps: [
          "The cows are livestock that he owns, so they are the collateral.",
          "If he fails to repay, the lender has the right to sell them to recover the money.",
        ],
        answer: "The livestock is the collateral; the lender may sell it",
      },
      practiceSet: [
        { prompt: "Give three examples of collateral.", answer: "Any three: land, building, vehicle, livestock, bank deposits" },
        { prompt: "When is the collateral returned?", answer: "When the loan has been repaid in full" },
        { prompt: "Which kind of lender often lends without collateral?", answer: "An informal lender such as a moneylender" },
      ],
      pyqExampleId: "194be29d-eda0-4d96-ac2f-5387016df229",
      traps: [
        {
          title: "Collateral defined without ownership",
          body: "Say that it is an asset the **borrower owns** and pledges until repayment. A promise to pay is not collateral.",
        },
        {
          title: "Saying the poor are refused only for being poor",
          body: "Give the reasons: no asset to pledge, no proper papers, uncertain income.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxmc-sonpur",
      name: "Sonpur: the same village, different terms",
      intuition:
        "In one village the person with more land borrows cheaply, and the person with none pays the most.",
      definition:
        "- **Shyamal**, a small farmer with 1.5 acres, borrows from an **agricultural trader** at **3 per cent a month** (earlier from the moneylender at 5 per cent a month). He must **sell his crop to the trader**.\n" +
        "- **Arun**, with 7 acres, gets a **bank** loan at **8.5 per cent a year**, payable any time within three years, and a fresh loan against his **cold storage receipt**.\n" +
        "- **Rama**, a landless labourer, borrows from her **landowner** at **5 per cent a month** and repays by working for him. Her debt stands at 5,000 rupees and keeps rising.\n" +
        "- A monthly rate of 5 per cent is **60 per cent a year**.",
      table: {
        columns: ["Borrower", "Lender", "Rate", "Catch or benefit"],
        rows: [
          { cells: ["Shyamal", "Agricultural trader", "3 per cent a month", "Must sell crop to the trader at low harvest prices"] },
          {
            cells: ["Arun", "Bank", "8.5 per cent a year", "Cheap, and can wait to sell at a better price"],
            noteAmber: "Board 2025 asked, from Arun's passage, how his loan helps him. Give two points: low interest and flexible repayment.",
            pyqExampleId: "d53f1c33-a272-4221-949c-6b0078a64c14",
          },
          { cells: ["Rama", "Landowner employer", "5 per cent a month", "Pays by working; debt keeps growing"] },
        ],
      },
      practiceSet: [
        { prompt: "What is a rate of 3 per cent a month in yearly terms (simple)?", answer: "36 per cent a year" },
        { prompt: "What does Shyamal have to promise the trader?", answer: "To sell the crop to him" },
        { prompt: "Which borrower in Sonpur has only one source of credit?", answer: "Rama, the landless labourer, who borrows from her employer" },
      ],
      selfCheckExample: {
        prompt: "Why are the trader's terms bad for Shyamal beyond the interest rate?",
        steps: [
          "He has to sell his crop to the trader.",
          "Prices are low just after harvest.",
          "The trader sells later at a higher price and keeps that gain.",
        ],
        answer: "He loses the chance to get a better price for his crop",
      },
      pyqExampleId: "d53f1c33-a272-4221-949c-6b0078a64c14",
      traps: [
        {
          title: "Comparing a monthly rate with a yearly rate",
          body: "Change both to the same period first. 3 per cent a month is far above 8.5 per cent a year.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxmc-cooperative",
      name: "Cooperative credit in the village",
      intuition:
        "Members put their money together, borrow more from a bank on its strength, and lend it to one another.",
      definition:
        "- **Cooperatives** (of farmers, weavers, industrial workers and others) are the other major source of **cheap credit** in rural areas.\n" +
        "- **Krishak Cooperative**, near Sonpur, has **2,300 farmer members**.\n" +
        "- It accepts members' **deposits**, uses them as **collateral** for a large **bank loan**, and lends to members. When loans come back, it lends again.\n" +
        "- Loans are for **farm implements, cultivation, trade, fishery, house building** and other expenses.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["1. Pool", "Members deposit money with the cooperative"] },
          { cells: ["2. Borrow", "The deposits serve as collateral for a bank loan"] },
          {
            cells: ["3. Lend", "Members get loans for farm and other needs"],
            noteAmber: "Board 2024 asked why such cooperatives are desirable in rural areas: cheap credit and less dependence on moneylenders.",
            pyqExampleId: "aefcd72d-28cf-4f9e-8b0b-fea2708a54b5",
          },
          { cells: ["4. Repeat", "Repaid money is lent out once more"] },
        ],
      },
      practiceSet: [
        { prompt: "Name three kinds of cooperatives.", answer: "Farmers, weavers and industrial workers cooperatives" },
        { prompt: "What does a cooperative offer the bank as security?", answer: "The deposits of its members" },
        { prompt: "Name two purposes for which Krishak Cooperative lends.", answer: "Any two: farm implements, cultivation, trade, fishery, house building" },
      ],
      selfCheckExample: {
        prompt: "How can a small fund of members become a larger pool for loans?",
        steps: [
          "Members deposit their savings with the cooperative.",
          "With these deposits as collateral, the cooperative borrows a large sum from a bank.",
          "It lends this to members and lends again after repayment.",
        ],
        answer: "Through a bank loan taken against members' deposits, rotated among members",
      },
      pyqExampleId: "aefcd72d-28cf-4f9e-8b0b-fea2708a54b5",
      traps: [
        {
          title: "Putting cooperatives with moneylenders",
          body: "Cooperatives are a **formal** source of credit, like banks.",
        },
      ],
    },
  ],
};
