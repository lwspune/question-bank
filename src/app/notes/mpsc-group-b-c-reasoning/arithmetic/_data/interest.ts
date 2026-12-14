import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_AT_INTEREST_NOTE: SubtopicNote = {
  subtopicName: "Simple and Compound Interest",
  title: "Simple and Compound Interest",
  oneLineDefinition:
    "Use simple interest when the interest is the same every year, compound interest when interest earns interest, and the short formulas for the gap between them.",
  whyItMatters:
    "Eleven questions in the bank: five are simple interest alone, and six compare compound interest with simple interest on the same sum.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgatin-simple",
      name: "Simple interest",
      intuition:
        "Simple interest (सरळ व्याज) is earned only on the sum first lent, so every year brings the same amount. Three years of interest is three times one year's.",
      definition:
        "1. **SI = P × R × T ÷ 100**, where P is the sum, R the rate per year and T the years.\n" +
        "2. **Amount** = P + SI.\n" +
        "3. Any one of P, R, T follows from the other three: R = SI × 100 ÷ (P × T).\n" +
        "- **A sum doubles** when the interest equals the sum, so R × T = 100.\n" +
        "- **Two schemes:** if part of a sum earns one rate and the rest another, write the total interest as one equation in the unknown part.\n" +
        "- Months must be turned into years: 8 months is 8/12 of a year.",
      authoredExample: {
        prompt: "At what rate of simple interest does a sum become three times itself in 20 years?",
        steps: [
          "Three times the sum means the interest is twice the sum: SI = 2P.",
          "2P = P × R × 20 ÷ 100.",
          "R = 200 ÷ 20 = 10%.",
        ],
        answer: "10% a year",
      },
      selfCheckExample: {
        prompt: "₹ 8,000 is lent at 9% simple interest a year. What is the amount after 5 years?",
        steps: ["SI = 8,000 × 9 × 5 ÷ 100 = ₹ 3,600.", "Amount = 8,000 + 3,600 = ₹ 11,600."],
        answer: "₹ 11,600",
      },
      practiceSet: [
        { prompt: "₹ 6,000 is split between two deposits paying 6% and 10% a year. The total interest in one year is ₹ 440. How much is at 10%?", answer: "₹ 2,000", method: "0.06 × 6,000 = 360; the extra 80 comes from 4% of the 10% part." },
        { prompt: "A sum earns ₹ 960 interest in 4 years at 8% simple interest. Find the sum.", answer: "₹ 3,000", method: "960 × 100 ÷ (8 × 4)." },
      ],
      pyqExampleId: "ce8e0f13-df5e-4fe2-8fb0-e15b5ce4182f",
      traps: [
        {
          title: "Amount for interest",
          body: "'A sum amounts to ₹ X' gives the sum plus interest. Subtract the sum first, or the rate comes out far too high.",
        },
        {
          title: "Doubling versus tripling",
          body: "A sum that doubles has earned once its value in interest; one that triples has earned twice its value. Use 1 and 2, not 2 and 3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatin-compound",
      name: "Compound interest and its gap from simple interest",
      intuition:
        "Compound interest (चक्रवाढ व्याज) adds each year's interest to the sum, so next year interest is earned on the interest too. In year one the two are equal; the gap opens from year two.",
      definition:
        "1. **Amount = P × (1 + R/100)^T**, and CI = amount − P.\n" +
        "2. **Two years, CI − SI = P × (R/100)².** This is the interest earned on the first year's interest.\n" +
        "3. **Three years, CI − SI = P × (R/100)² × (3 + R/100).**\n" +
        "- **Rate from SI and CI for two years:** the extra in CI is one year's interest on one year's interest. With SI for two years = S and CI = C, the rate is (C − S) ÷ (S ÷ 2) × 100.\n" +
        "- Write the rate as a fraction when it is awkward: 12½% is 1/8, 16⅔% is 1/6.",
      authoredExample: {
        prompt: "Find the difference between compound and simple interest on ₹ 12,000 for 2 years at 5% a year.",
        steps: [
          "CI − SI for 2 years = P × (R/100)².",
          "12,000 × (5/100)² = 12,000 × 1/400.",
          "= ₹ 30.",
        ],
        answer: "₹ 30",
      },
      selfCheckExample: {
        prompt: "What is the compound interest on ₹ 4,000 for 2 years at 15% a year?",
        steps: ["Amount = 4,000 × 1.15 × 1.15 = 4,000 × 1.3225 = ₹ 5,290.", "CI = 5,290 − 4,000 = ₹ 1,290."],
        answer: "₹ 1,290",
      },
      practiceSet: [
        { prompt: "The difference between CI and SI on a sum for 2 years at 8% a year is ₹ 96. Find the sum.", answer: "₹ 15,000", method: "96 ÷ (0.08)² = 96 ÷ 0.0064." },
        { prompt: "On a sum, SI for 2 years is ₹ 1,200 and CI for 2 years is ₹ 1,236. What is the rate?", answer: "6%", method: "36 is the interest on one year's interest of 600." },
      ],
      pyqExampleId: "2953b893-db19-41ed-bd15-949e63644a64",
      traps: [
        {
          title: "Squaring the whole rate",
          body: "The two-year gap uses (R/100)², not R². At 10% it is P ÷ 100; using 10² gives a gap a hundred times too big.",
        },
        {
          title: "The two-year formula for three years",
          body: "For three years the gap is P × (R/100)² × (3 + R/100). Applying the two-year formula leaves out most of it.",
        },
      ],
    },
  ],
};
