import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_FP_SAVINGS_NOTE: SubtopicNote = {
  subtopicName: "Income, Expenditure and Savings",
  title: "Income, Expenditure and Savings",
  oneLineDefinition:
    "Savings are the part of income left after all spending: savings = income minus expenditure, and the chapter asks you to save and invest regularly in more than one way.",
  whyItMatters:
    "One question, a one-mark item from the 2019 board paper: Sangeeta's savings after spending and donating parts of her income. The present book only recalls savings in a short Let's recall before shares, so give this page little time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssafp-savings",
      name: "Savings from income and expenditure",
      intuition:
        "The book compares money with health: we build good habits to stay physically fit, and in the same way a habit of saving and investing regularly keeps a family financially healthy.",
      definition:
        "- **Savings** \\(=\\) income \\(-\\) expenditure. Every amount spent, including a donation, is expenditure.\n" +
        "- With percentages: percent saved \\(= 100\\% -\\) percent spent, and savings \\(=\\) that percent of the income.\n" +
        "- The book's advice is **diversification**: do not keep all savings in one place. Its list of ways: life insurance, health insurance, owning a house, fixed deposits (FD) and recurring accounts in a bank, provident fund, shares, mutual funds, debentures, bonds and SIP.\n" +
        "- Board 2019 asked this once as a one-mark item; the present book does not set exercises on it.",
      formula: {
        label: "Savings",
        latex: "\\text{Savings} = \\text{Income} - \\text{Expenditure}",
      },
      authoredExample: {
        prompt: "Meena's monthly income is ₹ 32,000 and her monthly expenditure is ₹ 27,200. Find her savings and the percent of her income she saves.",
        steps: [
          "Savings \\(= 32000 - 27200 = 4800\\), that is ₹ 4800.",
          "Percent saved \\(= \\dfrac{4800}{32000} \\times 100 = 15\\%\\).",
        ],
        answer: "₹ 4800, which is 15% of her income",
      },
      selfCheckExample: {
        prompt: "Arun saves 12% of his monthly income. His savings are ₹ 4,200. What is his monthly income?",
        steps: [
          "Let the income be ₹ \\(x\\). Then \\(\\dfrac{12}{100} \\times x = 4200\\).",
          "\\(x = \\dfrac{4200 \\times 100}{12} = 35000\\).",
        ],
        answer: "₹ 35,000",
      },
      practiceSet: [
        { prompt: "A monthly income is ₹ 18,000 and the expenditure is ₹ 15,300. Find the savings.", answer: "₹ 2700" },
        { prompt: "A family's yearly income is ₹ 6,00,000 and it saves ₹ 90,000. What percent of its income does it save?", answer: "15%" },
        { prompt: "Name three ways of investing savings that the chapter lists.", answer: "Any three of: insurance, a house, FD, recurring account, provident fund, shares, mutual funds, debentures, bonds, SIP" },
      ],
      pyqExampleId: "bc234683-679d-4769-891e-502f9aedf8e9",
      traps: [
        {
          title: "Leaving out part of the spending",
          body: "A donation is money that leaves the income too. Subtract every amount spent before calling the rest savings.",
        },
        {
          title: "Finding the percent of the wrong total",
          body: "A percent saved is always a percent of the income, not of the expenditure.",
        },
      ],
    },
  ],
};
