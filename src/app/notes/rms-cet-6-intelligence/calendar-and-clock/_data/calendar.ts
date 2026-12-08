import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_CC_CALENDAR_NOTE: SubtopicNote = {
  subtopicName: "Calendars",
  title: "Calendars",
  oneLineDefinition:
    "The days of the week repeat every 7 days, so only the remainder after dividing by 7 moves the day; an ordinary year moves it on by 1 and a leap year by 2.",
  whyItMatters:
    "Six of the ten questions, two EASY and four MODERATE. Four count days (the day before yesterday, the 20th of a month, Mondays in November 2024, arriving a day early) and two use leap years: which year is not one, and the day of 1 January 2010.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6ccca-days",
      name: "Counting days forward and back",
      intuition:
        "After 7 days it is the same day of the week again. So 18 days later is the same as 4 days later, because 14 of those days are two full weeks. Divide by 7 and only the remainder matters.",
      definition:
        "- **Day after n days** = today moved on by the **remainder of n ÷ 7**.\n" +
        "- **Before** means count back; **after** means count forward.\n" +
        "- Do not count today: 2 days after Monday is Wednesday.\n" +
        "- **Same date, next weeks**: if the 1st is a Friday, so are the 8th, 15th, 22nd and 29th.",
      formula: {
        label: "Days later",
        latex: "\\text{day after } n \\text{ days} = \\text{today} + (n \\bmod 7)",
        symbols: [
          { symbol: "n mod 7", meaning: "the remainder when n is divided by 7" },
        ],
      },
      authoredExample: {
        prompt: "If the 5th of a month is a Tuesday, what day is the 23rd?",
        steps: [
          "The 23rd is \\(23 - 5 = 18\\) days later.",
          "\\(18 = 2 \\times 7 + 4\\), so move on 4 days.",
          "Tuesday + 4 days = Saturday.",
        ],
        answer: "Saturday",
      },
      selfCheckExample: {
        prompt: "If yesterday was Monday, what is the day after tomorrow?",
        steps: ["Today is Tuesday; add 2 days."],
        answer: "Thursday",
      },
      practiceSet: [
        { prompt: "Today is Thursday. What day will it be after 10 days?", answer: "Sunday" },
        { prompt: "The day before yesterday was Saturday. What day is tomorrow?", answer: "Tuesday" },
        { prompt: "If 1 March is a Wednesday, what day is 29 March?", answer: "Wednesday (28 days later)" },
        { prompt: "What day is 5 days before Tuesday?", answer: "Thursday" },
      ],
      pyqExampleId: "469c6af8-9f39-4d6b-803e-8a745536fdd7",
      traps: [
        {
          title: "Counting today as one of the days",
          body: "3 days after Friday is Monday: Saturday, Sunday, Monday. Start counting from the next day.",
        },
        {
          title: "Going the wrong way",
          body: "Earlier than and before mean count back. 2 days earlier than Thursday is Tuesday.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6ccca-leap",
      name: "Leap years and odd days",
      intuition:
        "365 days is 52 weeks and 1 day, so a date falls one weekday later each ordinary year. A leap year has one more day, February 29, so the date moves on 2 days.",
      definition:
        "- **Leap year**: divisible by **4**. A **century year** must be divisible by **400** (2000 is a leap year, 1900 is not).\n" +
        "- **Ordinary year**: 365 days = 52 weeks + **1 odd day**.\n" +
        "- **Leap year**: 366 days = 52 weeks + **2 odd days**.\n" +
        "- To go from one 1 January to a later one, add the odd days of every year in between.",
      table: {
        columns: ["Period", "Days", "Odd days"],
        rows: [
          { cells: ["Ordinary year", "365", "1"] },
          { cells: ["Leap year", "366", "2"] },
          { cells: ["Month of 31 days", "31", "3"] },
          { cells: ["Month of 30 days", "30", "2"] },
          { cells: ["February, ordinary year", "28", "0"] },
          { cells: ["February, leap year", "29", "1"] },
        ],
        caption: "Odd days are the days left over after full weeks.",
      },
      selfCheckExample: {
        prompt: "Is 2028 a leap year?",
        steps: ["2028 ÷ 4 = 507 exactly."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Is 1900 a leap year?", answer: "No: a century year must divide by 400" },
        { prompt: "1 January 2021 was a Friday. What day was 1 January 2022?", answer: "Saturday (2021 is ordinary)" },
        { prompt: "1 January 2024 was a Monday. What day was 1 January 2025?", answer: "Wednesday (2024 is a leap year)" },
        { prompt: "A 30-day month starts on a Sunday. How many Sundays does it have?", answer: "5 (1, 8, 15, 22, 29)" },
      ],
      pyqExampleId: "918dbdeb-9217-4da9-a13c-e33cfaef3abf",
      traps: [
        {
          title: "Moving on 1 day for a leap year",
          body: "A leap year has 2 odd days. Count the leap years in between and add 2 for each.",
        },
        {
          title: "Calling every century year a leap year",
          body: "1900 divides by 4 but not by 400, so it is not a leap year; 2000 is.",
        },
      ],
    },
  ],
};
