import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_IN_FRACTION_NOTE: SubtopicNote = {
  subtopicName: "Interest as a Fraction of the Sum",
  title: "Interest as a Fraction of the Sum",
  oneLineDefinition:
    "Under simple interest, rate times years is the total interest as a percent of the sum, so a sum that doubles, a change of rate or a loan at two rates is one percent sum.",
  whyItMatters:
    "Nine questions in the bank, six EASY and three MODERATE, seven of them from the 2025 shifts. None needs the full formula: each one gives or asks the interest as a share of the sum. Add up the percents, and the sum or the rate is one division away.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslinfr-times",
      name: "A sum that becomes n times itself",
      intuition:
        "A sum that becomes 3 times itself has gained twice itself as interest. Simple interest adds the same share every year, so the years needed grow in step with the interest gained, not with the final multiple.",
      definition:
        "- \"Becomes n times itself\" means the interest is \\((n - 1)\\) times the sum, that is \\((n - 1) \\times 100\\%\\).\n" +
        "- So \\(R \\times T = (n - 1) \\times 100\\). Doubling means \\(R \\times T = 100\\).\n" +
        "- \"Amounts to 140% of itself\" means the interest is 40% of the sum.\n" +
        "- \"The interest is \\(\\frac{2}{5}\\) of the sum\" means \\(R \\times T = 40\\).\n" +
        "- **Fast route**: the time is proportional to the interest gained. If a sum gains 2 times itself in 12 years, it gains 5 times itself in \\(12 \\times \\frac{5}{2} = 30\\) years. This works for simple interest only; compound interest multiplies, it does not add.",
      formula: {
        label: "Sum becomes n times itself",
        latex: "R \\times T = (n - 1) \\times 100",
      },
      authoredExample: {
        prompt: "A sum becomes 3 times itself in 16 years at simple interest. Find the rate per annum.",
        steps: [
          "Becoming 3 times means the interest is 2 times the sum, which is 200%.",
          "\\(R \\times 16 = 200\\), so \\(R = 12.5\\%\\).",
        ],
        answer: "12.5% per annum",
      },
      selfCheckExample: {
        prompt: "At 8% per annum simple interest, in how many years does a sum become 3 times itself?",
        steps: ["The interest must be 200% of the sum.", "\\(T = \\frac{200}{8} = 25\\) years."],
        answer: "25 years",
      },
      practiceSet: [
        {
          prompt: "A sum becomes 4 times itself in 15 years at simple interest. In how many years will it become 7 times itself?",
          answer: "30 years (interest 3 times in 15 years, so 6 times in 30)",
        },
        { prompt: "At what rate of simple interest does a sum double in 8 years?", answer: "12.5% per annum" },
        { prompt: "The simple interest on a sum for 5 years is \\(\\frac{2}{5}\\) of the sum. Find the rate.", answer: "8% per annum (40% over 5 years)" },
        { prompt: "A sum amounts to 130% of itself in 6 years at simple interest. Find the rate.", answer: "5% per annum" },
      ],
      pyqExampleId: "2a71407c-d132-4952-902b-c282ce782916",
      traps: [
        {
          title: "Taking n times as an interest of n times",
          body:
            "A sum that becomes 4 times itself has earned 3 times itself, not 4. The rate times the time is 300, so at 10% it takes 30 years, not 40.",
        },
        {
          title: "Scaling the multiple instead of the interest",
          body:
            "If 4 times takes 15 years, 7 times does not take \\(15 \\times \\frac{7}{4}\\) years. Scale the interest: 3 times the sum in 15 years becomes 6 times the sum in 30 years.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslinfr-rates",
      name: "A change of rate and different rates in different years",
      intuition:
        "Each year at simple interest adds its own rate as a percent of the sum. So a loan at 6% for three years and 9% for two more has earned \\(18 + 18 = 36\\%\\) of the sum, and a rate that is 2% higher adds 2% of the sum for every year.",
      definition:
        "- **Different rates in different periods**: total percent \\(= R_1 T_1 + R_2 T_2 + \\dots\\). Then sum \\(=\\) interest \\(\\div\\) (total percent).\n" +
        "- Count the years in each band from the stem. In a 9-year loan, \"beyond 5 years\" means the last 4 years.\n" +
        "- **A change of rate**: the extra interest is the change in rate times the years, as a percent of the sum: \\(P \\times \\frac{\\Delta R \\times T}{100}\\).\n" +
        "- \"The rate rises by 2%\" means 2 percentage points (from 10% to 12%), not 2% of 10%.\n" +
        "- **Fast route**: you never need the old rate. Only the change matters, so the sum comes from the extra interest alone.",
      formula: {
        label: "Total percent and extra interest",
        latex: "\\text{total \\%} = R_1 T_1 + R_2 T_2 + \\dots \\qquad \\text{extra interest} = \\frac{P \\times \\Delta R \\times T}{100}",
      },
      authoredExample: {
        prompt:
          "A sum is borrowed at simple interest: 6% per annum for the first 3 years, 9% for the next 2 years and 12% after that. The total interest after 7 years is ₹6,840. Find the sum.",
        steps: [
          "Years in each band: 3 years, 2 years, and the last 2 years.",
          "Total percent \\(= 6 \\times 3 + 9 \\times 2 + 12 \\times 2 = 18 + 18 + 24 = 60\\%\\).",
          "Sum \\(= \\frac{6840}{0.60} = 11400\\).",
        ],
        answer: "₹11,400",
      },
      selfCheckExample: {
        prompt: "Had the rate been 3% higher, a sum lent for 4 years at simple interest would have earned ₹720 more. Find the sum.",
        steps: ["Extra percent \\(= 3 \\times 4 = 12\\%\\).", "12% of the sum is 720, so the sum is 6000."],
        answer: "₹6,000",
      },
      practiceSet: [
        { prompt: "₹5,000 is lent at 7% simple interest for 2 years and then at 9% for 3 more years. Find the total interest.", answer: "₹2,050 (\\(14 + 27 = 41\\%\\))" },
        { prompt: "A sum lent for 6 years at simple interest would earn ₹900 more if the rate were 2.5% higher. Find the sum.", answer: "₹6,000 (15% of the sum is 900)" },
        { prompt: "The simple interest rate on ₹8,000 for 3 years drops from 10% to 8.5%. By how much does the interest fall?", answer: "₹360 (\\(1.5 \\times 3 = 4.5\\%\\))" },
      ],
      pyqExampleId: "372ba29c-08ea-485c-9c13-fae81aa74d8d",
      traps: [
        {
          title: "Miscounting the last band",
          body:
            "If a 9-year loan has one rate for 2 years, another for the next 3 and a third beyond 5 years, the third rate runs for 4 years. Count every band so the years add up to the whole loan.",
        },
        {
          title: "Reading a 2% rise as 2% of the rate",
          body: "A rate raised by 2% goes from r% to (r + 2)%. The extra interest is 2% of the sum each year, whatever r was.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslinfr-split",
      name: "One sum lent at two rates",
      intuition:
        "Lend part of the money at a low rate and the rest at a high rate, and the whole sum earns as if it were all at one rate in between. That middle rate is an average weighted by the parts, so the bigger part pulls it towards its own rate.",
      definition:
        "- **Average rate** on the whole sum \\(=\\) (share of part 1) \\(\\times R_1 +\\) (share of part 2) \\(\\times R_2\\).\n" +
        "- Then total interest \\(=\\) sum \\(\\times\\) average rate \\(\\times\\) T \\(\\div 100\\), so the sum is one division.\n" +
        "- **Alligation, to find the parts**: average rate \\(=\\) yearly interest \\(\\div\\) sum \\(\\times 100\\). The parts at \\(R_1\\) and \\(R_2\\) are in the ratio \\((R_2 - \\text{average}) : (\\text{average} - R_1)\\).\n" +
        "- When the parts are given by a ratio of only part of the money (\"80% of it shared 3 : 5\"), write each part as a share of the whole first: \\(\\frac{3}{8} \\times 80\\% = 30\\%\\).\n" +
        "- The plain mean of the two rates is right only when the two parts are equal.",
      formula: {
        label: "Weighted rate and alligation",
        latex: "\\bar{R} = \\frac{P_1 R_1 + P_2 R_2}{P_1 + P_2} \\qquad P_1 : P_2 = (R_2 - \\bar{R}) : (\\bar{R} - R_1)",
        symbols: [
          { symbol: "\\(\\bar{R}\\)", meaning: "the average rate on the whole sum" },
          { symbol: "\\(P_1, P_2\\)", meaning: "the two parts, lent at \\(R_1\\) and \\(R_2\\)" },
        ],
      },
      authoredExample: {
        prompt: "A man lends 25% of a sum at 8% simple interest and the rest at 12%. After 3 years his total interest is ₹4,950. Find the sum.",
        steps: [
          "Average rate \\(= 0.25 \\times 8 + 0.75 \\times 12 = 2 + 9 = 11\\%\\).",
          "In 3 years the interest is 33% of the sum.",
          "Sum \\(= \\frac{4950}{0.33} = 15000\\).",
          "Check: 3,750 at 8% for 3 years earns 900; 11,250 at 12% earns 4,050; together 4,950.",
        ],
        answer: "₹15,000",
      },
      selfCheckExample: {
        prompt: "₹12,000 is lent, part at 6% and the rest at 10% simple interest. The yearly interest is ₹1,000. How much is lent at 6%?",
        steps: [
          "Average rate \\(= \\frac{1000}{12000} \\times 100 = 8\\frac{1}{3}\\%\\).",
          "Ratio \\(= (10 - 8\\frac{1}{3}) : (8\\frac{1}{3} - 6) = \\frac{5}{3} : \\frac{7}{3} = 5 : 7\\).",
          "Part at 6% \\(= \\frac{5}{12} \\times 12000 = 5000\\).",
        ],
        answer: "₹5,000",
      },
      practiceSet: [
        { prompt: "60% of ₹10,000 is lent at 5% and the rest at 10% simple interest for 2 years. Find the total interest.", answer: "₹1,400 (average rate 7%)" },
        {
          prompt: "₹9,000 is split in the ratio 1 : 2 and lent at 6% and 9% simple interest for 4 years. Find the difference between the two interests.",
          answer: "₹1,440 (₹720 and ₹2,160)",
        },
        { prompt: "₹15,000 is lent, part at 8% and the rest at 12% simple interest, and the yearly interest is ₹1,500. How much is at 8%?", answer: "₹7,500 (the average is 10%, midway)" },
      ],
      pyqExampleId: "91053586-82c4-4ed5-8041-8f235b8893a3",
      traps: [
        {
          title: "Averaging the two rates plainly",
          body:
            "With 25% of a sum at 8% and 75% at 12%, the average rate is 11%, not 10%. The plain mean of two rates holds only when the two parts are equal.",
        },
        {
          title: "Losing the first share",
          body:
            "If 80% of the money is shared in the ratio 3 : 5, the first person gets 30% of the whole, not three eighths of it. Multiply the two fractions before you use the rates.",
        },
      ],
    },
  ],
};
