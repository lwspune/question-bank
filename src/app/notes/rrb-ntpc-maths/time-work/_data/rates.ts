import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TW_RATES_NOTE: SubtopicNote = {
  subtopicName: "Work Rates",
  title: "Work Rates",
  oneLineDefinition:
    "A worker's rate is the part of the job done in one unit of time, so rates of people working together add, a missing worker's rate is a difference, and a worker who is x% more efficient has a rate x% bigger.",
  whyItMatters:
    "Ten questions in the bank: seven EASY and three MODERATE. Three scale a single worker's rate up to a bigger job, four take one worker away from a pair and ask how long the other needs for part of the job, and three add an efficiency percentage before the last step.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtwwr-unit",
      name: "Work done is rate times time",
      intuition:
        "If a printer needs 4 minutes for one poster, it needs 4 minutes for every poster after that. Find the time for one piece of work, or the work done in one minute, and everything else is a multiplication.",
      definition:
        "- **Rate** \\(=\\) work \\(\\div\\) time, for example pages per minute or the part of a job done in a day.\n" +
        "- **Work** \\(=\\) rate \\(\\times\\) time and **time** \\(=\\) work \\(\\div\\) rate.\n" +
        "- A worker who finishes a whole job in \\(n\\) days does \\(\\frac{1}{n}\\) of it each day, and \\(\\frac{t}{n}\\) of it in \\(t\\) days.\n" +
        "- **Fast route:** compare the jobs, not the rates. If the new job is \\(k\\) times the old one, the time is \\(k\\) times the old time. It is safe only while the same worker keeps the same pace.",
      formula: {
        label: "Rate, work and time",
        latex: "\\text{work} = \\text{rate} \\times \\text{time} \\qquad \\text{part done in } t \\text{ days} = \\frac{t}{n}",
        symbols: [
          { symbol: "n", meaning: "days one worker needs for the whole job" },
          { symbol: "t", meaning: "days actually worked" },
        ],
      },
      authoredExample: {
        prompt: "A printer prints 3 posters in 12 minutes. How long does it take to print 75 posters at the same pace?",
        steps: [
          "One poster takes \\(12 \\div 3 = 4\\) minutes.",
          "75 posters take \\(75 \\times 4 = 300\\) minutes, which is 5 hours.",
          "Fast route: 75 posters is 25 times 3 posters, and \\(25 \\times 12 = 300\\).",
        ],
        answer: "300 minutes",
      },
      selfCheckExample: {
        prompt: "A clerk files 45 letters in 1 hour 30 minutes. How many letters does the clerk file in 4 hours at the same pace?",
        steps: [
          "1 hour 30 minutes is 90 minutes, so the clerk files \\(45 \\div 90 = \\frac{1}{2}\\) a letter a minute.",
          "4 hours is 240 minutes, so the clerk files \\(240 \\times \\frac{1}{2} = 120\\) letters.",
        ],
        answer: "120 letters",
      },
      practiceSet: [
        { prompt: "A machine packs 5 boxes in 15 minutes. How many minutes does it take to pack 120 boxes?", answer: "360 minutes" },
        { prompt: "A typist types 3 pages in 45 minutes. How many pages does the typist type in 6 hours?", answer: "24 pages" },
        { prompt: "A worker finishes a job alone in 8 days. What part of the job does the worker finish in 3 days?", answer: "3/8 of the job" },
        {
          prompt: "A painter paints two-fifths of a wall in 6 hours. How long does the painter take for the whole wall?",
          answer: "15 hours",
          method: "\\(6 \\div \\frac{2}{5} = 15\\).",
        },
      ],
      pyqExampleId: "2c1f08ec-53ad-477f-af77-a023fc7adf31",
      traps: [
        {
          title: "Dividing the wrong way round",
          body:
            "Minutes per page and pages per minute are not the same number. Write the unit next to every rate; if the answer should be minutes, the rate you multiply must be minutes per page.",
        },
        {
          title: "Mixing hours and minutes",
          body:
            "When a stem gives one time in hours and the other in minutes, change both to minutes before you divide. Working 1 hour 30 minutes as 1.30 hours gives a wrong rate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtwwr-missing",
      name: "One worker's time from the pair's time",
      intuition:
        "When two people work together, each day's work is A's share plus B's share. Take A's share away from the pair's and what is left is B's share of the job for one day.",
      definition:
        "- **Together:** \\(\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{t}\\), where \\(a\\) and \\(b\\) are the days each needs alone and \\(t\\) the days together.\n" +
        "- **One missing:** \\(\\frac{1}{b} = \\frac{1}{t} - \\frac{1}{a}\\). Subtract the rates, never the days.\n" +
        "- **Unit method:** take the job as the LCM of the given days. Each worker's daily units are that total divided by his days, and daily units add and subtract like ordinary numbers.\n" +
        "- **Fast route:** together \\(t = \\frac{ab}{a + b}\\) (product over sum); one missing \\(b = \\frac{at}{a - t}\\) (product over difference). Both hold for exactly two workers only.\n" +
        "- If the stem asks for part of the job, multiply the whole-job time by that part as the last step.",
      formula: {
        label: "Two workers together and one missing",
        latex: "t = \\frac{ab}{a + b} \\qquad b = \\frac{a\\,t}{a - t}",
        symbols: [
          { symbol: "a, b", meaning: "days each worker needs alone" },
          { symbol: "t", meaning: "days the two need together" },
        ],
      },
      authoredExample: {
        prompt: "A and B together finish a job in 12 days. A alone finishes it in 18 days. How many days does B alone take to finish two-thirds of the job?",
        steps: [
          "Take the job as 36 units, the LCM of 12 and 18. A and B do 3 units a day and A does 2, so B does 1 unit a day.",
          "B alone needs \\(36 \\div 1 = 36\\) days for the whole job.",
          "Two-thirds of the job takes \\(\\frac{2}{3} \\times 36 = 24\\) days.",
          "Check with product over difference: \\(\\frac{18 \\times 12}{18 - 12} = \\frac{216}{6} = 36\\).",
        ],
        answer: "24 days",
      },
      selfCheckExample: {
        prompt: "A can finish a job in 10 days and B in 15 days. How many days do they take working together?",
        steps: [
          "Product over sum: \\(\\frac{10 \\times 15}{10 + 15} = \\frac{150}{25} = 6\\) days.",
          "Check with units: a 30-unit job, A does 3 a day and B 2, so 5 a day and 6 days.",
        ],
        answer: "6 days",
      },
      practiceSet: [
        { prompt: "A finishes a job in 20 days and B in 30 days. How many days do they take together?", answer: "12 days" },
        { prompt: "A and B together finish a job in 8 days, and A alone in 12 days. How many days does B alone take?", answer: "24 days" },
        {
          prompt: "A and B together finish a job in 6 days, and A alone in 10 days. How many days does B alone take to finish half the job?",
          answer: "7.5 days",
          method: "\\(\\frac{1}{6} - \\frac{1}{10} = \\frac{1}{15}\\), so B needs 15 days for the whole job.",
        },
        { prompt: "P and Q together finish a job in 14 days, and P alone in 35 days. How many days does Q alone take?", answer: "70/3 days, that is 23 1/3 days" },
      ],
      pyqExampleId: "84969afa-2e41-4160-aa45-14c843d245db",
      traps: [
        {
          title: "Subtracting the days",
          body:
            "If a pair takes 12 days and one of them 18, the other does not take 6 days or 30 days. Days do not add or subtract; one-day rates (or daily units) do.",
        },
        {
          title: "Stopping at the whole-job time",
          body:
            "When the stem asks how long B takes for three-fourths of the job, the whole-job time is usually printed among the options too. Multiply by the part asked for before you mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtwwr-efficiency",
      name: "More efficient means a bigger daily share",
      intuition:
        "Efficiency is how much work a person gets through in a day. Someone 50% more efficient does one and a half times the work each day, so the same job takes them fewer days.",
      definition:
        "- \"B is \\(x\\%\\) more efficient than A\" means B's rate \\(=\\) A's rate \\(\\times \\left(1 + \\frac{x}{100}\\right)\\).\n" +
        "- Time is the inverse of efficiency: if efficiencies are in the ratio \\(m : n\\), the days are in the ratio \\(n : m\\).\n" +
        "- 50% more efficient means \\(\\frac{2}{3}\\) of the time, not half; 25% more efficient means \\(\\frac{4}{5}\\) of the time.\n" +
        "- **Three-worker stems:** the rate of the one left out is (all three) minus (the other two). Then use the percentage on that rate, and find what is left after the days worked together.\n" +
        "- **Fast route:** take the job as the LCM of the given days and write every rate as daily units. Decimals like 1.5 or 1.75 units a day are fine.\n" +
        "- **Sense check:** a pair must be faster than either of its members alone. If a stem's numbers break this, it is misprinted; work it the way the stem asks.",
      formula: {
        label: "Efficiency and time",
        latex: "\\text{rate}_B = \\text{rate}_A \\left(1 + \\frac{x}{100}\\right) \\qquad \\frac{\\text{time}_A}{\\text{time}_B} = \\frac{\\text{rate}_B}{\\text{rate}_A}",
        symbols: [{ symbol: "x", meaning: "how many per cent more efficient B is than A" }],
      },
      authoredExample: {
        prompt: "A, B and C together finish a job in 20 days, and B and C together in 30 days. B is 50% more efficient than A. All three work together for 8 days. How many days does B alone take to finish the rest?",
        steps: [
          "Take the job as 60 units. A, B and C do 3 units a day and B and C do 2, so A does 1 unit a day.",
          "B is 50% more efficient: B does 1.5 units a day (and C does 0.5, so the numbers hold together).",
          "In 8 days the three do \\(8 \\times 3 = 24\\) units, leaving 36.",
          "B alone needs \\(36 \\div 1.5 = 24\\) days.",
        ],
        answer: "24 days",
      },
      selfCheckExample: {
        prompt: "A is 50% more efficient than B, and B alone finishes a job in 30 days. How many days do A and B take working together?",
        steps: [
          "A's rate is 1.5 times B's, so A takes \\(30 \\div 1.5 = 20\\) days.",
          "Together: \\(\\frac{20 \\times 30}{20 + 30} = 12\\) days.",
        ],
        answer: "12 days",
      },
      practiceSet: [
        { prompt: "P is 25% more efficient than Q. Q alone takes 20 days for a job. How many days does P alone take?", answer: "16 days" },
        { prompt: "The efficiencies of X and Y are in the ratio 3 : 5. X alone takes 25 days for a job. How many days does Y alone take?", answer: "15 days" },
        {
          prompt: "A is twice as efficient as B, and together they finish a job in 12 days. How many days does B alone take?",
          answer: "36 days",
          method: "Rates 2 and 1 units a day make 3 a day, so the job is 36 units and B does 1 a day.",
        },
        { prompt: "B is 60% more efficient than A, and A alone takes 40 days for a job. How many days does B alone take?", answer: "25 days" },
      ],
      pyqExampleId: "e0319caa-8227-4293-ab29-dc7806a8835d",
      traps: [
        {
          title: "Cutting the days by the same percentage",
          body:
            "50% more efficient does not mean 50% fewer days. The rate goes up by half, so the time becomes two-thirds of the old time, a cut of one-third.",
        },
        {
          title: "Using the percentage on the wrong worker",
          body:
            "\"B is 75% more efficient than A\" starts from A's rate. Find A's rate first, from all three minus the other two, and only then multiply by 1.75 to get B's.",
        },
      ],
    },
  ],
};
