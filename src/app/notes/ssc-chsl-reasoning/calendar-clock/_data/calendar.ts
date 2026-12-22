import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RCC_CALENDAR_NOTE: SubtopicNote = {
  subtopicName: "Calendar",
  title: "Calendar",
  oneLineDefinition:
    "Finding the weekday of a date from the weekday of another: whole weeks change nothing, so only the odd days count, and each year adds 1 odd day or 2 when a 29 February is crossed.",
  whyItMatters:
    "Thirteen questions in the bank, eleven from the 2024 shifts and two from the 2025 shifts, 4 EASY and 9 MODERATE. Nine give the weekday of a date in one year and ask for a different date some years later; four ask only about whole years. Every one is settled by the same count of odd days, so a student who has the method answers in well under a minute.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrccca-months",
      name: "Odd days and month lengths",
      visualizationSlug: "ssc-week-wheel",
      intuition:
        "The week has 7 days and then starts again. So if you walk 70 days or 700 days forward, you land on the same weekday you began on. What decides the answer is only what is left after taking out the full weeks.",
      definition:
        "- **Odd days:** divide the number of days by 7 and keep the remainder. Move the weekday that many places on.\n" +
        "- **An earlier date:** move the weekday back by the odd days instead of on.\n" +
        "- **Days left in a month:** the month's length minus the date. From 20 May to 31 May is \\(31 - 20 = 11\\) days.\n" +
        "- **Odd days in each month:** a 31-day month gives 3, a 30-day month gives 2, February gives 0 (or 1 in a leap year).\n" +
        "- **31-day months:** January, March, May, July, August, October, December. **30-day months:** April, June, September, November.\n" +
        "- **Fast route:** do not add up the whole span. Add the odd days of each piece (the days left in the first month, each full month, the date in the last month) and take the remainder once at the end.",
      formula: {
        label: "Odd days",
        latex: "\\text{Odd days} = \\text{remainder of } \\dfrac{\\text{number of days}}{7}",
      },
      authoredExample: {
        prompt: "6 May 2025 was a Tuesday. What day of the week was 19 September 2025?",
        steps: [
          "Days left in May: \\(31 - 6 = 25\\), which is 4 odd days.",
          "June gives 2, July 3, August 3. The 19 days into September give 5.",
          "Total \\(4 + 2 + 3 + 3 + 5 = 17\\), and \\(17 = 2 \\times 7 + 3\\): 3 odd days.",
          "Tuesday moved on by 3 is Friday. (The long way: \\(25 + 30 + 31 + 31 + 19 = 136 = 19 \\times 7 + 3\\), the same 3.)",
        ],
        answer: "Friday",
      },
      selfCheckExample: {
        prompt: "11 October 2025 was a Saturday. What day of the week was 25 December 2025?",
        steps: [
          "Days left in October: \\(31 - 11 = 20\\). November has 30. Then 25 days into December.",
          "\\(20 + 30 + 25 = 75 = 10 \\times 7 + 5\\): 5 odd days.",
          "Saturday moved on by 5 is Thursday.",
        ],
        answer: "Thursday",
      },
      practiceSet: [
        { prompt: "Today is Thursday. What day of the week will it be 45 days from today?", answer: "Sunday", method: "\\(45 = 6 \\times 7 + 3\\)." },
        {
          prompt: "1 June of a year is a Wednesday. What day of the week is 1 August of the same year?",
          answer: "Monday",
          method: "June gives 2 odd days and July 3: 5 in all.",
        },
        { prompt: "How many odd days are there in the month of March?", answer: "3", method: "\\(31 = 4 \\times 7 + 3\\)." },
        {
          prompt: "In a year that is not a leap year, 20 January is a Friday. What day of the week is 3 March of that year?",
          answer: "Friday",
          method: "\\(11 + 28 + 3 = 42\\) days, exactly 6 weeks.",
        },
      ],
      pyqExampleId: "29d1ed89-2a80-42f4-9519-3aeaabd1a8a6",
      traps: [
        {
          title: "Counting the starting day",
          body:
            "The day you start on is not one of the days you move. One day after a Sunday is a Monday, and 7 days after a Sunday is a Sunday again.",
        },
        {
          title: "Adding 1 to the days left in a month",
          body:
            "From 20 May to 31 May is 11 days, found as \\(31 - 20\\). Writing 12 counts 20 May itself and puts the answer one weekday too far.",
        },
        {
          title: "Taking July as a 30-day month",
          body:
            "July and August are both 31-day months, side by side. Giving July 30 days loses an odd day and lands one weekday short.",
        },
        {
          title: "Moving forward for an earlier date",
          body:
            "When the date asked for comes before the date given, move back. Ten days before a Friday is a Tuesday, not a Monday.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrccca-years",
      name: "Odd days in whole years and the leap-year rule",
      intuition:
        "365 days is 52 full weeks and 1 day more. So the same date one year later is one weekday later. A leap year has 366 days, 52 weeks and 2 days, so a span that holds a 29 February moves the date two weekdays.",
      definition:
        "- **Ordinary year:** 365 days, 1 odd day. **Leap year:** 366 days, 2 odd days.\n" +
        "- **Leap-year rule:** a year divisible by 4 is a leap year, except a century year (ending in 00), which must be divisible by 400. So 2000 and 2400 are leap years; 1900 and 2100 are not.\n" +
        "- **Divisible by 4:** look at the last two digits only. 2012 is a leap year because 12 is a multiple of 4.\n" +
        "- **The same date some years later:** odd days \\(=\\) the number of years \\(+\\) the number of 29 Februaries that fall after the first date and on or before the second. Take the remainder on division by 7.\n" +
        "- **First and last day of one year:** the last day is 364 days after the first, exactly 52 weeks. In an ordinary year they fall on the same weekday; in a leap year the last day is 365 days after the first, so it is one weekday later.",
      formula: {
        label: "Odd days over whole years",
        latex: "\\text{Odd days} = \\text{years} + \\text{29 Februaries crossed}",
      },
      authoredExample: {
        prompt: "1 January 2014 was a Wednesday. What day of the week was 1 January 2017?",
        steps: [
          "Three years pass: 2014, 2015 and 2016.",
          "Only one 29 February falls in the span, 29 February 2016.",
          "Odd days \\(= 3 + 1 = 4\\). Wednesday moved on by 4 is Sunday.",
        ],
        answer: "Sunday",
      },
      selfCheckExample: {
        prompt: "In a leap year, 1 January is a Friday. What day of the week is 31 December of that year?",
        steps: [
          "31 December is 365 days after 1 January in a leap year.",
          "\\(365 = 52 \\times 7 + 1\\): 1 odd day.",
          "Friday moved on by 1 is Saturday.",
        ],
        answer: "Saturday",
      },
      practiceSet: [
        { prompt: "Is 2100 a leap year?", answer: "No", method: "A century year must be divisible by 400, and 2100 is not." },
        {
          prompt: "How many 29 Februaries fall between 1 March 2001 and 1 March 2013?",
          answer: "3",
          method: "Those of 2004, 2008 and 2012.",
        },
        { prompt: "10 May 2010 was a Monday. What day of the week was 10 May 2011?", answer: "Tuesday", method: "No 29 February in between: 1 odd day." },
        {
          prompt: "In an ordinary year, 1 January is a Tuesday. What day of the week is 1 January of the next year?",
          answer: "Wednesday",
          method: "365 days is 1 odd day.",
        },
      ],
      pyqExampleId: "2295398e-c3b4-41f5-8839-e89eaf8d9216",
      traps: [
        {
          title: "Treating every year that ends in 00 as a leap year",
          body:
            "2100 divides by 4 but not by 400, so it has no 29 February. Of the century years, only those divisible by 400, such as 2000 and 2400, are leap years.",
        },
        {
          title: "Counting a leap day you start on",
          body:
            "When the first date is itself 29 February, that leap day is already behind you. From 29 February 2004 to 29 February 2008, only the leap day of 2008 is crossed.",
        },
        {
          title: "Giving a leap year's last day the first day's weekday",
          body:
            "The two match only in an ordinary year. A leap year's 31 December is 365 days after its 1 January, so it is one weekday later.",
        },
        {
          title: "Counting a leap year's extra day for a span that misses it",
          body:
            "A leap year adds 2 odd days only to a span that holds its 29 February. From 1 April 2016 to 1 April 2017 the span starts after that date, so it adds just 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrccca-two-step",
      name: "From a date in one year to a date in another",
      intuition:
        "Split the long jump into two short ones. First go to the same date in the year asked about, which needs only years and leap days. Then walk the few days from there to the date asked for.",
      definition:
        "1. **Jump the years.** Count the years between the two dates and the 29 Februaries crossed. Add them and take the remainder on division by 7.\n" +
        "2. **Which Februaries are crossed.** If the date is in January or February, look at the leap years from the first year up to the year before the last. If the date is in March or later, look at the leap years from the year after the first up to the last.\n" +
        "3. **Walk the extra days.** From the same date in the last year, move on (or back) to the date asked for, using month lengths if a month end comes in between.\n" +
        "- **Fast route:** do not go year by year. Years \\(+\\) leap days, remainder, done. For leap years in a range, count the multiples of 4 in it.\n" +
        "- **Check:** if the total odd days is a multiple of 7, the weekday has not moved.",
      formula: {
        label: "Weekday shift between two dates",
        latex: "\\text{Odd days} = (\\text{years} + \\text{29 Februaries crossed} + \\text{extra days}) \\bmod 7",
      },
      authoredExample: {
        prompt: "12 September 2009 was a Saturday. What day of the week was 17 September 2015?",
        steps: [
          "From 12 September 2009 to 12 September 2015 is 6 years.",
          "The date is after February, so look at the leap years from 2010 to 2015: only 2012. One leap day.",
          "\\(6 + 1 = 7\\) odd days, a full week: 12 September 2015 was also a Saturday.",
          "17 September is 5 days later. Saturday moved on by 5 is Thursday.",
        ],
        answer: "Thursday",
      },
      selfCheckExample: {
        prompt: "6 February 2007 was a Tuesday. What day of the week was 10 February 2011?",
        steps: [
          "From 6 February 2007 to 6 February 2011 is 4 years.",
          "The date is in February, so look at the leap years from 2007 to 2010: only 2008. One leap day.",
          "\\(4 + 1 = 5\\) odd days: 6 February 2011 was a Sunday.",
          "10 February is 4 days later. Sunday moved on by 4 is Thursday.",
        ],
        answer: "Thursday",
      },
      practiceSet: [
        {
          prompt: "2 October 2011 was a Sunday. What day of the week was 2 October 2013?",
          answer: "Wednesday",
          method: "2 years and the leap day of 2012: 3 odd days.",
        },
        {
          prompt: "25 January 2015 was a Sunday. What day of the week was 25 January 2017?",
          answer: "Wednesday",
          method: "A January date, so look at 2015 and 2016: the leap day of 2016 counts. 2 + 1 = 3.",
        },
        {
          prompt: "8 June 2017 was a Thursday. What day of the week was 11 June 2019?",
          answer: "Tuesday",
          method: "No leap day: 2 odd days gives Saturday on 8 June 2019, then 3 more.",
        },
        {
          prompt: "14 November 2005 was a Monday. What day of the week was 10 November 2008?",
          answer: "Monday",
          method: "3 years and the leap day of 2008: Friday on 14 November 2008, then 4 days back.",
        },
      ],
      pyqExampleId: "b26e38bf-1c55-42fb-8f93-60504a0e3240",
      traps: [
        {
          title: "Using the wrong February for a late date",
          body:
            "For a date from March to December, a one-year step crosses the February of the year it ends in. From 10 June 2011 to 10 June 2012 the leap day of 2012 is crossed; from 10 June 2012 to 10 June 2013 it is not.",
        },
        {
          title: "Counting the last year's leap day for an early date",
          body:
            "For a date in January or February, a one-year step crosses the February of the year it starts in. From 10 January 2015 to 10 January 2016, the 29 February of 2016 has not come yet.",
        },
        {
          title: "Stopping at the same date",
          body:
            "After the year jump you are on the same date in the last year, not on the date asked for. The few days between them still have to be added, or taken away.",
        },
        {
          title: "Counting the first year as one of the years",
          body:
            "From 2009 to 2015 is \\(2015 - 2009 = 6\\) years, not 7. Count the steps between the years, not the years named.",
        },
      ],
    },
  ],
};
