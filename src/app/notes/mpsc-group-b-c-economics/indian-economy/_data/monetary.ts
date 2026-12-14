import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_MONETARY_NOTE: SubtopicNote = {
  subtopicName: "Monetary Policy and Credit Control",
  title: "Monetary Policy and Credit Control",
  oneLineDefinition:
    "The RBI's quantitative tools (bank rate, repo, CRR, SLR, open market operations) and qualitative ones (moral suasion, margins, directives), and what monetary policy aims at.",
  whyItMatters:
    "Sixteen questions in the bank: ten on the tools of credit control, six on the aims and working of monetary policy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiemp-tools",
      name: "Quantitative and qualitative tools",
      intuition: "Quantitative tools change how much credit there is; qualitative tools change where it goes.",
      definition:
        "- **Quantitative**: **bank rate** (बँक दर, the rediscount rate), **repo rate** (रेपो दर, the rate at which the RBI lends to banks), **CRR** (रोख राखीव प्रमाण, minimum reserves kept with the RBI), **SLR** (वैधानिक तरलता प्रमाण) and **open market operations** (खुल्या बाजारातील व्यवहार, buying and selling securities).\n" +
        "- **Qualitative**: **moral suasion**, consumer credit control, **margin requirements**, directives, discriminatory interest rates and the **Credit Authorisation Scheme** (**November 1965**).\n" +
        "- Repo and reverse repo belong to the RBI's **credit policy**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Bank rate is which type of credit control", "Quantitative"], pyqExampleId: "018caf7d-3ccd-4e49-9dc7-b268be49e033" },
          { cells: ["Quantitative methods of the RBI", "OMO, bank rate, varying reserve ratio"], pyqExampleId: "63b8ff5d-1182-415e-bf4a-14fd0d303326" },
          { cells: ["Minimum cash reserve banks keep with the RBI", "CRR"], pyqExampleId: "ff090693-0def-450a-9c7d-b7be2aedce36" },
          { cells: ["Quantitative weapons among four", "Repo rate and open market operations"], pyqExampleId: "059f7658-516d-43f6-b8ee-c106e7e3cd99" },
          { cells: ["Not a quantitative measure", "Moral suasion"], pyqExampleId: "743c048d-d2d0-4734-91ae-c891c0f0072e" },
          { cells: ["Not a qualitative method", "Open market operations"], pyqExampleId: "fd9da960-ba24-4fd6-9030-6b5a37958456" },
          { cells: ["Bank rate, CRR, SLR, OMO matched to objectives", "a-iii, b-i, c-iv, d-ii"], pyqExampleId: "bff557f3-3087-4349-abee-80dec2553f1c" },
          { cells: ["Year of the Credit Authorisation Scheme", "November 1965"], pyqExampleId: "0f94b9bc-4881-4e9c-839b-ead24659e23a" },
          { cells: ["Repo rate is the rate at which", "The RBI lends to commercial banks"], pyqExampleId: "0f31b473-9789-4029-b3bf-1337ac05c483" },
          { cells: ["Repo and reverse repo relate to", "The RBI's credit policy"], pyqExampleId: "d51c1007-bad3-420f-ac63-2d44c88cd6c3" },
        ],
      },
      pyqExampleId: "059f7658-516d-43f6-b8ee-c106e7e3cd99",
      selfCheckExample: {
        prompt: "Is moral suasion a quantitative or a qualitative tool?",
        steps: ["It changes no rate or ratio.", "It persuades banks where to lend."],
        answer: "Qualitative.",
      },
      practiceSet: [{ prompt: "What is the bank rate also called?", answer: "The rediscount rate" }],
      traps: [
        {
          title: "OMO is quantitative",
          body: "**Open market operations** change the total money supply, so they are never qualitative.",
        },
        {
          title: "CAS is selective",
          body: "The **Credit Authorisation Scheme** decided who got big loans: a qualitative tool, not a quantitative one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiemp-policy",
      name: "Aims and working of monetary policy",
      intuition: "Monetary policy is the central bank's control over the supply of money, to fund growth while keeping prices stable.",
      definition:
        "- **Monetary policy** controls the **supply of money**; the **RBI** runs it, aiming at **growth with price stability**. Bank rate is one of its instruments.\n" +
        "- A higher bank rate makes loans dearer and **discourages investment**.\n" +
        "- **Dear money** in inflation; **cheap money** in depression.\n" +
        "- The **base rate** (2010) is built from the **cost of funds**, the **cost of keeping CRR** and the **minimum return**; it does not include the repo rate.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Effect of raising the bank rate", "Investment is discouraged"], pyqExampleId: "df936fe8-3304-4ec2-8cdd-8e0164c2585c" },
          { cells: ["Monetary policy controls the", "Supply of money"], pyqExampleId: "6412942a-6225-4711-abf2-a406094ea241" },
          { cells: ["RBI implements; aims at development; bank rate an instrument", "All correct"], pyqExampleId: "c0bffe15-3630-4d76-b7f8-e442018e6276" },
          { cells: ["Factors in the 2010 base rate", "Cost of funds, cost of CRR, minimum return"], pyqExampleId: "0f556289-b9a5-4b24-bd79-26337d2aad9c" },
          { cells: ["Financing growth with reasonable price stability", "Monetary policy"], pyqExampleId: "34734e1c-1f62-493d-82dd-369221b1e3e3" },
        ],
      },
      pyqExampleId: "c0bffe15-3630-4d76-b7f8-e442018e6276",
      selfCheckExample: {
        prompt: "What does the RBI do with its rates when prices rise fast?",
        steps: ["It wants less money chasing goods.", "Costlier loans reduce borrowing."],
        answer: "It follows a dear money policy, raising its rates.",
      },
      practiceSet: [{ prompt: "Which policy aims at adequate finance for growth with price stability?", answer: "Monetary policy" }],
      traps: [
        {
          title: "Monetary is not fiscal",
          body: "**Fiscal** policy is the government's taxes and spending; **monetary** policy is the RBI's money and credit.",
        },
        {
          title: "No repo in the base rate",
          body: "The 2010 **base rate** used each bank's own costs; the repo rate was not one of its parts.",
        },
      ],
    },
  ],
};
