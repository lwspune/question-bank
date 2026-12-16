import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SI_COMPOUND_NOTE: SubtopicNote = {
  subtopicName: "Compound Interest",
  title: "Compound Interest",
  oneLineDefinition:
    "Compound interest is worked out each year on the amount at the start of that year, so the interest itself earns interest and the amount is principal × (1 + rate/100) raised to the number of years.",
  whyItMatters:
    "Eight of the chapter's 11 questions are on this page. Three find the interest, the amount or the principal (one compounded quarterly, one compared with simple interest), three find the rate or the time, and two use the same rule for a car losing value and a growing population.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9sico-amount",
      name: "Compound interest and amount",
      intuition:
        "Put ₹100 in at 10% compound interest. After one year you have ₹110. In the second year the 10% is worked out on ₹110, so you earn ₹11, not ₹10, and end with ₹121. Each year the amount is multiplied by the same number, 1.1 here.",
      definition:
        "- **Amount: A = P × (1 + R/100)ⁿ** for n years. **CI = A − P**.\n" +
        "- In the first year compound and simple interest are equal; after that compound interest is more.\n" +
        "- For 2 years, CI − SI = **P × (R/100)²**.\n" +
        "- **Half-yearly**: use half the rate and twice the number of periods. **Quarterly**: a quarter of the rate and four times the periods.\n" +
        "- To find the principal from the amount, **divide** by (1 + R/100)ⁿ.",
      formula: {
        label: "Compound interest",
        latex: "A = P\\left(1 + \\frac{R}{100}\\right)^{n} \\qquad CI = A - P",
        symbols: [
          { symbol: "P", meaning: "the principal" },
          { symbol: "R", meaning: "the rate per cent for each period" },
          { symbol: "n", meaning: "the number of periods (years, half-years or quarters)" },
        ],
      },
      authoredExample: {
        prompt: "Find the compound interest on ₹8000 for 2 years at 5% per annum. How much more is it than the simple interest?",
        steps: [
          "\\(A = 8000 \\times 1.05^2 = 8000 \\times 1.1025 = 8820\\).",
          "\\(CI = 8820 - 8000 = 820\\).",
          "\\(SI = \\frac{8000 \\times 5 \\times 2}{100} = 800\\), so CI is ₹20 more. Check: \\(8000 \\times 0.05^2 = 20\\).",
        ],
        answer: "CI ₹820, which is ₹20 more than the SI",
      },
      selfCheckExample: {
        prompt: "Find the amount on ₹10000 for 1 year at 8% per annum, compounded half-yearly.",
        steps: ["4% for 2 half-years: \\(10000 \\times 1.04^2 = 10000 \\times 1.0816\\)."],
        answer: "₹10816",
      },
      practiceSet: [
        { prompt: "Find the amount on ₹5000 for 2 years at 20% per annum compound interest.", answer: "5000 × 1.44 = ₹7200" },
        { prompt: "A sum amounts to ₹6615 in 2 years at 5% per annum compound interest. Find the sum.", answer: "6615 ÷ 1.1025 = ₹6000" },
        { prompt: "Find the difference between the compound interest and the simple interest on ₹4000 for 2 years at 5% per annum.", answer: "4000 × 0.05² = ₹10" },
        { prompt: "Find the compound interest on ₹20000 for 6 months at 12% per annum, compounded quarterly.", answer: "3% for 2 quarters: 20000 × 1.0609 = 21218, so CI = ₹1218" },
      ],
      pyqExampleId: "4dae4c05-8d9c-4a9b-b700-a6b71c63bf34",
      traps: [
        {
          title: "Working it out like simple interest",
          body: "At 5% for 2 years the amount is 1.05² = 1.1025 times the principal, not 1.10 times. The second year's interest is on the bigger amount.",
        },
        {
          title: "Giving the amount as the interest",
          body: "The formula gives the AMOUNT. Subtract the principal to get the compound interest.",
        },
        {
          title: "Keeping the yearly rate for quarters",
          body: "Compounded quarterly at 8% a year means 2% for each quarter, and 9 months is 3 quarters. Change both the rate and the count.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9sico-rate",
      name: "Finding the rate or the time",
      intuition:
        "Divide the amount by the principal and you get the growth factor, (1 + R/100) multiplied by itself once for each year. Spot which number it is a power of. And if you know the amounts at the end of two years in a row, the difference is one year's interest on the earlier amount.",
      definition:
        "- **A ÷ P = (1 + R/100)ⁿ**. Know these: 1.1² = 1.21, 1.05² = 1.1025, 1.2² = 1.44, 1.12² = 1.2544, 1.1³ = 1.331.\n" +
        "- If 1.21 = 1.1², then the rate is 10% for 2 years.\n" +
        "- **Amounts in two years in a row**: the rate = (later − earlier) ÷ earlier × 100.\n" +
        "- Working with whole numbers is often easier: 7056/6400 = (84/80)², and 84/80 = 1.05.",
      formula: {
        label: "Rate from two amounts in a row",
        latex: "R = \\frac{A_{n+1} - A_n}{A_n} \\times 100",
        symbols: [
          { symbol: "Aₙ", meaning: "the amount after n years" },
          { symbol: "Aₙ₊₁", meaning: "the amount one year later" },
        ],
      },
      authoredExample: {
        prompt: "₹2500 amounts to ₹3025 in 2 years at compound interest. Find the rate per annum.",
        steps: [
          "\\(\\frac{3025}{2500} = 1.21\\).",
          "\\(1.21 = 1.1^2\\), so \\(1 + \\frac{R}{100} = 1.1\\).",
          "\\(R = 10\\%\\). Check: \\(2500 \\to 2750 \\to 3025\\).",
        ],
        answer: "10%",
      },
      selfCheckExample: {
        prompt: "At compound interest a sum amounts to ₹5000 in 1 year and to ₹5400 in 2 years. Find the rate per annum.",
        steps: ["The second year's interest is ₹400 on ₹5000: \\(\\frac{400}{5000} \\times 100\\)."],
        answer: "8%",
      },
      practiceSet: [
        { prompt: "In how many years will ₹10000 become ₹12100 at 10% per annum compound interest?", answer: "12100 ÷ 10000 = 1.21 = 1.1², so 2 years" },
        { prompt: "₹6400 amounts to ₹7056 in 2 years at compound interest. Find the rate per annum.", answer: "7056 ÷ 6400 = 1.1025 = 1.05², so 5%" },
        { prompt: "At compound interest a sum amounts to ₹1500 in 2 years and to ₹1650 in 3 years. Find the rate per annum.", answer: "150 ÷ 1500 × 100 = 10%" },
        { prompt: "A sum becomes ₹13310 in 3 years at 10% per annum compound interest. Find the sum.", answer: "13310 ÷ 1.331 = ₹10000" },
      ],
      pyqExampleId: "923673eb-d4b2-4e04-8664-f16b78d79100",
      traps: [
        {
          title: "Dividing the difference by the later amount",
          body: "One year's interest is worked out on the amount at the START of that year. Divide the difference by the earlier amount.",
        },
        {
          title: "Halving the total growth",
          body: "A growth of 21% over 2 years is not 10.5% a year. 1.1 × 1.1 = 1.21, so it is 10% a year compounded.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9sico-growth",
      name: "Growth and depreciation",
      intuition:
        "A town that grows 10% a year grows exactly like money at 10% compound interest: each year's increase is on the new, bigger population. A car that loses 10% of its value each year works the same way, but each year its value is multiplied by 0.9 instead of 1.1.",
      definition:
        "- **Growth** (population, bacteria): after n years, **P × (1 + R/100)ⁿ**.\n" +
        "- **Depreciation** (a car, a machine): after n years, **V × (1 − R/100)ⁿ**.\n" +
        "- Going **back** in time: **divide** by the same factor. Two years before a population of 8820 growing at 5%, it was 8820 ÷ 1.1025 = 8000.\n" +
        "- A fall of 10% a year for 3 years leaves 0.9³ = 0.729 of the value, not 70%.",
      formula: {
        label: "Growth and depreciation",
        latex: "\\text{growth: } P\\left(1 + \\frac{R}{100}\\right)^{n} \\qquad \\text{depreciation: } V\\left(1 - \\frac{R}{100}\\right)^{n}",
        symbols: [
          { symbol: "P", meaning: "the population or quantity now" },
          { symbol: "V", meaning: "the value now" },
          { symbol: "R, n", meaning: "the rate per cent per year and the number of years" },
        ],
      },
      authoredExample: {
        prompt: "A town has 20000 people, and its population grows at 10% per annum. What will the population be after 2 years?",
        steps: [
          "After 1 year: \\(20000 \\times 1.1 = 22000\\).",
          "After 2 years: \\(22000 \\times 1.1 = 24200\\).",
        ],
        answer: "24200",
      },
      selfCheckExample: {
        prompt: "A machine worth ₹50000 loses 20% of its value each year. Find its value after 2 years.",
        steps: ["\\(50000 \\times 0.8 \\times 0.8 = 50000 \\times 0.64\\)."],
        answer: "₹32000",
      },
      practiceSet: [
        { prompt: "A scooter bought for ₹60000 depreciates at 10% per annum. Find its value after 2 years.", answer: "60000 × 0.81 = ₹48600" },
        { prompt: "A village has 8820 people now, and its population has grown at 5% per annum. What was it 2 years ago?", answer: "8820 ÷ 1.1025 = 8000" },
        { prompt: "A culture of 4000 bacteria grows by 50% every hour. How many bacteria are there after 2 hours?", answer: "4000 × 1.5 × 1.5 = 9000" },
        { prompt: "A car's value fell from ₹500000 to ₹405000 in 2 years, losing the same percentage each year. Find the yearly rate of depreciation.", answer: "405000 ÷ 500000 = 0.81 = 0.9², so 10%" },
      ],
      pyqExampleId: "6b7d9c02-ca9b-4402-85f3-b913deb803ff",
      traps: [
        {
          title: "Taking the rate off the first value every year",
          body: "A ₹100000 car losing 10% a year is worth 90000, then 81000, not 90000 then 80000. Each year's loss is on the value at the start of that year.",
        },
        {
          title: "Multiplying when going back in time",
          body: "To find a population from years ago, DIVIDE by (1 + R/100)ⁿ. Multiplying gives a future population instead.",
        },
      ],
    },
  ],
};
