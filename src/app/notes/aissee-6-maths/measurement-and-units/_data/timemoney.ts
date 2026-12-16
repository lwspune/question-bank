import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_MU_TIMEMONEY_NOTE: SubtopicNote = {
  subtopicName: "Time and Money",
  title: "Time and Money",
  oneLineDefinition:
    "An hour has 60 minutes and a minute 60 seconds, so time is carried in sixties; a rupee has 100 paise, so money is worked like decimals with two places.",
  whyItMatters:
    "Nine questions, seven EASY and two MODERATE. Four are about time (seconds in a day or in a few minutes, how long classes last, a start time four hours earlier), and five are about money (a bill, the cost of seven chairs, money left after shopping, a cost shared equally).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6mutm-time",
      name: "Units of time and how long something lasts",
      intuition:
        "Time does not go in tens like our numbers; it goes in sixties. So you cannot take one clock time from another like ordinary numbers. Instead, count on from the start time: first to the next full hour or to 12 noon, then on to the end time.",
      definition:
        "- **1 minute = 60 seconds**; **1 hour = 60 minutes = 3600 seconds**; **1 day = 24 hours**.\n" +
        "- To find **how long**, count on from the start: to 12 noon first, then the hours and minutes after it.\n" +
        "- **24-hour clock**: for a p.m. time after 1 p.m., add 12 to the hour (3:40 p.m. = 15:40).\n" +
        "- A time **some hours earlier**: take the hours away; in the 24-hour clock this is plain subtraction.\n" +
        "- Change an answer into minutes by multiplying the hours by 60 and adding the minutes.",
      formula: {
        label: "Units of time",
        latex: "1 \\text{ h} = 60 \\text{ min} = 3600 \\text{ s}, \\qquad 1 \\text{ min} = 60 \\text{ s}",
        symbols: [
          { symbol: "h", meaning: "hour" },
          { symbol: "min, s", meaning: "minute, second" },
        ],
      },
      authoredExample: {
        prompt: "A train leaves at 9:50 a.m. and arrives at 3:20 p.m. How many minutes long is the journey?",
        steps: [
          "From 9:50 a.m. to 12 noon: 2 hours 10 minutes.",
          "From 12 noon to 3:20 p.m.: 3 hours 20 minutes.",
          "Total: 5 hours 30 minutes \\(= 5 \\times 60 + 30 = 330\\) minutes.",
        ],
        answer: "330 minutes",
      },
      selfCheckExample: {
        prompt: "How many seconds are there in 12 minutes?",
        steps: ["Each minute is 60 seconds: 12 × 60."],
        answer: "720 seconds",
      },
      practiceSet: [
        { prompt: "Write 7:40 p.m. in the 24-hour clock.", answer: "19:40" },
        { prompt: "A film starts at 11:45 a.m. and lasts 2 hours 30 minutes. When does it end?", answer: "2:15 p.m." },
        { prompt: "How many minutes are there in 3 hours 25 minutes?", answer: "180 + 25 = 205 minutes" },
        { prompt: "Asha left home 3 hours before 1:10 p.m. At what time did she leave?", answer: "10:10 a.m." },
      ],
      pyqExampleId: "8c950e37-54a4-47d8-a0a8-0e963a3fb871",
      traps: [
        {
          title: "Taking clock times away like decimals",
          body: "From 9:50 to 11:20 is not 11.20 − 9.50 = 1.70. Count on: 10 minutes to 10:00, then 1 hour 20 minutes, so 1 hour 30 minutes.",
        },
        {
          title: "Forgetting that 60 minutes make an hour",
          body: "2 hours 45 minutes + 30 minutes is 3 hours 15 minutes, not 2 hours 75 minutes.",
        },
        {
          title: "Adding 12 to a morning time",
          body: "Only p.m. times from 1 p.m. on get 12 added in the 24-hour clock. 10:15 a.m. stays 10:15.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6mutm-money",
      name: "Bills, change and sharing money",
      intuition:
        "Money is written like a decimal with two places: ₹ 45.75 means 45 rupees and 75 paise. Add, take away, multiply and divide it just as you do decimals, keeping the points in a line. For a bill, find the total first; for change, take the total away from what was paid.",
      definition:
        "- **₹ 1 = 100 paise**, so paise always take **two** places: 5 paise is ₹ 0.05.\n" +
        "- **Bill** = add up (cost of each kind × how many).\n" +
        "- **Money left** or **change** = money you had − total spent.\n" +
        "- **Shared equally**: total ÷ number of people.\n" +
        "- Write a whole number of rupees with .00 before taking away: ₹ 500 = ₹ 500.00.",
      formula: {
        label: "Change",
        latex: "\\text{change} = \\text{money paid} - \\text{total cost}",
        symbols: [{ symbol: "total cost", meaning: "everything bought, added together" }],
      },
      authoredExample: {
        prompt: "Ravi bought 3 notebooks at ₹ 42.50 each and a pen for ₹ 18.75. He paid with a ₹ 200 note. How much change did he get?",
        steps: [
          "Notebooks: \\(3 \\times 42.50 = 127.50\\) rupees.",
          "Total: \\(127.50 + 18.75 = 146.25\\) rupees.",
          "Change: \\(200.00 - 146.25 = 53.75\\) rupees.",
        ],
        answer: "₹ 53.75",
      },
      selfCheckExample: {
        prompt: "Find the cost of 6 bags at ₹ 245.50 each.",
        steps: ["\\(245.50 \\times 6\\)."],
        answer: "₹ 1473",
      },
      practiceSet: [
        { prompt: "₹ 960 is shared equally among 12 children. How much does each child get?", answer: "₹ 80" },
        { prompt: "A school buys 20 desks at ₹ 1250 each and 15 stools at ₹ 680 each. What is the total bill?", answer: "25,000 + 10,200 = ₹ 35,200" },
        { prompt: "Neha had ₹ 300. She spent ₹ 86.50 and ₹ 47.25. How much money is left?", answer: "300 − 133.75 = ₹ 166.25" },
        { prompt: "How many paise are there in ₹ 7.45?", answer: "745 paise" },
      ],
      pyqExampleId: "37eb224d-2bb9-4b56-b858-b27b5b4f6c16",
      traps: [
        {
          title: "Writing paise with one place",
          body: "₹ 3 and 5 paise is ₹ 3.05, not ₹ 3.5 (which is 3 rupees 50 paise).",
        },
        {
          title: "Taking away only one purchase",
          body: "When several things are bought, add all their costs first, then take the total from the money you had.",
        },
        {
          title: "Losing the point when multiplying",
          body: "₹ 42.50 × 3 is ₹ 127.50, not ₹ 1275. Two places after the point in the price means two in the answer.",
        },
      ],
    },
  ],
};
