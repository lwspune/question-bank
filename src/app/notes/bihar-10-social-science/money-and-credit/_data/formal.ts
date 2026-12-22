import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_MC_FORMAL_NOTE: SubtopicNote = {
  subtopicName: "Formal Sector Credit in India",
  title: "Formal Sector Credit in India",
  oneLineDefinition:
    "Loans come from institutional (formal) sources such as banks and cooperatives, which the Reserve Bank of India supervises, and from non-institutional (informal) sources such as moneylenders.",
  whyItMatters:
    "1 question: a 2026 MCQ asked which of four lenders is a source of non-institutional finance.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxmc-institutional-sources",
      name: "Institutional and non-institutional sources",
      intuition:
        "A bank lends under rules, keeps records and is watched by the Reserve Bank. The village moneylender lends from his own money, sets his own interest and answers to no one. That is the difference between the two kinds of lender.",
      definition:
        "- **Institutional (formal) sources:** organised bodies such as **commercial banks**, **cooperative banks and societies**, **Regional Rural Banks** and **Land Development Banks**.\n" +
        "- The **Reserve Bank of India** supervises formal lenders: it checks that banks keep a minimum cash balance and that they lend to small farmers, small businesses and other small borrowers, not only to profit-making firms.\n" +
        "- **Non-institutional (informal) sources:** **moneylenders**, **traders**, **landlords**, employers, and **relatives and friends**.\n" +
        "- No organisation supervises informal lenders. They lend at whatever interest they choose and may use unfair means to get their money back.\n" +
        "- Higher interest can trap a poor borrower in a **debt trap**, where the loan grows faster than income. So cheap formal credit should reach everyone, especially the poor.",
      table: {
        columns: ["Point", "Institutional (formal)", "Non-institutional (informal)"],
        rows: [
          { cells: ["Examples", "Banks, cooperatives, Regional Rural Banks, Land Development Banks", "Moneylenders, traders, landlords, relatives"] },
          { cells: ["Supervised by", "Reserve Bank of India", "No one"] },
          { cells: ["Interest", "Lower, fixed by rules", "Usually much higher"] },
          {
            cells: ["Collateral and papers", "Usually needed", "Often not needed"],
            noteAmber: "Board 2026 asked which is a source of non-institutional finance: the moneylender.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why do many poor households still borrow from informal lenders?",
        steps: [
          "Banks are not present everywhere in rural India.",
          "Banks ask for collateral and documents, which the poor often lack.",
          "Moneylenders know the borrower personally and lend without collateral, though at high interest.",
        ],
        answer: "Lack of nearby banks and of collateral and papers.",
      },
      practiceSet: [
        { prompt: "Who supervises the formal sources of loans in India?", answer: "The Reserve Bank of India" },
        { prompt: "Why can informal lenders charge any interest they like?", answer: "No organisation supervises them, unlike banks, which the RBI supervises" },
        { prompt: "What is a debt trap?", answer: "A state where a borrower cannot repay and the debt keeps growing, often from high interest" },
      ],
      pyqExampleId: "1265a1c9-ae2f-49b7-b167-7718033e1d00",
      traps: [
        {
          title: "Calling a bank with \"rural\" in its name informal",
          body: "Regional Rural Banks, Land Development Banks and cooperative banks are all institutional. Rural does not mean informal.",
        },
        {
          title: "Informal credit is cheaper",
          body: "Informal lenders usually charge much higher interest. Formal credit is the cheaper one.",
        },
        {
          title: "Thinking the RBI lends to villagers",
          body: "The RBI supervises the banks. The loans themselves come from banks and cooperatives.",
        },
      ],
    },
  ],
};
