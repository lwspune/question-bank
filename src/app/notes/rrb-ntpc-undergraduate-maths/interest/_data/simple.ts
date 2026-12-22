import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_IN_SIMPLE_NOTE: SubtopicNote = {
  subtopicName: "Simple Interest",
  title: "Simple Interest",
  oneLineDefinition:
    "Simple interest is charged on the original sum only, so every year adds the same interest: the sum times the rate times the years, divided by 100.",
  whyItMatters:
    "Twelve questions in the bank, all EASY, each from a different shift. Eight ask for the interest or the amount straight from the formula, two give the time in months and two compare one sum at two rates. Each is a 20-second question once the rate times the time is read as one percentage of the sum.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruinsi-formula",
      name: "Interest and amount from P, R and T",
      intuition:
        "The lender earns the same slice of the original sum every year. Three years at 9% is three equal slices of 9%, so the interest is 27% of the sum.",
      definition:
        "- **Principal** (P): the sum lent or invested. **Rate** (R): the percent charged on it each year. **Time** (T): the number of years.\n" +
        "- **Simple interest**: \\(SI = \\frac{P \\times R \\times T}{100}\\). The 100 is there because R is a percent.\n" +
        "- **Amount** (A): what is paid back at the end, the principal plus the interest: \\(A = P + SI\\).\n" +
        "- **Fast route:** multiply R by T first. The product is the interest as a percent of the sum: 6% for 5 years is 30% of P. Then take that percent of P by splitting it (27% = 25% + 2%).\n" +
        "- The fast route is safe only for simple interest. Compound interest grows on the interest too, so its years cannot be added like this.",
      formula: {
        label: "Simple interest and amount",
        latex: "SI = \\frac{P \\times R \\times T}{100}, \\qquad A = P + SI",
        symbols: [
          { symbol: "\\(P\\)", meaning: "principal, the sum lent" },
          { symbol: "\\(R\\)", meaning: "rate, percent per year" },
          { symbol: "\\(T\\)", meaning: "time in years" },
          { symbol: "\\(A\\)", meaning: "amount, principal plus interest" },
        ],
      },
      authoredExample: {
        prompt:
          "Meena lends ₹6,400 at 9% per annum simple interest for 3 years. Find the interest and the amount she gets back.",
        steps: [
          "Rate times time: \\(9 \\times 3 = 27\\), so the interest is 27% of the sum.",
          "27% of 6,400: 25% is 1,600 and 2% is 128, so the interest is \\(1600 + 128 = 1728\\).",
          "Check with the formula: \\(\\frac{6400 \\times 9 \\times 3}{100} = 64 \\times 27 = 1728\\).",
          "Amount \\(= 6400 + 1728 = 8128\\).",
        ],
        answer: "Interest ₹1,728; amount ₹8,128",
      },
      selfCheckExample: {
        prompt:
          "₹7,500 is invested at 4.5% per annum simple interest for 4 years. What is the amount at the end?",
        steps: [
          "\\(4.5 \\times 4 = 18\\), so the interest is 18% of 7,500.",
          "10% is 750 and 8% is 600, so the interest is 1,350.",
          "Amount \\(= 7500 + 1350 = 8850\\).",
        ],
        answer: "₹8,850",
      },
      practiceSet: [
        { prompt: "Find the simple interest on ₹2,000 at 6% per annum for 5 years.", answer: "₹600", method: "6 × 5 = 30% of 2,000" },
        { prompt: "Find the simple interest on ₹4,800 at 7% per annum for 2 years.", answer: "₹672", method: "14% of 4,800" },
        { prompt: "Find the amount on ₹1,500 at 8% per annum simple interest for 5 years.", answer: "₹2,100", method: "40% of 1,500 is 600; add it to 1,500" },
        { prompt: "Find the simple interest on ₹12,000 at 2.5% per annum for 6 years.", answer: "₹1,800", method: "15% of 12,000" },
      ],
      pyqExampleId: "e30e87e9-fd55-4a20-8c47-7eebdb34d2a8",
      traps: [
        {
          title: "Stopping at the wrong figure",
          body:
            "Read the last words of the stem before you start. If it says interest, stop at \\(\\frac{PRT}{100}\\); add the principal only when it asks for the amount or the total payable.",
        },
        {
          title: "Dividing by the rate or the time",
          body:
            "The rate and the time both sit on top of the fraction: \\(SI = \\frac{P \\times R \\times T}{100}\\). A printed wrong option divides by one of them, and so does a student who is rushing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruinsi-months",
      name: "Time given in months",
      intuition:
        "The rate is per year, so a part of a year earns the same part of the rate. Four months is a third of a year, so it earns a third of the yearly rate.",
      definition:
        "- Turn months into years first: \\(T = \\frac{\\text{months}}{12}\\). For example 4 months \\(= \\frac{1}{3}\\) year and 15 months \\(= \\frac{5}{4}\\) years.\n" +
        "- The interest is then \\(R \\times T\\) percent of the sum, as before: 12% a year for 4 months is \\(12 \\times \\frac{1}{3} = 4\\%\\).\n" +
        "- **To find the sum**, divide the interest by that percent: if 4% of the sum is ₹960, the sum is \\(960 \\div 0.04 = 24000\\).\n" +
        "- Write the percent for the whole period first. It keeps the months from being multiplied in as if they were years.",
      formula: {
        label: "Time in months",
        latex: "SI = \\frac{P \\times R}{100} \\times \\frac{m}{12}",
        symbols: [{ symbol: "\\(m\\)", meaning: "time in months" }],
      },
      authoredExample: {
        prompt:
          "A sum earns ₹2,700 as simple interest in 6 months at 9% per annum. Find the sum.",
        steps: [
          "6 months is \\(\\frac{1}{2}\\) year, so the interest is \\(9 \\times \\frac{1}{2} = 4.5\\%\\) of the sum.",
          "Sum \\(= 2700 \\div 0.045 = 60000\\).",
          "Check: \\(60000 \\times 0.09 = 5400\\) a year, and half of that is 2,700.",
        ],
        answer: "₹60,000",
      },
      selfCheckExample: {
        prompt: "Find the simple interest on ₹36,000 at 10% per annum for 7 months.",
        steps: [
          "One year's interest is 10% of 36,000, which is 3,600.",
          "7 months is \\(\\frac{7}{12}\\) of a year: \\(3600 \\times \\frac{7}{12} = 300 \\times 7 = 2100\\).",
        ],
        answer: "₹2,100",
      },
      practiceSet: [
        { prompt: "How many years is 15 months?", answer: "\\(\\frac{5}{4}\\) years, or 1.25 years" },
        { prompt: "Find the simple interest on ₹24,000 at 12% per annum for 4 months.", answer: "₹960", method: "12 × 4/12 = 4% of 24,000" },
        { prompt: "What sum earns ₹1,500 as simple interest in 3 months at 10% per annum?", answer: "₹60,000", method: "3 months at 10% is 2.5% of the sum; 1500 ÷ 0.025" },
        { prompt: "At 8% per annum simple interest, the interest for 18 months is what percent of the sum?", answer: "12%", method: "8 × 1.5" },
      ],
      pyqExampleId: "87cc3474-c92f-4d0c-ad5b-b666d786e765",
      traps: [
        {
          title: "Multiplying the rate by the number of months",
          body:
            "5 months at 12% is \\(12 \\times \\frac{5}{12} = 5\\%\\) of the sum, not \\(12 \\times 5 = 60\\%\\). Divide the months by 12 before multiplying by the rate.",
        },
        {
          title: "Dividing the rate by the number of months",
          body:
            "12% for 4 months is not \\(12 \\div 4 = 3\\%\\). The rate is per year, so it is split by 12 months and then multiplied by the months: \\(12 \\times \\frac{4}{12} = 4\\%\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruinsi-gap",
      name: "One sum at two rates",
      intuition:
        "When the same sum is lent at two rates for the same time, the part both loans share cancels. Only the extra rate earns the difference.",
      definition:
        "- Same principal, same time, two rates \\(R_1 > R_2\\): the difference in interest is \\(\\frac{P \\times (R_1 - R_2) \\times T}{100}\\).\n" +
        "- **Fast route:** subtract the rates first, then use the gap as one rate. 9% and 4% for 3 years is a 5% gap for 3 years, so 15% of P.\n" +
        "- The same idea works for one sum at one rate over two periods: the gap is the extra years, \\(\\frac{P \\times R \\times (T_1 - T_2)}{100}\\).\n" +
        "- The shortcut needs the same principal and the same time on both sides. If the sums or the years differ, work out each interest in full.",
      formula: {
        label: "Difference at two rates",
        latex: "SI_1 - SI_2 = \\frac{P \\times (R_1 - R_2) \\times T}{100}",
      },
      authoredExample: {
        prompt:
          "Kiran borrows ₹1,80,000 from each of two lenders, one at 4% and the other at 9% per annum simple interest, for 3 years. By how much does the interest paid to the two lenders differ?",
        steps: [
          "Gap in rates \\(= 9\\% - 4\\% = 5\\%\\).",
          "For 3 years the gap is \\(5 \\times 3 = 15\\%\\) of the sum: \\(0.15 \\times 180000 = 27000\\).",
          "Check: at 9% the interest is 48,600 and at 4% it is 21,600; \\(48600 - 21600 = 27000\\).",
        ],
        answer: "₹27,000",
      },
      selfCheckExample: {
        prompt:
          "₹75,000 is lent at 5.5% per annum and another ₹75,000 at 8% per annum, both at simple interest for 2 years. Find the difference between the two interests.",
        steps: [
          "Gap in rates \\(= 8 - 5.5 = 2.5\\%\\); for 2 years that is 5% of the sum.",
          "5% of 75,000 is 3,750.",
        ],
        answer: "₹3,750",
      },
      practiceSet: [
        { prompt: "₹50,000 is lent at 6% and an equal sum at 10% per annum simple interest for 1 year. Find the difference in interest.", answer: "₹2,000", method: "4% of 50,000" },
        { prompt: "₹40,000 is lent at 7% and an equal sum at 12% per annum simple interest for 4 years. Find the difference in interest.", answer: "₹8,000", method: "5% gap × 4 years = 20% of 40,000" },
        { prompt: "₹10,000 is lent at 5% per annum simple interest. How much more interest does it earn in 7 years than in 4 years?", answer: "₹1,500", method: "3 extra years at 5% = 15% of 10,000" },
      ],
      pyqExampleId: "30ddb107-a4fd-4e32-bd63-f80ffbe4b45f",
      traps: [
        {
          title: "Adding the two rates",
          body:
            "The question asks how much MORE one loan costs, so the rates are subtracted. 9% and 4% give a 5% gap; 13% would be the interest on both loans together.",
        },
        {
          title: "Forgetting the years after subtracting the rates",
          body:
            "A 2% gap for 3 years is 6% of the sum, not 2%. Multiply the gap by the time before taking the percent of the principal.",
        },
      ],
    },
  ],
};
