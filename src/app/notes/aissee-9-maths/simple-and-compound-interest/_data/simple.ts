import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SI_SIMPLE_NOTE: SubtopicNote = {
  subtopicName: "Simple Interest",
  title: "Simple Interest",
  oneLineDefinition:
    "Simple interest is the same amount every year, worked out on the original sum only: principal × rate × time ÷ 100.",
  whyItMatters:
    "Three of the chapter's 11 questions are on this page: one finds the time for one sum to earn the same interest as another, and two work back to the principal (from an interest at 8.5% for 3 years, and from an amount at 8⅓% for 1 year 9 months) and then find a new interest or amount.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9sisi-formula",
      name: "The simple interest formula",
      intuition:
        "Lend ₹100 at 6% a year and you earn ₹6 every year, the same each year, because the interest is always worked out on the ₹100 you lent. So the interest grows in equal steps: principal times rate times the number of years, divided by 100 because the rate is per hundred.",
      definition:
        "- **SI = P × R × T ÷ 100**, where P is the principal, R the rate per cent per year and T the time in years.\n" +
        "- **Amount = principal + interest**: A = P + SI.\n" +
        "- Turn months into years first: 9 months is 9/12 = 3/4 of a year.\n" +
        "- Rearrange for what is missing: **R = SI × 100 ÷ (P × T)** and **T = SI × 100 ÷ (P × R)**.\n" +
        "- \"The same interest\" from two sums: work out the first interest, then use it in the formula for the second.",
      formula: {
        label: "Simple interest",
        latex: "SI = \\frac{P \\times R \\times T}{100} \\qquad A = P + SI",
        symbols: [
          { symbol: "P", meaning: "the principal (the sum lent or borrowed)" },
          { symbol: "R", meaning: "the rate, per cent per year" },
          { symbol: "T", meaning: "the time, in years" },
          { symbol: "A", meaning: "the amount at the end" },
        ],
      },
      authoredExample: {
        prompt: "Find the simple interest on ₹2500 at 6% per annum for 4 years, and the amount.",
        steps: [
          "\\(SI = \\frac{2500 \\times 6 \\times 4}{100} = 600\\).",
          "Amount \\(= 2500 + 600 = 3100\\).",
        ],
        answer: "Interest ₹600, amount ₹3100",
      },
      selfCheckExample: {
        prompt: "In how many years will ₹900 earn ₹270 simple interest at 6% per annum?",
        steps: ["\\(T = \\frac{270 \\times 100}{900 \\times 6} = \\frac{27000}{5400}\\)."],
        answer: "5 years",
      },
      practiceSet: [
        { prompt: "Find the simple interest on ₹1200 at 9% per annum for 2 years.", answer: "1200 × 9 × 2 ÷ 100 = ₹216" },
        { prompt: "At what rate per annum will ₹2000 earn ₹500 simple interest in 5 years?", answer: "500 × 100 ÷ (2000 × 5) = 5%" },
        { prompt: "Find the simple interest on ₹3600 at 5% per annum for 9 months.", answer: "3600 × 5 × 3/4 ÷ 100 = ₹135" },
        { prompt: "₹4000 earns some simple interest in 2 years. In how many years will ₹2000 earn the same interest at the same rate?", answer: "Half the money needs twice the time: 4 years" },
      ],
      pyqExampleId: "385fa269-e1f2-41b9-ac93-315efcf41379",
      traps: [
        {
          title: "Using months as years",
          body: "For 9 months put T = 3/4, not T = 9. The rate is per year, so the time must be in years too.",
        },
        {
          title: "Giving the amount when the interest is asked",
          body: "The interest is only the extra money. The amount is the principal plus the interest. Read which one the question wants.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9sisi-back",
      name: "Working back to the principal",
      intuition:
        "If you know the interest, the rate and the time, the formula can be turned round to give the principal. If you know the amount instead, remember the amount is the principal plus its interest: at 10% for 4 years the interest is 40% of the principal, so the amount is 140% of it.",
      definition:
        "- From the interest: **P = SI × 100 ÷ (R × T)**.\n" +
        "- From the amount: **A = P × (1 + RT/100)**, so **P = A ÷ (1 + RT/100)**.\n" +
        "- A fraction rate such as 8⅓% is 25/3 per cent. Keep it as a fraction; it often cancels neatly.\n" +
        "- Once P is known, find the new interest or amount with the new rate and time.\n" +
        "- A sum **doubles** when the interest equals the principal, that is when R × T = 100.",
      formula: {
        label: "Principal",
        latex: "P = \\frac{SI \\times 100}{R \\times T} \\qquad P = \\frac{A}{1 + \\frac{RT}{100}}",
        symbols: [
          { symbol: "SI", meaning: "the simple interest" },
          { symbol: "A", meaning: "the amount" },
          { symbol: "R, T", meaning: "rate per cent per year, and time in years" },
        ],
      },
      authoredExample: {
        prompt: "A sum amounts to ₹2800 in 4 years at 10% per annum simple interest. Find the sum.",
        steps: [
          "In 4 years at 10% the interest is \\(4 \\times 10 = 40\\%\\) of the sum.",
          "So the amount is \\(140\\%\\) of the sum: \\(1.4P = 2800\\).",
          "\\(P = 2800 \\div 1.4 = 2000\\). Check: interest \\(= 800\\), and \\(2000 + 800 = 2800\\).",
        ],
        answer: "₹2000",
      },
      selfCheckExample: {
        prompt: "The simple interest on a sum at 6% per annum for 5 years is ₹1500. Find the sum.",
        steps: ["\\(P = \\frac{1500 \\times 100}{6 \\times 5} = \\frac{150000}{30}\\)."],
        answer: "₹5000",
      },
      practiceSet: [
        { prompt: "The simple interest on a sum for 4 years at 5% per annum is ₹800. Find the simple interest on the same sum for 3 years at 6% per annum.", answer: "P = ₹4000, so 4000 × 6 × 3 ÷ 100 = ₹720" },
        { prompt: "A sum amounts to ₹3360 in 3 years at 4% per annum simple interest. Find the sum.", answer: "1.12P = 3360, so ₹3000" },
        { prompt: "A sum amounts to ₹1320 in 2 years 6 months at 8% per annum simple interest. Find the sum.", answer: "Interest is 20%, so 1.2P = 1320 and P = ₹1100" },
        { prompt: "At what rate per annum will a sum double itself in 10 years at simple interest?", answer: "R × 10 = 100, so 10%" },
      ],
      pyqExampleId: "96d1dc0b-2d5b-49e3-b6dd-1ce5c670f92d",
      traps: [
        {
          title: "Treating the amount as the interest",
          body: "If ₹2800 is the AMOUNT, it already includes the principal. Divide by 1 + RT/100, not by RT/100.",
        },
        {
          title: "Turning a fraction rate into a rough decimal",
          body: "8⅓% is exactly 25/3 per cent. Rounding it to 8.3% gives a principal that is slightly wrong and matches no option.",
        },
      ],
    },
  ],
};
