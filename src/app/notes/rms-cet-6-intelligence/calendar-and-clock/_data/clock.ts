import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_CC_CLOCK_NOTE: SubtopicNote = {
  subtopicName: "Clocks and Time",
  title: "Clocks and Time",
  oneLineDefinition:
    "On a normal clock 12 points North, 3 East, 6 South and 9 West; if the clock is turned, turn every direction by the same amount; 60 minutes make an hour and 24 hours a day.",
  whyItMatters:
    "Four of the ten questions, one EASY and three MODERATE. Two put a clock on a table turned round and ask which way a hand points, and two add travel times: a journey of three parts and a train ride of 78 hours 19 minutes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6cccl-direction",
      name: "Clock hands and directions",
      intuition:
        "Picture a clock lying face up with 12 pointing North. Then 3 is East, 6 South and 9 West. If the question says a hand points somewhere else, the whole dial has been turned: work out how far, and turn every number by the same amount.",
      definition:
        "- **Normal dial**: 12 North, 3 East, 6 South, 9 West.\n" +
        "- The **minute hand** is on 3 at :15, on 6 at :30 and on 9 at :45.\n" +
        "- If a number points somewhere new, find the **turn** (a quarter, a half) and its **way** (clockwise or anticlockwise).\n" +
        "- Apply the **same turn** to the hand you are asked about.",
      table: {
        columns: ["Position on the dial", "Normal direction"],
        rows: [
          { cells: ["12", "North"] },
          { cells: ["Between 1 and 2", "North-East"] },
          { cells: ["3", "East"] },
          { cells: ["Between 4 and 5", "South-East"] },
          { cells: ["6", "South"] },
          { cells: ["Between 7 and 8", "South-West"] },
          { cells: ["9", "West"] },
          { cells: ["Between 10 and 11", "North-West"] },
        ],
        caption: "A half turn swaps North with South and East with West.",
      },
      selfCheckExample: {
        prompt: "A clock is placed so that at 3 o'clock the hour hand points North. Which way does 12 point?",
        steps: ["3 normally points East; now North, a quarter turn anticlockwise. Turn North the same way."],
        answer: "West",
      },
      practiceSet: [
        { prompt: "A clock lies with 12 pointing South. Which way does 3 point?", answer: "West (a half turn)" },
        { prompt: "A clock lies normally. Which way does the hour hand point at 6 o'clock?", answer: "South" },
        { prompt: "At 9 o'clock the minute hand points East. Which way does the hour hand point?", answer: "North" },
        { prompt: "A clock lies normally. Which way does the minute hand point at 4:45?", answer: "West" },
      ],
      pyqExampleId: "35a40094-63cf-40a0-84da-562b744f4cc0",
      traps: [
        {
          title: "Turning the dial the wrong way",
          body: "South to West is a quarter turn clockwise; South to East is anticlockwise. Check the way with one known number before moving the others.",
        },
        {
          title: "Using the hour for the minute hand",
          body: "At 9:15 the minute hand is on 3, not on 9.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6cccl-adding",
      name: "Adding hours and minutes",
      intuition:
        "Add hours to hours and minutes to minutes. If the minutes pass 60, every 60 becomes an extra hour. For very long journeys, every 24 hours is a whole day that brings the clock back to the same time.",
      definition:
        "- **60 minutes = 1 hour**; **24 hours = 1 day**.\n" +
        "- Add minutes, change each 60 into 1 hour, then add the hours.\n" +
        "- For a long trip, take out **whole days** first (72 hours = 3 days), then add what is left to the clock.\n" +
        "- Past 12 noon am becomes pm; past 12 midnight pm becomes am and the date moves on.",
      formula: {
        label: "Long durations",
        latex: "\\text{hours} = 24 \\times \\text{days} + \\text{hours left}",
        symbols: [
          { symbol: "days", meaning: "whole days in the trip" },
        ],
      },
      authoredExample: {
        prompt: "A bus leaves at 8:20 am and the trip takes 50 hours 50 minutes. When does it arrive?",
        steps: [
          "50 hours = 48 hours (2 days) + 2 hours.",
          "8:20 am after 2 days, + 2 h 50 min = 11:10 am.",
        ],
        answer: "11:10 am, 2 days later",
      },
      selfCheckExample: {
        prompt: "Add 3 h 45 min and 2 h 30 min.",
        steps: ["5 h 75 min; 75 min = 1 h 15 min."],
        answer: "6 h 15 min",
      },
      practiceSet: [
        { prompt: "How many hours are there in 3 days?", answer: "72" },
        { prompt: "Add 1 h 50 min, 2 h 25 min and 40 min.", answer: "3 h 115 min = 4 h 55 min" },
        { prompt: "A film starts at 6:45 pm and lasts 2 h 40 min. When does it end?", answer: "9:25 pm" },
        { prompt: "Write 100 hours in days and hours.", answer: "4 days 4 hours" },
      ],
      pyqExampleId: "8eed1bc1-28e2-4719-9369-8bc64e1aa984",
      traps: [
        {
          title: "Leaving more than 59 minutes",
          body: "8 hours 70 minutes is not a finished answer: it is 9 hours 10 minutes.",
        },
        {
          title: "Dropping the hours left after whole days",
          body: "50 hours is 2 days and 2 hours; the extra 2 hours still move the clock on.",
        },
      ],
    },
  ],
};
