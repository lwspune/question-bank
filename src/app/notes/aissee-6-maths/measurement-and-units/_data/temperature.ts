import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_MU_TEMPERATURE_NOTE: SubtopicNote = {
  subtopicName: "Temperature",
  title: "Temperature",
  oneLineDefinition:
    "Temperature is measured in degrees Celsius (°C) or degrees Fahrenheit (°F); a rise is added, a fall is taken away, and F = 9/5 × C + 32 changes one scale into the other.",
  whyItMatters:
    "Seven questions, four EASY and three MODERATE, asked in every paper from 2023 to 2026. Two follow a temperature as it rises and falls or find the difference between two readings, and five change Celsius into Fahrenheit or back (body temperature twice, and the one temperature that reads the same on both scales).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6mute-change",
      name: "Rise, fall and difference in temperature",
      intuition:
        "Think of a thermometer as a number line standing up. A rise moves you up, so add; a fall moves you down, so take away. Below 0 the readings are negative. The difference between two readings is the distance between them on the line.",
      definition:
        "- A **rise** of some degrees: **add**. A **fall**: **take away**.\n" +
        "- Temperatures **below zero** are written with a minus sign: −6°C is 6 degrees below 0.\n" +
        "- **Difference** = higher reading − lower reading.\n" +
        "- When the lower reading is below zero, the difference is the two numbers **added**: from −10°C to 25°C is 10 + 25 = 35 degrees.",
      formula: {
        label: "Difference across zero",
        latex: "a - (-b) = a + b",
        symbols: [
          { symbol: "a", meaning: "the reading above zero" },
          { symbol: "−b", meaning: "the reading below zero" },
        ],
      },
      authoredExample: {
        prompt: "At night the temperature in a town was −6°C. By noon it rose by 15°C, and by evening it fell by 4°C. What was the temperature in the evening?",
        steps: [
          "Noon: \\(-6 + 15 = 9\\), so 9°C.",
          "Evening: \\(9 - 4 = 5\\), so 5°C.",
        ],
        answer: "5°C",
      },
      selfCheckExample: {
        prompt: "Find the difference between 18°C and −7°C.",
        steps: ["\\(18 - (-7) = 18 + 7\\)."],
        answer: "25°C",
      },
      practiceSet: [
        { prompt: "Water at 85°C cools by 27°C. What is its temperature now?", answer: "85 − 27 = 58°C" },
        { prompt: "Find the difference between −12°C and 30°C.", answer: "30 + 12 = 42°C" },
        { prompt: "A freezer is at −18°C and a room is at 25°C. How much warmer is the room?", answer: "25 + 18 = 43°C" },
        { prompt: "The temperature was 4°C and then fell by 9°C. What is the temperature now?", answer: "4 − 9 = −5°C" },
      ],
      pyqExampleId: "97a9d6ce-f9c0-4ff1-bc8a-c97a49695a23",
      traps: [
        {
          title: "Taking away across zero",
          body: "The difference between −10°C and 25°C is 35°C, not 15°C. One reading is below zero, so the two numbers are added.",
        },
        {
          title: "Adding a fall",
          body: "A temperature that falls by 20°C goes down: 50°C becomes 30°C. Only a rise is added.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6mute-scales",
      name: "Celsius and Fahrenheit",
      intuition:
        "The two scales measure the same heat with different numbers. Water freezes at 0°C, which is 32°F, and boils at 100°C, which is 212°F. So 100 Celsius degrees cover the same gap as 180 Fahrenheit degrees: each Celsius degree is 9/5 of a Fahrenheit degree, and the Fahrenheit scale starts 32 higher.",
      definition:
        "- **Celsius to Fahrenheit**: multiply by 9/5, then **add 32**.\n" +
        "- **Fahrenheit to Celsius**: **take away 32** first, then multiply by 5/9.\n" +
        "- Water freezes at **0°C = 32°F** and boils at **100°C = 212°F**.\n" +
        "- Normal body temperature is **37°C = 98.6°F**.\n" +
        "- The two scales read the **same number** at **−40°** (−40°C = −40°F).\n" +
        "- To compare or find a difference, change both readings to the **same scale** first.",
      formula: {
        label: "Celsius and Fahrenheit",
        latex: "F = \\frac{9}{5}C + 32, \\qquad C = \\frac{5}{9}(F - 32)",
        symbols: [
          { symbol: "C", meaning: "the temperature in degrees Celsius" },
          { symbol: "F", meaning: "the temperature in degrees Fahrenheit" },
        ],
      },
      authoredExample: {
        prompt: "Change 25°C into degrees Fahrenheit.",
        steps: [
          "Multiply by \\(\\frac{9}{5}\\): \\(\\frac{9}{5} \\times 25 = 45\\).",
          "Add 32: \\(45 + 32 = 77\\).",
        ],
        answer: "77°F",
      },
      selfCheckExample: {
        prompt: "Change 68°F into degrees Celsius.",
        steps: ["\\(68 - 32 = 36\\), then \\(36 \\times \\frac{5}{9}\\)."],
        answer: "20°C",
      },
      practiceSet: [
        { prompt: "Change 40°C into degrees Fahrenheit.", answer: "72 + 32 = 104°F" },
        { prompt: "Change 212°F into degrees Celsius.", answer: "180 × 5/9 = 100°C" },
        { prompt: "One cup of tea is at 41°F and another is at 30°C. What is the difference between them in °C?", answer: "41°F = 5°C, so the difference is 25°C" },
        { prompt: "Change 15°C into degrees Fahrenheit.", answer: "27 + 32 = 59°F" },
      ],
      pyqExampleId: "44cf1bb8-8a63-4c16-b783-93266b6d925d",
      traps: [
        {
          title: "Adding 32 before multiplying",
          body: "For 10°C, multiply first: 9/5 × 10 = 18, then 18 + 32 = 50°F. Adding first gives the wrong answer 75.6°F.",
        },
        {
          title: "Forgetting to take away 32 first",
          body: "To change 59°F into Celsius, take away 32 first: 27 × 5/9 = 15°C. Multiplying 59 by 5/9 straight away is wrong.",
        },
        {
          title: "Finding a difference across two scales",
          body: "A reading in °F and a reading in °C cannot be taken away as they stand. Change one so both are in the same scale.",
        },
      ],
    },
  ],
};
