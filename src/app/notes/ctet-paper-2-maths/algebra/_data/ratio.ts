import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_AL_RATIO_NOTE: SubtopicNote = {
  subtopicName: "Ratio and Proportion",
  title: "Ratio and Proportion, Profit and Loss, Discount and Interest",
  oneLineDefinition:
    "Comparing quantities: ratios and proportions, the cost price behind a profit or a loss, the marked price behind a discount, and the amount a sum grows to at simple or compound interest.",
  whyItMatters:
    "17 questions, from all eight CTET Paper II papers, the August 2023 paper to the 1 March 2026 paper, two or three in each. Compound interest leads: part-year and half-yearly compounding, and a simple interest sum carried over to compound interest. Then two articles sold at a profit and a loss, the marked price and discount, and three on ratio, proportion and inverse variation. Most are moderate, a single percentage step from a wrong option.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2malra-proportion",
      name: "Ratio, proportion and inverse variation",
      intuition:
        "Four numbers are in proportion when the first two make the same ratio as the last two. Turn that into one equation by cross-multiplying, and most of these questions become a line of algebra.",
      definition:
        "- Numbers in the ratio \\(2 : 3 : 4\\) can be written as \\(2k\\), \\(3k\\) and \\(4k\\) for some number \\(k\\). Find \\(k\\) from the one fact given.\n" +
        "- \\(a, b, c, d\\) are **in proportion** when \\(a : b = c : d\\). Then the **product of the extremes equals the product of the means**: \\(ad = bc\\).\n" +
        "- In **direct proportion** the ratio \\(\\tfrac{x}{y}\\) stays the same: more of one means more of the other.\n" +
        "- In **inverse proportion** the product \\(xy\\) stays the same: as one grows the other shrinks, so \\(x_1 y_1 = x_2 y_2\\).",
      formula: {
        label: "Proportion and inverse proportion",
        latex: "a : b = c : d \\ \\text{means} \\ ad = bc, \\qquad x_1 y_1 = x_2 y_2",
      },
      authoredExample: {
        prompt:
          "What number must be added to each of 2, 7, 5 and 11 so that the four numbers obtained, in this order, are in proportion?",
        steps: [
          "Let the number be \\(x\\). Then \\((2+x) : (7+x) = (5+x) : (11+x)\\).",
          "Product of extremes equals product of means: \\((2+x)(11+x) = (7+x)(5+x)\\).",
          "Expand: \\(22 + 13x + x^2 = 35 + 12x + x^2\\). The \\(x^2\\) terms cancel, leaving \\(x = 13\\).",
          "Check: the numbers are 15, 20, 18 and 24, and \\(15 : 20 = 3 : 4 = 18 : 24\\).",
        ],
        answer: "13",
      },
      selfCheckExample: {
        prompt:
          "12 workers build a wall in 10 days. Working at the same rate, how many days will 15 workers take?",
        steps: [
          "More workers take fewer days, so this is inverse proportion: workers × days stays the same.",
          "\\(12 \\times 10 = 120\\), so \\(15 \\times d = 120\\).",
        ],
        answer: "8 days",
      },
      practiceSet: [
        { prompt: "Are 6, 9, 10 and 15 in proportion?", answer: "Yes", method: "\\(6 \\times 15 = 90\\) and \\(9 \\times 10 = 90\\)." },
        { prompt: "Find \\(x\\) if \\(3 : x = 12 : 20\\).", answer: "\\(x = 5\\)", method: "\\(12x = 60\\)." },
        { prompt: "\\(y\\) varies inversely as \\(x\\), and \\(y = 8\\) when \\(x = 3\\). Find \\(y\\) when \\(x = 4\\).", answer: "\\(y = 6\\)", method: "\\(xy = 24\\)." },
        { prompt: "Three numbers are in the ratio \\(1 : 2 : 3\\) and the sum of their squares is 126. Find the sum of the numbers.", answer: "18", method: "\\(14k^2 = 126\\), so \\(k = 3\\) and the sum is \\(6k\\)." },
      ],
      pyqExampleId: "d5b2b9a5-868a-4855-9439-a79e1aa8cb83",
      traps: [
        {
          title: "Inverse means the product is fixed",
          body: "When \\(x\\) varies inversely as \\(y\\), multiply the given pair and divide by the new value. Setting up \\(\\tfrac{x}{y}\\) as fixed is direct proportion and gives a wrong option.",
        },
        {
          title: "Add the number to all four terms",
          body: "In 'when \\(x\\) is added to each of the numbers', every one of the four numbers changes. Then cross-multiply; the \\(x^2\\) terms always cancel, so the equation is linear.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2malra-profit",
      name: "Cost price from a profit or a loss",
      intuition:
        "Profit and loss per cent are always worked on the cost price. So when only the selling price is given, the first job is to get back to the cost price.",
      definition:
        "- **Profit** = selling price minus cost price; **loss** = cost price minus selling price.\n" +
        "- **Profit % and loss % are on the cost price**: profit % = \\(\\tfrac{\\text{profit}}{\\text{CP}} \\times 100\\).\n" +
        "- Sold at a profit of \\(g\\%\\): SP = CP × \\(\\left(1 + \\tfrac{g}{100}\\right)\\), so CP = SP ÷ \\(\\left(1 + \\tfrac{g}{100}\\right)\\).\n" +
        "- Sold at a loss of \\(l\\%\\): CP = SP ÷ \\(\\left(1-\\tfrac{l}{100}\\right)\\).\n" +
        "- **Two articles:** find each cost price, add the cost prices, add the selling prices, then compare the totals.",
      formula: {
        label: "Cost price from the selling price",
        latex: "\\text{CP} = \\dfrac{\\text{SP}}{1 + \\frac{g}{100}} \\ (\\text{profit}), \\qquad \\text{CP} = \\dfrac{\\text{SP}}{1-\\frac{l}{100}} \\ (\\text{loss})",
      },
      authoredExample: {
        prompt:
          "Two chairs are sold for ₹ 600 each. One is sold at a profit of 20% and the other at a loss of 20%. Find the overall profit or loss per cent.",
        steps: [
          "First chair: CP = \\(600 \\div 1.2 = 500\\) rupees.",
          "Second chair: CP = \\(600 \\div 0.8 = 750\\) rupees.",
          "Total CP = ₹ 1,250 and total SP = ₹ 1,200, so there is a loss of ₹ 50.",
          "Loss % = \\(\\tfrac{50}{1250} \\times 100 = 4\\%\\).",
        ],
        answer: "A loss of 4%",
      },
      selfCheckExample: {
        prompt: "An article is sold for ₹ 459 at a loss of 15%. Find its cost price.",
        steps: ["A 15% loss means SP is 85% of CP.", "CP = \\(459 \\div 0.85\\)."],
        answer: "₹ 540",
      },
      practiceSet: [
        { prompt: "An article costing ₹ 800 is sold at a profit of 12%. Find the selling price.", answer: "₹ 896" },
        { prompt: "An article is sold for ₹ 690 at a profit of 15%. Find its cost price.", answer: "₹ 600" },
        { prompt: "An article is sold for ₹ 561 at a loss of 15%. Find its cost price.", answer: "₹ 660" },
        { prompt: "Two articles bought for ₹ 400 and ₹ 600 are sold together for ₹ 1,100. Find the profit per cent.", answer: "10%", method: "Profit ₹ 100 on a cost of ₹ 1,000." },
      ],
      pyqExampleId: "05cde1cd-db63-475b-a0c0-87fa73edcde6",
      traps: [
        {
          title: "A gain and a loss do not cancel as percentages",
          body: "A 25% gain on one article and a 15% loss on another is not a 10% gain: the two percentages are on different cost prices. Find both cost prices in rupees and compare totals.",
        },
        {
          title: "Equal gain and loss on the same selling price is always a loss",
          body: "Sell two articles at the same price, one at \\(x\\%\\) profit and one at \\(x\\%\\) loss, and the loss article cost more. So the overall result is a loss, never 'no profit no loss'.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2malra-discount",
      name: "Marked price and discount",
      intuition:
        "A discount is taken off the marked price, while a profit is measured on the cost price. Questions mix the two, so keep three prices apart: cost price, marked price and selling price.",
      definition:
        "- **Discount** is a reduction given on the **marked price** (MP): discount = MP minus sale price.\n" +
        "- A discount of \\(d\\%\\) is \\(d\\%\\) of the marked price, so SP = MP × \\(\\left(1-\\tfrac{d}{100}\\right)\\). A 24% discount leaves 76% of MP.\n" +
        "- Marked 25% above cost: MP = CP × 1.25.\n" +
        "- A further flat discount (a cash discount of a fixed amount) is taken off the price left after the first discount.\n" +
        "- The profit is still SP minus CP, and profit % is still on CP.",
      formula: {
        label: "Selling price after a discount",
        latex: "\\text{SP} = \\text{MP}\\left(1-\\dfrac{d}{100}\\right), \\qquad \\text{profit}\\,\\% = \\dfrac{\\text{SP}-\\text{CP}}{\\text{CP}} \\times 100",
      },
      authoredExample: {
        prompt:
          "A cooler costs a dealer ₹ 1,200. He marks it 30% above the cost price and sells it at a discount of 15% on the marked price. Find his profit per cent.",
        steps: [
          "MP = \\(1200 \\times 1.3 = 1560\\) rupees.",
          "A 15% discount leaves 85%: SP = \\(1560 \\times 0.85 = 1326\\) rupees.",
          "Profit = \\(1326-1200 = 126\\) rupees.",
          "Profit % = \\(\\tfrac{126}{1200} \\times 100 = 10.5\\%\\).",
        ],
        answer: "10.5%",
      },
      selfCheckExample: {
        prompt: "A shirt is sold for ₹ 540 after a discount of 10%. Find its marked price.",
        steps: ["SP is 90% of MP.", "MP = \\(540 \\div 0.9\\)."],
        answer: "₹ 600",
      },
      practiceSet: [
        { prompt: "A bag is marked at ₹ 1,450 and a discount of 10% is given. What does the customer pay?", answer: "₹ 1,305" },
        { prompt: "A table is sold for ₹ 3,040 after a discount of 5%. Find its marked price.", answer: "₹ 3,200" },
        { prompt: "A lamp marked at ₹ 900 is sold at a discount of 20% and a further cash discount of ₹ 70. Find the selling price.", answer: "₹ 650" },
        { prompt: "An article costing ₹ 500 is sold for ₹ 552 after an 8% discount. Find the profit per cent if it had been sold at its marked price.", answer: "20%", method: "MP = \\(552 \\div 0.92 = 600\\)." },
      ],
      pyqExampleId: "85149ca4-dc85-4537-872b-d434615e1610",
      traps: [
        {
          title: "The discount is on the marked price",
          body: "Take the discount per cent of the marked price, never of the cost price. Then take the profit per cent of the cost price, never of the marked price.",
        },
        {
          title: "Two discounts are not simply added",
          body: "20% followed by 10% leaves \\(0.8 \\times 0.9 = 0.72\\) of the marked price, a total discount of 28%, not 30%. A flat cash discount comes off the price that is already reduced.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2malra-si-ci",
      name: "Simple interest and compound interest",
      intuition:
        "Simple interest is the same every year, because it is always on the first sum. Compound interest grows, because each year's interest is added to the sum and earns interest too.",
      definition:
        "- **Simple interest**: SI = \\(\\tfrac{P \\times R \\times T}{100}\\), and the amount is \\(P + \\text{SI}\\). For 4 years at 10% the SI is 40% of the sum, so the amount is \\(1.4P\\).\n" +
        "- **Compound interest** (compounded annually): the amount is \\(A = P\\left(1 + \\tfrac{R}{100}\\right)^n\\), and CI = \\(A-P\\).\n" +
        "- Factors to know: \\(1.1^2 = 1.21\\), \\(1.1^3 = 1.331\\), \\(1.2^2 = 1.44\\), \\(1.05^2 = 1.1025\\), \\(1.15^2 = 1.3225\\).\n" +
        "- **A common pattern:** one fact (an SI amount or a CI amount) gives the principal or the time; the question then asks for the other kind of interest on the same sum.",
      formula: {
        label: "Simple and compound interest",
        latex: "\\text{SI} = \\dfrac{PRT}{100}, \\qquad A = P\\left(1 + \\dfrac{R}{100}\\right)^n",
        symbols: [
          { symbol: "P", meaning: "principal (the sum)" },
          { symbol: "R", meaning: "rate per cent per annum" },
          { symbol: "T, n", meaning: "time in years" },
        ],
      },
      authoredExample: {
        prompt:
          "₹ 5,000 amounts to ₹ 6,200 in 3 years at simple interest. At the same rate, what will ₹ 5,000 amount to in 2 years, compounded annually?",
        steps: [
          "SI = \\(6200-5000 = 1200\\) rupees.",
          "\\(1200 = \\tfrac{5000 \\times R \\times 3}{100} = 150R\\), so \\(R = 8\\%\\).",
          "Compounded annually: \\(A = 5000 \\times 1.08^2 = 5000 \\times 1.1664 = 5832\\).",
        ],
        answer: "₹ 5,832",
      },
      selfCheckExample: {
        prompt:
          "A sum amounts to ₹ 4,840 in 2 years at 10% per annum, compounded annually. Find the simple interest on the same sum at 10% for 3 years.",
        steps: ["\\(1.21P = 4840\\), so \\(P = 4000\\).", "SI = \\(\\tfrac{4000 \\times 10 \\times 3}{100}\\)."],
        answer: "₹ 1,200",
      },
      practiceSet: [
        { prompt: "Find the simple interest on ₹ 2,500 at 6% per annum for 4 years.", answer: "₹ 600" },
        { prompt: "Find the amount on ₹ 10,000 at 5% per annum for 2 years, compounded annually.", answer: "₹ 11,025" },
        { prompt: "Find the compound interest on ₹ 6,000 at 10% per annum for 2 years, compounded annually.", answer: "₹ 1,260" },
        { prompt: "Find the difference between the compound interest and the simple interest on ₹ 5,000 at 10% per annum for 2 years.", answer: "₹ 50", method: "CI = ₹ 1,050, SI = ₹ 1,000." },
      ],
      pyqExampleId: "5648899f-1d83-4779-abc4-fe4bebfbdb5d",
      traps: [
        {
          title: "Compound interest is not rate × years",
          body: "At 10% for 2 years the compound interest is 21% of the sum, not 20%. The 20% figure is the simple interest, and an option is often built on it.",
        },
        {
          title: "Amount and interest are different answers",
          body: "Read whether the question asks for the amount or the interest. The amount includes the principal; the interest is the amount minus the principal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2malra-part-year",
      name: "Half-yearly and part-year compounding",
      intuition:
        "Compounded half-yearly, interest is added every six months, so the year has two rounds at half the rate. A part of a year at the end gets one short round at the matching part of the rate.",
      definition:
        "- **Compounded half-yearly:** the rate per half-year is \\(\\tfrac{R}{2}\\%\\) and the number of rounds is \\(2n\\). 16% per annum for \\(1\\tfrac{1}{2}\\) years is 8% for 3 rounds.\n" +
        "- **Part of a year, compounded annually:** compound over the whole years first. For the part left, a fraction \\(f\\) of a year, add \\(fR\\%\\) of the amount reached. For \\(2\\tfrac{1}{3}\\) years at 15%, the last round is 5%.\n" +
        "- Half-yearly gives more than annual for the same rate and time, because interest starts earning sooner.",
      formula: {
        label: "Half-yearly and part-year amount",
        latex: "A = P\\left(1 + \\dfrac{R}{200}\\right)^{2n}, \\qquad A = P\\left(1 + \\dfrac{R}{100}\\right)^{n}\\left(1 + \\dfrac{fR}{100}\\right)",
        symbols: [
          { symbol: "n", meaning: "number of whole years" },
          { symbol: "f", meaning: "the part of a year left over" },
        ],
      },
      authoredExample: {
        prompt:
          "₹ 10,000 is lent at 10% per annum for \\(2\\tfrac{1}{2}\\) years, interest compounded annually. Find the amount.",
        steps: [
          "Two whole years: \\(10000 \\times 1.1^2 = 10000 \\times 1.21 = 12100\\) rupees.",
          "Half a year is left, so the last round is half the rate: 5%.",
          "\\(12100 \\times 1.05 = 12705\\).",
        ],
        answer: "₹ 12,705",
      },
      selfCheckExample: {
        prompt: "Find the amount on ₹ 4,000 at 10% per annum for 1 year, compounded half-yearly.",
        steps: ["5% per half-year, 2 rounds.", "\\(4000 \\times 1.05^2 = 4000 \\times 1.1025\\)."],
        answer: "₹ 4,410 (annual compounding would give ₹ 4,400)",
      },
      practiceSet: [
        { prompt: "At 16% per annum compounded half-yearly for 2 years, what are the rate per round and the number of rounds?", answer: "8% per round, 4 rounds" },
        { prompt: "Find the amount on ₹ 2,000 at 20% per annum for 1 year, compounded half-yearly.", answer: "₹ 2,420" },
        { prompt: "Find the amount on ₹ 6,000 at 10% per annum for \\(1\\tfrac{1}{2}\\) years, compounded annually.", answer: "₹ 6,930", method: "\\(6600 \\times 1.05\\)." },
        { prompt: "₹ 8,000 amounts to ₹ 9,261 in \\(1\\tfrac{1}{2}\\) years, compounded half-yearly. Find the rate per annum.", answer: "10%", method: "\\(\\tfrac{9261}{8000} = 1.05^3\\), so 5% per half-year." },
      ],
      pyqExampleId: "77c200c4-12d9-413c-b4fa-8a4fa9c09acf",
      traps: [
        {
          title: "Halve the rate and double the rounds",
          body: "Half-yearly at 12% for \\(1\\tfrac{1}{2}\\) years is \\(1.06^3\\), not \\(1.12^{1.5}\\) and not \\(1.06^{1.5}\\). Change both the rate and the number of rounds.",
        },
        {
          title: "Do not stop at the whole years",
          body: "For \\(2\\tfrac{1}{3}\\) years, the amount after 2 years is printed as an option. The last third of a year still earns a third of the rate on that amount.",
        },
      ],
    },
  ],
};
