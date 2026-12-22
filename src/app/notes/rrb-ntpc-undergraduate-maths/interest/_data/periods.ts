import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_IN_PERIODS_NOTE: SubtopicNote = {
  subtopicName: "Compound Rate, Time and Half-Yearly Periods",
  title: "Compound Rate, Time and Half-Yearly Periods",
  oneLineDefinition:
    "Compound interest run backwards: the sum, the rate or the years from an amount, the rate from two amounts a year apart, and what changes when interest is added every half-year or for part of a year.",
  whyItMatters:
    "Twelve questions, six EASY and six MODERATE: this page holds six of the chapter's nine MODERATE rows. Five work back from an amount, three use consecutive amounts or a sum that triples, and four compound half-yearly or for a part year. The work is recognising a growth factor such as 1.1025 or 1.728 as a square or a cube.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruinpe-backward",
      name: "The sum, rate or years from a compound amount",
      intuition:
        "Divide the amount by the sum and you get the growth factor. Recognise it as a square or a cube of 1 plus the rate, and the rate and the years drop out together.",
      definition:
        "- **The sum:** \\(P = A \\div \\left(1 + \\frac{r}{100}\\right)^n\\). At 10% for 2 years, divide by 1.21.\n" +
        "- **The rate or the years:** work out \\(\\frac{A}{P}\\) and match it to a power you know.\n" +
        "- **Squares to know:** \\(1.0404 = 1.02^2\\), \\(1.1025 = 1.05^2\\), \\(1.1236 = 1.06^2\\), \\(1.21 = 1.1^2\\), \\(1.44 = 1.2^2\\). **Cubes:** \\(1.331 = 1.1^3\\), \\(1.728 = 1.2^3\\).\n" +
        "- **Option check:** when the ratio is not one you know, multiply the sum up one year at a time at each offered rate. The right option lands on the amount exactly.\n" +
        "- If the compound interest is asked after the sum is found, it is \\(A - P\\). Round the sum only at the very end.",
      formula: {
        label: "Growth factor from the amount",
        latex: "\\left(1 + \\frac{r}{100}\\right)^n = \\frac{A}{P}",
      },
      authoredExample: {
        prompt:
          "₹15,000 becomes ₹16,854 in 2 years at compound interest, compounded annually. Find the rate per annum.",
        steps: [
          "\\(\\frac{16854}{15000} = 1.1236\\).",
          "\\(1.1236 = 1.06^2\\), so \\(1 + \\frac{r}{100} = 1.06\\) and the rate is 6%.",
          "Check: \\(15000 \\times 1.06 = 15900\\), and \\(15900 \\times 1.06 = 16854\\).",
        ],
        answer: "6% per annum",
      },
      selfCheckExample: {
        prompt:
          "A sum becomes ₹11,979 in 3 years at 10% per annum compound interest, compounded annually. Find the sum.",
        steps: [
          "At 10% for 3 years the factor is \\(1.1^3 = 1.331\\).",
          "Sum \\(= 11979 \\div 1.331 = 9000\\).",
          "Check: \\(9000 \\to 9900 \\to 10890 \\to 11979\\).",
        ],
        answer: "₹9,000",
      },
      practiceSet: [
        { prompt: "₹6,250 becomes ₹9,000 in 2 years at compound interest, compounded annually. Find the rate.", answer: "20%", method: "9000 ÷ 6250 = 1.44 = 1.2²" },
        { prompt: "A sum becomes ₹13,310 in 3 years at 10% per annum, compounded annually. Find the sum.", answer: "₹10,000", method: "13310 ÷ 1.331" },
        { prompt: "₹80,000 at 2% per annum, compounded annually, becomes ₹83,232. For how many years was it invested?", answer: "2 years", method: "83232 ÷ 80000 = 1.0404 = 1.02²" },
      ],
      pyqExampleId: "c3d6e1ba-a686-411d-b145-017507222373",
      traps: [
        {
          title: "Splitting the growth evenly over the years",
          body:
            "A factor of 1.44 over 2 years is a rate of 20%, not \\(44 \\div 2 = 22\\%\\). Take the square root of the factor, never half of the growth.",
        },
        {
          title: "Cutting 33.1% from a 3-year amount",
          body:
            "A sum that grows to ₹13,310 at 10% for 3 years is \\(13310 \\div 1.331\\). Taking 33.1% off ₹13,310 gives a smaller, wrong figure, because the percent belongs to the sum and not to the amount.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruinpe-stretch",
      name: "Consecutive amounts and a sum that multiplies",
      intuition:
        "Under compound interest every year multiplies the money by the same factor. So two amounts a year apart give the rate directly, and equal stretches of time multiply the sum by the same number each time.",
      definition:
        "- **Consecutive amounts:** the amount after year \\(n + 1\\) is the amount after year \\(n\\) times \\(1 + \\frac{r}{100}\\). So the rate is the rise divided by the EARLIER amount.\n" +
        "- With the rate known, the sum is any amount divided back by the factor once for each year.\n" +
        "- **Multiples:** if a sum becomes \\(k\\) times itself in \\(t\\) years, it becomes \\(k^2\\) times in \\(2t\\) years and \\(k^3\\) times in \\(3t\\) years.\n" +
        "- This rule is for compound interest only. Under simple interest the growth adds instead of multiplying: a sum that doubles in \\(t\\) years becomes \\(k\\) times in \\((k - 1)t\\) years.",
      formula: {
        label: "Rate from two amounts a year apart",
        latex: "\\frac{r}{100} = \\frac{A_{n+1} - A_n}{A_n}",
      },
      authoredExample: {
        prompt:
          "At compound interest, compounded annually, a sum amounts to ₹12,100 after 2 years and to ₹13,310 after 3 years. Find the rate and the sum.",
        steps: [
          "The third year adds \\(13310 - 12100 = 1210\\), earned on the 12,100 at the end of year 2.",
          "Rate \\(= \\frac{1210}{12100} \\times 100 = 10\\%\\).",
          "Sum \\(= \\frac{12100}{1.1^2} = \\frac{12100}{1.21} = 10000\\).",
        ],
        answer: "Rate 10%; sum ₹10,000",
      },
      selfCheckExample: {
        prompt: "A sum doubles in 5 years at compound interest. In how many years will it become 8 times itself?",
        steps: [
          "\\(8 = 2^3\\), so it needs three doublings.",
          "\\(3 \\times 5 = 15\\) years.",
        ],
        answer: "15 years",
      },
      practiceSet: [
        { prompt: "At compound interest, compounded annually, a sum amounts to ₹5,000 after 3 years and ₹5,750 after 4 years. Find the rate.", answer: "15%", method: "750 ÷ 5000" },
        { prompt: "A sum becomes 4 times itself in 8 years at compound interest. In how many years will it become 16 times itself?", answer: "16 years", method: "16 = 4²" },
        { prompt: "At compound interest, compounded annually, a sum amounts to ₹2,500 after 4 years and ₹2,625 after 5 years. Find the rate.", answer: "5%", method: "125 ÷ 2500" },
      ],
      pyqExampleId: "bf777606-1e51-4033-be1f-f8480b2d5ab8",
      traps: [
        {
          title: "Counting the doublings as added years",
          body:
            "A sum that doubles in 5 years at compound interest is 8 times itself in 15 years. The simple interest rule, \\((8 - 1) \\times 5 = 35\\) years, does not apply when interest earns interest.",
        },
        {
          title: "Dividing the rise by the later amount",
          body:
            "The year's interest is earned on the amount at the START of that year. Divide the rise by the earlier amount: 1,210 on 12,100 is 10%, while 1,210 on 13,310 is not a round rate at all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruinpe-halfyear",
      name: "Half-yearly compounding and part years",
      intuition:
        "Half-yearly compounding means a shorter period: half the rate, added twice as often. A part year at the end gets only its share of the yearly rate, once.",
      definition:
        "- **Half-yearly:** rate per period \\(= \\frac{r}{2}\\), number of periods \\(= 2n\\). So \\(A = P\\left(1 + \\frac{r}{200}\\right)^{2n}\\).\n" +
        "- **Quarterly:** rate \\(\\frac{r}{4}\\) per period, \\(4n\\) periods.\n" +
        "- **A rate from a half-yearly amount:** find the rate per half-year from the factor, then double it for the yearly rate.\n" +
        "- **A part year when interest is added yearly:** compound the whole years, then add the part of a year's interest on that amount. For 2 years 3 months at 12.5%, the last 3 months earn \\(12.5 \\times \\frac{3}{12} = 3.125\\%\\).\n" +
        "- Half-yearly compounding always gives a little more than yearly compounding at the same yearly rate.",
      formula: {
        label: "Half-yearly compounding",
        latex: "A = P\\left(1 + \\frac{r}{200}\\right)^{2n}",
      },
      authoredExample: {
        prompt: "Find the amount on ₹15,000 for 1 year at 16% per annum, compounded half-yearly.",
        steps: [
          "Rate per half-year \\(= 16 \\div 2 = 8\\%\\); 1 year is 2 half-years.",
          "First half: 8% of 15,000 is 1,200, giving 16,200.",
          "Second half: 8% of 16,200 is 1,296, giving 17,496.",
          "Check: \\(15000 \\times 1.08^2 = 15000 \\times 1.1664 = 17496\\).",
        ],
        answer: "₹17,496",
      },
      selfCheckExample: {
        prompt:
          "Find the compound interest on ₹8,000 for \\(1\\frac{1}{2}\\) years at 20% per annum, compounded annually.",
        steps: [
          "One whole year at 20%: \\(8000 \\times 1.2 = 9600\\).",
          "The last half year earns half the rate, 10%, on 9,600: 960, giving 10,560.",
          "Compound interest \\(= 10560 - 8000 = 2560\\).",
        ],
        answer: "₹2,560",
      },
      practiceSet: [
        { prompt: "What is the rate per period for 12% per annum compounded half-yearly?", answer: "6%" },
        { prompt: "How many periods are there in 2 years when interest is compounded half-yearly?", answer: "4" },
        { prompt: "Find the amount on ₹5,000 for 1 year at 12% per annum, compounded half-yearly.", answer: "₹5,618", method: "5000 × 1.06² = 5000 × 1.1236" },
        { prompt: "At 20% per annum compounded half-yearly, in how many years does ₹2,000 become ₹2,662?", answer: "1.5 years", method: "10% a half-year; 2662 ÷ 2000 = 1.331 = 1.1³, so 3 half-years" },
      ],
      pyqExampleId: "0e479332-048f-45da-b8df-b8c1e3d88d64",
      traps: [
        {
          title: "Counting years instead of half-years",
          body:
            "Half-yearly for 2 years is 4 periods at half the rate. Using half the rate for only 2 periods gives less than even yearly compounding would.",
        },
        {
          title: "Giving the leftover months a whole year's rate",
          body:
            "When interest is added once a year, a leftover 3 months earns a quarter of the yearly rate, not the whole rate. Only the whole years are compounded at the full rate.",
        },
        {
          title: "Reporting the half-yearly rate as the yearly rate",
          body:
            "If the factor shows 15% per half-year, the yearly rate is 30%. Stopping at 15% answers a question the stem did not ask.",
        },
      ],
    },
  ],
};
