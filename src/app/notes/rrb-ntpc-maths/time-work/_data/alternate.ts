import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TW_ALTERNATE_NOTE: SubtopicNote = {
  subtopicName: "Working on Alternate Days",
  title: "Working on Alternate Days",
  oneLineDefinition:
    "When workers take turns, the work repeats in a fixed cycle, so count whole cycles in daily units first and then finish the last few units day by day, in the order the stem gives.",
  whyItMatters:
    "Seven questions in the bank: one EASY and six MODERATE. Four have two workers taking turns, and three have a worker who comes every day beside two who alternate, or three machines in rotation with one of them stopping. Most answers are mixed fractions of a day, so the options punish any rounding.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtwal-pairs",
      name: "Two workers taking turns",
      intuition:
        "Two days of turns always do the same amount of work. Run those two-day blocks until the job is nearly done, then watch the last day or two closely, because the job can end partway through a day.",
      definition:
        "1. Take the job as the LCM of the two times and write each worker's daily units.\n" +
        "2. One cycle (one day each) does the sum of the two daily units in 2 days.\n" +
        "3. Run as many whole cycles as fit **without passing** the total; that is \\(2k\\) days.\n" +
        "4. The next day belongs to the worker who started. If his daily units cover what is left, the job ends that day, at a fraction (what is left over his daily units). If not, he works the full day and the other worker finishes the rest the day after.\n" +
        "- **Fast check:** the answer lies between the time of the faster worker alone and the time of the slower one, and close to twice their time together (exactly twice when the job ends on the last day of a cycle).\n" +
        "- Who starts matters only when the job does not end on a cycle's last day.",
      authoredExample: {
        prompt: "A can finish a job alone in 6 days and B in 9 days. They work on alternate days, A starting. In how many days is the job done?",
        steps: [
          "Take the job as 18 units. A does 3 units a day and B does 2.",
          "One cycle (A then B) does 5 units in 2 days. Three cycles do 15 units in 6 days, leaving 3.",
          "Day 7 is A's day and A does 3 units, so the job ends exactly at the end of day 7.",
          "Dividing \\(18 \\div 5 = 3.6\\) cycles and doubling to 7.2 days is wrong: the job never runs on into B's day.",
        ],
        answer: "7 days",
      },
      selfCheckExample: {
        prompt: "P can finish a job alone in 8 days and Q in 12 days. They work on alternate days, Q starting. In how many days is the job done?",
        steps: [
          "Take the job as 24 units: P does 3 a day and Q does 2.",
          "Four cycles do 20 units in 8 days, leaving 4.",
          "Day 9 is Q's: Q does 2, leaving 2. Day 10 is P's: 2 units take \\(\\frac{2}{3}\\) of a day.",
          "Total \\(9\\frac{2}{3}\\) days. Had P started, day 9 would leave 1 unit and Q would end at \\(9\\frac{1}{2}\\) days.",
        ],
        answer: "9 2/3 days",
      },
      practiceSet: [
        { prompt: "A can finish a job in 10 days and B in 15 days. They work on alternate days, A starting. In how many days is the job done?", answer: "12 days" },
        { prompt: "A can finish a job in 4 days and B in 12 days. They work on alternate days, A starting. In how many days is the job done?", answer: "6 days" },
        {
          prompt: "X can finish a job in 5 days and Y in 10 days. They work on alternate days, X starting. In how many days is the job done?",
          answer: "6 1/2 days",
          method: "A 10-unit job: 3 units a cycle, so 3 cycles do 9 in 6 days, and X does the last unit in half a day.",
        },
        { prompt: "X can finish a job in 5 days and Y in 10 days. They work on alternate days, Y starting. In how many days is the job done?", answer: "7 days" },
      ],
      pyqExampleId: "2f3735f6-175f-4638-9f65-281346847c94",
      traps: [
        {
          title: "Dividing by the cycle and doubling",
          body:
            "Total units over the cycle's units, times 2, assumes both workers share the last part equally. Run whole cycles, then give the leftover to whoever's turn it is.",
        },
        {
          title: "Giving the leftover to the wrong worker",
          body:
            "After an even number of days the next day always belongs to the worker who started. Read the stem for who starts before you split the last day.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtwal-mixed",
      name: "A daily worker, or three in rotation",
      intuition:
        "The cycle idea still works when the pattern is bigger. Write down what one full round of the pattern does, run whole rounds, and only then step day by day (or hour by hour) through the end.",
      definition:
        "- **One worker every day, two alternating:** day 1 is the daily worker plus the first helper, day 2 the daily worker plus the second. One cycle is those two days added.\n" +
        "- \"Odd-numbered days\" are days 1, 3, 5 and so on; after an even number of days, the next day is odd.\n" +
        "- **Three in rotation:** one cycle is three days (or hours), one turn each, in the stem's order.\n" +
        "- **A worker stops:** add up the work done up to that point, then start a new cycle with only the workers left, in the order the stem gives.\n" +
        "- Answer only what is asked: the whole time, or just the time after the change.",
      authoredExample: {
        prompt: "A, B and C can finish a job alone in 10, 20 and 30 days. A works every day, B joins on odd-numbered days and C on even-numbered days. In how many days is the job done?",
        steps: [
          "Take the job as 60 units: A does 6 a day, B 3 and C 2.",
          "Odd day: \\(6 + 3 = 9\\) units. Even day: \\(6 + 2 = 8\\) units. One 2-day cycle: 17 units.",
          "Three cycles do 51 units in 6 days, leaving 9.",
          "Day 7 is odd and does 9 units, so the job ends exactly at the end of day 7.",
        ],
        answer: "7 days",
      },
      selfCheckExample: {
        prompt: "Machines X, Y and Z can each finish a job alone in 6, 12 and 18 hours. They work one hour each in turn: X, then Y, then Z, then X again. In how many hours is the job done?",
        steps: [
          "Take the job as 36 units: X does 6 an hour, Y 3 and Z 2. One round of three hours: 11 units.",
          "Three rounds do 33 units in 9 hours, leaving 3.",
          "Hour 10 is X's: 3 units take half an hour. Total \\(9\\frac{1}{2}\\) hours.",
        ],
        answer: "9 1/2 hours",
      },
      practiceSet: [
        {
          prompt: "A can finish a job in 10 days and B in 15 days. A works every day and B joins only on even-numbered days. In how many days is the job done?",
          answer: "7 3/5 days",
          method: "A 30-unit job: odd days 3 units, even days 5, so 3 cycles do 24 in 6 days; day 7 leaves 3 and day 8 takes \\(\\frac{3}{5}\\).",
        },
        { prompt: "P, Q and R can each finish a job alone in 4, 6 and 12 days. They work one day each in turn, P first. In how many days is the job done?", answer: "6 days" },
        { prompt: "A, B and C can each finish a job alone in 6, 12 and 12 days. B works every day, and A and C work on alternate days, A first. In how many days is the job done?", answer: "4 2/3 days" },
        {
          prompt: "Machines P, Q and R can each print a job alone in 6, 12 and 12 hours. They print in one-hour turns P, Q, R. After 6 hours P breaks down, and Q and R carry on in turns, Q first. How many more hours do Q and R take?",
          answer: "4 hours",
          method: "A 12-unit job: two rounds do 8 units in 6 hours; Q and R do 1 unit an hour each, so 4 units take 4 hours.",
        },
      ],
      pyqExampleId: "792ffa24-eef2-47ab-9f56-feaadffab18c",
      traps: [
        {
          title: "Leaving out the daily worker",
          body:
            "When one worker comes every day, every single day carries his units on top of the helper's. A cycle that counts him once for two days is half his work short.",
        },
        {
          title: "Answering the whole time when the stem asks for part",
          body:
            "If a machine stops and the stem asks how long the others took for the remaining work, give only the hours after the change. The whole time is usually printed as a trap.",
        },
      ],
    },
  ],
};
