import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_TI_TOGETHER_NOTE: SubtopicNote = {
  subtopicName: "Working Together",
  title: "Working Together",
  oneLineDefinition:
    "A person who finishes a job in n days does 1/n of it each day, and people working together add their one-day work.",
  whyItMatters:
    "Four of the chapter's 13 questions are on this page: one finds how long one person takes alone from the time two take together, two have a worker leave partway through, and one shares the payment for a job among three workers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9tito-oneday",
      name: "One day's work",
      intuition:
        "If A paints a fence in 12 days, A paints one-twelfth of it each day. If B paints it in 24 days, B paints one twenty-fourth a day. Working together they paint 1/12 + 1/24 = 3/24 = 1/8 of it each day, so they finish in 8 days. Add the parts done in a day, never the days.",
      definition:
        "- Someone who takes **n days** does **1/n** of the job in one day.\n" +
        "- Working together, **add** the one-day work. The time taken is **1 ÷ (their one-day work)**.\n" +
        "- To find one person's time from the time taken together, **subtract**: 1/(together) − 1/(the other).\n" +
        "- A quick way: take the job as the **LCM** of the days, in units. Each person does (LCM ÷ their days) units a day.",
      formula: {
        label: "Two people together",
        latex: "\\frac{1}{T} = \\frac{1}{a} + \\frac{1}{b} \\qquad T = \\frac{ab}{a + b}",
        symbols: [
          { symbol: "a, b", meaning: "the days each person takes alone" },
          { symbol: "T", meaning: "the days they take together" },
        ],
      },
      authoredExample: {
        prompt: "A can do a job in 12 days and B can do it in 24 days. How long will they take working together?",
        steps: [
          "One day's work: \\(\\frac{1}{12} + \\frac{1}{24} = \\frac{2}{24} + \\frac{1}{24} = \\frac{3}{24} = \\frac{1}{8}\\).",
          "So together they finish in 8 days.",
          "With units: take the job as 24 units. A does 2 a day and B does 1, so 3 a day; \\(24 \\div 3 = 8\\).",
        ],
        answer: "8 days",
      },
      selfCheckExample: {
        prompt: "P and Q together finish a job in 8 days. P alone takes 12 days. How long does Q take alone?",
        steps: ["Q's one-day work \\(= \\frac{1}{8} - \\frac{1}{12} = \\frac{3 - 2}{24} = \\frac{1}{24}\\)."],
        answer: "24 days",
      },
      practiceSet: [
        { prompt: "A can do a job in 20 days and B in 30 days. How long will they take together?", answer: "1/20 + 1/30 = 1/12, so 12 days" },
        { prompt: "A, B and C can do a job in 9, 12 and 18 days. How long will all three take together?", answer: "36 units: 4 + 3 + 2 = 9 a day, so 4 days" },
        { prompt: "A can do a job in 5 days. What part of the job does A do in one day?", answer: "1/5" },
        { prompt: "X and Y together take 9 days to do a job. X alone takes 18 days. How long does Y alone take?", answer: "1/9 − 1/18 = 1/18, so 18 days" },
      ],
      pyqExampleId: "9793f945-aa8c-48d8-934e-2c06e923df9f",
      traps: [
        {
          title: "Adding the days",
          body: "Two people working together finish SOONER than either alone. Add their one-day work, not their days: 12 days and 24 days together is 8 days, not 36.",
        },
        {
          title: "Giving the one-day work as the answer",
          body: "If the one-day work is 1/15, the time taken is 15 days. Turn the fraction upside down at the end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9tito-leaves",
      name: "When someone leaves",
      intuition:
        "Split the job into stages. First find how much gets done while everyone works together. Take that from the whole job to see what is left. Then the people still working finish the rest at their own speed.",
      definition:
        "- **Work done = one-day work × days**.\n" +
        "- **Work left = 1 − work done** (or, in units, the LCM minus the units done).\n" +
        "- The rest is finished only by the people **still working**: days = work left ÷ their one-day work.\n" +
        "- Read the question: \"how many **more** days\" wants the last stage only; \"in how many days was the work **completed**\" wants the total.",
      formula: {
        label: "Work in stages",
        latex: "\\text{work done} = \\text{one-day work} \\times \\text{days} \\qquad \\text{work left} = 1 - \\text{work done}",
        symbols: [{ symbol: "1", meaning: "the whole job" }],
      },
      authoredExample: {
        prompt: "A can do a job in 15 days and B in 10 days. They work together for 4 days, and then B leaves. How many more days does A take to finish the job?",
        steps: [
          "Take the job as 30 units. A does 2 units a day and B does 3, so together 5 a day.",
          "In 4 days they do \\(4 \\times 5 = 20\\) units, leaving 10.",
          "A finishes 10 units at 2 a day in \\(10 \\div 2 = 5\\) days.",
        ],
        answer: "5 more days",
      },
      selfCheckExample: {
        prompt: "A can do a job in 8 days and B in 12 days. They work together for 3 days. What part of the job is left?",
        steps: ["Together they do \\(\\frac{1}{8} + \\frac{1}{12} = \\frac{5}{24}\\) a day, so \\(\\frac{15}{24} = \\frac{5}{8}\\) in 3 days."],
        answer: "3/8",
      },
      practiceSet: [
        { prompt: "A can finish a job in 20 days and B in 30 days. They work together for 6 days, then A leaves. How many more days does B take?", answer: "Together 1/12 a day, half done in 6 days; B does the other half in 15 days" },
        { prompt: "A does a job in 18 days. After A has worked for 6 days, what part of the job is left?", answer: "1 − 6/18 = 2/3" },
        { prompt: "P can do a job in 12 days and Q in 6 days. P works alone for 4 days, then Q finishes the rest. How long does Q take?", answer: "P does 1/3; Q does 2/3 in 4 days" },
        { prompt: "A, B and C can do a job in 12, 15 and 20 days. All three start, and C leaves after 2 days. In how many days in all is the job done?", answer: "60 units: 24 in 2 days, then 36 at 9 a day takes 4 days; 6 days in all" },
      ],
      pyqExampleId: "adf238c5-0729-4e4a-a074-c0da41c6cda9",
      traps: [
        {
          title: "Letting the person who left keep working",
          body: "After a worker leaves, use only the one-day work of those still there for the rest of the job.",
        },
        {
          title: "Giving the last stage when the total is asked",
          body: "If they work together for 4 days and the rest takes 1 more day, the work was completed in 5 days, not 1.",
        },
        {
          title: "Forgetting the work already done",
          body: "The people left finish only the remaining part. Take the work done away from the whole job first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9tito-wages",
      name: "Sharing the payment",
      intuition:
        "When people do a job together, each is paid for the part they did. A faster worker does more each day, so a faster worker earns more. Share the money in the ratio of their one-day work, which is the opposite of the ratio of their days.",
      definition:
        "- When everyone works the same number of days, **pay is shared in the ratio of one-day work**: 1/a : 1/b : 1/c.\n" +
        "- Clear the fractions by multiplying every term by the **LCM** of a, b, c.\n" +
        "- Each share = (its part of the ratio ÷ sum of the parts) × total pay.\n" +
        "- The **fastest** worker (fewest days) gets the **biggest** share.",
      formula: {
        label: "Share of the pay",
        latex: "\\text{share} = \\frac{\\text{its part of the ratio}}{\\text{sum of the parts}} \\times \\text{total pay}",
        symbols: [{ symbol: "ratio", meaning: "the one-day work of each worker, 1/a : 1/b : 1/c" }],
      },
      authoredExample: {
        prompt: "A can do a job in 10 days and B in 15 days. They do it together and are paid ₹1500. Find A's share.",
        steps: [
          "One-day work: \\(\\frac{1}{10} : \\frac{1}{15}\\). Multiply both by 30: \\(3 : 2\\).",
          "A's share \\(= \\frac{3}{5} \\times 1500 = 900\\).",
        ],
        answer: "₹900",
      },
      selfCheckExample: {
        prompt: "X and Y can do a job in 6 days and 9 days. Working together, they are paid ₹750. Find Y's share.",
        steps: ["\\(\\frac{1}{6} : \\frac{1}{9} = 3 : 2\\), so Y gets \\(\\frac{2}{5}\\) of ₹750."],
        answer: "₹300",
      },
      practiceSet: [
        { prompt: "A and B can do a job in 20 and 30 days. They work together and earn ₹2000. Find B's share.", answer: "Ratio 3 : 2, so B gets ₹800" },
        { prompt: "A, B and C can do a job in 4, 6 and 12 days. They earn ₹1800 together. Find C's share.", answer: "Ratio 3 : 2 : 1, so C gets ₹300" },
        { prompt: "A works twice as fast as B. Together they earn ₹900 for a job. Find A's share.", answer: "Ratio 2 : 1, so A gets ₹600" },
        { prompt: "Write the ratio 1/8 : 1/12 in whole numbers.", answer: "Multiply by 24: 3 : 2" },
      ],
      pyqExampleId: "f6bcbcf2-8090-4583-b955-e0cdec33ac6d",
      traps: [
        {
          title: "Sharing in the ratio of the days",
          body: "A worker who takes 10 days is faster than one who takes 15, so earns MORE. The ratio of days 10 : 15 must be turned round to 3 : 2.",
        },
        {
          title: "Adding the fractions instead of clearing them",
          body: "To compare 1/10 and 1/15, multiply both by their LCM 30. Do not add them; you need their ratio.",
        },
      ],
    },
  ],
};
