import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_IN_COMPOUND_NOTE: SubtopicNote = {
  subtopicName: "Compound Interest",
  title: "Compound Interest",
  oneLineDefinition:
    "Compound interest adds each period's interest to the sum, so the money is multiplied by the same factor every period instead of growing by the same step.",
  whyItMatters:
    "Twelve questions in the bank, five EASY and seven MODERATE, and all twelve come from the 2025 shifts: none was asked in the 2024 shifts. Most of them turn on one habit, writing the rate as a fraction and multiplying, which makes the long decimals SSC prints in the options easy to reach.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslinco-factor",
      name: "The yearly growth factor, the amount and the principal",
      intuition:
        "At 10% compound interest, ₹100 becomes ₹110 after a year, and the next year's 10% is worked out on ₹110, not on ₹100. So each year multiplies the money by 1.1. Two years multiply it by 1.1 twice.",
      definition:
        "- **Amount**: \\(A = P\\left(1 + \\frac{R}{100}\\right)^n\\) for n years compounded yearly. **Compound interest**: \\(CI = A - P\\).\n" +
        "- **Principal from the amount**: divide by the factor, \\(P = A \\div \\left(1 + \\frac{R}{100}\\right)^n\\).\n" +
        "- **Fast route: write the rate as a fraction.** 4% is \\(\\frac{26}{25}\\), 5% is \\(\\frac{21}{20}\\), 8% is \\(\\frac{27}{25}\\), 10% is \\(\\frac{11}{10}\\), 12.5% is \\(\\frac{9}{8}\\), 20% is \\(\\frac{6}{5}\\), 25% is \\(\\frac{5}{4}\\). When P is a power of the bottom number (15625 is \\(25^3\\)), it cancels at once.\n" +
        "- Factors worth knowing: \\(1.05^2 = 1.1025\\), \\(1.1^2 = 1.21\\), \\(1.1^3 = 1.331\\), \\(1.08^2 = 1.1664\\), \\(1.2^2 = 1.44\\), \\(1.15^2 = 1.3225\\).\n" +
        "- When one scheme's amount is put into a second scheme, finish the first scheme completely, then use its amount as the new principal.",
      formula: {
        label: "Compound amount and interest",
        latex: "A = P\\left(1 + \\frac{R}{100}\\right)^n \\qquad CI = A - P",
        symbols: [
          { symbol: "n", meaning: "number of years (or periods) of compounding" },
          { symbol: "R", meaning: "rate per year (or per period), percent" },
        ],
      },
      authoredExample: {
        prompt: "Find the amount and the compound interest on ₹15,625 at 8% per annum for 3 years, compounded annually.",
        steps: [
          "8% is \\(\\frac{27}{25}\\) as a factor, and \\(15625 = 25^3\\).",
          "\\(A = 15625 \\times \\frac{27^3}{25^3} = 27^3 = 19683\\).",
          "\\(CI = 19683 - 15625 = 4058\\).",
        ],
        answer: "Amount ₹19,683, interest ₹4,058",
      },
      selfCheckExample: {
        prompt: "A sum amounts to ₹13,310 in 3 years at 10% per annum compound interest, compounded annually. Find the sum.",
        steps: ["The factor for 3 years is \\(1.1^3 = 1.331\\).", "Sum \\(= \\frac{13310}{1.331} = 10000\\)."],
        answer: "₹10,000",
      },
      practiceSet: [
        { prompt: "Find the amount on ₹6,250 at 4% per annum compound interest for 2 years, compounded annually.", answer: "₹6,760 (\\(6250 \\times \\frac{676}{625}\\))" },
        { prompt: "Find the compound interest on ₹8,000 at 5% per annum for 2 years, compounded annually.", answer: "₹820 (amount ₹8,820)" },
        { prompt: "What sum amounts to ₹14,580 in 2 years at 8% per annum compound interest, compounded annually?", answer: "₹12,500 (\\(\\frac{14580}{1.1664}\\))" },
        {
          prompt: "₹20,000 earns simple interest at 5% per annum for 2 years. The amount is then invested at 10% per annum compound interest for 2 years. Find the final amount.",
          answer: "₹26,620 (\\(22000 \\times 1.21\\))",
        },
      ],
      pyqExampleId: "087214da-ef3f-4e17-a8b6-7b9db633f55f",
      traps: [
        {
          title: "Marking the amount when the interest is asked",
          body: "The formula gives the amount. Compound interest is the amount minus the principal, and both numbers usually sit among the options.",
        },
        {
          title: "Rounding the factor too early",
          body:
            "\\(1.15^4\\) is 1.74900625. Cut it to 1.75 and ₹60,000 gives ₹1,05,000 instead of ₹1,04,940.38. When the options carry paise, keep every digit, or use the fraction form.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslinco-periods",
      name: "Half-yearly compounding and a different rate each year",
      intuition:
        "Compounding every six months means the interest is added twice a year, each time at half the yearly rate. And when the rate changes from one year to the next, each year still multiplies the money by its own factor.",
      definition:
        "- **Half-yearly**: rate per period \\(= \\frac{R}{2}\\), number of periods \\(= 2 \\times\\) years.\n" +
        "- **Quarterly**: rate per period \\(= \\frac{R}{4}\\), number of periods \\(= 4 \\times\\) years. 18 months half-yearly is 3 periods; 9 months quarterly is 3 periods.\n" +
        "- **A different rate each year**: \\(A = P \\times \\left(1 + \\frac{R_1}{100}\\right) \\times \\left(1 + \\frac{R_2}{100}\\right) \\times \\dots\\)\n" +
        "- Do not add the yearly rates: 8% then 10% is a factor of \\(1.08 \\times 1.10 = 1.188\\), an interest of 18.8%, not 18%.\n" +
        "- If the total interest is given, it is (product of factors \\(- 1\\)) times P, so P is one division.",
      formula: {
        label: "Compounding per period",
        latex: "A = P\\left(1 + \\frac{R}{2 \\times 100}\\right)^{2n} \\qquad A = P\\left(1 + \\frac{R_1}{100}\\right)\\left(1 + \\frac{R_2}{100}\\right)",
      },
      authoredExample: {
        prompt: "Find the compound interest on ₹40,000 at 10% per annum for 1 year, compounded half-yearly.",
        steps: [
          "Half-yearly: 5% a period, 2 periods.",
          "\\(A = 40000 \\times 1.05^2 = 40000 \\times 1.1025 = 44100\\).",
          "\\(CI = 44100 - 40000 = 4100\\).",
        ],
        answer: "₹4,100",
      },
      selfCheckExample: {
        prompt: "Find the compound interest on ₹20,000 at 16% per annum for 6 months, compounded quarterly.",
        steps: ["Quarterly: 4% a period, 2 periods.", "\\(A = 20000 \\times 1.04^2 = 20000 \\times 1.0816 = 21632\\), so \\(CI = 1632\\)."],
        answer: "₹1,632",
      },
      practiceSet: [
        { prompt: "₹10,000 is invested at 10% compound interest in the first year and 20% in the second. Find the amount after 2 years.", answer: "₹13,200 (\\(10000 \\times 1.1 \\times 1.2\\))" },
        { prompt: "Find the compound interest on ₹12,000 at 10% per annum for \\(1\\frac{1}{2}\\) years, compounded half-yearly.", answer: "₹1,891.50 (5% for 3 periods)" },
        { prompt: "Find the amount on ₹25,000 for 2 years at 4% in the first year and 6% in the second, compounded annually.", answer: "₹27,560 (\\(25000 \\times 1.04 \\times 1.06\\))" },
      ],
      pyqExampleId: "067802b8-8dc8-4b3a-ac95-054e1e41b712",
      traps: [
        {
          title: "Halving the rate but not doubling the periods",
          body:
            "At 10% a year compounded half-yearly, 2 years is 4 periods at 5%, not 2 periods at 5%. Change both the rate and the count of periods.",
        },
        {
          title: "Adding the rates of two years",
          body: "Compound interest at 10% then 20% is not 30% of the sum. Multiply the factors: \\(1.1 \\times 1.2 = 1.32\\), so the interest is 32%.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslinco-yearly",
      name: "Interest year by year and amounts at two times",
      intuition:
        "Under compound interest each year's interest is last year's interest plus interest on it. So two years' interests, or two amounts, carry the rate inside them: their ratio is the yearly factor.",
      definition:
        "- **Next year's interest** \\(=\\) this year's interest \\(\\times \\left(1 + \\frac{R}{100}\\right)\\). The gap between them is R% of this year's interest.\n" +
        "- **Rate from two years' interests**: \\(R = \\frac{I_2 - I_1}{I_1} \\times 100\\). The first year's interest is R% of the sum, so the sum is \\(I_1 \\div \\frac{R}{100}\\).\n" +
        "- **Two consecutive amounts** are in the ratio \\(1 : \\left(1 + \\frac{R}{100}\\right)\\). At 25% that is \\(4 : 5\\).\n" +
        "- **Amounts after \\(n_1\\) and \\(n_2\\) years**: \\(\\frac{A_2}{A_1}\\) is the factor for \\(n_2 - n_1\\) years. Take the root to get one year's factor, then divide back to the sum.\n" +
        "- **Half the time, square root of the growth**: if 8 years multiply the sum by \\(\\frac{81}{64}\\), 4 years multiply it by \\(\\frac{9}{8}\\).\n" +
        "- **Multiples**: if a sum doubles in 5 years at compound interest, it becomes 4 times in 10 years and 8 times in 15. The multiples go 2, 4, 8, never 2, 3, 4 (that is simple interest).",
      formula: {
        label: "Year-by-year interest and growth",
        latex: "I_{k+1} = I_k\\left(1 + \\frac{R}{100}\\right) \\qquad \\frac{A_{n_2}}{A_{n_1}} = \\left(1 + \\frac{R}{100}\\right)^{n_2 - n_1}",
      },
      authoredExample: {
        prompt: "At compound interest, compounded annually, a sum amounts to ₹9,261 in 3 years and to ₹9,724.05 in 4 years. Find the rate and the sum.",
        steps: [
          "One year's factor \\(= \\frac{9724.05}{9261} = 1.05\\), so the rate is 5%.",
          "Three years' factor \\(= 1.05^3 = 1.157625\\).",
          "Sum \\(= \\frac{9261}{1.157625} = 8000\\).",
        ],
        answer: "5% per annum, ₹8,000",
      },
      selfCheckExample: {
        prompt: "At compound interest, compounded annually, the interest for the 1st year is ₹1,500 and for the 2nd year ₹1,650. Find the rate.",
        steps: ["The 2nd year earns ₹150 more, which is interest on ₹1,500 for a year.", "Rate \\(= \\frac{150}{1500} \\times 100 = 10\\%\\)."],
        answer: "10% per annum",
      },
      practiceSet: [
        { prompt: "At 25% compound interest, compounded annually, find the ratio of the amount after 2 years to the amount after 3 years.", answer: "4 : 5" },
        { prompt: "₹5,000 is invested at 10% compound interest, compounded annually. Find the interest earned in the 3rd year.", answer: "₹605 (10% of ₹6,050)" },
        { prompt: "A sum doubles itself in 5 years at compound interest. In how many years will it become 8 times itself?", answer: "15 years (\\(8 = 2^3\\))" },
        {
          prompt: "₹4,000 is invested at 10% compound interest, compounded annually. Find the difference between the interest of the 2nd year and of the 3rd year.",
          answer: "₹44 (₹440 and ₹484)",
        },
      ],
      pyqExampleId: "932dfa26-3423-414c-bdb0-bdfd5183ede2",
      traps: [
        {
          title: "Treating every year's interest as equal",
          body:
            "Only simple interest earns the same each year. Under compound interest the 3rd year's interest on ₹5,000 at 10% is ₹605, not ₹500, because it is earned on ₹6,050.",
        },
        {
          title: "Using simple interest multiples for compound interest",
          body:
            "A sum that doubles in 5 years at compound interest becomes 8 times itself in 15 years, not 35. Compound growth multiplies: each 5 years doubles it again.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslinco-versus",
      name: "Compound against simple interest, and a part repayment",
      intuition:
        "In the first year compound and simple interest are the same. In the second year compound interest also earns interest on the first year's interest, and that small extra is the whole difference between them.",
      definition:
        "- **2 years, compounded yearly**: \\(CI - SI = P\\left(\\frac{R}{100}\\right)^2\\).\n" +
        "- **3 years**: \\(CI - SI = P\\left(\\frac{R}{100}\\right)^2\\left(3 + \\frac{R}{100}\\right)\\).\n" +
        "- These two formulas hold only for yearly compounding at one fixed rate. For anything else, work out both interests in full.\n" +
        "- **Part repayment**: grow the debt for a year, subtract the payment, then grow what is left. Total interest \\(=\\) everything paid \\(-\\) the loan.",
      formula: {
        label: "Difference of compound and simple interest",
        latex: "CI - SI = P\\left(\\frac{R}{100}\\right)^2 \\ (2 \\text{ years}) \\qquad CI - SI = P\\left(\\frac{R}{100}\\right)^2\\left(3 + \\frac{R}{100}\\right) \\ (3 \\text{ years})",
      },
      authoredExample: {
        prompt: "Find the difference between the compound interest and the simple interest on ₹12,500 at 8% per annum for 2 years, compounded annually.",
        steps: [
          "\\(\\left(\\frac{8}{100}\\right)^2 = 0.0064\\).",
          "Difference \\(= 12500 \\times 0.0064 = 80\\).",
          "Check: SI \\(= 2000\\); CI \\(= 12500 \\times 1.1664 - 12500 = 2080\\).",
        ],
        answer: "₹80",
      },
      selfCheckExample: {
        prompt: "The difference between compound and simple interest on a sum for 2 years at 10% per annum, compounded annually, is ₹65. Find the sum.",
        steps: ["\\(P \\times 0.01 = 65\\).", "\\(P = 6500\\)."],
        answer: "₹6,500",
      },
      practiceSet: [
        { prompt: "Find the difference between compound and simple interest on ₹5,000 at 4% per annum for 2 years, compounded annually.", answer: "₹8" },
        { prompt: "Find the difference between compound and simple interest on ₹10,000 at 10% per annum for 3 years, compounded annually.", answer: "₹310 (\\(10000 \\times 0.01 \\times 3.1\\))" },
        {
          prompt: "A loan of ₹10,000 is taken at 20% compound interest, compounded annually. ₹6,000 is repaid at the end of the 1st year. What payment at the end of the 2nd year clears it?",
          answer: "₹7,200 (₹6,000 left, grown by 20%)",
        },
      ],
      pyqExampleId: "3b937f0d-3f34-4bde-ace4-b0c4f39517ae",
      traps: [
        {
          title: "Using the 2-year difference for 3 years",
          body:
            "\\(P\\left(\\frac{R}{100}\\right)^2\\) is the gap for exactly 2 years. For 3 years multiply it by \\(3 + \\frac{R}{100}\\): on ₹10,000 at 10% the gap is ₹310, not ₹100.",
        },
        {
          title: "Subtracting a repayment before the year's interest",
          body:
            "A payment made at the end of a year comes off after that year's interest is added. Grow the debt first, then subtract, then grow the balance for the years left.",
        },
      ],
    },
  ],
};
