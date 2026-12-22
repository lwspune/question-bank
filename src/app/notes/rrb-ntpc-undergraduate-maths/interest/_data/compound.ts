import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_IN_COMPOUND_NOTE: SubtopicNote = {
  subtopicName: "Compound Interest",
  title: "Compound Interest",
  oneLineDefinition:
    "Compound interest adds each year's interest to the sum, so next year's interest is charged on a bigger figure and the sum is multiplied by the same growth factor every year.",
  whyItMatters:
    "Eighteen questions, 16 EASY and two MODERATE. Eight ask for the amount or the interest, five give the 2-year compound interest at 10% and ask for the simple interest, and five give a compound interest and ask for the sum or the total payable. Nearly all are two years at a round rate, so a handful of squared growth factors settles them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruinco-factor",
      name: "The growth factor: amount and interest",
      intuition:
        "At 10% a year, each year's money is 1.1 times the year before. Two years make it 1.1 times 1.1, which is 1.21 times the start, so the interest is 21% and not 20%.",
      definition:
        "- **Growth factor:** a rate of r% a year multiplies the money by \\(1 + \\frac{r}{100}\\) every year.\n" +
        "- **Amount after n years:** \\(A = P\\left(1 + \\frac{r}{100}\\right)^n\\). **Compound interest:** \\(CI = A - P\\).\n" +
        "- **Factors worth knowing:** \\(1.1^2 = 1.21\\), \\(1.2^2 = 1.44\\), \\(1.05^2 = 1.1025\\), \\(1.02^2 = 1.0404\\), \\(1.1^3 = 1.331\\).\n" +
        "- **Fraction rates are faster:** 10% is \\(\\frac{11}{10}\\), 12.5% is \\(\\frac{9}{8}\\), 20% is \\(\\frac{6}{5}\\), 25% is \\(\\frac{5}{4}\\). Multiply the sum by the fraction once per year.\n" +
        "- **Year by year:** the first year's interest is r% of the sum; each later year's is r% of the amount at the end of the year before. For 2 or 3 years this is often the quickest check.",
      formula: {
        label: "Compound amount and interest",
        latex: "A = P\\left(1 + \\frac{r}{100}\\right)^n, \\qquad CI = A - P",
        symbols: [
          { symbol: "\\(r\\)", meaning: "rate per year, compounded once a year" },
          { symbol: "\\(n\\)", meaning: "number of years" },
        ],
      },
      authoredExample: {
        prompt: "Find the compound interest on ₹6,250 at 12% per annum for 2 years, compounded annually.",
        steps: [
          "Year 1: 12% of 6,250 is 750, so the money becomes 7,000.",
          "Year 2: 12% of 7,000 is 840, so the money becomes 7,840.",
          "Compound interest \\(= 750 + 840 = 1590\\).",
          "Check with the factor: \\(6250 \\times 1.12^2 = 6250 \\times 1.2544 = 7840\\).",
        ],
        answer: "₹1,590",
      },
      selfCheckExample: {
        prompt: "Find the amount on ₹1,600 at 25% per annum for 2 years, compounded annually.",
        steps: [
          "25% is \\(\\frac{1}{4}\\), so the factor is \\(\\frac{5}{4}\\) each year.",
          "\\(1600 \\times \\frac{5}{4} = 2000\\), then \\(2000 \\times \\frac{5}{4} = 2500\\).",
        ],
        answer: "₹2,500",
      },
      practiceSet: [
        { prompt: "Find the amount on ₹500 at 10% per annum for 3 years, compounded annually.", answer: "₹665.50", method: "500 × 1.331" },
        { prompt: "Find the compound interest on ₹2,500 at 4% per annum for 2 years, compounded annually.", answer: "₹204", method: "2500 × 1.0816 = 2704" },
        { prompt: "Find the compound interest on ₹6,400 at 6.25% per annum for 2 years, compounded annually.", answer: "₹825", method: "6.25% is 1/16: 6400 × 17/16 × 17/16 = 7225" },
        { prompt: "Find the compound interest on ₹3,500 at 20% per annum for 2 years, compounded annually.", answer: "₹1,540", method: "3500 × 1.44 = 5040" },
      ],
      pyqExampleId: "7b935605-2bf0-4b36-865f-3c0e4a2ae7c9",
      traps: [
        {
          title: "Charging the same interest every year",
          body:
            "Rate times years is the simple interest rule. Under compound interest the second year's interest is bigger than the first, so 10% for 2 years is 21% of the sum, not 20%.",
        },
        {
          title: "Answering with the amount when the interest is asked",
          body:
            "\\(P\\left(1 + \\frac{r}{100}\\right)^n\\) is the amount. The compound interest is that minus the principal, so take the sum away before you pick an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruinco-twoyear",
      name: "The two-year gap between CI and SI",
      intuition:
        "In the first year both kinds of interest are the same. In the second year compound interest also earns interest on the first year's interest, and that small extra is the whole difference.",
      definition:
        "- For 2 years at r%: \\(SI = P \\times \\frac{2r}{100}\\) and \\(CI = SI + P\\left(\\frac{r}{100}\\right)^2\\).\n" +
        "- So \\(CI - SI = P\\left(\\frac{r}{100}\\right)^2\\) for 2 years.\n" +
        "- **At 10%:** CI is 21% of the sum, SI is 20%, the gap is 1%. So the simple interest is \\(\\frac{20}{21}\\) of the compound interest.\n" +
        "- **At 20%:** CI is 44%, SI is 40%, the gap is 4%. **At 5%:** CI is 10.25%, SI is 10%, the gap is 0.25%.\n" +
        "- The gap rule is for exactly 2 years. For 3 years the gap is \\(P\\left(\\frac{r}{100}\\right)^2\\left(3 + \\frac{r}{100}\\right)\\), so do not use the 2-year shortcut there.",
      formula: {
        label: "Gap between CI and SI for two years",
        latex: "CI - SI = P\\left(\\frac{r}{100}\\right)^2",
      },
      authoredExample: {
        prompt:
          "The compound interest on a sum for 2 years at 10% per annum, compounded annually, is ₹252. Find the simple interest on it for 2 years at the same rate.",
        steps: [
          "At 10% for 2 years, compound interest is 21% of the sum: \\(0.21P = 252\\), so \\(P = 1200\\).",
          "Simple interest is 20% of the sum: \\(0.2 \\times 1200 = 240\\).",
          "Fast route: \\(252 \\times \\frac{20}{21} = 12 \\times 20 = 240\\).",
          "Check: the gap \\(252 - 240 = 12\\) is 1% of 1,200.",
        ],
        answer: "₹240",
      },
      selfCheckExample: {
        prompt:
          "The compound interest on a sum for 2 years at 20% per annum, compounded annually, is ₹550. What is the simple interest on it for 2 years at the same rate?",
        steps: [
          "At 20% for 2 years, compound interest is 44% of the sum: \\(P = 550 \\div 0.44 = 1250\\).",
          "Simple interest is 40% of 1,250, which is 500.",
        ],
        answer: "₹500",
      },
      practiceSet: [
        { prompt: "Find the difference between compound and simple interest on ₹4,000 for 2 years at 10% per annum.", answer: "₹40", method: "1% of 4,000" },
        { prompt: "Find the difference between compound and simple interest on ₹8,000 for 2 years at 5% per annum.", answer: "₹20", method: "8000 × 0.05²" },
        { prompt: "The compound interest on a sum for 2 years at 10% per annum is ₹315. Find the simple interest for the same time and rate.", answer: "₹300", method: "315 × 20/21" },
        { prompt: "For 2 years at 10% per annum, compounded annually, the compound interest is what percent of the sum?", answer: "21%" },
      ],
      pyqExampleId: "e1254e5b-bac8-4bf9-ada6-2ac2d447d03d",
      traps: [
        {
          title: "Taking the simple interest as half the compound interest",
          body:
            "The two are close, not in a 1 to 2 ratio. At 10% for 2 years the simple interest is 20 parts to the compound interest's 21.",
        },
        {
          title: "Using 20% for the compound interest",
          body:
            "At 10% for 2 years the compound interest is 21% of the sum. Dividing the given compound interest by 0.2 gives a sum that is too big, and every later step inherits the slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruinco-fromci",
      name: "The sum and the amount from a given compound interest",
      intuition:
        "The compound interest is a fixed percent of the sum: the growth factor minus 1. Divide the interest by that percent to get the sum, then add the interest back for the amount.",
      definition:
        "- \\(CI = P\\left[\\left(1 + \\frac{r}{100}\\right)^n - 1\\right]\\), so \\(P = CI \\div \\left[\\left(1 + \\frac{r}{100}\\right)^n - 1\\right]\\).\n" +
        "- For 2 years the bracket is the squared factor less 1: 0.21 at 10%, 0.44 at 20%, 0.1025 at 5%, 0.0404 at 2%.\n" +
        "- **Amount payable** \\(= P + CI\\). There is no need to multiply the sum by the factor again.\n" +
        "- Read the last words of the stem: some ask for the sum, some for the total payable.",
      formula: {
        label: "Principal from compound interest",
        latex: "P = \\frac{CI}{\\left(1 + \\frac{r}{100}\\right)^n - 1}",
      },
      authoredExample: {
        prompt:
          "The compound interest on a sum for 2 years at 6% per annum, compounded annually, is ₹309. Find the sum and the total amount payable.",
        steps: [
          "\\(1.06^2 = 1.1236\\), so the interest is 12.36% of the sum.",
          "Sum \\(= 309 \\div 0.1236 = 2500\\).",
          "Amount \\(= 2500 + 309 = 2809\\).",
          "Check: 6% of 2,500 is 150; 6% of 2,650 is 159; \\(150 + 159 = 309\\).",
        ],
        answer: "Sum ₹2,500; amount ₹2,809",
      },
      selfCheckExample: {
        prompt:
          "The compound interest on a sum for 2 years at 15% per annum, compounded annually, is ₹1,290. Find the total amount payable.",
        steps: [
          "\\(1.15^2 = 1.3225\\), so the interest is 32.25% of the sum.",
          "Sum \\(= 1290 \\div 0.3225 = 4000\\).",
          "Amount \\(= 4000 + 1290 = 5290\\).",
        ],
        answer: "₹5,290",
      },
      practiceSet: [
        { prompt: "The compound interest on a sum for 2 years at 10% per annum is ₹840. Find the sum.", answer: "₹4,000", method: "840 ÷ 0.21" },
        { prompt: "The compound interest on a sum for 2 years at 20% per annum is ₹352. Find the sum.", answer: "₹800", method: "352 ÷ 0.44" },
        { prompt: "The compound interest on a sum for 2 years at 5% per annum is ₹615. Find the total amount payable.", answer: "₹6,615", method: "615 ÷ 0.1025 = 6000; add 615" },
      ],
      pyqExampleId: "c1fc7e0a-4486-47c8-bf57-38a9d7710412",
      traps: [
        {
          title: "Dividing by the growth factor instead of the factor minus 1",
          body:
            "The interest is \\(\\left(1 + \\frac{r}{100}\\right)^n - 1\\) of the sum. Dividing it by the full factor, 1.21 at 10%, mixes up the interest with the amount.",
        },
        {
          title: "Stopping at the sum when the total is asked",
          body:
            "When the stem asks for the total amount payable, the sum is only halfway. Add the compound interest to it; the sum alone is not the answer.",
        },
      ],
    },
  ],
};
