import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_IT_INTEREST_NOTE: SubtopicNote = {
  subtopicName: "Interest and Amount",
  title: "Interest and Amount",
  oneLineDefinition:
    "Simple interest is principal × rate × time ÷ 100 with the time in years, and the amount paid back is the principal plus that interest.",
  whyItMatters:
    "All ten questions of the chapter are on this page. Two find the interest (one of them compares three loans), four find the amount paid back or what is still owed, and four work back from the interest to the sum (two questions) or the time (two).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6itin-interest",
      name: "Finding the simple interest",
      intuition:
        "Interest is the extra money paid for using someone else's money. At 6% a year, every ₹ 100 earns ₹ 6 each year. So ₹ 300 earns 3 times that, ₹ 18 a year, and in 2 years ₹ 36. The formula does this in one line.",
      definition:
        "- **Principal (P)**: the money borrowed, lent or invested.\n" +
        "- **Rate (R)**: the percent of the principal paid as interest **each year** (per annum, written p.a.).\n" +
        "- **Time (T)**: always in **years**. 3 months = \\(\\frac{1}{4}\\) year, 6 months = \\(\\frac{1}{2}\\) year, 9 months = \\(\\frac{3}{4}\\) year.\n" +
        "- **Simple interest = P × R × T ÷ 100.**\n" +
        "- To compare loans, work out **each** interest. A bigger principal does not always mean more interest.",
      formula: {
        label: "Simple interest",
        latex: "SI = \\frac{P \\times R \\times T}{100}",
        symbols: [
          { symbol: "P", meaning: "principal, the sum borrowed (rupees)" },
          { symbol: "R", meaning: "rate of interest, percent per year" },
          { symbol: "T", meaning: "time, in years" },
        ],
      },
      authoredExample: {
        prompt: "Find the simple interest on ₹ 6,000 at 7% per annum for 2 years 6 months.",
        steps: [
          "Time: 2 years 6 months = \\(2\\frac{1}{2}\\) years = 2.5 years.",
          "\\(SI = \\frac{6000 \\times 7 \\times 2.5}{100} = 60 \\times 7 \\times 2.5 = 1050\\).",
        ],
        answer: "₹ 1,050",
      },
      selfCheckExample: {
        prompt: "Find the simple interest on ₹ 2,000 at 6% per annum for 4 years.",
        steps: ["\\(\\frac{2000 \\times 6 \\times 4}{100} = 20 \\times 24\\)."],
        answer: "₹ 480",
      },
      practiceSet: [
        { prompt: "Find the simple interest on ₹ 1,200 at 5% per annum for 3 years.", answer: "₹ 180" },
        { prompt: "Find the simple interest on ₹ 4,800 at 9% per annum for 6 months.", answer: "6 months is ½ year, so ₹ 216" },
        { prompt: "Ravi borrows ₹ 3,000 at 5% per annum for 2 years and Mohan borrows ₹ 2,000 at 5% per annum for 3 years. Who pays more simple interest?", answer: "Neither: both pay ₹ 300" },
        { prompt: "How much simple interest does ₹ 500 earn in one year at 6% per annum?", answer: "₹ 30" },
      ],
      pyqExampleId: "662df885-c8a8-47d1-8b90-1de579994b53",
      traps: [
        {
          title: "Putting months straight into the formula",
          body: "Time must be in years. 1 year 9 months is 1.75 years, not 1.9 and not 19.",
        },
        {
          title: "Forgetting to divide by 100",
          body: "The rate is a percent, so P × R × T is divided by 100. ₹ 1,000 at 5% for 2 years earns ₹ 100, not ₹ 10,000.",
        },
        {
          title: "Judging a loan by its principal alone",
          body: "₹ 2,000 at 5% for 3 years earns the same ₹ 300 as ₹ 3,000 at 5% for 2 years. Work out every interest before you compare.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6itin-amount",
      name: "The amount paid back",
      intuition:
        "When you return borrowed money, you give back what you took plus the interest. That total is called the amount. If part has already been paid, what is left is the amount minus what was paid.",
      definition:
        "- **Amount = Principal + Interest**: the total paid back at the end.\n" +
        "- First find the interest with \\(SI = \\frac{P \\times R \\times T}{100}\\), then add the principal.\n" +
        "- **Still to pay = Amount − money already paid back.**\n" +
        "- When the time has months, change it to years first (3 years 9 months = 3.75 years).",
      formula: {
        label: "Amount",
        latex: "A = P + SI",
        symbols: [
          { symbol: "A", meaning: "amount, the total paid back" },
          { symbol: "P", meaning: "principal, the sum borrowed" },
          { symbol: "SI", meaning: "the simple interest" },
        ],
      },
      authoredExample: {
        prompt: "Meena borrows ₹ 12,000 at 7.5% per annum simple interest for 2 years 3 months. What amount does she pay back?",
        steps: [
          "Time: 2 years 3 months = \\(2\\frac{1}{4}\\) years = 2.25 years.",
          "\\(SI = \\frac{12000 \\times 7.5 \\times 2.25}{100} = 120 \\times 16.875 = 2025\\).",
          "Amount \\(= 12000 + 2025 = 14025\\).",
        ],
        answer: "₹ 14,025",
      },
      selfCheckExample: {
        prompt: "Find the amount on ₹ 8,000 at 5% per annum simple interest for 2 years.",
        steps: ["Interest \\(= \\frac{8000 \\times 5 \\times 2}{100} = 800\\); add the principal."],
        answer: "₹ 8,800",
      },
      practiceSet: [
        { prompt: "Find the amount to be paid back on ₹ 15,000 borrowed at 4% per annum simple interest for 5 years.", answer: "Interest ₹ 3,000, amount ₹ 18,000" },
        { prompt: "Asha borrowed ₹ 10,000 at 6% per annum simple interest for 2 years. At the end she paid back ₹ 11,000. How much does she still owe?", answer: "Amount ₹ 11,200, so ₹ 200" },
        { prompt: "Find the amount on ₹ 4,000 at 10% per annum simple interest for 1 year 9 months.", answer: "Interest ₹ 700, amount ₹ 4,700" },
        { prompt: "Find the amount on ₹ 20,000 at 3% per annum simple interest for 3 years.", answer: "Interest ₹ 1,800, amount ₹ 21,800" },
      ],
      pyqExampleId: "7adf634b-217c-46fd-a9a2-eba10d2435ed",
      traps: [
        {
          title: "Giving the interest when the amount is asked",
          body: "Interest is only the extra money. The amount paid back is the principal plus the interest. Read which one the question wants.",
        },
        {
          title: "Taking the payment away from the interest",
          body: "What is still owed is the full amount (principal plus interest) minus what was paid, not the interest minus what was paid.",
        },
        {
          title: "Writing 9 months as 0.9 year",
          body: "A year has 12 months, so 9 months is 9 ÷ 12 = 0.75 year. 3 years 9 months is 3.75 years.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6itin-back",
      name: "Finding the sum or the time",
      intuition:
        "The formula links four things: interest, principal, rate and time. Know any three and you can find the fourth. Multiply the interest by 100 and divide by the two things you know.",
      definition:
        "- **Principal = SI × 100 ÷ (R × T).**\n" +
        "- **Time = SI × 100 ÷ (P × R)**, in years.\n" +
        "- **Rate = SI × 100 ÷ (P × T)**, in percent per year.\n" +
        "- \"₹ 1,500 **becomes** ₹ 1,800\" gives the **amount**. The interest is 1800 − 1500 = ₹ 300.\n" +
        "- Another way to find the time: divide the whole interest by the **interest for one year**.",
      formula: {
        label: "Principal, time and rate",
        latex: "P = \\frac{SI \\times 100}{R \\times T} \\qquad T = \\frac{SI \\times 100}{P \\times R} \\qquad R = \\frac{SI \\times 100}{P \\times T}",
        symbols: [
          { symbol: "SI", meaning: "the simple interest earned or paid" },
          { symbol: "P, R, T", meaning: "principal, rate (percent a year) and time (years)" },
        ],
      },
      authoredExample: {
        prompt: "A sum earns ₹ 960 as simple interest in 4 years at 8% per annum. Find the sum.",
        steps: [
          "\\(P = \\frac{SI \\times 100}{R \\times T} = \\frac{960 \\times 100}{8 \\times 4} = \\frac{96000}{32}\\).",
          "\\(96000 \\div 32 = 3000\\).",
          "Check: \\(\\frac{3000 \\times 8 \\times 4}{100} = 960\\).",
        ],
        answer: "₹ 3,000",
      },
      selfCheckExample: {
        prompt: "In how many years will ₹ 2,500 earn ₹ 600 as simple interest at 6% per annum?",
        steps: ["Interest for one year \\(= \\frac{2500 \\times 6}{100} = 150\\), and \\(600 \\div 150\\)."],
        answer: "4 years",
      },
      practiceSet: [
        { prompt: "In how many years will ₹ 2,000 become ₹ 2,480 at 8% per annum simple interest?", answer: "Interest ₹ 480, ₹ 160 a year, so 3 years" },
        { prompt: "A sum earns ₹ 450 as simple interest in 3 years at 5% per annum. Find the sum.", answer: "45000 ÷ 15 = ₹ 3,000" },
        { prompt: "At what rate per annum will ₹ 1,500 earn ₹ 360 as simple interest in 4 years?", answer: "36000 ÷ 6000 = 6%" },
        { prompt: "Sum A earns ₹ 600 in 2 years at 10% per annum, and Sum B earns ₹ 600 in 3 years at 5% per annum, both at simple interest. Find the difference of the two sums.", answer: "₹ 3,000 and ₹ 4,000, difference ₹ 1,000" },
      ],
      pyqExampleId: "864e02c7-13c6-470a-9b92-bcab48b159ca",
      traps: [
        {
          title: "Using the amount as the interest",
          body: "When a sum \"becomes\" a new figure, that figure is the amount. Take the principal away to get the interest before using the formula.",
        },
        {
          title: "Leaving out the 100",
          body: "Working back, the interest is multiplied by 100 before dividing. ₹ 960 at 8% for 4 years comes from ₹ 3,000, not ₹ 30.",
        },
        {
          title: "Subtracting the interests to compare two sums",
          body: "To find the difference of two sums, find each sum first with the formula, then take one from the other.",
        },
      ],
    },
  ],
};
