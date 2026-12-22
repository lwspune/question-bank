import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_IN_COMPOUND_NOTE: SubtopicNote = {
  subtopicName: "Compound Interest",
  title: "Compound Interest",
  oneLineDefinition:
    "At compound interest each year's interest joins the sum, so every year multiplies the amount by the same growth factor.",
  whyItMatters:
    "Ten questions in the bank, each from a different shift, nine EASY and one MODERATE. One asks an amount after 2 years, four ask how long a sum takes to become 8 or 16 times itself when its doubling time is given, and five use the gap between compound and simple interest over 2 years, four of them to find the sum.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbinco-amount",
      name: "Compound amount and the growth factor",
      intuition:
        "In the first year compound and simple interest are the same. From the second year on, the interest is worked out on the bigger sum, so each year's interest is larger than the last. The neat way to see it: every year the amount is multiplied by the same number.",
      definition:
        "- **Amount** \\(A = P\\left(1 + \\frac{R}{100}\\right)^{T}\\) for interest compounded once a year; **compound interest** \\(CI = A - P\\).\n" +
        "- The number \\(1 + \\frac{R}{100}\\) is the **growth factor**. As a fraction it keeps the working small: 5% is \\(\\frac{21}{20}\\), 8% is \\(\\frac{27}{25}\\), 10% is \\(\\frac{11}{10}\\), 20% is \\(\\frac{6}{5}\\), 25% is \\(\\frac{5}{4}\\).\n" +
        "- **Speed move for 2 or 3 years:** go year by year, adding R per cent of the latest amount each time. Or square the factor once: \\(1.1^2 = 1.21\\), \\(1.2^2 = 1.44\\), \\(1.05^2 = 1.1025\\).\n" +
        "- Read whether the stem wants the **amount** (the total received) or the **interest** alone; both are always among the options.\n" +
        "- **When it breaks:** the factor is for once-a-year compounding. Compounded half-yearly, halve the rate and double the number of periods.",
      formula: {
        label: "Compound amount",
        latex: "A = P\\left(1 + \\frac{R}{100}\\right)^{T} \\qquad CI = A - P",
      },
      authoredExample: {
        prompt: "Find the amount on ₹12,500 after 2 years at 12% per annum, compounded annually.",
        steps: [
          "Year 1: 12% of 12500 is 1500, so the amount is 14000.",
          "Year 2: 12% of 14000 is 1680, so the amount is 15680.",
          "Check with the factor: \\(1.12^2 = 1.2544\\) and \\(12500 \\times 1.2544 = 15680\\).",
          "The compound interest is \\(15680 - 12500 = 3180\\).",
        ],
        answer: "₹15,680",
      },
      selfCheckExample: {
        prompt: "Find the compound interest on ₹8,000 for 2 years at 15% per annum, compounded annually.",
        steps: [
          "Year 1: 15% of 8000 is 1200, giving 9200.",
          "Year 2: 15% of 9200 is 1380, giving 10580.",
          "Compound interest \\(= 10580 - 8000 = 2580\\).",
        ],
        answer: "₹2,580",
      },
      practiceSet: [
        {
          prompt: "Find the amount on ₹5,000 after 2 years at 10% per annum, compounded annually.",
          answer: "\\(5000 \\times 1.21 = 6050\\), so ₹6,050",
        },
        {
          prompt: "Find the compound interest on ₹2,000 for 3 years at 10% per annum, compounded annually.",
          answer: "\\(2000 \\times 1.331 = 2662\\), so the interest is ₹662",
        },
        {
          prompt: "Write the yearly growth factor for a compound interest rate of 25% per annum as a fraction.",
          answer: "\\(\\frac{5}{4}\\)",
        },
        {
          prompt: "₹6,250 is invested at 8% per annum, compounded annually. What is the amount after 2 years?",
          answer: "\\(6250 \\times \\frac{27}{25} \\times \\frac{27}{25} = 10 \\times 729 = 7290\\), so ₹7,290",
        },
      ],
      pyqExampleId: "d3e99d4f-47c9-476d-81b4-e7e537bfe573",
      traps: [
        {
          title: "Adding the first year's interest again",
          body:
            "On ₹10,000 at 10% compounded annually, the second year earns ₹1,100, not ₹1,000, because it is worked out on ₹11,000.",
        },
        {
          title: "Multiplying the rate by the years",
          body:
            "Two years at 20% compound interest grow a sum by 44%, not 40%. The rate is applied to a bigger sum in the second year.",
        },
        {
          title: "Giving the interest when the amount is asked",
          body:
            "A question about the total received wants the amount, principal included. A question about the interest wants the amount minus the principal. Both numbers are printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbinco-doubling",
      name: "A sum that becomes n times itself at compound interest",
      intuition:
        "If a sum doubles in 7 years, the next 7 years double the doubled sum, because the rate is the same and it now works on the bigger amount. So equal blocks of years multiply the amount by the same number each time.",
      definition:
        "- If a sum becomes **k times** itself in \\(T\\) years at compound interest, it becomes \\(k^{m}\\) times itself in \\(mT\\) years.\n" +
        "- Doubling in \\(T\\) years: 4 times in \\(2T\\), 8 times in \\(3T\\), 16 times in \\(4T\\), 32 times in \\(5T\\).\n" +
        "- **Method:** write the target as a power of the given multiple (\\(8 = 2^3\\), \\(16 = 2^4\\), \\(81 = 3^4\\)), then multiply the power by the given years. No rate is needed.\n" +
        "- **When it breaks:** the target must be a whole power of the given multiple. Six times is not a whole number of doublings, so this rule cannot give it. And at simple interest the rule is different: there the interest adds in equal steps.",
      formula: {
        label: "Growth in equal blocks of years",
        latex: "k \\text{ times in } T \\text{ years} \\Rightarrow k^{m} \\text{ times in } mT \\text{ years}",
      },
      authoredExample: {
        prompt:
          "A sum becomes three times itself in 5 years at compound interest, compounded annually. In how many years will it become 81 times itself?",
        steps: [
          "\\(81 = 3^4\\), so the sum must be tripled 4 times.",
          "Each tripling takes 5 years: \\(4 \\times 5 = 20\\) years.",
          "Check: 3, 9, 27 and 81 times after 5, 10, 15 and 20 years.",
        ],
        answer: "20 years",
      },
      selfCheckExample: {
        prompt:
          "A sum doubles in 5 years at compound interest, compounded annually. In how many years will it become 32 times itself?",
        steps: ["\\(32 = 2^5\\), so it needs 5 doublings.", "\\(5 \\times 5 = 25\\) years."],
        answer: "25 years",
      },
      practiceSet: [
        {
          prompt: "A sum doubles in 11 years at compound interest. In how many years will it become 4 times itself?",
          answer: "\\(4 = 2^2\\), so 22 years",
        },
        {
          prompt: "A sum doubles in 3 years at compound interest. In how many years will it become 64 times itself?",
          answer: "\\(64 = 2^6\\), so 18 years",
        },
        {
          prompt:
            "A sum becomes 4 times itself in 6 years at compound interest. In how many years will it become 16 times itself?",
          answer: "\\(16 = 4^2\\), so 12 years",
        },
        {
          prompt:
            "A sum becomes 3 times itself in 4 years at compound interest. In how many years will it become 9 times itself?",
          answer: "\\(9 = 3^2\\), so 8 years",
        },
      ],
      pyqExampleId: "64ac0a9e-7cf1-42b3-a211-5a8b469dcf73",
      traps: [
        {
          title: "Multiplying the years by the target",
          body:
            "A sum that doubles in 5 years becomes 8 times itself in 15 years (three doublings), not \\(8 \\times 5 = 40\\). The bank's options print that product every time.",
        },
        {
          title: "Using the simple interest step rule",
          body:
            "At simple interest a sum that doubles in 5 years becomes 8 times itself in 35 years, because it needs 7 times itself as interest. At compound interest it takes only 15. Check which kind of interest the stem names.",
        },
        {
          title: "Counting the target as the number of doublings",
          body:
            "16 times is four doublings (2, 4, 8, 16), not sixteen and not eight. Write the target as a power of 2 and read off the power.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbinco-difference",
      name: "Compound minus simple interest over two years",
      intuition:
        "In the first year both kinds of interest are the same. In the second year, compound interest also earns interest on the first year's interest. That small extra is the whole difference, and it is R per cent of R per cent of the sum.",
      definition:
        "- For **2 years**, same sum and same rate, compounded annually: \\(CI - SI = P\\left(\\frac{R}{100}\\right)^2\\).\n" +
        "- Turned round, the sum is \\(P = \\text{difference} \\times \\left(\\frac{100}{R}\\right)^2\\).\n" +
        "- **Speed move:** know the multiplier \\(\\left(\\frac{100}{R}\\right)^2\\) for the common rates: 4% gives 625, 5% gives 400, 10% gives 100, 20% gives 25. Multiply the difference by it and you have the sum.\n" +
        "- For **3 years**: \\(CI - SI = P\\left(\\frac{R}{100}\\right)^2\\left(3 + \\frac{R}{100}\\right)\\).\n" +
        "- **When it breaks:** the two-year formula is for exactly 2 years with yearly compounding. For 3 years use the second formula, and for anything else work out both interests in full.",
      formula: {
        label: "Difference of compound and simple interest",
        latex:
          "CI - SI = P\\left(\\frac{R}{100}\\right)^2 \\text{ (2 years)} \\qquad CI - SI = P\\left(\\frac{R}{100}\\right)^2\\left(3 + \\frac{R}{100}\\right) \\text{ (3 years)}",
      },
      authoredExample: {
        prompt:
          "The difference between the compound interest, compounded annually, and the simple interest on a sum for 2 years at 5% per annum is ₹35. Find the sum.",
        steps: [
          "\\(P \\times \\left(\\frac{5}{100}\\right)^2 = 35\\), so \\(P = 35 \\times 400 = 14000\\).",
          "Check: SI for 2 years \\(= 14000 \\times 0.10 = 1400\\).",
          "CI \\(= 14000 \\times (1.1025 - 1) = 1435\\), and \\(1435 - 1400 = 35\\).",
        ],
        answer: "₹14,000",
      },
      selfCheckExample: {
        prompt:
          "Find the difference between the compound interest, compounded annually, and the simple interest on ₹15,000 for 2 years at 8% per annum.",
        steps: [
          "\\(15000 \\times \\left(\\frac{8}{100}\\right)^2 = 15000 \\times 0.0064 = 96\\).",
          "Check: SI \\(= 2400\\); CI \\(= 15000 \\times 0.1664 = 2496\\); the gap is 96.",
        ],
        answer: "₹96",
      },
      practiceSet: [
        {
          prompt:
            "The difference between compound interest (compounded annually) and simple interest on a sum for 2 years at 10% per annum is ₹45. Find the sum.",
          answer: "\\(45 \\times 100 = 4500\\), so ₹4,500",
        },
        {
          prompt:
            "The difference between compound interest (compounded annually) and simple interest on a sum for 2 years at 4% per annum is ₹40. Find the sum.",
          answer: "\\(40 \\times 625 = 25000\\), so ₹25,000",
        },
        {
          prompt:
            "Find the difference between compound interest (compounded annually) and simple interest on ₹20,000 for 2 years at 3% per annum.",
          answer: "\\(20000 \\times 0.0009 = 18\\), so ₹18",
        },
        {
          prompt:
            "Find the difference between compound interest (compounded annually) and simple interest on ₹1,000 for 3 years at 10% per annum.",
          answer: "\\(1000 \\times 0.01 \\times 3.1 = 31\\), so ₹31",
        },
      ],
      pyqExampleId: "22958f3d-776e-4ceb-b740-4b240adf823e",
      traps: [
        {
          title: "Using the rate once instead of squared",
          body:
            "At 4% the two-year difference is \\(P \\times 0.0016\\), not \\(P \\times 0.04\\). The extra is interest on interest, so the rate enters twice.",
        },
        {
          title: "Using the two-year formula for three years",
          body:
            "Over 3 years the gap is more than three times the two-year gap. Use \\(P\\left(\\frac{R}{100}\\right)^2\\left(3 + \\frac{R}{100}\\right)\\).",
        },
      ],
    },
  ],
};
