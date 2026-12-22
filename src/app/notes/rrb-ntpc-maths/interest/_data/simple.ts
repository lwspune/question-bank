import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_IN_SIMPLE_NOTE: SubtopicNote = {
  subtopicName: "Finding the Rate, Time or Principal",
  title: "Simple Interest: Rate, Time and Principal",
  oneLineDefinition:
    "Simple interest is the same slice of the original sum every year, so interest equals principal times rate times time, divided by 100.",
  whyItMatters:
    "Twenty-four questions in the bank, all EASY, one from each of the 24 shifts. Six ask how many years a sum takes to earn a given interest. The other eighteen ask the rate at which a sum doubles, or becomes four or five times itself, and every one of those eighteen printed a decoy at exactly twice the right rate.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbinsi-formula",
      name: "The simple interest formula for interest, time and principal",
      intuition:
        "At simple interest the bank pays on the first sum only, never on the interest already earned. So every year brings the same amount of interest, and the interest for many years is one year's interest added again and again.",
      definition:
        "- **Simple interest** \\(SI = \\frac{P \\times R \\times T}{100}\\), where \\(P\\) is the principal (the sum lent), \\(R\\) the rate per cent per year and \\(T\\) the time in years.\n" +
        "- **Amount** \\(= P + SI\\). When a stem gives the amount, take the principal away first to get the interest.\n" +
        "- Turn the same formula round for any missing part: \\(T = \\frac{100 \\times SI}{P \\times R}\\), \\(R = \\frac{100 \\times SI}{P \\times T}\\), \\(P = \\frac{100 \\times SI}{R \\times T}\\).\n" +
        "- **Speed move:** find one year's interest first (R per cent of P), then divide the given interest by it. The answer is the number of years, with no big fraction to cancel.\n" +
        "- A decimal answer is part of a year: 0.5 year is 6 months and 0.25 year is 3 months, so 2.5 years is 2 years 6 months.\n" +
        "- **When the speed move breaks:** it works because every year earns the same. That is true only at simple interest. Also keep rate and time in the same unit: a yearly rate for 9 months uses \\(T = \\frac{9}{12}\\).",
      formula: {
        label: "Simple interest and its rearrangements",
        latex:
          "SI = \\frac{P \\times R \\times T}{100} \\qquad A = P + SI \\qquad T = \\frac{100 \\times SI}{P \\times R} \\qquad P = \\frac{100 \\times SI}{R \\times T}",
      },
      authoredExample: {
        prompt:
          "In how many years will ₹6,400 earn a simple interest of ₹1,120 at 5% per annum?",
        steps: [
          "One year's interest \\(= 5\\%\\) of 6400 \\(= 320\\) rupees.",
          "Years \\(= \\frac{1120}{320} = 3.5\\).",
          "Formula check: \\(T = \\frac{1120 \\times 100}{6400 \\times 5} = \\frac{112000}{32000} = 3.5\\).",
          "3.5 years is 3 years and 6 months.",
        ],
        answer: "3.5 years (3 years 6 months)",
      },
      selfCheckExample: {
        prompt: "What sum of money earns a simple interest of ₹900 in 3 years at 6% per annum?",
        steps: [
          "\\(P = \\frac{100 \\times 900}{6 \\times 3} = \\frac{90000}{18} = 5000\\).",
          "Check: 6% of 5000 is 300 a year, and \\(300 \\times 3 = 900\\).",
        ],
        answer: "₹5,000",
      },
      practiceSet: [
        {
          prompt: "Find the simple interest on ₹2,500 at 8% per annum for 3 years.",
          answer: "₹200 a year, so ₹600",
        },
        {
          prompt: "In how many years will ₹4,800 earn a simple interest of ₹720 at 5% per annum?",
          answer: "₹240 a year, so 3 years",
        },
        {
          prompt: "At what rate per annum will ₹3,000 earn a simple interest of ₹540 in 2 years?",
          answer: "\\(R = \\frac{540 \\times 100}{3000 \\times 2} = 9\\%\\)",
        },
        {
          prompt: "₹1,600 is lent at 4% per annum simple interest. In how many years will the interest be ₹96?",
          answer: "₹64 a year, so 1.5 years",
        },
      ],
      pyqExampleId: "2847681e-2154-4e9f-a8a1-bd8cabd477a8",
      traps: [
        {
          title: "Taking the amount as the interest",
          body:
            "If ₹5,000 grows to ₹5,600, the interest is ₹600, not ₹5,600. Subtract the principal before you use the formula.",
        },
        {
          title: "Reading 2.5 years as 2 years 5 months",
          body:
            "The part after the point is a share of 12 months. 2.5 years is 2 years 6 months, and 1.25 years is 1 year 3 months.",
        },
        {
          title: "Using months with a yearly rate",
          body:
            "For 9 months at 8% per annum, the interest is \\(8 \\times \\frac{9}{12} = 6\\%\\) of the sum, not 72%. Turn months into a part of a year first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbinsi-multiples",
      name: "A sum that becomes n times itself at simple interest",
      intuition:
        "When a sum becomes 5 times itself, the extra 4 times is all interest. The size of the sum does not matter, because the interest is always a fixed share of it. So only the rate and the years are left, and their product tells the whole story.",
      definition:
        "- If a sum becomes **n times** itself, the interest is \\((n - 1)\\) times the principal.\n" +
        "- So the rate times the time is fixed: \\(R \\times T = (n - 1) \\times 100\\). To double, \\(R \\times T = 100\\). To become 5 times, \\(R \\times T = 400\\).\n" +
        "- Divide by the one you know: \\(R = \\frac{(n - 1) \\times 100}{T}\\), or \\(T = \\frac{(n - 1) \\times 100}{R}\\).\n" +
        "- **Speed move:** take the principal as 100 in your head. Then the interest needed is \\((n - 1) \\times 100\\), and you only divide it by the years.\n" +
        "- A rate that does not come out whole is printed either as a mixed fraction (\\(\\frac{400}{9} = 44\\frac{4}{9}\\)) or to two decimal places (\\(\\frac{400}{24} = 16.67\\)). Work it out exactly; the wrong options sit close by.\n" +
        "- Interest grows in equal steps: a sum that doubles (earns 1 times itself) in 9 years earns 3 times itself, and so becomes 4 times, in 27 years.\n" +
        "- **When the shortcut breaks:** this is a simple interest rule only. At compound interest the steps multiply instead (next page).",
      formula: {
        label: "A sum that becomes n times itself",
        latex: "R \\times T = (n - 1) \\times 100 \\qquad R = \\frac{(n - 1) \\times 100}{T}",
      },
      authoredExample: {
        prompt:
          "At what rate per annum will a sum of money become four times itself in 14 years at simple interest? Give it as a mixed fraction and to two decimal places.",
        steps: [
          "Four times means the interest is 3 times the sum, that is 300% of it.",
          "\\(R \\times 14 = 300\\), so \\(R = \\frac{300}{14} = \\frac{150}{7} = 21\\frac{3}{7}\\%\\).",
          "To two decimal places, \\(150 \\div 7 = 21.428\\ldots \\approx 21.43\\%\\).",
          "Check: \\(\\frac{150}{7} \\times 14 = 300\\).",
        ],
        answer: "\\(21\\frac{3}{7}\\%\\), about 21.43%",
      },
      selfCheckExample: {
        prompt: "In how many years will a sum of money become three times itself at 8% per annum simple interest?",
        steps: [
          "Three times means the interest is 2 times the sum, so \\(R \\times T = 200\\).",
          "\\(T = \\frac{200}{8} = 25\\) years.",
        ],
        answer: "25 years",
      },
      practiceSet: [
        {
          prompt: "At what rate per annum will a sum double itself in 25 years at simple interest?",
          answer: "\\(\\frac{100}{25} = 4\\%\\)",
        },
        {
          prompt: "At what rate per annum will a sum become five times itself in 8 years at simple interest?",
          answer: "\\(\\frac{400}{8} = 50\\%\\)",
        },
        {
          prompt:
            "At what rate per annum, rounded to two decimal places, will a sum become five times itself in 21 years at simple interest?",
          answer: "\\(\\frac{400}{21} = 19.047\\ldots\\), so 19.05%",
        },
        {
          prompt: "A sum doubles in 9 years at simple interest. In how many years will it become four times itself?",
          answer: "It earns 1 times itself every 9 years and needs 3 times, so 27 years",
        },
      ],
      pyqExampleId: "d04d57fb-8459-4e9c-a5ef-15f26be1940f",
      traps: [
        {
          title: "Using n in place of n minus 1",
          body:
            "A sum that becomes 5 times itself has earned 4 times itself as interest. Dividing 500 by the years, instead of 400, gives a rate that is a quarter too high.",
        },
        {
          title: "Picking the option that is twice the answer",
          body:
            "In this chapter's rate questions the options nearly always include a value exactly twice the right rate, along with two near neighbours. Compute the rate exactly before you look at the options.",
        },
        {
          title: "Cutting off instead of rounding",
          body:
            "\\(\\frac{400}{24} = 16.666\\ldots\\), which is 16.67 to two decimal places, not 16.66. The third decimal decides the second.",
        },
        {
          title: "Treating simple interest like compound interest",
          body:
            "A sum that doubles in 9 years at simple interest becomes four times itself in 27 years, not 18. Simple interest adds equal steps; it does not double the doubled sum.",
        },
      ],
    },
  ],
};
