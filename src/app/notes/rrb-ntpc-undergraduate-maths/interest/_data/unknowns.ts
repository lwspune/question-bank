import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_IN_UNKNOWNS_NOTE: SubtopicNote = {
  subtopicName: "Finding the Rate, Time or Principal",
  title: "Finding the Rate, Time or Principal",
  oneLineDefinition:
    "When the interest or the amount is given, the simple interest formula is turned around to find the one value that is missing: the sum, the rate or the time.",
  whyItMatters:
    "Twenty-two questions, the biggest page of the chapter: 21 EASY and one MODERATE, from 17 of the 32 shifts. Seven of them print the same sentence with new numbers, asking what sum earns a given interest, and their wrong options are the slips this page names. Learn the four turn-arounds and every one is a single division.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruinun-principal",
      name: "The sum from the interest",
      intuition:
        "Rate times time tells you what percent of the sum the interest is. If 18% of a sum is ₹2,340, the sum is ₹2,340 divided by 0.18.",
      definition:
        "- Turn the formula around: \\(P = \\frac{100 \\times SI}{R \\times T}\\).\n" +
        "- **Fast route:** find \\(R \\times T\\) first. The interest is that percent of the sum, so \\(P = SI \\div \\frac{R \\times T}{100}\\). For 6% over 3 years, the interest is 18% of the sum.\n" +
        "- **Check with an option:** take the option, find one year's interest, multiply by the years. If it lands on the given interest, it is the answer.\n" +
        "- The same steps work when the time is in months: turn it into years first.",
      formula: {
        label: "Principal from simple interest",
        latex: "P = \\frac{100 \\times SI}{R \\times T}",
      },
      authoredExample: {
        prompt: "What sum earns ₹2,340 as simple interest in 3 years at 6% per annum?",
        steps: [
          "Rate times time: \\(6 \\times 3 = 18\\), so the interest is 18% of the sum.",
          "Sum \\(= \\frac{100 \\times 2340}{18} = \\frac{234000}{18} = 13000\\).",
          "Check: 6% of 13,000 is 780 a year, and \\(780 \\times 3 = 2340\\).",
        ],
        answer: "₹13,000",
      },
      selfCheckExample: {
        prompt: "A sum earns ₹945 as simple interest in 5 years at 7% per annum. Find the sum.",
        steps: [
          "\\(7 \\times 5 = 35\\), so the interest is 35% of the sum.",
          "Sum \\(= 945 \\div 0.35 = 2700\\).",
          "Check: 7% of 2,700 is 189, and \\(189 \\times 5 = 945\\).",
        ],
        answer: "₹2,700",
      },
      practiceSet: [
        { prompt: "What sum earns ₹1,080 as simple interest in 3 years at 9% per annum?", answer: "₹4,000", method: "1080 ÷ 0.27" },
        { prompt: "What sum earns ₹560 as simple interest in 2 years at 14% per annum?", answer: "₹2,000", method: "560 ÷ 0.28" },
        { prompt: "What sum earns ₹3,250 as simple interest in 5 years at 5% per annum?", answer: "₹13,000", method: "3250 ÷ 0.25" },
      ],
      pyqExampleId: "bb9217ed-2540-47c9-b0a8-c0c659d01df8",
      traps: [
        {
          title: "Working out interest on the interest",
          body:
            "In the seven questions that share one sentence, one wrong option is always \\(\\frac{SI \\times R \\times T}{100}\\): the formula run forwards on the interest. At these rates the sum must be bigger than the interest, so an option smaller than the interest is wrong at a glance.",
        },
        {
          title: "Leaving out the time",
          body:
            "\\(\\frac{100 \\times SI}{R}\\) gives the sum that earns that interest in ONE year. For a 2-year question it is double the true sum, and two of the 2-year questions print that double as an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruinun-ratetime",
      name: "The rate or the time",
      intuition:
        "The same formula has four letters. Know any three and the fourth follows: the rate is the interest per year as a percent of the sum, and the time is the interest divided by one year's interest.",
      definition:
        "- **Rate:** \\(R = \\frac{100 \\times SI}{P \\times T}\\). **Time:** \\(T = \\frac{100 \\times SI}{P \\times R}\\).\n" +
        "- **Time the fast way:** find one year's interest, \\(\\frac{P \\times R}{100}\\), and divide the total interest by it.\n" +
        "- **Interest as a part of the sum:** if the interest is \\(k\\%\\) of the sum, then \\(R \\times T = k\\). Interest of 30% in 6 years means a rate of 5%.\n" +
        "- **Equal interests:** if two loans earn the same interest, \\(P_1 R_1 T_1 = P_2 R_2 T_2\\), and the 100s cancel.\n" +
        "- If an amount is given, subtract the principal first to get the interest.",
      formula: {
        label: "Rate and time",
        latex: "R = \\frac{100 \\times SI}{P \\times T}, \\qquad T = \\frac{100 \\times SI}{P \\times R}",
      },
      authoredExample: {
        prompt: "₹6,500 earns ₹2,340 as simple interest in 4 years. Find the rate per annum.",
        steps: [
          "Interest per year \\(= 2340 \\div 4 = 585\\).",
          "As a percent of the sum: \\(\\frac{585}{6500} \\times 100 = 9\\%\\).",
          "Check: \\(\\frac{6500 \\times 9 \\times 4}{100} = 65 \\times 36 = 2340\\).",
        ],
        answer: "9% per annum",
      },
      selfCheckExample: {
        prompt: "In how many years will ₹3,600 earn ₹1,620 as simple interest at 7.5% per annum?",
        steps: [
          "One year's interest \\(= 3600 \\times 0.075 = 270\\).",
          "Time \\(= 1620 \\div 270 = 6\\) years.",
        ],
        answer: "6 years",
      },
      practiceSet: [
        { prompt: "The simple interest on a sum is 30% of the sum in 6 years. Find the rate per annum.", answer: "5%", method: "R × 6 = 30" },
        { prompt: "In how many years will ₹8,000 earn ₹2,000 as simple interest at 5% per annum?", answer: "5 years", method: "One year gives 400" },
        { prompt: "The simple interest on ₹4,000 at 6% for T years equals the simple interest on ₹3,000 at 8% for 5 years. Find T.", answer: "5", method: "240T = 1200" },
        { prompt: "₹2,500 amounts to ₹2,800 at 4% per annum simple interest. For how many years was it lent?", answer: "3 years", method: "Interest 300; one year gives 100" },
      ],
      pyqExampleId: "7dea11a0-0086-4364-8ebc-9604260c451e",
      traps: [
        {
          title: "Dividing the percent the wrong way",
          body:
            "Interest of 25% of the sum in 5 years is a rate of \\(25 \\div 5 = 5\\%\\), not \\(25 \\times 5\\) and not 25%. The percent is shared out over the years.",
        },
        {
          title: "Using the amount as the interest",
          body:
            "When the stem gives the total payable, subtract the principal before dividing. ₹2,800 paid back on ₹2,500 means ₹300 of interest, not ₹2,800.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruinun-amount",
      name: "The sum from an amount",
      intuition:
        "The amount is the sum plus its interest. If the interest is 15% of the sum, the amount is 115% of it, so the sum is the amount divided by 1.15.",
      definition:
        "- \\(A = P\\left(1 + \\frac{R \\times T}{100}\\right)\\), so \\(P = A \\div \\left(1 + \\frac{R \\times T}{100}\\right)\\).\n" +
        "- **Fast route:** say the amount as a percent of the sum. 6% for 5 years makes the amount 130% of the sum.\n" +
        "- Once the sum is known, any other question follows: the interest for a different number of years is the new \\(R \\times T\\) percent of it.\n" +
        "- This works only for simple interest, where the amount grows by the same step every year.",
      formula: {
        label: "Principal from the amount",
        latex: "P = \\frac{A}{1 + \\frac{R \\times T}{100}}",
      },
      authoredExample: {
        prompt: "A sum amounts to ₹7,280 in 5 years at 6% per annum simple interest. Find the sum.",
        steps: [
          "\\(6 \\times 5 = 30\\), so the interest is 30% of the sum and the amount is 130% of it.",
          "Sum \\(= 7280 \\div 1.3 = 5600\\).",
          "Check: 30% of 5,600 is 1,680, and \\(5600 + 1680 = 7280\\).",
        ],
        answer: "₹5,600",
      },
      selfCheckExample: {
        prompt:
          "A sum amounts to ₹9,660 in 4 years at 3.75% per annum simple interest. What is the simple interest on the same sum at the same rate for 6 years?",
        steps: [
          "\\(3.75 \\times 4 = 15\\), so the amount is 115% of the sum: \\(9660 \\div 1.15 = 8400\\).",
          "For 6 years the interest is \\(3.75 \\times 6 = 22.5\\%\\) of 8,400.",
          "\\(0.225 \\times 8400 = 1890\\).",
        ],
        answer: "₹1,890",
      },
      practiceSet: [
        { prompt: "A sum amounts to ₹3,360 in 2 years at 6% per annum simple interest. Find the sum.", answer: "₹3,000", method: "3360 ÷ 1.12" },
        { prompt: "A sum amounts to ₹6,250 in 5 years at 5% per annum simple interest. Find the sum.", answer: "₹5,000", method: "6250 ÷ 1.25" },
        { prompt: "A sum amounts to ₹11,700 in 3 years at 10% per annum simple interest. Find the sum.", answer: "₹9,000", method: "11700 ÷ 1.3" },
      ],
      pyqExampleId: "b84360d3-9fa9-4623-9a2c-f0221c3b251b",
      traps: [
        {
          title: "Subtracting 15% when the amount is 115%",
          body:
            "If the amount is 115% of the sum, the sum is the amount divided by 1.15. Taking 15% off the amount gives too small a number, because that 15% is worked out on the bigger figure.",
        },
        {
          title: "Answering with the interest for the wrong number of years",
          body:
            "A question may give the amount after 3 years and ask for the interest after 2. Find the sum first, then take the 2-year percent of it, not the 3-year interest you passed on the way.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruinun-twoway",
      name: "Two amounts or two periods compared",
      intuition:
        "Under simple interest every year adds the same interest. So whatever grows between two points in time is pure interest for the years in between.",
      definition:
        "- **Two amounts:** if the amount is \\(A_1\\) after \\(T_1\\) years and \\(A_2\\) after \\(T_2\\) years, one year's interest is \\(\\frac{A_2 - A_1}{T_2 - T_1}\\).\n" +
        "- The sum is the first amount less its interest: \\(P = A_1 - T_1 \\times\\) (one year's interest). The rate is one year's interest as a percent of P.\n" +
        "- **Two periods, one rate:** the gap between the interests is the interest for the extra years. Divide by those years to get one year's interest.\n" +
        "- **Two equal sums at two rates:** the gap is \\(\\frac{P \\times (R_1 - R_2) \\times T}{100}\\); solve it for P.",
      formula: {
        label: "One year's interest from two amounts",
        latex: "\\text{one year's interest} = \\frac{A_2 - A_1}{T_2 - T_1}",
      },
      authoredExample: {
        prompt:
          "A sum amounts to ₹6,200 in 3 years and to ₹7,800 in 7 years at simple interest. Find the sum and the rate.",
        steps: [
          "The 4 years between them add \\(7800 - 6200 = 1600\\), so one year's interest is 400.",
          "Sum \\(= 6200 - 3 \\times 400 = 5000\\).",
          "Rate \\(= \\frac{400}{5000} \\times 100 = 8\\%\\).",
        ],
        answer: "Sum ₹5,000; rate 8% per annum",
      },
      selfCheckExample: {
        prompt:
          "At 6% per annum simple interest, a sum earns ₹1,260 more in 7 years than in 4 years. What is the interest on it for 10 years?",
        steps: [
          "The 3 extra years earn 1,260, so one year earns 420.",
          "Ten years earn \\(420 \\times 10 = 4200\\). (The sum is \\(420 \\div 0.06 = 7000\\).)",
        ],
        answer: "₹4,200",
      },
      practiceSet: [
        { prompt: "Two equal sums are lent for 3 years, one at 6% and one at 9% per annum simple interest. The interests differ by ₹450. Find each sum.", answer: "₹5,000", method: "3% × 3 = 9% of the sum is 450" },
        { prompt: "A sum amounts to ₹2,760 in 2 years and ₹3,120 in 4 years at simple interest. Find the sum.", answer: "₹2,400", method: "One year adds 180; take 360 off 2,760" },
        { prompt: "At 5% per annum simple interest, a sum earns ₹600 more in 5 years than in 2 years. Find the sum.", answer: "₹4,000", method: "One year earns 200, which is 5% of the sum" },
      ],
      pyqExampleId: "2e20c840-bd2a-40fb-88ec-ba0183fe03d8",
      traps: [
        {
          title: "Dividing the growth by the later time",
          body:
            "The rise from one amount to the next is earned only in the years BETWEEN them. Divide by \\(T_2 - T_1\\), not by \\(T_2\\).",
        },
        {
          title: "Taking the first amount as the sum",
          body:
            "The first amount already holds some years of interest. Take those years' interest off it to reach the sum, and only then find the rate.",
        },
      ],
    },
  ],
};
