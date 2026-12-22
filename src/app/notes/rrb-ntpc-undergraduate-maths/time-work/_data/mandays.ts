import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_TW_MANDAYS_NOTE: SubtopicNote = {
  subtopicName: "Man-Days and Equivalent Workers",
  title: "Man-Days and Equivalent Workers",
  oneLineDefinition:
    "A job, a store of food or a wage bill is a fixed number of worker-days, so workers times days stays the same, and a man can be written as so many women.",
  whyItMatters:
    "Eight questions in the bank, four EASY and four MODERATE: food for soldiers, a wall built by fewer workers, wages for more worker-days, a printer at a steady rate, a workforce that shrinks partway, and three men-and-women teams. One of those three never says how a man's work compares with a woman's, so strictly it cannot be solved.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrutwmd-mandays",
      name: "Workers times days is fixed for a job",
      intuition:
        "A wall that needs 120 worker-days needs them whether 10 people work 12 days or 20 people work 6. Double the workers and you halve the days. Food works the same way: a store that feeds 300 people for 4 days is 1,200 person-days of food.",
      definition:
        "- **Man-days:** work \\(=\\) workers \\(\\times\\) days. More workers means fewer days, in inverse proportion.\n" +
        "- **With hours a day:** work \\(=\\) workers \\(\\times\\) days \\(\\times\\) hours a day.\n" +
        "- **Food and provisions:** count person-days of food. Take off the days already eaten before anyone arrives or leaves.\n" +
        "- **A workforce that changes partway:** split the job into stretches and add the man-days of each stretch: \\(40x + 30(60 - x) = 2000\\) when 10 of 40 leave after \\(x\\) days of a 60-day job.\n" +
        "- **Fast route:** write the answer as old days \\(\\times\\) a ratio of workers. 12 workers in 15 days, now 20 workers: \\(15 \\times \\frac{12}{20} = 9\\). The ratio is old over new, because more workers means fewer days.",
      formula: {
        label: "Man-days rule",
        latex: "M_1 D_1 H_1 = M_2 D_2 H_2",
        symbols: [
          { symbol: "\\(M_1, M_2\\)", meaning: "number of workers" },
          { symbol: "\\(D_1, D_2\\)", meaning: "number of days" },
          { symbol: "\\(H_1, H_2\\)", meaning: "hours worked each day (leave out when not given)" },
        ],
      },
      authoredExample: {
        prompt: "12 workers can build a shed in 15 days. How many days will 20 workers take, working at the same rate?",
        steps: [
          "The shed is \\(12 \\times 15 = 180\\) worker-days.",
          "20 workers need \\(180 \\div 20 = 9\\) days.",
        ],
        answer: "9 days",
      },
      selfCheckExample: {
        prompt: "A hostel has food for 200 students for 30 days. After 6 days, 100 more students arrive. For how many more days does the food last?",
        steps: [
          "After 6 days the food left would feed 200 students for 24 days: \\(200 \\times 24 = 4800\\) student-days.",
          "Now there are 300 students: \\(4800 \\div 300 = 16\\) days.",
        ],
        answer: "16 days",
      },
      practiceSet: [
        { prompt: "15 workers finish a road in 8 days. How many workers are needed to finish it in 6 days?", answer: "20 workers" },
        {
          prompt: "8 men working 6 hours a day finish a job in 10 days. How many days will 10 men take, working 8 hours a day?",
          answer: "6 days",
        },
        {
          prompt:
            "30 workers start a job that should take them 24 days. After 8 days, 10 more workers join. In how many more days is the job finished?",
          answer: "12 days",
        },
        { prompt: "A camp has food for 100 people for 20 days. How many days does it last for 125 people?", answer: "16 days" },
      ],
      pyqExampleId: "1ae02214-3e4a-48d1-89c1-083a66ad2d77",
      traps: [
        {
          title: "Using a straight proportion",
          body:
            "Fewer workers need more days, not fewer. 8 workers in 15 days become 6 workers in 20 days; the tempting 11.25 days comes from scaling the wrong way.",
        },
        {
          title: "Forgetting the days already eaten",
          body:
            "When people arrive after 8 days of a 30-day store, only 22 days of food are left for the old number. Start from those 22 days, not from 30.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutwmd-output",
      name: "Output and wages at a steady rate",
      intuition:
        "A machine or a worker at a steady pace makes output in proportion to time. Wages are paid per worker per day, so a wage bill grows in proportion to worker-days.",
      definition:
        "- **Steady rate:** rate \\(=\\) output \\(\\div\\) time, and output \\(=\\) rate \\(\\times\\) time.\n" +
        "- **One unit of time first:** change 1 hour 15 minutes into 75 minutes before you divide.\n" +
        "- **Wages:** wage per worker-day \\(=\\) bill \\(\\div\\) (workers \\(\\times\\) days). The new bill \\(=\\) that wage \\(\\times\\) new workers \\(\\times\\) new days.\n" +
        "- **Fast route:** scale the old bill by both ratios at once: new bill \\(=\\) old bill \\(\\times \\frac{\\text{new workers}}{\\text{old workers}} \\times \\frac{\\text{new days}}{\\text{old days}}\\). Here both ratios go the same way, because more workers or more days mean more pay.",
      formula: {
        label: "Wages by worker-days",
        latex: "\\frac{W_1}{M_1 D_1} = \\frac{W_2}{M_2 D_2}",
        symbols: [
          { symbol: "\\(W_1, W_2\\)", meaning: "the wage bills" },
          { symbol: "\\(M_1, M_2\\)", meaning: "number of workers" },
          { symbol: "\\(D_1, D_2\\)", meaning: "number of days" },
        ],
      },
      authoredExample: {
        prompt: "6 workers earn ₹3,600 in 10 days. What will 8 workers earn in 7 days at the same daily wage?",
        steps: [
          "Wage per worker-day \\(= 3600 \\div (6 \\times 10) = 60\\) rupees.",
          "8 workers for 7 days: \\(8 \\times 7 \\times 60 = 3360\\).",
        ],
        answer: "₹3,360",
      },
      selfCheckExample: {
        prompt: "A machine fills 1,800 bottles in 1 hour 15 minutes. How many bottles does it fill in 50 minutes at the same rate?",
        steps: [
          "1 hour 15 minutes is 75 minutes, so the rate is \\(1800 \\div 75 = 24\\) bottles a minute.",
          "In 50 minutes: \\(24 \\times 50 = 1200\\) bottles.",
        ],
        answer: "1,200 bottles",
      },
      practiceSet: [
        { prompt: "A printer prints 600 pages in 24 minutes. How many pages does it print in 45 minutes?", answer: "1,125 pages" },
        { prompt: "5 workers are paid ₹2,000 in all for 4 days. What is the wage per worker per day?", answer: "₹100" },
        { prompt: "The wage bill for 4 workers for 5 days is ₹3,000. What is the bill for 6 workers for 10 days?", answer: "₹9,000" },
        { prompt: "A pump lifts 900 litres in 1 hour 30 minutes. How many litres does it lift in 40 minutes?", answer: "400 litres" },
      ],
      pyqExampleId: "9534b48c-204b-4793-9a70-08180e1753ae",
      traps: [
        {
          title: "Mixing hours and minutes",
          body: "1 hour 40 minutes is 100 minutes, not 140 and not 1.4 hours. Change every time into one unit before you find the rate.",
        },
        {
          title: "Scaling only one of the two numbers",
          body:
            "When both the workers and the days change, the bill changes by both ratios. Scaling by the workers alone gives a bill that ignores the extra days.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutwmd-equal",
      name: "Converting men into women",
      intuition:
        "Two mixed teams that do the same job do the same total work, so team size times days is equal for both. Write each team in men and women, multiply out, and the extra men on one side must balance the extra women on the other.",
      definition:
        "- Let a man do \\(M\\) units a day and a woman \\(W\\) units a day.\n" +
        "- Same job: days of team 1 \\(\\times\\) (its men \\(\\times M +\\) its women \\(\\times W\\)) \\(=\\) the same for team 2.\n" +
        "- Gather the \\(M\\) terms on one side and the \\(W\\) terms on the other. You get \\(M = kW\\): one man does the work of \\(k\\) women.\n" +
        "- Then write any team in women alone: 3 men and 5 women \\(= 3k + 5\\) women, and use the man-days rule.\n" +
        "- If a question mixes men and women but never says how they compare, it cannot be solved unless you assume they are equal. Say so, and do not trust the answer blindly.",
      formula: {
        label: "Two teams, the same job",
        latex: "d_1(m_1 M + w_1 W) = d_2(m_2 M + w_2 W)",
        symbols: [
          { symbol: "\\(d_1, d_2\\)", meaning: "days each team takes" },
          { symbol: "\\(m_1, m_2\\)", meaning: "men in each team" },
          { symbol: "\\(w_1, w_2\\)", meaning: "women in each team" },
          { symbol: "M, W", meaning: "a man's and a woman's daily work" },
        ],
      },
      authoredExample: {
        prompt:
          "3 men and 5 women can finish a job in 10 days, and 2 men and 15 women can finish the same job in 8 days. The work of how many women equals that of one man?",
        steps: [
          "Same job: \\(10(3M + 5W) = 8(2M + 15W)\\).",
          "\\(30M + 50W = 16M + 120W\\), so \\(14M = 70W\\) and \\(M = 5W\\).",
          "Check: team 1 is \\(15 + 5 = 20\\) women for 10 days, 200; team 2 is \\(10 + 15 = 25\\) women for 8 days, 200.",
        ],
        answer: "5 women",
      },
      selfCheckExample: {
        prompt:
          "4 men and 3 women can do a job in 6 days, and 2 men and 12 women can do it in 5 days. How many women do the work of one man?",
        steps: [
          "\\(6(4M + 3W) = 5(2M + 12W)\\), so \\(24M + 18W = 10M + 60W\\).",
          "\\(14M = 42W\\), so \\(M = 3W\\).",
        ],
        answer: "3 women",
      },
      practiceSet: [
        { prompt: "One man does the work of 4 women. A team of 3 men and 2 women equals how many women?", answer: "14 women" },
        { prompt: "One man does the work of 2 women. 5 men finish a job in 12 days. How many days do 10 women take?", answer: "12 days" },
        {
          prompt: "One man does the work of 3 women. 6 women finish a job in 15 days. How many days do 2 men and 3 women take?",
          answer: "10 days",
        },
        {
          prompt: "2 men and 4 women finish a job in the same time as 1 man and 7 women. How many women equal one man?",
          answer: "3 women",
        },
      ],
      pyqExampleId: "e69614b5-5979-498b-bc9b-dcf07a6107ad",
      traps: [
        {
          title: "Comparing the teams without the days",
          body:
            "Two teams do the same job only once each is multiplied by its days. Setting 3 men and 5 women equal to 2 men and 15 women, with the days left out, gives a wrong ratio.",
        },
        {
          title: "Assuming a man equals a woman",
          body:
            "A man and a woman count as the same worker only when the question says so. If it gives no comparison and no second team, the ratio is unknown.",
        },
      ],
    },
  ],
};
