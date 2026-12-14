import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_BUDGETS_NOTE: SubtopicNote = {
  subtopicName: "Recent Union Budgets",
  title: "Recent Union Budgets",
  oneLineDefinition:
    "What particular Union Budgets said, from 2013-14 to 2024-25: the biggest source of receipts, the Saptarishi priorities of 2023-24, 'Shree Anna', and what budget documents show.",
  whyItMatters:
    "Ten questions in the bank, each tied to one year's Union Budget, so the year in the stem matters.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiebs-budgets",
      name: "Budget by budget",
      intuition: "Fix each budget by its year and its one headline.",
      definition:
        "- **2013-14**: no change in personal income tax slabs or rates; the fiscal deficit was put at **4.8 per cent** of GDP.\n" +
        "- **2021-22**: the largest receipt was **borrowing and other liabilities**; **₹2,217 crore** for air pollution in **42** million-plus cities.\n" +
        "- **2023-24**: the seven **Saptarishi** priorities (inclusive development, reaching the last mile, infrastructure and investment, unleashing potential, green growth, youth power, financial sector); millets named **'Shree Anna'**; **₹23,000 crore** for Kisan Credit Cards.\n" +
        "- **2024-25**: **education** got more than health, and far more than energy. Budget documents show total receipts and expenditure and the fiscal, primary and effective revenue deficits.\n" +
        "- **Gender budgeting** makes provision for a more gender-equal society.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["What the 2013-14 Budget did to income tax", "Changed neither slabs nor rates"], pyqExampleId: "47b6cc68-431a-4cd8-9ff0-347bbacb221c" },
          { cells: ["Biggest source of receipts, Budget 2021-22", "Borrowing and other liabilities"], pyqExampleId: "df4da137-1501-4da3-b089-5240e2551de4" },
          { cells: ["Cities in the ₹2,217 crore air pollution plan, 2021-22", "42"], pyqExampleId: "15a705aa-7c58-4b2b-b9a1-668551a1616f" },
          { cells: ["Priorities of Budget 2023-24 among four", "All four"], pyqExampleId: "66bd7622-46a8-438d-8e34-1cebf22bd77f" },
          { cells: ["What budget documents show", "Receipts and expenditure, fiscal, primary, effective revenue deficit"], pyqExampleId: "584c7c67-5021-46f6-a4ad-f0b5dbd31e98" },
          { cells: ["Budget 2024-25: energy above education; health below education", "Only the second"], pyqExampleId: "823690ae-4a41-473a-8002-d68c68949e4a" },
          { cells: ["Budget 2023-24: 'Shree Anna'; ₹23,000 crore KCC; ₹1,000 crore livestock", "First two"], pyqExampleId: "a2b89f82-181d-4900-82f2-90baf818e1ff" },
          { cells: ["Not one of the 'Saptarishi' priorities", "Trade development"], pyqExampleId: "1f734beb-aa5c-49a2-b255-adad28d2eff0" },
          { cells: ["Gender budgeting means", "Provision for a more gender-equal society"], pyqExampleId: "c664e9b5-ad90-49ca-953d-065ef8fbfe77" },
        ],
      },
      pyqExampleId: "1f734beb-aa5c-49a2-b255-adad28d2eff0",
      selfCheckExample: {
        prompt: "What name did the 2023-24 Budget give to millets?",
        steps: ["It was the International Year of Millets.", "The name means a revered grain."],
        answer: "Shree Anna.",
      },
      practiceSet: [{ prompt: "What was the largest receipt in the Union Budget 2021-22?", answer: "Borrowing and other liabilities" }],
      traps: [
        {
          title: "Borrowing beat taxes",
          body: "In **2021-22** borrowing, not GST or income tax, was the biggest single receipt.",
        },
        {
          title: "No trade priority",
          body: "**Trade development** was never one of the seven Saptarishi priorities.",
        },
      ],
    },
  ],
};
