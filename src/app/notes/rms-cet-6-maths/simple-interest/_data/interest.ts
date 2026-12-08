import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_IT_INTEREST_NOTE: SubtopicNote = {
  subtopicName: "Interest, Rate and Time",
  title: "Interest, Rate and Time",
  oneLineDefinition:
    "Simple interest is the extra money paid for borrowing a sum, worked out on the same sum every year: principal times rate times time, divided by 100.",
  whyItMatters:
    "All five questions of the chapter are on this page. Two find the interest (Rs 500 at 5% for 2 years, and Rs 3600 at 18% for 3 years 3 months) and three turn the formula round to find a rate or a time, including one where a sum grows to 8/7 of itself.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6itin-formula",
      name: "The simple interest formula",
      intuition:
        "If you borrow Rs 100 at 5% a year, you pay Rs 5 extra for each year you keep it. For Rs 500 that is 5 times as much, Rs 25 a year, and for 2 years Rs 50. The formula just does this multiplying in one line.",
      definition:
        "- **Principal (P)**: the money borrowed or deposited.\n" +
        "- **Rate (R)**: the percent of the principal paid as interest each year (per annum, p.a.).\n" +
        "- **Time (T)**: in **years**. Change months to years first: 3 months = 1/4 year, 6 months = 1/2 year.\n" +
        "- **Simple interest SI = P × R × T ÷ 100.**\n" +
        "- **Amount = Principal + Interest**: the total paid back at the end.",
      formula: {
        label: "Simple interest and amount",
        latex: "SI = \\frac{P \\times R \\times T}{100} \\qquad A = P + SI",
        symbols: [
          { symbol: "P", meaning: "principal, the sum borrowed (rupees)" },
          { symbol: "R", meaning: "rate of interest, percent per year" },
          { symbol: "T", meaning: "time, in years" },
          { symbol: "A", meaning: "amount, the total paid back" },
        ],
      },
      authoredExample: {
        prompt: "Find the simple interest on Rs 2400 at 10% per annum for 1 year 6 months.",
        steps: [
          "Time: 1 year 6 months = \\(1\\frac{1}{2}\\) years = 1.5 years.",
          "\\(SI = \\frac{2400 \\times 10 \\times 1.5}{100} = 24 \\times 15 = 360\\).",
        ],
        answer: "Rs 360",
      },
      selfCheckExample: {
        prompt: "Find the simple interest on Rs 1000 at 4% per annum for 3 years.",
        steps: ["\\(\\frac{1000 \\times 4 \\times 3}{100} = 120\\)."],
        answer: "Rs 120",
      },
      practiceSet: [
        { prompt: "Find the simple interest on Rs 800 at 6% per annum for 2 years.", answer: "Rs 96" },
        { prompt: "Find the amount to be paid back on Rs 1500 borrowed at 8% per annum for 2 years.", answer: "Interest Rs 240, amount Rs 1740" },
        { prompt: "Find the simple interest on Rs 1200 at 12% per annum for 9 months.", answer: "9 months is 3/4 year, so Rs 108" },
        { prompt: "How much interest does Rs 100 earn in one year at 7% per annum?", answer: "Rs 7" },
      ],
      pyqExampleId: "176ae7ca-63c1-486c-972f-e0f6ce1aac54",
      traps: [
        {
          title: "Putting months straight into the formula",
          body: "Time must be in years. 3 years 3 months is 3.25 years, not 3.3 and not 33.",
        },
        {
          title: "Giving the amount when the interest is asked",
          body: "Interest is only the extra money. The amount is principal plus interest. Read which one the question wants.",
        },
        {
          title: "Forgetting to divide by 100",
          body: "The rate is a percent, so the product P × R × T is divided by 100. Rs 500 at 5% for 2 years gives Rs 50, not Rs 5000.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6itin-unknown",
      name: "Finding the rate or the time",
      intuition:
        "The formula links four things. If you know any three, you can find the fourth by turning the formula round, just as 3 × 4 = 12 tells you that 12 ÷ 4 = 3.",
      definition:
        "- **Rate R = SI × 100 ÷ (P × T).**\n" +
        "- **Time T = SI × 100 ÷ (P × R).**\n" +
        "- **Principal P = SI × 100 ÷ (R × T).**\n" +
        "- If a sum **becomes k times itself**, the interest is the amount minus the principal: a sum that becomes 8/7 of itself has earned 1/7 of itself. Take P = 1 (or 100) and use the fraction as the interest.\n" +
        "- When two loans give the **same interest**, find the interest on the first, then use it as SI for the second.",
      formula: {
        label: "Rate and time",
        latex: "R = \\frac{SI \\times 100}{P \\times T} \\qquad T = \\frac{SI \\times 100}{P \\times R}",
        symbols: [
          { symbol: "SI", meaning: "simple interest (rupees)" },
          { symbol: "P", meaning: "principal (rupees)" },
          { symbol: "R", meaning: "rate, percent per year" },
          { symbol: "T", meaning: "time, in years" },
        ],
      },
      authoredExample: {
        prompt: "At what rate per annum will Rs 4000 earn Rs 600 as simple interest in 5 years?",
        steps: [
          "\\(R = \\frac{600 \\times 100}{4000 \\times 5} = \\frac{60000}{20000} = 3\\).",
          "Check: \\(\\frac{4000 \\times 3 \\times 5}{100} = 600\\).",
        ],
        answer: "3% per annum",
      },
      selfCheckExample: {
        prompt: "In how many years will Rs 500 earn Rs 100 at 10% per annum?",
        steps: ["\\(T = \\frac{100 \\times 100}{500 \\times 10} = 2\\)."],
        answer: "2 years",
      },
      practiceSet: [
        { prompt: "Rs 2000 earns Rs 480 in 4 years. Find the rate of interest per annum.", answer: "6%" },
        { prompt: "In how many years will Rs 1500 earn Rs 450 at 5% per annum?", answer: "6 years" },
        { prompt: "A sum doubles itself in 10 years at simple interest. Find the rate.", answer: "Interest equals the sum in 10 years, so 10% per annum" },
        { prompt: "What principal earns Rs 90 in 3 years at 6% per annum?", answer: "Rs 500" },
      ],
      pyqExampleId: "414ccc34-a372-4c59-962c-0ef7660cacf8",
      traps: [
        {
          title: "Using the amount as the interest",
          body: "When a sum becomes 8/7 of itself, the interest is only the increase, 1/7 of the sum. Use 1/7, not 8/7, in the formula.",
        },
        {
          title: "Leaving out the 100",
          body: "R = SI × 100 ÷ (P × T). Without the 100 the rate comes out as a tiny decimal such as 0.05 instead of 5%.",
        },
        {
          title: "Comparing rates without finding the interest first",
          body: "When two loans give the same interest, find that interest from the loan with every part known, then find the missing part of the other.",
        },
      ],
    },
  ],
};
