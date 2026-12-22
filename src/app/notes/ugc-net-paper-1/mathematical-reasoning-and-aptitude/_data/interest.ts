import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_MR_INTEREST_NOTE: SubtopicNote = {
  subtopicName: "Interest and discounting",
  title: "Interest and discounting",
  oneLineDefinition:
    "Simple interest adds the same amount every year, compound interest earns interest on the interest, and a series of discounts multiplies into one single discount.",
  whyItMatters:
    "9 questions, one each from nine of the 20 shifts, seven of them easy. Five are simple interest (the sum and rate from two amounts, the extra interest at a higher rate, the time to double, a sum split between two rates), one is compound interest, and three turn a series of discounts into a single discount or test statements about it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ugnmrin-simple",
      name: "Simple interest",
      intuition:
        "Simple interest is worked on the original sum every year, so the amount grows by the same step each year. Two amounts at two times give that step at once.",
      definition:
        "- **SI = P × R × T ÷ 100**, and the amount A = P + SI.\n" +
        "- **Two amounts at two times:** their difference is the interest for the years between them. Divide by those years to get one year's interest, then subtract the interest already earned from either amount to get P.\n" +
        "- **A higher rate:** \\(r\\%\\) more for \\(T\\) years brings \\(\\frac{P \\times r \\times T}{100}\\) extra.\n" +
        "- **Doubling:** the interest equals P, so R × T = 100. Tripling needs R × T = 200.\n" +
        "- **Two parts at two rates:** let \\(x\\) go at one rate and the rest at the other; write one equation for the total interest.",
      formula: {
        label: "Simple interest",
        latex: "SI = \\frac{P \\times R \\times T}{100} \\qquad A = P + SI",
        symbols: [
          { symbol: "P", meaning: "the sum lent or deposited" },
          { symbol: "R", meaning: "rate per cent a year" },
          { symbol: "T", meaning: "time in years" },
        ],
      },
      authoredExample: {
        prompt:
          "At simple interest, a sum becomes ₹5,900 in 3 years and ₹7,100 in 7 years. Find the sum and the rate.",
        steps: [
          "In the 4 years between, the amount grows by \\(7100 - 5900 = 1200\\), so one year's interest is 300.",
          "Three years' interest is 900, so the sum is \\(5900 - 900 = 5000\\).",
          "Rate \\(= \\frac{300}{5000} \\times 100 = 6\\%\\).",
        ],
        answer: "₹5,000 at 6% a year",
      },
      selfCheckExample: {
        prompt: "At what rate of simple interest does a sum double itself in 16 years?",
        steps: [
          "Doubling means the interest equals the sum, so R × T = 100.",
          "\\(R = 100 \\div 16 = 6.25\\).",
        ],
        answer: "6.25% a year",
      },
      practiceSet: [
        { prompt: "Find the simple interest on ₹2,500 at 8% a year for 3 years.", answer: "₹600" },
        { prompt: "How much more interest does ₹4,000 earn in 5 years at a rate 2% higher?", answer: "₹400" },
        { prompt: "In how many years does a sum become three times itself at 10% simple interest?", answer: "20 years" },
        { prompt: "₹2,000 is split into two parts, one at 5% and the other at 10% simple interest. The interest for one year is ₹150. How much is lent at 5%?", answer: "₹1,000", method: "\\(0.05x + 0.1(2000-x) = 150\\)." },
      ],
      pyqExampleId: "beba6105-334b-4a7f-b3c8-dfbc0b56a2e0",
      traps: [
        {
          title: "Subtracting the wrong years' interest",
          body:
            "To get the sum from the amount at 3 years, take away three years' interest, not the interest for the gap between the two amounts.",
        },
        {
          title: "Using R × T = 100 for tripling",
          body:
            "A sum doubles when the interest equals the sum, and triples when the interest is twice the sum. Tripling needs R × T = 200.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrin-compound",
      name: "Compound interest",
      intuition:
        "With compound interest, each year's interest joins the sum and earns interest in the following years, so the amount is multiplied by the same factor every year.",
      definition:
        "- **Compounded annually:** \\(A = P\\left(1 + \\frac{R}{100}\\right)^n\\), and CI = A − P.\n" +
        "- **The sum from the amount:** divide the amount by the factor.\n" +
        "- **Two years:** CI − SI \\(= P\\left(\\frac{R}{100}\\right)^2\\).\n" +
        "- For two or three years, a year-by-year check is quick and catches slips.",
      formula: {
        label: "Compound interest, compounded annually",
        latex: "A = P\\left(1 + \\frac{R}{100}\\right)^{n} \\qquad CI = A - P",
        symbols: [{ symbol: "n", meaning: "number of years" }],
      },
      authoredExample: {
        prompt: "Find the compound interest on ₹8,000 for 3 years at 5% a year, compounded annually.",
        steps: [
          "Year by year: 8000 becomes 8400, then 8820, then 9261.",
          "By the formula: \\(8000 \\times 1.05^3 = 8000 \\times 1.157625 = 9261\\).",
          "CI \\(= 9261 - 8000 = 1261\\).",
        ],
        answer: "₹1,261",
      },
      selfCheckExample: {
        prompt: "A sum amounts to ₹12,100 in 2 years at 10% compound interest, compounded annually. Find the sum.",
        steps: [
          "The factor for two years is \\(1.1^2 = 1.21\\).",
          "Sum \\(= 12100 \\div 1.21 = 10000\\).",
        ],
        answer: "₹10,000",
      },
      practiceSet: [
        { prompt: "Find the amount on ₹5,000 at 10% compound interest for 2 years.", answer: "₹6,050" },
        { prompt: "Find CI − SI on ₹10,000 for 2 years at 6%.", answer: "₹36", method: "\\(10000 \\times 0.06^2\\)." },
        { prompt: "Find the amount on ₹1,000 at 20% compound interest for 3 years.", answer: "₹1,728" },
        { prompt: "A sum doubles in 4 years at compound interest. In how many years does it become four times itself?", answer: "8 years", method: "Two doublings." },
      ],
      pyqExampleId: "503b24e3-259e-4394-bcec-91375dfc8acf",
      traps: [
        {
          title: "Working compound interest as simple",
          body:
            "On ₹1,000 at 10%, the second year earns ₹110, not ₹100, because the first year's interest has joined the sum.",
        },
        {
          title: "Giving the amount when the interest is asked",
          body:
            "The formula gives the amount. Subtract the sum when the question asks for the interest, and do not subtract when it asks for the amount.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrin-discounts",
      name: "A series of discounts as one discount",
      intuition:
        "After a discount of \\(d\\%\\) the buyer pays \\((100-d)\\%\\). The next discount takes its share from that smaller price, so a series of discounts is always less than their sum.",
      definition:
        "- **Price paid** on 100 after discounts \\(d_1, d_2, d_3\\): \\(100\\left(1 - \\frac{d_1}{100}\\right)\\left(1 - \\frac{d_2}{100}\\right)\\left(1 - \\frac{d_3}{100}\\right)\\).\n" +
        "- **Single equivalent discount** = 100 minus that price paid.\n" +
        "- The order of the discounts does not matter.\n" +
        "- **Two discounts:** \\(d_1 + d_2 - \\frac{d_1 d_2}{100}\\).\n" +
        "- **The marked price from the final price:** divide the final price by the product of the factors.",
      formula: {
        label: "Single discount equal to three discounts",
        latex: "D = 100 - 100\\left(1 - \\frac{d_1}{100}\\right)\\left(1 - \\frac{d_2}{100}\\right)\\left(1 - \\frac{d_3}{100}\\right)",
      },
      authoredExample: {
        prompt: "Three successive discounts of 20%, 25% and 10% are equal to what single discount?",
        steps: [
          "On 100 the buyer pays \\(100 \\times 0.8 \\times 0.75 \\times 0.9 = 54\\).",
          "The single discount is \\(100 - 54 = 46\\%\\), well below the sum of 55%.",
        ],
        answer: "46%",
      },
      selfCheckExample: {
        prompt: "After successive discounts of 10% and 20%, an article sells for ₹576. What is its marked price?",
        steps: [
          "The buyer pays \\(0.9 \\times 0.8 = 0.72\\) of the marked price.",
          "Marked price \\(= 576 \\div 0.72 = 800\\).",
        ],
        answer: "₹800",
      },
      practiceSet: [
        { prompt: "Two successive discounts of 25% each equal what single discount?", answer: "43.75%" },
        { prompt: "An article marked ₹500 gets discounts of 10% and then 4%. What is the selling price?", answer: "₹432" },
        { prompt: "Which saves a buyer more: one discount of 30%, or 20% followed by 10%?", answer: "One discount of 30%", method: "20% then 10% is only 28%." },
        { prompt: "Three successive discounts of 50% each equal what single discount?", answer: "87.5%" },
      ],
      pyqExampleId: "b784e7e2-bc1b-44d6-9e1e-61efc5610ec6",
      traps: [
        {
          title: "Adding the discounts",
          body:
            "Discounts of 10%, 20% and 30% are not 60% together. The buyer pays \\(100 \\times 0.9 \\times 0.8 \\times 0.7 = 50.4\\), a single discount of 49.6%.",
        },
        {
          title: "Giving the price paid as the discount",
          body:
            "If the buyer pays 54 out of 100, the discount is 46%, not 54%. The options often carry the price paid as a trap, so subtract from 100 at the end.",
        },
      ],
    },
  ],
};
