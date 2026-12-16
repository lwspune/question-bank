import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SP_SPEED_NOTE: SubtopicNote = {
  subtopicName: "Speed and Relative Speed",
  title: "Speed and Relative Speed",
  oneLineDefinition:
    "Speed is distance covered in one unit of time, so distance = speed × time; for two moving trains, use their relative speed and the total length to be covered.",
  whyItMatters:
    "All six questions of the chapter are on this page. Three use speed = distance ÷ time (a speed from a ratio, an arrival time, a speed that saves an hour), one finds the average speed of a two-way trip, and two are train questions (crossing each other, crossing a platform and a man).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9spsp-basics",
      name: "Speed, distance and time",
      intuition:
        "A car at 40 km/h covers 40 km in each hour. In 3 hours it covers 3 × 40 = 120 km. Any one of the three quantities can be found from the other two: multiply for distance, divide for speed or time.",
      definition:
        "- **Speed = distance ÷ time**, **distance = speed × time**, **time = distance ÷ speed**.\n" +
        "- **km/h to m/s**: multiply by \\(\\frac{5}{18}\\). **m/s to km/h**: multiply by \\(\\frac{18}{5}\\). So 36 km/h = 10 m/s.\n" +
        "- A time in hours with a decimal: 0.25 h = 15 min, 0.5 h = 30 min, 0.75 h = 45 min (multiply by 60).\n" +
        "- If two speeds are in a ratio a : b, find one speed and share by the ratio.\n" +
        "- \"A faster speed saves time\" questions: try each option, or write time at the old speed minus time at the new speed = the time saved.",
      formula: {
        label: "Speed",
        latex: "\\text{speed} = \\frac{\\text{distance}}{\\text{time}}, \\qquad 1\\ \\text{km/h} = \\frac{5}{18}\\ \\text{m/s}",
        symbols: [],
      },
      authoredExample: {
        prompt: "A bus leaves at 7:30 am and travels 175 km at 50 km/h. At what time does it arrive?",
        steps: [
          "Time \\(= 175 \\div 50 = 3.5\\) hours.",
          "0.5 hour is 30 minutes, so the trip takes 3 hours 30 minutes.",
          "7:30 am plus 3 hours 30 minutes is 11:00 am.",
        ],
        answer: "11:00 am",
      },
      selfCheckExample: {
        prompt: "Change 54 km/h into metres per second.",
        steps: ["Multiply by 5/18: 54 × 5 ÷ 18."],
        answer: "15 m/s",
      },
      practiceSet: [
        { prompt: "A cyclist covers 36 km in 3 hours. Find the speed.", answer: "12 km/h" },
        { prompt: "The speeds of two cars are in the ratio 4 : 5. The second car covers 240 km in 4 hours. Find the speed of the first car.", answer: "60 km/h × 4/5 = 48 km/h" },
        { prompt: "A man walks at 6 km/h for 2 hours 30 minutes. How far does he walk?", answer: "6 × 2.5 = 15 km" },
        { prompt: "A car covers 240 km. If its speed were 20 km/h more, it would take 1 hour less. Find its speed.", answer: "60 km/h (4 h); at 80 km/h it takes 3 h" },
      ],
      pyqExampleId: "f8a15400-0d89-4604-8d61-976743c161d3",
      traps: [
        {
          title: "Reading 1.25 hours as 1 hour 25 minutes",
          body: "The decimal part of an hour is a fraction of 60 minutes. 0.25 hour is 15 minutes, so 1.25 hours is 1 hour 15 minutes.",
        },
        {
          title: "Mixing km/h and m/s",
          body: "Put every speed and distance in the same units before dividing. Multiply km/h by 5/18 to get m/s.",
        },
        {
          title: "Using the ratio the wrong way round",
          body: "If A : B = 3 : 5, then A is 3/5 of B, not 5/3 of B. The slower train has the smaller number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9spsp-average",
      name: "Average speed",
      intuition:
        "Average speed is total distance over total time. Going at 30 km/h and coming back at 60 km/h does not average to 45 km/h, because you spend twice as long on the slow half. More time at the slow speed pulls the average down.",
      definition:
        "- **Average speed = total distance ÷ total time**.\n" +
        "- For the **same distance** at two speeds x and y (there and back): average speed = \\(\\frac{2xy}{x + y}\\).\n" +
        "- This is always **less** than the plain average \\(\\frac{x + y}{2}\\), unless x = y.\n" +
        "- Check by picking a distance both speeds divide, then add the times.",
      formula: {
        label: "Average speed for equal distances",
        latex: "\\text{average speed} = \\frac{\\text{total distance}}{\\text{total time}} = \\frac{2xy}{x + y}",
        symbols: [{ symbol: "x, y", meaning: "the speeds for the two equal distances" }],
      },
      authoredExample: {
        prompt: "A man drives to his office at 40 km/h and returns on the same road at 60 km/h. Find his average speed for the whole trip.",
        steps: [
          "Equal distances, so average speed \\(= \\frac{2 \\times 40 \\times 60}{40 + 60} = \\frac{4800}{100} = 48\\) km/h.",
          "Check with 120 km each way: \\(3 + 2 = 5\\) hours for 240 km, and \\(240 \\div 5 = 48\\).",
        ],
        answer: "48 km/h",
      },
      selfCheckExample: {
        prompt: "A cyclist rides 20 km in 1 hour and then 40 km in 3 hours. Find the average speed.",
        steps: ["Total distance 60 km, total time 4 hours."],
        answer: "15 km/h",
      },
      practiceSet: [
        { prompt: "A boy walks to school at 4 km/h and back at 6 km/h. Find his average speed.", answer: "48 ÷ 10 = 4.8 km/h" },
        { prompt: "A train goes 150 km in 2 hours and then 90 km in 1 hour. Find its average speed.", answer: "240 ÷ 3 = 80 km/h" },
        { prompt: "A car goes from P to Q at 30 km/h and returns at 20 km/h. Find the average speed.", answer: "1200 ÷ 50 = 24 km/h" },
        { prompt: "A runner covers equal distances at 10 km/h and 15 km/h. Find the average speed.", answer: "300 ÷ 25 = 12 km/h" },
      ],
      pyqExampleId: "f1554f99-4ea1-4f3b-a183-5262367d1f5f",
      traps: [
        {
          title: "Taking the plain average of the two speeds",
          body: "For a trip there and back at 50 and 75 km/h the average speed is 60 km/h, not 62.5. Use total distance over total time.",
        },
        {
          title: "Using 2xy over x + y for unequal distances",
          body: "The short formula works only when the two distances are the same. Otherwise add the distances, add the times and divide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9spsp-trains",
      name: "Trains and relative speed",
      intuition:
        "A train has passed a pole only when its back end goes past it, so it must cover its own length. To pass a platform it covers its own length and the platform too. Two trains coming towards each other close the gap at the sum of their speeds.",
      definition:
        "- **Crossing a pole or a standing man**: distance = the length of the train.\n" +
        "- **Crossing a platform or a bridge**: distance = train length + platform length.\n" +
        "- **Opposite directions**: relative speed = **sum** of the speeds. **Same direction**: relative speed = **difference**.\n" +
        "- **Two trains crossing each other**: distance = **sum of the two lengths**; time = that sum ÷ relative speed.\n" +
        "- If a train takes t₁ s to pass a man and t₂ s to pass a platform, the platform alone takes t₂ − t₁ seconds: speed = platform length ÷ (t₂ − t₁).",
      formula: {
        label: "Trains crossing",
        latex: "\\text{time} = \\frac{\\text{length}_1 + \\text{length}_2}{\\text{relative speed}}",
        symbols: [
          { symbol: "length₁, length₂", meaning: "the two lengths to be covered (two trains, or a train and a platform)" },
          { symbol: "relative speed", meaning: "sum of speeds (opposite directions) or difference (same direction); a platform has speed 0" },
        ],
      },
      authoredExample: {
        prompt: "A train 180 m long runs at 54 km/h. How long does it take to cross a bridge 120 m long?",
        steps: [
          "Speed: \\(54 \\times \\frac{5}{18} = 15\\) m/s.",
          "Distance: \\(180 + 120 = 300\\) m.",
          "Time \\(= 300 \\div 15 = 20\\) s.",
        ],
        answer: "20 seconds",
      },
      selfCheckExample: {
        prompt: "Two trains 200 m and 160 m long run towards each other at 20 m/s and 16 m/s. How long do they take to cross each other?",
        steps: ["Relative speed 36 m/s; distance 360 m."],
        answer: "10 seconds",
      },
      practiceSet: [
        { prompt: "A train 150 m long passes a pole in 10 seconds. Find its speed in m/s.", answer: "15 m/s" },
        { prompt: "Two trains run in the same direction at 50 m/s and 30 m/s. What is their relative speed?", answer: "20 m/s" },
        { prompt: "A train passes a standing man in 8 seconds and a 120 m platform in 20 seconds. Find its speed in m/s.", answer: "120 ÷ 12 = 10 m/s" },
        { prompt: "A train 240 m long runs at 72 km/h. How long does it take to pass a pole?", answer: "20 m/s, so 12 seconds" },
      ],
      pyqExampleId: "7cfcce4b-867e-4d1a-bd09-d0a317ff82ee",
      traps: [
        {
          title: "Forgetting the train's own length",
          body: "A train crossing a platform covers the platform and its own length. Using only the platform length gives too short a time.",
        },
        {
          title: "Subtracting speeds for trains moving towards each other",
          body: "Trains running in opposite directions close the gap at the sum of their speeds. Take the difference only when they move the same way.",
        },
        {
          title: "Leaving the answer in m/s when km/h is asked",
          body: "Multiply m/s by 18/5 to give km/h. 10 m/s is 36 km/h.",
        },
      ],
    },
  ],
};
