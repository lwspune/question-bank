import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CA_DAYS_NOTE: SubtopicNote = {
  subtopicName: "Days, Dates and Clock Angles",
  title: "Days, Dates and Clock Angles",
  oneLineDefinition:
    "Days of the week repeat every 7 days, so only the days left over after whole weeks move the weekday; and the angle between a clock's hands is found from the hour and the minutes with one formula.",
  whyItMatters:
    "All eight questions of the chapter are on this page: five EASY and three MODERATE. Six find the weekday of a date from another date (inside one month or across months, one with a leap-year February), one counts from yesterday to tomorrow, and one finds the angle between the hands at 5:10.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9cada-days",
      name: "The weekday of a date",
      intuition:
        "Every 7 days the weekday comes back to the same name. So count the days from the date you know to the date you want, throw away the whole weeks, and move forward by what is left. Those leftover days are called odd days.",
      definition:
        "- **Days between** two dates: count to the end of the first month, add the full months in between, then add the date in the last month.\n" +
        "- **Odd days** = the remainder when the days are divided by 7.\n" +
        "- Move **forward** that many weekdays (backward if the date you want is earlier).\n" +
        "- Months: **31** days in January, March, May, July, August, October, December; **30** in April, June, September, November; February **28**, or **29** in a leap year.\n" +
        "- A **leap year** divides by 4 (2024, 2028); a century year must divide by 400 (2000 was a leap year, 1900 was not).\n" +
        "- Use the date the question **gives**, even if a real calendar says otherwise.",
      formula: {
        label: "Odd days",
        latex: "\\text{odd days} = \\text{remainder of } \\frac{\\text{days between}}{7}",
      },
      authoredExample: {
        prompt: "If 5 March of a year was a Monday, what day was 10 April of the same year?",
        steps: [
          "From 5 March to 31 March is 26 days; then 10 more to 10 April: \\(26 + 10 = 36\\) days.",
          "\\(36 = 5 \\times 7 + 1\\), so there is 1 odd day.",
          "One day after Monday is Tuesday.",
        ],
        answer: "Tuesday",
      },
      selfCheckExample: {
        prompt: "If the 3rd of a month is a Wednesday, what day is the 24th?",
        steps: ["The 24th is 21 days later, exactly 3 weeks, so it is the same weekday."],
        answer: "Wednesday",
      },
      practiceSet: [
        { prompt: "If 1 January of a year is a Monday, what day is 31 January?", answer: "Wednesday", method: "30 days later; \\(30 = 4 \\times 7 + 2\\)." },
        { prompt: "If 15 August is a Friday, what day is 2 October of the same year?", answer: "Thursday", method: "\\(16 + 30 + 2 = 48 = 6 \\times 7 + 6\\); 6 days after Friday." },
        { prompt: "Is 2028 a leap year, and how many days does February 2028 have?", answer: "Yes; 29 days", method: "2028 divides by 4." },
        { prompt: "If 20 February 2024 was a Tuesday, what day was 1 March 2024?", answer: "Friday", method: "2024 is a leap year: 9 days to 29 February and 1 more, 10 days; \\(10 = 7 + 3\\)." },
      ],
      pyqExampleId: "a1d6763c-e0b1-448e-994a-9030a72ec66e",
      traps: [
        {
          title: "Counting the starting day",
          body: "From the 7th to the 19th is 12 days (19 − 7), not 13. Subtract the dates; do not count both ends.",
        },
        {
          title: "Giving February 28 days in a leap year",
          body: "In a leap year February has 29 days, which adds one odd day to every count that crosses it.",
        },
        {
          title: "Moving the wrong way",
          body: "If the date you want comes before the date you know, count the odd days backward.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9cada-relative",
      name: "Yesterday, today and tomorrow",
      intuition:
        "Questions like this give you a day that is not today. Work back to today first, then move to the day the question asks for. Writing each word as a number of days from today makes it easy.",
      definition:
        "- Turn each phrase into a **number of days from today** (table below).\n" +
        "- First find **today**, then move to the day asked for.\n" +
        "- The days go round: after Saturday comes Sunday.",
      table: {
        columns: ["Phrase", "Days from today"],
        rows: [
          { cells: ["Day before yesterday", "2 days back"] },
          { cells: ["Yesterday", "1 day back"] },
          { cells: ["Today", "0"] },
          { cells: ["Tomorrow", "1 day on"] },
          { cells: ["Day after tomorrow", "2 days on"] },
        ],
        caption: "From the day before yesterday to the day after tomorrow is 4 days.",
      },
      selfCheckExample: {
        prompt: "If tomorrow is Saturday, what day was yesterday?",
        steps: ["Today is Friday, so yesterday was Thursday."],
        answer: "Thursday",
      },
      practiceSet: [
        { prompt: "If today is Monday, what is the day after tomorrow?", answer: "Wednesday" },
        { prompt: "If the day after tomorrow is Sunday, what day is today?", answer: "Friday" },
        { prompt: "If yesterday was Wednesday, what day will it be 3 days after today?", answer: "Sunday", method: "Today is Thursday." },
        { prompt: "If 2 days ago it was Friday, what day will it be tomorrow?", answer: "Monday", method: "Today is Sunday." },
      ],
      pyqExampleId: "bc68af1c-87db-4c1c-843d-df39d7abd7e7",
      traps: [
        {
          title: "Skipping the step through today",
          body: "Going straight from one given day to the asked day is easy to get wrong by one. Find today first, then move.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9cada-clock",
      name: "Angle between the hands",
      intuition:
        "The minute hand turns 6° every minute (360° in 60 minutes). The hour hand turns 30° every hour, and it also creeps forward half a degree every minute. Put the two together and the angle between them at H hours and M minutes is 30H − 5.5M, ignoring the sign.",
      definition:
        "- Minute hand: **6° a minute**. Hour hand: **30° an hour**, which is **½° a minute**.\n" +
        "- **Angle = |30H − 5.5M|**, where H is the hour and M the minutes.\n" +
        "- If the answer is more than 180°, the smaller angle is **360° minus it**.\n" +
        "- The hour hand is **not** exactly on the hour mark once the minutes have started.",
      formula: {
        label: "Angle between the hands",
        latex: "\\theta = |30H - 5.5M|",
        symbols: [
          { symbol: "H", meaning: "the hour shown (1 to 12)" },
          { symbol: "M", meaning: "the minutes past the hour" },
        ],
      },
      authoredExample: {
        prompt: "What is the angle between the hands of a clock at 3:40?",
        steps: [
          "\\(30 \\times 3 = 90\\) and \\(5.5 \\times 40 = 220\\).",
          "\\(|90 - 220| = 130\\), which is less than 180°.",
        ],
        answer: "130°",
      },
      selfCheckExample: {
        prompt: "What is the smaller angle between the hands of a clock at 9:00?",
        steps: ["\\(30 \\times 9 = 270\\), more than 180°, so the smaller angle is \\(360 - 270\\)."],
        answer: "90°",
      },
      practiceSet: [
        { prompt: "What is the angle between the hands of a clock at 2:30?", answer: "105°", method: "\\(|60 - 165|\\)." },
        { prompt: "What is the angle between the hands of a clock at 6:00?", answer: "180°" },
        { prompt: "What is the angle between the hands of a clock at 4:20?", answer: "10°", method: "\\(|120 - 110|\\)." },
        { prompt: "What is the angle between the hands of a clock at 7:15?", answer: "127.5°", method: "\\(|210 - 82.5|\\)." },
      ],
      pyqExampleId: "b3465d17-facd-4d84-8cc3-ea3f19f76cd8",
      traps: [
        {
          title: "Forgetting that the hour hand moves",
          body: "At 4:20 the minute hand is on the 4, but the hour hand has moved 10° past it. The angle is 10°, not 0°.",
        },
        {
          title: "Giving the larger angle",
          body: "If 30H − 5.5M comes to more than 180°, the angle asked for is usually the smaller one, 360° minus it.",
        },
      ],
    },
  ],
};
