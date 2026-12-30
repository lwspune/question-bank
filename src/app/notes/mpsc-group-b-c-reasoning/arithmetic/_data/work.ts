import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_AT_WORK_NOTE: SubtopicNote = {
  subtopicName: "Time and Work",
  title: "Time and Work",
  oneLineDefinition:
    "Add one day's work of people or pipes working together, and balance workers, days and hours when a team grows or shrinks.",
  whyItMatters:
    "Seventeen questions in the bank: ten add or split one day's work, pipes and tanks among them, and seven trade workers against days and hours.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgatwo-rate",
      name: "One day's work, alone and together",
      intuition:
        "Someone who finishes a job (काम) in 12 days does 1/12 of it each day. Rates add when people work together, so add the fractions, never the days.",
      definition:
        "1. **Rate = 1 ÷ days.** A in a days and B in b days together do 1/a + 1/b a day.\n" +
        "2. **Time together = 1 ÷ (sum of rates)**, which for two people is ab ÷ (a + b).\n" +
        "3. **One alone from the pair:** rate of A = rate together − rate of B.\n" +
        "- **Pipes and tanks:** a filling pipe adds its rate, an emptying pipe subtracts it. A tank already part full needs only the rest.\n" +
        "- **Faster by a factor:** if A is k times as fast as B, their rates are k : 1, so A does k/(k + 1) of the joint work.\n" +
        "- **Total work as units:** take the LCM of the days as the job size to avoid fractions. 12 and 18 days give a job of 36 units, rates 3 and 2.",
      authoredExample: {
        prompt: "P can finish a job in 12 days and Q in 18 days. How long do they take together?",
        steps: [
          "Take the job as 36 units, the LCM of 12 and 18.",
          "P does 3 units a day, Q does 2, together 5.",
          "36 ÷ 5 = 7.2 days.",
        ],
        answer: "7.2 days",
      },
      selfCheckExample: {
        prompt: "A tap fills a tank in 10 hours and a drain empties it in 15 hours. Both are opened on an empty tank. How long until it is full?",
        steps: ["Net rate = 1/10 − 1/15 = 3/30 − 2/30 = 1/30 an hour.", "The full tank takes 30 hours."],
        answer: "30 hours",
      },
      practiceSet: [
        { prompt: "X works for 6 days on a job she could finish alone in 24 days. Y finishes the rest in 9 days. How long would Y take alone?", answer: "12 days", method: "X did 1/4, so Y did 3/4 in 9 days." },
        { prompt: "Two pumps together empty a pond in 10 hours. One is 4 times as fast as the other. How long would the slower one take alone?", answer: "50 hours", method: "The slower does 1/5 of the joint rate." },
        { prompt: "Water flowing at a steady rate fills 2/5 of a tank in 6 hours. How much longer to fill it?", answer: "9 hours", method: "The other 3/5 is 1.5 times as much." },
      ],
      pyqExampleId: "48bece9c-e628-4d14-b96e-9fd7ab2be47d",
      traps: [
        {
          title: "Adding the days",
          body: "Two people who take 10 and 15 days do not take 25 days together, nor the average 12.5. Add their rates: the joint time is always less than the faster one's.",
        },
        {
          title: "The whole tank when it is part full",
          body: "If the tank starts two-thirds full, the pipes only have to move that two-thirds. Working with the full tank overstates the time.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatwo-mandays",
      name: "Workers, days and hours",
      intuition:
        "A job needs a fixed amount of effort. More workers finish sooner, more hours a day finish sooner, so workers × days × hours stays the same for the same job.",
      definition:
        "1. **M₁ × D₁ × H₁ ÷ W₁ = M₂ × D₂ × H₂ ÷ W₂**, where W is the amount of work done.\n" +
        "2. Leave out any factor that does not change between the two cases.\n" +
        "3. **Different kinds of worker:** turn them all into one kind first. If 3 men do what 5 boys do, one man is worth 5/3 boys.\n" +
        "- **Efficiency ratio:** if 6 skilled workers take 10 days and 10 unskilled take 9, a skilled worker's daily work : an unskilled worker's = (10 × 9) : (6 × 10) = 3 : 2.\n" +
        "- **More work:** twice as many bricks needs twice the effort; put W in the formula.",
      authoredExample: {
        prompt: "8 workers working 6 hours a day finish a wall in 15 days. How many days would 12 workers take working 5 hours a day?",
        steps: [
          "Effort = 8 × 6 × 15 = 720 worker-hours.",
          "New team: 12 × 5 = 60 worker-hours a day.",
          "720 ÷ 60 = 12 days.",
        ],
        answer: "12 days",
      },
      selfCheckExample: {
        prompt: "4 men can do a job in 10 days, and so can 8 women. How long do 2 men and 4 women take?",
        steps: ["One man is worth 2 women.", "2 men and 4 women are worth 8 women.", "8 women take 10 days."],
        answer: "10 days",
      },
      practiceSet: [
        { prompt: "5 tailors stitch 300 shirts in 6 days. How many shirts do 8 tailors stitch in 3 days?", answer: "240", method: "One tailor-day makes 10 shirts; 24 tailor-days." },
        { prompt: "12 workers finish a job in 20 days. How many workers are needed to finish it in 15 days?", answer: "16", method: "12 × 20 = 240 worker-days ÷ 15." },
      ],
      pyqExampleId: "ac242610-9ffd-49b0-abfe-889839a93ae3",
      traps: [
        {
          title: "Turning more workers into more days",
          body: "Workers and days move in opposite directions. Three times the workers means a third of the days, not three times as many.",
        },
        {
          title: "Mixing kinds of worker",
          body: "Men, women and children work at different rates. Convert everyone into one kind before adding; counting heads gives a wrong answer.",
        },
      ],
    },
  ],
};
