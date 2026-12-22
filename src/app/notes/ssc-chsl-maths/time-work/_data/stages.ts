import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_TW_STAGES_NOTE: SubtopicNote = {
  subtopicName: "Work in Stages and Pipes",
  title: "Work in Stages and Pipes",
  oneLineDefinition:
    "When the team changes partway, split the job into stages, find the work done in each stage from that stage's daily rate, and let the stages add up to the whole job.",
  whyItMatters:
    "Twelve questions in the bank, four EASY, six MODERATE and the chapter's only two HARD ones, and eleven of the twelve come from the 2025 shifts. They are the slowest questions in the chapter, so the unit method matters most here: it turns every stage into whole numbers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsltwst-handover",
      name: "Workers who join or leave partway",
      intuition:
        "Think of the job as a tank of units being emptied. Each stage drains it at that stage's rate. Add what each stage drains and the total must be the whole job.",
      definition:
        "- **Take the job as the LCM** of all the given days, and write each worker's daily units.\n" +
        "- **Stage by stage**: units done in a stage \\(=\\) daily units of the people working \\(\\times\\) days. Subtract from the job to see what is left for the next stage.\n" +
        "- **Unknown worker in a later stage**: the units left, divided by that stage's days, are the stage's daily units. Take away the known members to find the unknown one.\n" +
        "- **A worker leaves N days before the end**: start from the end. In the last N days only the others work; let the total be T and write the work of each person as daily units times the days he was present.\n" +
        "- **Read the question**: it may ask for the whole time or only the days after the change.\n" +
        "- **Days and hours**: a part of a day in the options is counted on 24 hours, so a third of a day is 8 hours.",
      formula: {
        label: "Stages add up to the job",
        latex: "\\text{job} = r_1 d_1 + r_2 d_2 + \\dots \\qquad \\text{days left} = \\frac{\\text{job} - r_1 d_1}{r_2}",
        symbols: [
          { symbol: "\\(r_1, r_2\\)", meaning: "daily units of the people working in each stage" },
          { symbol: "\\(d_1, d_2\\)", meaning: "days each stage lasts" },
        ],
      },
      authoredExample: {
        prompt: "A can do a job in 18 days and B in 27 days. They work together for 6 days, and then A leaves. In how many more days will B finish the job?",
        steps: [
          "Take the job as 54 units. A does 3 units a day and B does 2.",
          "In 6 days together they do \\(6 \\times 5 = 30\\) units, leaving 24.",
          "B alone needs \\(\\frac{24}{2} = 12\\) more days (the whole job takes 18 days).",
        ],
        answer: "12 more days",
      },
      selfCheckExample: {
        prompt: "A can finish a job in 24 days and B in 16 days. B works for 6 days and leaves. How many days will A take to finish the rest?",
        steps: [
          "Take the job as 48 units: A does 2 a day, B does 3. B's 6 days give 18 units, leaving 30.",
          "A needs \\(\\frac{30}{2} = 15\\) days.",
        ],
        answer: "15 days",
      },
      practiceSet: [
        {
          prompt: "X does 40% of a job in 8 days. Then X and Y together finish the rest in 6 days. How long would Y alone take for the whole job?",
          answer: "20 days (X alone needs 20 days; together they do \\(\\frac{1}{10}\\) a day)",
        },
        {
          prompt: "A, B and C can do a job alone in 10, 15 and 30 days. All three start, and A leaves after 2 days. B and C finish the job. How many days does the whole job take?",
          answer: "8 days (30 units: 12 done in 2 days, 18 left at 3 a day)",
        },
        {
          prompt: "A can do a job in 12 days and B in 18 days. They start together, but A leaves 3 days before the job is finished. How many days does the job take?",
          answer: "9 days (\\(\\frac{T - 3}{12} + \\frac{T}{18} = 1\\))",
        },
        {
          prompt: "A alone can do a job in 10 days. He does the last third of the job alone. How long does that take, in days and hours?",
          answer: "3 days 8 hours (\\(\\frac{10}{3}\\) days)",
        },
      ],
      pyqExampleId: "829c96dd-c235-47b8-b7ae-22cd39cb5b5e",
      traps: [
        {
          title: "Giving the days after the change when the total is asked",
          body:
            "If two workers work together for some days and one then finishes alone, the total time is the joint days plus the solo days. Check whether the question wants the whole time or only the days that remain.",
        },
        {
          title: "Counting the leaver's days from the start of the stage",
          body:
            "A worker who leaves N days before the end is absent for the last N days of the job. Write the total as T, give him T minus N days, and give the others their full T.",
        },
        {
          title: "Turning a part day into working hours",
          body:
            "When the options mix days and hours, a third of a day is 8 hours, counted on a 24-hour day. Do not work it out on an 8-hour working day.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltwst-alternate",
      name: "Taking turns on alternate days",
      intuition:
        "When people take turns, the work repeats in cycles. Run whole cycles until the job is nearly done, then walk the last few days one at a time, because the job can end in the middle of a cycle.",
      definition:
        "- **Units**: take the job as the LCM of the given days and write each worker's daily units.\n" +
        "- **One cycle**: add the units of everyone in the turn. A two-person turn lasts 2 days, a three-person turn 3 days.\n" +
        "- **Whole cycles**: run as many full cycles as fit without finishing the job. Write down the days used and the units left.\n" +
        "- **Last days**: go on in the same order, one day at a time. If the last worker needs only part of his day, the answer is a fraction of a day.\n" +
        "- **Who starts** changes the answer when the job ends inside a cycle. Read the order carefully.\n" +
        "- **Never** divide the job by one cycle's units and multiply by the cycle length: that gives a wrong answer whenever the job ends mid-cycle.",
      formula: {
        label: "Cycles, then the last days",
        latex: "\\text{units after } n \\text{ cycles} = n \\times (\\text{units in one cycle}) \\qquad \\text{last day's part} = \\frac{\\text{units left}}{\\text{that worker's daily units}}",
      },
      authoredExample: {
        prompt: "A can do a job in 6 days and B in 9 days. They work on alternate days, A on the first day. In how many days is the job done?",
        steps: [
          "Take the job as 18 units: A does 3 a day, B does 2. One 2-day cycle does 5 units.",
          "Three cycles (6 days) do 15 units, leaving 3.",
          "Day 7 is A's, and A does exactly 3 units. The job ends on day 7, not after 7.2 days as \\(\\frac{18}{5} \\times 2\\) would wrongly say.",
        ],
        answer: "7 days",
      },
      selfCheckExample: {
        prompt: "A can do a job in 8 days and B in 12 days. They work on alternate days, B on the first day. In how many days is the job done?",
        steps: [
          "Take the job as 24 units: A does 3 a day, B does 2. Four cycles (8 days) do 20 units, leaving 4.",
          "Day 9 is B's: 2 units, leaving 2. Day 10 is A's: he needs \\(\\frac{2}{3}\\) of the day. Total \\(9\\frac{2}{3}\\) days.",
        ],
        answer: "\\(9\\frac{2}{3}\\) days",
      },
      practiceSet: [
        { prompt: "P can do a job in 4 days and Q in 12 days. They work on alternate days, P first. In how many days is the job done?", answer: "6 days (12 units: 8 in 4 days, then 3 and 1)" },
        {
          prompt: "A, B and C can do a job alone in 12, 18 and 36 days. They work one a day in the order A, B, C, and the cycle repeats. In how many days is the job done?",
          answer: "18 days (36 units at 6 per cycle, ending exactly with C)",
        },
        { prompt: "A can do a job in 5 days and B in 20 days. They work on alternate days, A first. In how many days is the job done?", answer: "8 days (20 units: 15 in 6 days, then 4 and 1)" },
      ],
      pyqExampleId: "422189ab-5009-4789-8e71-4c3cc64acbc3",
      traps: [
        {
          title: "Running cycles all the way to the end",
          body:
            "Dividing the job by one cycle's units and multiplying by the cycle length assumes the work is shared out evenly inside a cycle. It is not: the first worker of the turn works first. Run full cycles, then go day by day.",
        },
        {
          title: "Ignoring who starts",
          body:
            "When the job ends inside a cycle, the worker on duty that day decides the last fraction. Starting with the faster worker usually finishes sooner, so read which one starts.",
        },
        {
          title: "Rounding a part day up to a whole day",
          body:
            "If the last worker needs only part of his day, the answer is that fraction, such as \\(\\frac{2}{3}\\) of a day. SSC prints the mixed number among the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltwst-pipes",
      name: "Pipes and cisterns",
      intuition:
        "A pipe is a worker and the tank is the job. A pipe that fills adds units every minute; a pipe or leak that empties takes them away. Everything from the earlier pages works, with minutes in place of days.",
      definition:
        "- **Units**: take the tank as the LCM of the given times. A filling pipe has positive units a minute, an emptying pipe or leak negative units.\n" +
        "- **Net rate**: add the units of every pipe that is open. If the net is negative, the tank empties.\n" +
        "- **Pairs of pipes**: as with workers, the three pair rates add up to twice the rate of all three. One pipe alone is all three minus the other two.\n" +
        "- **Pipes opened one after another**: \"C is opened, and after L minutes A and B are also opened\" means C keeps running. The tank \\(=\\) C's units for L minutes plus all three together for the last stretch.\n" +
        "- **A pipe closed partway**: count it only for the minutes it was open.",
      formula: {
        label: "Net rate of open pipes",
        latex: "\\text{net rate} = \\frac{1}{a} + \\frac{1}{b} - \\frac{1}{c} \\qquad \\text{time to fill} = \\frac{1}{\\text{net rate}}",
        symbols: [
          { symbol: "a, b", meaning: "minutes the filling pipes take alone" },
          { symbol: "c", meaning: "minutes the emptying pipe takes to empty a full tank" },
        ],
      },
      authoredExample: {
        prompt: "Pipe A fills a tank in 10 minutes and pipe B in 15 minutes. Pipe C empties the full tank in 30 minutes. If all three are opened together on an empty tank, how long does it take to fill?",
        steps: [
          "Take the tank as 30 units. A adds 3 a minute, B adds 2, and C removes 1.",
          "Net rate \\(= 3 + 2 - 1 = 4\\) units a minute.",
          "Time \\(= \\frac{30}{4} = 7.5\\) minutes.",
        ],
        answer: "7.5 minutes",
      },
      selfCheckExample: {
        prompt: "Pipe P fills a tank in 20 minutes and pipe Q in 30 minutes. P is opened alone for 5 minutes, and then Q is also opened. How many more minutes does the tank take to fill?",
        steps: [
          "Take the tank as 60 units: P adds 3 a minute, Q adds 2. In 5 minutes P fills 15, leaving 45.",
          "Both pipes together add 5 a minute, so \\(\\frac{45}{5} = 9\\) more minutes.",
        ],
        answer: "9 more minutes",
      },
      practiceSet: [
        { prompt: "A pipe fills a tank in 12 hours, but a leak empties the full tank in 36 hours. With the leak, how long does the pipe take to fill the tank?", answer: "18 hours (net \\(\\frac{1}{12} - \\frac{1}{36} = \\frac{1}{18}\\))" },
        {
          prompt: "Pipes A and B together fill a tank in 20 minutes, B and C together in 30 minutes, and A, B and C together in 15 minutes. How long does A alone take?",
          answer: "30 minutes (\\(\\frac{1}{15} - \\frac{1}{30}\\))",
        },
        {
          prompt: "Pipe X fills a tank in 24 minutes and pipe Y in 40 minutes. Both are opened, and Y is closed after 10 minutes. How long does the tank take to fill in all?",
          answer: "18 minutes (120 units: 80 in 10 minutes, then 40 at 5 a minute)",
        },
      ],
      pyqExampleId: "2536f12e-6ce9-4be5-aa90-59faf6785b29",
      traps: [
        {
          title: "Adding an emptying pipe's rate",
          body:
            "A leak or an outlet takes water out, so its rate is subtracted. A filling pipe of 3 units a minute with a leak of 1 unit a minute fills at 2 units a minute, not 4.",
        },
        {
          title: "Closing the first pipe when the others are also opened",
          body:
            "\"After some minutes, the other pipes are also opened\" means the first pipe stays on. In the last stage all the pipes run together; leaving the first one out makes the last stage too slow and the answer wrong.",
        },
      ],
    },
  ],
};
