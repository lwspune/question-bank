import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_PF_BUDGET_NOTE: SubtopicNote = {
  subtopicName: "Budget",
  title: "The Budget and Its Kinds",
  oneLineDefinition:
    "A budget is the government's yearly statement of expected income and expenditure; it is balanced, surplus or deficit depending on which side is larger.",
  whyItMatters:
    "One question, from 2023: the meaning of a deficit budget (1 mark). Learn all three kinds, since the paper can swap in surplus or balanced.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxpf-budget-kinds",
      name: "Balanced, surplus and deficit budgets",
      intuition:
        "Write the year's expected income on one side and expected spending on the other. If they match, the budget is balanced. If income is bigger, there is a surplus. If spending is bigger, there is a deficit, and the gap must be borrowed.",
      definition:
        "- A **budget** is a statement of the **estimated income and expenditure** of the government for a **financial year** (1 April to 31 March).\n" +
        "- The Union budget is presented in Parliament by the **Finance Minister**.\n" +
        "- **Balanced budget:** income **equals** expenditure.\n" +
        "- **Surplus budget:** income is **more** than expenditure.\n" +
        "- **Deficit budget:** expenditure is **more** than income. Most governments today present deficit budgets and borrow to fill the gap.",
      formula: {
        label: "Deficit",
        latex: "\\text{Deficit} = \\text{Expenditure} - \\text{Income}",
      },
      authoredExample: {
        prompt: "A state expects an income of ₹640 crore and plans to spend ₹700 crore in a year. Name the kind of budget and find the gap.",
        steps: [
          "Expenditure (₹700 crore) is more than income (₹640 crore).",
          "So it is a deficit budget.",
          "Deficit = 700 minus 640 = ₹60 crore.",
        ],
        answer: "A deficit budget, with a deficit of ₹60 crore",
      },
      selfCheckExample: {
        prompt: "A town council expects ₹45 lakh income and plans ₹38 lakh spending. What kind of budget is this?",
        steps: [
          "Income (₹45 lakh) is more than expenditure (₹38 lakh).",
          "The difference is 45 minus 38 = ₹7 lakh, a surplus.",
        ],
        answer: "A surplus budget, with ₹7 lakh to spare",
      },
      practiceSet: [
        { prompt: "What is a balanced budget?", answer: "A budget in which income equals expenditure" },
        { prompt: "What is a surplus budget?", answer: "A budget in which income is more than expenditure" },
        { prompt: "Who presents the Union budget in Parliament?", answer: "The Finance Minister" },
        { prompt: "Income ₹90 crore, expenditure ₹90 crore. Name the budget.", answer: "A balanced budget" },
      ],
      pyqExampleId: "0f14e6d0-cd79-4445-9fde-125bf4166901",
      traps: [
        {
          title: "Reversing surplus and deficit",
          body: "Deficit means spending is more than income. Surplus means income is more than spending. Check which side is bigger before naming it.",
        },
        {
          title: "Calling a deficit budget a loss",
          body: "A deficit is a planned gap, met by borrowing. Write the definition in terms of income and expenditure, not profit and loss.",
        },
      ],
    },
  ],
};
