import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_MU_TIME_NOTE: SubtopicNote = {
  subtopicName: "Time, Clocks and Temperature",
  title: "Time, Clocks and Temperature",
  oneLineDefinition:
    "Time between two clock times is counted in whole hours and then minutes; the clock hands meet when the minute hand has gained the hour hand's lead; water boils at 100 °C and freezes at 0 °C.",
  whyItMatters:
    "Five of the twenty-two questions are on this page, four EASY and the chapter's one HARD question. Two find a time (a bus journey from 10:05 am to 3:40 pm, the end of a film), one asks when the hands meet between 9 and 10, and two are about temperature: a machine cooling and the boiling point of water.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6muti-interval",
      name: "Time between two clock times",
      intuition:
        "To go from 10:05 am to 3:40 pm, jump in whole hours first: 10:05 to 3:05 is 5 hours. Then count the minutes left: 3:05 to 3:40 is 35 minutes. Splitting the jump is safer than subtracting the clock numbers.",
      definition:
        "- **1 hour = 60 minutes**; **1 day = 24 hours**.\n" +
        "- Count **whole hours first**, then the minutes left over.\n" +
        "- Adding a duration: add the hours, then the minutes; if the minutes pass 60, carry 1 hour.\n" +
        "- Across noon, am becomes pm: 11 am + 3 hours = 2 pm.",
      formula: {
        label: "Hours and minutes",
        latex: "1 \\text{ hour} = 60 \\text{ minutes}",
        symbols: [
          { symbol: "duration", meaning: "hours, then the minutes left over" },
        ],
      },
      authoredExample: {
        prompt: "A train leaves at 9:50 am and arrives at 2:15 pm. How long is the journey?",
        steps: [
          "9:50 am to 1:50 pm is 4 hours.",
          "1:50 pm to 2:15 pm is 25 minutes.",
        ],
        answer: "4 hours 25 minutes",
      },
      selfCheckExample: {
        prompt: "A class starts at 7:45 am and lasts 1 hour 30 minutes. When does it end?",
        steps: ["7:45 + 1 hour = 8:45, + 30 minutes = 9:15."],
        answer: "9:15 am",
      },
      practiceSet: [
        { prompt: "A match starts at 4:20 pm and lasts 2 hours 50 minutes. When does it end?", answer: "7:10 pm" },
        { prompt: "How long is it from 11:30 am to 3:10 pm?", answer: "3 hours 40 minutes" },
        { prompt: "How many minutes are there in 2 hours 15 minutes?", answer: "135" },
        { prompt: "A shop opens at 9:00 am and closes at 8:30 pm. How long is it open?", answer: "11 hours 30 minutes" },
      ],
      pyqExampleId: "090672b2-dfa1-4c48-b6c5-96e107ffc322",
      traps: [
        {
          title: "Subtracting clock times as plain numbers",
          body: "3:40 − 10:05 makes no sense as a subtraction. Count from 10:05 am to 3:05 pm (5 hours), then to 3:40 (35 minutes).",
        },
        {
          title: "Forgetting to carry 60 minutes",
          body: "4:20 + 2 h 50 min = 6 h 70 min past noon, which is 7:10 pm, not 6:70.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6muti-hands",
      name: "When the clock hands meet",
      intuition:
        "At 9 o'clock the minute hand points at 12 and the hour hand at 9: the minute hand is 45 minute-spaces behind. It moves 1 space a minute but the hour hand also creeps forward 1/12 of a space, so the gap closes by only 11/12 of a space each minute.",
      definition:
        "- In one minute the minute hand moves **1 minute-space**; the hour hand moves **1/12** of a space.\n" +
        "- So the minute hand **gains 11/12 of a space every minute**.\n" +
        "- At h o'clock the gap is **5h spaces**. The hands meet after **5h × 12/11 minutes**.\n" +
        "- So between h and h + 1 they meet at **60h/11 minutes past h**.",
      formula: {
        label: "Hands together between h and h + 1",
        latex: "t = 5h \\times \\frac{12}{11} = \\frac{60h}{11} \\text{ minutes past } h",
        symbols: [
          { symbol: "h", meaning: "the hour (1 to 11)" },
        ],
      },
      authoredExample: {
        prompt: "At what time between 3 and 4 o'clock are the hands of a clock together?",
        steps: [
          "At 3 o'clock the gap is \\(5 \\times 3 = 15\\) spaces.",
          "\\(t = 15 \\times \\frac{12}{11} = \\frac{180}{11} = 16\\frac{4}{11}\\) minutes.",
        ],
        answer: "\\(16\\frac{4}{11}\\) minutes past 3",
      },
      selfCheckExample: {
        prompt: "How many minute-spaces does the minute hand gain on the hour hand in 11 minutes?",
        steps: ["11 × 11/12 = 121/12, about 10 spaces."],
        answer: "\\(10\\frac{1}{12}\\) spaces",
      },
      practiceSet: [
        { prompt: "At what time between 2 and 3 o'clock are the hands together?", answer: "\\(10\\frac{10}{11}\\) minutes past 2" },
        { prompt: "At what time between 6 and 7 o'clock are the hands together?", answer: "\\(32\\frac{8}{11}\\) minutes past 6" },
        { prompt: "How far does the hour hand move in 12 minutes, in minute-spaces?", answer: "1 space" },
        { prompt: "At 4 o'clock, how many minute-spaces is the minute hand behind the hour hand?", answer: "20" },
      ],
      pyqExampleId: "8a3948af-458b-4f32-aea8-eb354fb79dda",
      traps: [
        {
          title: "Forgetting that the hour hand moves",
          body: "At 9 o'clock the gap is 45 spaces, but the hands do not meet at 9:45, because the hour hand moves on. They meet at 49 1/11 minutes past 9.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6muti-temperature",
      name: "Temperature",
      intuition:
        "Temperature says how hot or cold something is. On the Celsius scale water freezes at 0 and boils at 100. A fall in temperature is just the higher reading minus the lower one.",
      definition:
        "- Measured with a **thermometer**, in **degrees Celsius (°C)** or **degrees Fahrenheit (°F)**.\n" +
        "- Water **freezes at 0 °C (32 °F)** and **boils at 100 °C (212 °F)**.\n" +
        "- Normal human body temperature is about **37 °C (98.6 °F)**.\n" +
        "- **Change in temperature = higher reading − lower reading**, in the same scale.",
      table: {
        columns: ["Point", "Celsius", "Fahrenheit"],
        rows: [
          { cells: ["Water freezes", "0 °C", "32 °F"] },
          { cells: ["Human body", "37 °C", "98.6 °F"] },
          { cells: ["Water boils", "100 °C", "212 °F"] },
        ],
        caption: "212° is the boiling point in Fahrenheit, not Celsius.",
      },
      selfCheckExample: {
        prompt: "A cup of tea cools from 85 °C to 60 °C. By how much did it cool?",
        steps: ["85 − 60."],
        answer: "25 °C",
      },
      practiceSet: [
        { prompt: "At what temperature does water freeze on the Celsius scale?", answer: "0 °C" },
        { prompt: "What is normal body temperature in Celsius?", answer: "About 37 °C" },
        { prompt: "The temperature rose from 18 °C to 31 °C. Find the rise.", answer: "13 °C" },
        { prompt: "What instrument measures temperature?", answer: "A thermometer" },
      ],
      pyqExampleId: "06ebe070-2575-42fb-8d8a-082a2b3247f1",
      traps: [
        {
          title: "Mixing the two scales",
          body: "Water boils at 100 °C, which is 212 °F. In a Celsius question the answer is 100.",
        },
      ],
    },
  ],
};
