import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LR_CALENDARS_NOTE: SubtopicNote = {
  subtopicName: "Calendars and Clocks",
  title: "Calendars and Clocks",
  oneLineDefinition:
    "Find the day of the week for any date by counting odd days, spot years that share a calendar, and work out how far a fast or slow watch drifts.",
  whyItMatters:
    "Twelve questions in the bank: ten ask for a day of the week, and two are about watches that run fast or slow.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscglrca-days",
      name: "Odd days: the day of the week for a date",
      intuition:
        "Whole weeks never change the day. Only the days left over after taking out full weeks, the odd days, move the day forward.",
      definition:
        "1. Count the days from the known date to the asked date (do not count the known date itself).\n" +
        "2. Divide by 7. The remainder is the number of odd days.\n" +
        "3. Move forward that many days for a later date, backward for an earlier one.\n" +
        "- **Month odd days:** a 31-day month gives 3, a 30-day month 2, February 0 (1 in a leap year).\n" +
        "- **Year odd days:** a normal year gives 1, a leap year 2. A year divisible by 4 is a leap year; a century year only if divisible by 400 (2000 yes, 1900 no).\n" +
        "- **Centuries:** 100 years give 5 odd days, 200 give 3, 300 give 1, 400 give 0.\n" +
        "- **Same calendar:** a later year has the same calendar when the odd days in between add to a multiple of 7 and both years are leap or both are not.",
      authoredExample: {
        prompt: "In a year that is not a leap year, 5 January is a Friday. What day is 5 March?",
        steps: [
          "Days after 5 January: 26 more in January, 28 in February, 5 in March, 59 in all.",
          "59 = 8 weeks and 3 days, so there are 3 odd days.",
          "Friday moved forward 3 days is Monday.",
        ],
        answer: "Monday",
      },
      selfCheckExample: {
        prompt: "Today is Thursday. What day of the week will it be after 100 days?",
        steps: ["100 = 14 weeks and 2 days.", "Thursday moved forward 2 days is Saturday."],
        answer: "Saturday",
      },
      practiceSet: [
        { prompt: "If 10 June is a Sunday, what day is 10 June of the next year, when no 29 February falls in between?", answer: "Monday", method: "A normal year has 365 days, which is 1 odd day." },
        { prompt: "Which year after 2021 has exactly the same calendar as 2021?", answer: "2027", method: "Odd days from 2021 to 2026: 1 + 1 + 1 + 2 + 1 + 1 = 7, and 2027, like 2021, is not a leap year." },
      ],
      pyqExampleId: "a275e538-fddb-416c-8b29-bb1b4499205a",
      traps: [
        {
          title: "Counting the starting day",
          body: "From 5 January to 6 January is one day. Count the days after the known date, not the known date itself.",
        },
        {
          title: "Forgetting 29 February",
          body: "If the stretch you count crosses the end of February in a leap year, add one day. A date before 1 March in a leap year is not affected.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrca-clocks",
      name: "Watches that gain or lose time",
      intuition:
        "A watch that gains 15 seconds an hour is 15 seconds further ahead every hour. Multiply the gain by the hours that pass.",
      definition:
        "1. Bring the gain or loss to one unit: per hour, or per day (24 hours).\n" +
        "2. Multiply by the number of hours from the moment the watch was set right.\n" +
        "3. A fast watch shows a later time than the real one; a slow watch shows an earlier one.\n" +
        "- **Two watches:** if one gains and the other loses, the gap between them is the gain plus the loss. If both gain, it is the difference.",
      authoredExample: {
        prompt: "A watch loses 2 minutes every hour. It is set right at 9 a.m. What does it show when the real time is 3 p.m. the same day?",
        steps: ["From 9 a.m. to 3 p.m. is 6 hours.", "It loses 6 × 2 = 12 minutes.", "It shows 12 minutes before 3 p.m."],
        answer: "2:48 p.m.",
      },
      selfCheckExample: {
        prompt: "A watch gains 10 seconds every hour. By how many minutes is it ahead after 3 days?",
        steps: ["3 days = 72 hours.", "72 × 10 = 720 seconds = 12 minutes."],
        answer: "12 minutes",
      },
      practiceSet: [
        { prompt: "Watch A gains 1 minute an hour and watch B loses 1 minute an hour. Both are set right at noon. How many minutes apart are they at 6 p.m.?", answer: "12", method: "A is 6 minutes ahead and B is 6 minutes behind." },
      ],
      pyqExampleId: "d08d416b-4c5a-45a8-97f0-e9f8e8e10e7b",
      traps: [
        {
          title: "Adding the gain to a fast watch's reading",
          body: "When a fast watch shows a time, the real time is earlier: subtract the gain. Add it only when the question gives the real time.",
        },
        {
          title: "Mixing per day and per hour",
          body: "A gain given per day must be divided by 24 before it is used for a stretch of hours.",
        },
      ],
    },
  ],
};
