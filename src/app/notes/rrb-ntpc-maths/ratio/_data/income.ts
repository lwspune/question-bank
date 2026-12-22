import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RA_INCOME_NOTE: SubtopicNote = {
  subtopicName: "Ratios in Income, Savings and Ages",
  title: "Ratios in Income, Savings and Ages",
  oneLineDefinition:
    "Income is expenditure plus savings, and the gap between two ages never changes, so each question gives one equation in the ratio unit.",
  whyItMatters:
    "Nine questions in the bank, four EASY and five MODERATE, the hardest page of the chapter by share. Five give an income ratio, an expenditure ratio and equal or known savings; two ask a year's savings when one month's saving is spent; two are ages. The equal-savings rows have a one-line short cut worth learning.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrain-savings",
      name: "Income, expenditure and savings",
      intuition:
        "Whatever a person earns is either spent or saved. So if two people save the same amount, the gap between their incomes must be exactly the gap between their spending: the savings cancel when you subtract.",
      definition:
        "- **Income = Expenditure + Savings**, for each person.\n" +
        "- **Equal savings S**: incomes \\(ak, bk\\) and expenditures in the ratio \\(c : d\\) give \\(\\frac{ak - S}{bk - S} = \\frac{c}{d}\\). Cross-multiply and solve for k.\n" +
        "- **Fast route for equal savings**: write the expenditures as \\(cm, dm\\). The income gap equals the spending gap, \\((b - a)k = (d - c)m\\). When those differences are equal, \\(k = m\\) and each saving is \\((a - c)k\\).\n" +
        "- **Different savings** \\(S_1, S_2\\): \\(ak - cm = S_1\\) and \\(bk - dm = S_2\\). Scale the equations so m has the same coefficient, then subtract.\n" +
        "- **A year's savings**: monthly saving = income minus every monthly cost. If one month's saving is spent, the year holds only 11 months of saving.",
      formula: {
        label: "Savings",
        latex: "\\text{Income} = \\text{Expenditure} + \\text{Savings} \\qquad \\frac{ak - S}{bk - S} = \\frac{c}{d}",
      },
      authoredExample: {
        prompt: "The incomes of two people are in the ratio 5 : 7, and each saves ₹4,000. Their expenditures are in the ratio 3 : 5. Find the income of the first.",
        steps: [
          "Full method: \\(\\frac{5k - 4000}{7k - 4000} = \\frac{3}{5}\\), so \\(25k - 20000 = 21k - 12000\\), \\(4k = 8000\\) and \\(k = 2000\\).",
          "Income of the first \\(= 5 \\times 2000 = 10000\\) rupees.",
          "Fast route: the income gap is 2 parts and the spending gap is 2 parts, so the two units are equal. Saving \\(= 5 - 3 = 2\\) parts \\(= 4000\\), so one part is 2000 and the income is 10000.",
          "Check: expenditures are 6000 and 10000, in the ratio 3 : 5.",
        ],
        answer: "₹10,000",
      },
      selfCheckExample: {
        prompt: "The incomes of A and B are in the ratio 3 : 4 and their expenditures in the ratio 2 : 3. A saves ₹5,000 and B saves ₹6,000. Find A's income.",
        steps: [
          "\\(3k - 2m = 5000\\) and \\(4k - 3m = 6000\\).",
          "Times 3 and times 2: \\(9k - 6m = 15000\\) and \\(8k - 6m = 12000\\). Subtracting, \\(k = 3000\\).",
          "A's income \\(= 3 \\times 3000 = 9000\\) rupees. Check: \\(m = 2000\\), A spends 4000 and saves 5000; B earns 12000, spends 6000 and saves 6000.",
        ],
        answer: "₹9,000",
      },
      practiceSet: [
        {
          prompt: "A person saves ₹11,500 a month and spends one whole month's saving on a trip. How much does the person save in that year?",
          answer: "₹1,26,500",
        },
        {
          prompt: "The incomes of two friends are in the ratio 7 : 9 and their expenditures in the ratio 5 : 7. Each saves ₹2,000. Find the income of the first.",
          answer: "₹7,000",
        },
        { prompt: "A person's income and expenditure are in the ratio 5 : 3, and the savings are ₹6,000. What is the income?", answer: "₹15,000" },
        {
          prompt: "The incomes of A and B are in the ratio 2 : 3 and their expenditures in the ratio 1 : 2. Each saves ₹10,000. Find A's income.",
          answer: "₹20,000",
        },
      ],
      pyqExampleId: "23bc023f-98e4-45f7-8141-2cc82bcf095f",
      traps: [
        {
          title: "Using the short cut when the savings differ",
          body:
            "Income gap equals spending gap only when both save the same amount. If one saves ₹5,000 and the other ₹6,000, write the two equations and eliminate instead.",
        },
        {
          title: "Counting 12 months of saving",
          body:
            "If one month's saving is spent on a celebration, the year's savings are 11 times the monthly saving. Multiplying by 12 and forgetting to take one month away gives the wrong option every time.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrain-ages",
      name: "Ages in a ratio",
      intuition:
        "Every year both people grow one year older, so the number of years between them never changes. That fixed gap is the anchor: it lets you match the parts of the present ratio with the parts of the future one.",
      definition:
        "- Write the present ages as \\(ak\\) and \\(bk\\). After n years they are \\(ak + n\\) and \\(bk + n\\); n years ago, \\(ak - n\\) and \\(bk - n\\).\n" +
        "- Set the new ratio: \\(\\frac{ak + n}{bk + n} = \\frac{c}{d}\\), cross-multiply and solve for k.\n" +
        "- **Fast route**: the age gap is fixed, so scale both ratios to the same gap. Present 4 : 7 (gap 3) and later 3 : 5 (gap 2) become 8 : 14 and 9 : 15 (gap 6). The first age moved by 1 part, which is the n years.\n" +
        "- An age can be a fraction. 7.5 years is a fair answer, so do not reject such an option.",
      formula: {
        label: "Ages after n years",
        latex: "\\frac{ak + n}{bk + n} = \\frac{c}{d}",
      },
      authoredExample: {
        prompt: "The ages of two brothers are in the ratio 4 : 7. After 5 years the ratio will be 3 : 5. Find their present ages.",
        steps: [
          "Full method: \\(\\frac{4k + 5}{7k + 5} = \\frac{3}{5}\\), so \\(20k + 25 = 21k + 15\\) and \\(k = 10\\).",
          "The ages are 40 and 70 years.",
          "Fast route: 4 : 7 is 8 : 14 and 3 : 5 is 9 : 15, both with a gap of 6 parts. The ages moved by 1 part, so 1 part is 5 years: 8 parts is 40 and 14 parts is 70.",
          "Check: after 5 years, 45 : 75 = 3 : 5.",
        ],
        answer: "40 and 70 years",
      },
      selfCheckExample: {
        prompt: "The present ages of two cousins are in the ratio 3 : 5. Four years ago the ratio was 1 : 2. Find their present ages.",
        steps: [
          "\\(\\frac{3k - 4}{5k - 4} = \\frac{1}{2}\\), so \\(6k - 8 = 5k - 4\\) and \\(k = 4\\).",
          "The ages are 12 and 20. Check: four years ago they were 8 and 16, in the ratio 1 : 2.",
        ],
        answer: "12 and 20 years",
      },
      practiceSet: [
        { prompt: "Two ages are in the ratio 5 : 6 and differ by 4 years. What is the elder's age?", answer: "24 years" },
        {
          prompt: "Two ages are in the ratio 1 : 3 now, and after 10 years the ratio will be 1 : 2. What is the younger age now?",
          answer: "10 years",
        },
        { prompt: "Two people's ages differ by 9 years today. What is the difference after 12 years?", answer: "9 years" },
        { prompt: "Two ages are in the ratio 2 : 5 and add up to 49 years. What is the younger age?", answer: "14 years" },
      ],
      pyqExampleId: "6125cf44-8db0-4c7c-bff3-a75ce9faeb48",
      traps: [
        {
          title: "Adding the years to the ratio terms",
          body:
            "If the ages are 2 : 3 now, after 4 years they are \\(2k + 4\\) and \\(3k + 4\\), not 6 : 7. The years are added to the real ages, never to the parts.",
        },
        {
          title: "Expecting the ratio gap to stay the same",
          body:
            "The gap in YEARS is fixed; the gap in ratio parts is not. 3 : 5 has a gap of 2 parts and 1 : 2 a gap of 1 part, so scale one of them before matching parts.",
        },
      ],
    },
  ],
};
