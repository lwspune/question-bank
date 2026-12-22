import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_IN_SIMPLE_NOTE: SubtopicNote = {
  subtopicName: "Simple Interest",
  title: "Simple Interest",
  oneLineDefinition:
    "Simple interest is charged on the original sum only, so the same interest is added every year: rate times principal times years, over 100.",
  whyItMatters:
    "Fourteen questions in the bank, eleven EASY and three MODERATE, seven from the 2024 shifts and seven from the 2025 shifts. Every one is the same formula used forwards or backwards: find the interest, or start from the interest and find the rate, the time or the sum. One year's interest is the number to work with.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslinsi-formula",
      name: "The simple interest formula and the amount",
      intuition:
        "Lend ₹100 at 8% a year and you earn ₹8 every year, never more, because the interest is always worked out on the first ₹100. So the interest grows in equal steps: one step a year.",
      definition:
        "- **Principal** (P): the sum lent. **Rate** (R): percent a year. **Time** (T): in years.\n" +
        "- **Simple interest**: \\(SI = \\frac{P \\times R \\times T}{100}\\).\n" +
        "- **Amount**: \\(A = P + SI\\). Read the question: it asks for the interest or for the amount.\n" +
        "- Time must be in years. 8 months is \\(\\frac{8}{12} = \\frac{2}{3}\\) year; 2 years 6 months is 2.5 years.\n" +
        "- **Fast route**: multiply \\(R \\times T\\) first. That is the interest as a percent of the sum. At 9% for 4 years the interest is 36% of the sum. Then take that percent of P. This is safe only for simple interest.\n" +
        "- **Equal interest on two sums**: if two loans earn the same interest, \\(P_1 R_1 T_1 = P_2 R_2 T_2\\), so the sums are in the ratio \\(R_2 T_2 : R_1 T_1\\). The bigger sum is the one with the smaller rate times time.",
      formula: {
        label: "Simple interest and amount",
        latex: "SI = \\frac{P \\times R \\times T}{100} \\qquad A = P + SI = P\\left(1 + \\frac{RT}{100}\\right)",
        symbols: [
          { symbol: "P", meaning: "principal, the sum lent" },
          { symbol: "R", meaning: "rate of interest, percent a year" },
          { symbol: "T", meaning: "time in years" },
          { symbol: "A", meaning: "amount, principal plus interest" },
        ],
      },
      authoredExample: {
        prompt: "Find the simple interest and the amount on ₹2,750 at 8% per annum for 5 years.",
        steps: [
          "Rate times time: \\(8 \\times 5 = 40\\), so the interest is 40% of the sum.",
          "\\(SI = \\frac{2750 \\times 40}{100} = 1100\\).",
          "Amount \\(= 2750 + 1100 = 3850\\).",
        ],
        answer: "Interest ₹1,100, amount ₹3,850",
      },
      selfCheckExample: {
        prompt: "What is the simple interest on ₹3,200 at 7.5% per annum for 4 years?",
        steps: [
          "\\(R \\times T = 7.5 \\times 4 = 30\\), so the interest is 30% of the sum.",
          "30% of 3200 is 960.",
        ],
        answer: "₹960",
      },
      practiceSet: [
        { prompt: "Find the simple interest on ₹5,000 at 6% per annum for 4 years.", answer: "₹1,200 (24% of 5,000)" },
        { prompt: "Find the amount on ₹4,500 at 10% per annum simple interest for 2 years.", answer: "₹5,400 (interest ₹900)" },
        { prompt: "Find the simple interest on ₹960 at 5% per annum for 8 months.", answer: "₹32 (\\(960 \\times 5 \\times \\frac{2}{3} \\div 100\\))" },
        {
          prompt: "Two sums earn the same simple interest: the first at 4% for 5 years and the second at 5% for 8 years. Find the ratio of the first sum to the second.",
          answer: "2 : 1 (\\(P_1 \\times 20 = P_2 \\times 40\\))",
        },
      ],
      pyqExampleId: "937d7d8d-2634-4998-9b64-75ba1d68608b",
      traps: [
        {
          title: "Using months as years",
          body:
            "Interest for 8 months at 5% is not \\(5 \\times 8 = 40\\%\\) of the sum. Turn months into years first: \\(\\frac{8}{12}\\) of a year, so the interest is \\(\\frac{10}{3}\\%\\) of the sum.",
        },
        {
          title: "Giving the interest when the amount is asked",
          body:
            "The amount is the principal plus the interest. SSC prints both numbers among the options, so check which one the question names before you mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslinsi-unknowns",
      name: "Finding the rate, the time or the principal",
      intuition:
        "The formula links four numbers. Give any three and the fourth follows. The quickest way to think is in one year's interest: the total interest is just that many years of it.",
      definition:
        "- Rate: \\(R = \\frac{100 \\times SI}{P \\times T}\\). Time: \\(T = \\frac{100 \\times SI}{P \\times R}\\). Principal: \\(P = \\frac{100 \\times SI}{R \\times T}\\).\n" +
        "- If the amount is given, first find \\(SI = A - P\\).\n" +
        "- **Fast route for time**: work out one year's interest (R% of P) and divide the total interest by it.\n" +
        "- **Instalment with one later payment**: subtract the down payment from the cash price. That balance is the sum lent. The extra paid later is the interest on that balance for the given months.\n" +
        "- **Check by options**: put a printed rate or time back in and see if one year's interest times the years gives the interest. This takes seconds when the numbers are round.",
      formula: {
        label: "The formula turned round",
        latex: "R = \\frac{100 \\times SI}{P \\times T} \\qquad T = \\frac{100 \\times SI}{P \\times R} \\qquad P = \\frac{100 \\times SI}{R \\times T}",
      },
      authoredExample: {
        prompt: "In how many years will ₹9,500 amount to ₹12,350 at 5% per annum simple interest?",
        steps: [
          "Interest \\(= 12350 - 9500 = 2850\\).",
          "One year's interest \\(= 5\\%\\) of 9500 \\(= 475\\).",
          "Time \\(= \\frac{2850}{475} = 6\\) years.",
        ],
        answer: "6 years",
      },
      selfCheckExample: {
        prompt: "A sum of ₹6,400 earns a simple interest of ₹1,344 in 3 years. Find the rate per annum.",
        steps: [
          "\\(R = \\frac{100 \\times 1344}{6400 \\times 3} = \\frac{134400}{19200}\\).",
          "That is 7.",
        ],
        answer: "7% per annum",
      },
      practiceSet: [
        { prompt: "What sum earns a simple interest of ₹1,050 in 5 years at 7% per annum?", answer: "₹3,000 (\\(\\frac{105000}{35}\\))" },
        { prompt: "A sum of ₹2,500 earns a simple interest of ₹450 in 2 years 6 months. Find the rate per annum.", answer: "7.2% (\\(\\frac{45000}{2500 \\times 2.5}\\))" },
        {
          prompt: "A TV costs ₹9,000 in cash, or ₹5,000 down and ₹4,050 after one month. Find the rate of simple interest charged.",
          answer: "15% per annum (₹50 on ₹4,000 for one month)",
        },
        { prompt: "In how many years does ₹8,000 earn ₹3,000 simple interest at 12.5% per annum?", answer: "3 years (₹1,000 a year)" },
      ],
      pyqExampleId: "4c0a5a17-9e60-4d4f-ba3d-721ec5c6be2c",
      traps: [
        {
          title: "Charging the instalment interest on the cash price",
          body:
            "In a cash-or-instalment question the money lent is the cash price minus the down payment, not the cash price. The interest is the later payment minus that balance.",
        },
        {
          title: "Reading 2 years 3 months as 2.3 years",
          body: "3 months is a quarter of a year, so 2 years 3 months is 2.25 years, which is \\(\\frac{9}{4}\\). Write the months over 12.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslinsi-worth",
      name: "Present worth and two amounts after two times",
      intuition:
        "Simple interest climbs by the same step every year. So two amounts at two different times tell you the step, and stepping back gives the sum. Present worth is the same idea run backwards: what sum, lent today, grows into the money due later.",
      definition:
        "- **Present worth** of an amount A due in T years at R%: \\(P = \\frac{100 \\times A}{100 + RT}\\). Divide by the growth, never subtract the interest on A.\n" +
        "- **Two amounts**: if the amount is \\(A_1\\) after \\(T_1\\) years and \\(A_2\\) after \\(T_2\\) years, one year's interest is \\(\\frac{A_2 - A_1}{T_2 - T_1}\\). Then \\(P = A_1 - T_1 \\times\\) (one year's interest).\n" +
        "- **Difference of interest for two times**: the gap is the interest for the extra years only, so \\(P \\times \\frac{R \\times (T_2 - T_1)}{100}\\) equals the gap.\n" +
        "- The rate, if asked, is one year's interest over P, times 100.",
      formula: {
        label: "Present worth and one year's interest",
        latex: "P = \\frac{100A}{100 + RT} \\qquad \\text{one year's interest} = \\frac{A_2 - A_1}{T_2 - T_1}",
      },
      authoredExample: {
        prompt: "Find the present worth of ₹3,360 due in 3 years at 4% per annum simple interest.",
        steps: [
          "In 3 years at 4%, a sum grows by 12%, so it becomes 1.12 times itself.",
          "Present worth \\(= \\frac{3360}{1.12} = 3000\\).",
          "Check: interest on 3000 for 3 years at 4% is 360, and \\(3000 + 360 = 3360\\).",
        ],
        answer: "₹3,000",
      },
      selfCheckExample: {
        prompt: "A sum amounts to ₹7,800 in 3 years and to ₹9,000 in 5 years at simple interest. Find the sum.",
        steps: [
          "Two extra years add \\(9000 - 7800 = 1200\\), so one year's interest is 600.",
          "Sum \\(= 7800 - 3 \\times 600 = 6000\\).",
        ],
        answer: "₹6,000",
      },
      practiceSet: [
        { prompt: "Find the present worth of ₹5,250 due in 2 years at 2.5% per annum simple interest.", answer: "₹5,000 (\\(\\frac{5250}{1.05}\\))" },
        { prompt: "The simple interest on a sum at 6% per annum for 7 years is ₹540 more than for 4 years. Find the sum.", answer: "₹3,000 (3 years at 6% is 18%)" },
        { prompt: "A sum amounts to ₹5,600 in 2 years and ₹6,200 in 4 years at simple interest. Find the rate.", answer: "6% (₹300 a year on ₹5,000)" },
        { prompt: "The present worth of a sum due in 4 years at 6% simple interest is ₹2,500. What sum is due?", answer: "₹3,100 (\\(2500 \\times 1.24\\))" },
      ],
      pyqExampleId: "c6e9ff05-0c45-4d19-9286-006df3b7991f",
      traps: [
        {
          title: "Subtracting the interest on the amount due",
          body:
            "The present worth of ₹3,360 due in 3 years at 4% is not 3360 minus 12% of 3360. The interest is earned on the present worth, so divide 3360 by 1.12 to get ₹3,000.",
        },
        {
          title: "Dividing an amount by the years",
          body:
            "When a sum amounts to two values at two times, only their difference is interest. Divide that difference by the gap in years, then step back to the start; never divide an amount itself by its years.",
        },
      ],
    },
  ],
};
