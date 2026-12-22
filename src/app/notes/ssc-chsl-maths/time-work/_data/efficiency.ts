import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_TW_EFFICIENCY_NOTE: SubtopicNote = {
  subtopicName: "Efficiency and Man-Days",
  title: "Efficiency and Man-Days",
  oneLineDefinition:
    "Work equals rate times time, so for a fixed job a faster worker needs proportionally fewer days, and workers times days stays the same.",
  whyItMatters:
    "Eleven questions in the bank, nine EASY and two MODERATE, five from the 2024 shifts and six from the 2025 shifts. None of them needs a fraction sum: each is a ratio flipped or a product held fixed, which makes them the quickest marks in the chapter once the direction of the ratio is right.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsltwef-ratio",
      name: "Efficiency ratio and time ratio",
      intuition:
        "Efficiency is how much a person does in a day. Double the efficiency and the same job takes half the days. So the ratio of times is the ratio of efficiencies turned upside down.",
      definition:
        "- For the same job, time is inversely proportional to efficiency: \\(\\frac{t_1}{t_2} = \\frac{e_2}{e_1}\\).\n" +
        "- **r% more efficient**: efficiency goes up by the factor \\(\\frac{100 + r}{100}\\), so the time is multiplied by \\(\\frac{100}{100 + r}\\).\n" +
        "- **Fast route with fractions**: 20% more is \\(\\frac{6}{5}\\), so the time becomes \\(\\frac{5}{6}\\) of it. 25% more is \\(\\frac{5}{4}\\), time \\(\\frac{4}{5}\\). 50% more is \\(\\frac{3}{2}\\), time \\(\\frac{2}{3}\\).\n" +
        "- **Comparing two workers from parts of the job**: turn each part into a full-job time first (two-fifths of the job in 8 days means 20 days for all of it), then compare the daily shares.\n" +
        "- **Pay for a shared job**: the money is split in the ratio of work done. When both work the same days, that is the ratio of their efficiencies.",
      formula: {
        label: "Time against efficiency",
        latex: "\\frac{t_1}{t_2} = \\frac{e_2}{e_1} \\qquad r\\% \\text{ more efficient: new time} = \\text{old time} \\times \\frac{100}{100 + r}",
        symbols: [
          { symbol: "\\(t_1, t_2\\)", meaning: "days the two workers need for the job" },
          { symbol: "\\(e_1, e_2\\)", meaning: "their efficiencies, work done in a day" },
          { symbol: "r", meaning: "percent by which one is more efficient" },
        ],
      },
      authoredExample: {
        prompt: "Kiran finishes a report in 30 days. Lata is 20% more efficient than Kiran. How many days does Lata need for the same report?",
        steps: [
          "20% more efficient means Lata does \\(\\frac{6}{5}\\) of Kiran's daily work.",
          "So her time is \\(\\frac{5}{6}\\) of Kiran's: \\(30 \\times \\frac{5}{6} = 25\\) days.",
          "Check: take the report as 180 units. Kiran does 6 a day, Lata does 7.2 a day, and \\(\\frac{180}{7.2} = 25\\).",
        ],
        answer: "25 days",
      },
      selfCheckExample: {
        prompt: "P finishes a job in 24 days. Q is 60% more efficient than P. How many days does Q take?",
        steps: [
          "60% more efficient is a factor of \\(\\frac{8}{5}\\), so the time is \\(\\frac{5}{8}\\) of P's.",
          "\\(24 \\times \\frac{5}{8} = 15\\) days.",
        ],
        answer: "15 days",
      },
      practiceSet: [
        { prompt: "Rohit finishes a job in 42 days. Sita is 40% more efficient than Rohit. How many days does Sita need?", answer: "30 days (\\(42 \\times \\frac{5}{7}\\))" },
        {
          prompt: "A does half of a job in 15 days and B does three-fifths of it in 15 days. Who is more efficient, and by what percent?",
          answer: "B, by 20% (A needs 30 days for the job, B needs 25)",
        },
        {
          prompt: "A and B together earn ₹1,800 for a job they did side by side. A is three times as efficient as B. What is A's share?",
          answer: "₹1,350 (shares 3 : 1)",
        },
        { prompt: "A worker is 20% less efficient than one who takes 16 days. How long does the slower worker take?", answer: "20 days (\\(16 \\times \\frac{5}{4}\\))" },
      ],
      pyqExampleId: "9693962e-d289-4196-a1ed-d20683677d95",
      traps: [
        {
          title: "Reading r% more efficient as r% less time",
          body:
            "A worker 25% more efficient does not need 25% fewer days. The time falls to \\(\\frac{4}{5}\\), which is 20% fewer. Turn the efficiency factor upside down; never subtract the same percent from the days.",
        },
        {
          title: "Sharing the pay in the ratio of days",
          body:
            "Pay goes by work done. When two people work the same days, the faster one does more and earns more, so split the money in the ratio of efficiencies, not of the days each would need alone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltwef-times",
      name: "k times as fast, and so many days fewer",
      intuition:
        "If A is three times as fast as B, then B needs three times A's days. The gap between their times is therefore two of A's times, and that one fact gives both times at once.",
      definition:
        "- **k times as efficient** (or \"takes 1/k of the days\"): if the faster worker takes f days, the slower takes \\(kf\\) days.\n" +
        "- **Gap given**: the slower minus the faster is \\((k - 1)f\\), so \\(f = \\frac{\\text{gap}}{k - 1}\\).\n" +
        "- **Together given**: the two together do \\(k + 1\\) parts a day where the slower does 1, so the slower alone takes \\((k + 1)\\) times the joint time.\n" +
        "- **Together from one time**: joint time \\(= \\frac{\\text{slower time}}{k + 1}\\).\n" +
        "- \"Twice as good a workman\" means k = 2. \"Takes half the days\" means the same thing.",
      formula: {
        label: "k times as fast",
        latex: "f = \\frac{\\text{gap}}{k - 1} \\qquad \\text{slower} = kf \\qquad \\text{together} = \\frac{kf}{k + 1}",
        symbols: [
          { symbol: "k", meaning: "how many times as fast the quicker worker is" },
          { symbol: "f", meaning: "days the quicker worker needs alone" },
        ],
      },
      authoredExample: {
        prompt: "A is three times as fast as B and needs 24 days fewer than B to finish a job. How long will they take together?",
        steps: [
          "B takes 3 times A's days, so the gap is 2 of A's times: \\(f = \\frac{24}{2} = 12\\). A takes 12 days and B 36.",
          "Together \\(= \\frac{36}{3 + 1} = 9\\) days.",
          "Check: \\(\\frac{1}{12} + \\frac{1}{36} = \\frac{4}{36} = \\frac{1}{9}\\).",
        ],
        answer: "9 days",
      },
      selfCheckExample: {
        prompt: "X is twice as fast as Y. Working together they finish a job in 14 days. How long does Y alone take?",
        steps: [
          "Together they do 3 parts a day, of which Y does 1.",
          "So Y alone takes \\(3 \\times 14 = 42\\) days.",
        ],
        answer: "42 days",
      },
      practiceSet: [
        {
          prompt: "A is three times as efficient as B and finishes a job 20 days sooner than B. How long do they take together?",
          answer: "7.5 days (A 10 days, B 30 days)",
        },
        { prompt: "P is four times as fast as Q. Together they finish a job in 8 days. How long does Q alone take?", answer: "40 days (\\(5 \\times 8\\))" },
        { prompt: "M is 1.5 times as fast as N and needs 10 days fewer than N. How long does M alone take?", answer: "20 days (\\(\\frac{10}{0.5}\\))" },
      ],
      pyqExampleId: "8aa4b176-9e8d-49fa-ad90-5f503f7c9433",
      traps: [
        {
          title: "Dividing the gap by k",
          body:
            "When one worker is k times as fast, the gap in days is k minus 1 of the faster worker's times. A worker three times as fast and 24 days quicker takes 12 days, not 8.",
        },
        {
          title: "Multiplying the joint time by k for the slower worker",
          body:
            "If A is twice as fast as B, together they do three parts a day and B does one. B alone takes three times the joint time, not twice it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltwef-mandays",
      name: "Man-days and man-hours",
      intuition:
        "A job of 100 man-days can be done by 10 men in 10 days or by 20 men in 5 days. The size of the job does not change, so workers times days (times hours a day) is fixed.",
      definition:
        "- **Fixed job**: \\(M_1 D_1 H_1 = M_2 D_2 H_2\\). Leave out H when hours a day are not mentioned.\n" +
        "- **Two different jobs**: divide each side by its amount of work, \\(\\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2}\\).\n" +
        "- **Fast route**: start from the old days and multiply by each ratio in the direction that makes sense. More men means fewer days, so multiply by old men over new men.\n" +
        "- **\"How many more\" workers**: find the new total first, then subtract the workers already there.\n" +
        "- **Lost days**: if only some of the planned days can be worked, the daily output must rise by the factor planned days over days left. Output is inversely proportional to days.",
      formula: {
        label: "Work held fixed",
        latex: "\\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2} \\qquad \\text{new output} = \\text{old output} \\times \\frac{\\text{planned days}}{\\text{days left}}",
        symbols: [
          { symbol: "M", meaning: "number of workers" },
          { symbol: "D", meaning: "number of days" },
          { symbol: "H", meaning: "hours worked each day" },
          { symbol: "W", meaning: "amount of work done" },
        ],
      },
      authoredExample: {
        prompt: "15 men working 8 hours a day lay a road in 18 days. How many days will 20 men working 9 hours a day take to lay the same road?",
        steps: [
          "The road is \\(15 \\times 8 \\times 18 = 2160\\) man-hours.",
          "20 men at 9 hours a day give 180 man-hours a day.",
          "Days \\(= \\frac{2160}{180} = 12\\).",
        ],
        answer: "12 days",
      },
      selfCheckExample: {
        prompt: "24 workers can complete a job in 15 days. How many more workers are needed to complete it in 9 days?",
        steps: [
          "The job is \\(24 \\times 15 = 360\\) worker-days. In 9 days it needs \\(\\frac{360}{9} = 40\\) workers.",
          "More workers needed \\(= 40 - 24 = 16\\).",
        ],
        answer: "16 more workers",
      },
      practiceSet: [
        { prompt: "10 men can build a shed in 21 days. How long will 14 men take to build it?", answer: "15 days (\\(\\frac{210}{14}\\))" },
        {
          prompt: "6 men working 10 hours a day build a wall in 16 days. How many days will 8 men working 12 hours a day take for the same wall?",
          answer: "10 days (\\(\\frac{960}{96}\\))",
        },
        {
          prompt: "A job is planned for 120 days, but only 75% of those days can be worked. By what percent must the daily output rise to finish on time?",
          answer: "\\(33\\frac{1}{3}\\)% (90 days left, factor \\(\\frac{120}{90} = \\frac{4}{3}\\))",
        },
        { prompt: "16 men finish half of a job in 10 days. How many days will 20 men take to finish the other half?", answer: "8 days (\\(\\frac{160}{20}\\))" },
      ],
      pyqExampleId: "ffd9e924-3315-4621-8f6e-b942fba9255d",
      traps: [
        {
          title: "Working the proportion the wrong way",
          body:
            "More workers need fewer days. If 10 men take 21 days, 14 men take \\(21 \\times \\frac{10}{14}\\), not \\(21 \\times \\frac{14}{10}\\). Ask which way the answer must move before you multiply.",
        },
        {
          title: "Giving the total when \"how many more\" is asked",
          body:
            "The product rule gives the total workers needed. The question that asks how many more wants that total minus the workers already on the job.",
        },
        {
          title: "Raising the output by the percent of days lost",
          body:
            "If 40% of the days are lost, the output must rise by \\(\\frac{100}{60} - 1 = 66\\frac{2}{3}\\%\\), not by 40%. Days and output are inversely proportional.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltwef-equal",
      name: "Men and boys as equal workers",
      intuition:
        "Two teams that finish the same job do the same total work. Writing that as one equation tells you how many boys equal one man, and then every team can be counted in boys alone.",
      definition:
        "- **Step 1**: total work \\(=\\) team times days for each team. Set the two totals equal, because the job is the same.\n" +
        "- **Step 2**: simplify to a link such as 1 man \\(=\\) 2 boys.\n" +
        "- **Step 3**: turn every team into boys, find the work in boy-days, and divide by the new team's size in boys.\n" +
        "- If the link is given (\"a man does as much as two women\"), start at step 3.\n" +
        "- **Check**: put the link into the second team. It must give the same total work.",
      formula: {
        label: "Two teams on the same job",
        latex: "(m_1 M + b_1 B) \\times D_1 = (m_2 M + b_2 B) \\times D_2",
        symbols: [
          { symbol: "M, B", meaning: "daily work of one man and of one boy" },
          { symbol: "\\(m_1, b_1, D_1\\)", meaning: "men, boys and days of the first team" },
          { symbol: "\\(m_2, b_2, D_2\\)", meaning: "men, boys and days of the second team" },
        ],
      },
      authoredExample: {
        prompt: "4 men and 6 women finish a job in 8 days, and 3 men and 7 women finish it in 10 days. How long will 10 women alone take?",
        steps: [
          "Same job: \\(8(4M + 6W) = 10(3M + 7W)\\), so \\(32M + 48W = 30M + 70W\\) and \\(2M = 22W\\). One man does the work of 11 women.",
          "Work \\(= 8(44W + 6W) = 400\\) woman-days. Check with the second team: \\(10(33W + 7W) = 400\\).",
          "10 women take \\(\\frac{400}{10} = 40\\) days.",
        ],
        answer: "40 days",
      },
      selfCheckExample: {
        prompt: "3 men and 4 boys can do a job in 12 days, and 4 men and 2 boys can do it in 10 days. How long will 5 men and 5 boys take?",
        steps: [
          "\\(12(3M + 4B) = 10(4M + 2B)\\) gives \\(36M + 48B = 40M + 20B\\), so \\(28B = 4M\\) and 1 man \\(=\\) 7 boys.",
          "Work \\(= 12(21 + 4) = 300\\) boy-days. 5 men and 5 boys \\(= 40\\) boys, so \\(\\frac{300}{40} = 7.5\\) days.",
        ],
        answer: "7.5 days",
      },
      practiceSet: [
        { prompt: "One man does as much work as two women. 6 men finish a job in 10 days. How long will 8 women take?", answer: "15 days (60 man-days \\(=\\) 120 woman-days)" },
        { prompt: "2 men do as much work as 5 boys. 4 men and 10 boys finish a job in 9 days. How long will 10 boys alone take?", answer: "18 days (the team is 20 boys, so 180 boy-days)" },
        {
          prompt: "One man does the work of 3 boys. 4 men and 3 boys finish a job in 10 days. How long will 5 men and 9 boys take?",
          answer: "6.25 days (150 boy-days shared by 24 boys)",
        },
      ],
      pyqExampleId: "570bb7a0-bfd0-4190-85f1-ccb43b7ac49a",
      traps: [
        {
          title: "Setting the two teams equal without the days",
          body:
            "The teams are not equal; their total work is. Multiply each team by its own days before you set them equal, or the link between men and boys comes out wrong.",
        },
        {
          title: "Converting the wrong way",
          body:
            "If one man equals two boys, then 8 men count as 16 boys, not 4. Each man is worth more than a boy, so the number goes up when men become boys.",
        },
      ],
    },
  ],
};
