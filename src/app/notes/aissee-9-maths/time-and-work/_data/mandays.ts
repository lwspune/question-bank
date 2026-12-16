import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_TI_MANDAYS_NOTE: SubtopicNote = {
  subtopicName: "Men, Days and Work",
  title: "Men, Days and Work",
  oneLineDefinition:
    "The number of men multiplied by the number of days gives the size of a job in man-days, and that number stays the same however the men are arranged.",
  whyItMatters:
    "Five of the chapter's 13 questions are on this page. Three find how many workers a job needs in fewer days (a wall in 30 hours instead of 48, double the work in 8 days, a wall in 8 days instead of 10), and two find the number of men at the start when some are absent or more join.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9tima-product",
      name: "Men × days = the work",
      intuition:
        "If 12 men take 15 days to paint a school, the job is 12 × 15 = 180 man-days: one man alone would need 180 days. More men share the same 180 man-days, so they need fewer days. Fewer men need more days. Men and days move in opposite directions.",
      definition:
        "- **Work in man-days = men × days**. It is fixed for a given job.\n" +
        "- More men, fewer days: men and days are in **inverse proportion**.\n" +
        "- For **double the work**, the man-days double too.\n" +
        "- The same idea works with worker-hours: workers × hours.\n" +
        "- \"How many **more** men\" means the new number **minus** the men already there.",
      formula: {
        label: "Men and days",
        latex: "\\frac{M_1 D_1}{W_1} = \\frac{M_2 D_2}{W_2}",
        symbols: [
          { symbol: "M", meaning: "number of men" },
          { symbol: "D", meaning: "number of days" },
          { symbol: "W", meaning: "amount of work (1 for the job, 2 for double)" },
        ],
      },
      authoredExample: {
        prompt: "12 men can paint a school in 15 days. How many men are needed to paint it in 9 days?",
        steps: [
          "The job is \\(12 \\times 15 = 180\\) man-days.",
          "In 9 days it needs \\(180 \\div 9 = 20\\) men.",
        ],
        answer: "20 men",
      },
      selfCheckExample: {
        prompt: "9 workers can lay a road in 20 days. How many days will 12 workers take?",
        steps: ["The road is \\(9 \\times 20 = 180\\) worker-days; share it among 12 workers."],
        answer: "15 days",
      },
      practiceSet: [
        { prompt: "18 men can finish a job in 14 days. How many days will 21 men take?", answer: "252 ÷ 21 = 12 days" },
        { prompt: "5 men can build a wall in 12 days. How many men are needed to build two such walls in 6 days?", answer: "2 × 60 = 120 man-days, 120 ÷ 6 = 20 men" },
        { prompt: "20 workers can finish a job in 6 days. How many more workers are needed to finish it in 4 days?", answer: "120 ÷ 4 = 30 workers, so 10 more" },
        { prompt: "A job needs 150 man-days of work. How many days will 25 men take?", answer: "6 days" },
      ],
      pyqExampleId: "b19c88bc-b104-443d-8a0e-226eb6022ea2",
      traps: [
        {
          title: "Using direct proportion",
          body: "More men finish SOONER. If 12 men take 15 days, 20 men take fewer than 15 days, never more. Divide the man-days by the men.",
        },
        {
          title: "Giving the total when \"more\" is asked",
          body: "If 30 workers are needed and 20 are already there, the answer to \"how many more\" is 10, not 30.",
        },
        {
          title: "Forgetting to double the work",
          body: "Double the work needs double the man-days. Multiply the man-days by 2 before dividing by the new number of days.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9tima-change",
      name: "Men absent or men added",
      intuition:
        "When the number of men changes, the job does not. So the man-days before the change equal the man-days after it. Call the starting number n, write the man-days both ways, and set them equal.",
      definition:
        "- Let the starting number of men be **n**.\n" +
        "- If k men are absent, there are **n − k** men; if k more join, there are **n + k**.\n" +
        "- \"k days less\" means the new number of days is the old number **minus k**.\n" +
        "- The work is the same, so **old men × old days = new men × new days**. Solve for n.",
      formula: {
        label: "Same work, different team",
        latex: "n \\times D_1 = (n \\pm k) \\times D_2",
        symbols: [
          { symbol: "n", meaning: "the men at the start" },
          { symbol: "k", meaning: "men who are absent (−) or who join (+)" },
          { symbol: "D₁, D₂", meaning: "the days before and after the change" },
        ],
      },
      authoredExample: {
        prompt: "A group of men can finish a job in 20 days. If 4 of them are absent from the first day, the rest take 25 days. How many men were there at first?",
        steps: [
          "The work is the same: \\(20n = 25(n - 4)\\).",
          "\\(20n = 25n - 100\\), so \\(5n = 100\\) and \\(n = 20\\).",
          "Check: \\(20 \\times 20 = 400\\) and \\(16 \\times 25 = 400\\).",
        ],
        answer: "20 men",
      },
      selfCheckExample: {
        prompt: "Some workers can finish a job in 12 days. With 5 more workers, it takes 8 days. How many workers were there at first?",
        steps: ["\\(12n = 8(n + 5)\\), so \\(4n = 40\\)."],
        answer: "10 workers",
      },
      practiceSet: [
        { prompt: "A number of men can do a job in 30 days. With 3 more men it would take 25 days. How many men are there?", answer: "30n = 25(n + 3), so n = 15" },
        { prompt: "A team can build a road in 18 days. If 4 men are absent, the rest take 27 days. How many men are in the team?", answer: "18n = 27(n − 4), so n = 12" },
        { prompt: "Some men can build a wall in 15 days. If 5 more men join, it takes 3 days less. How many men were there at first?", answer: "15n = 12(n + 5), so n = 20" },
        { prompt: "40 men are hired for a job planned for 12 days. If 8 of them leave on the first day, how many days will the job take?", answer: "480 ÷ 32 = 15 days" },
      ],
      pyqExampleId: "49840354-2259-45c0-8b83-3cc88b27f708",
      traps: [
        {
          title: "Taking \"days less\" as the new number of days",
          body: "\"3 days less\" than 15 days is 12 days. Use 12 in the equation, not 3.",
        },
        {
          title: "Giving the men who are left",
          body: "If n = 20 and 4 are absent, the question about the men employed at first wants 20, not 16.",
        },
      ],
    },
  ],
};
