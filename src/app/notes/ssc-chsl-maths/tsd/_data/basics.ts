import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_TD_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Speed, Time and Distance Basics",
  title: "Speed, Time and Distance Basics",
  oneLineDefinition:
    "Distance is speed multiplied by time, so on one route a faster speed means a shorter time, and two speeds on the same road give two times whose gap you can turn into an equation.",
  whyItMatters:
    "Eleven questions in the bank, ten EASY and one MODERATE, five from the 2024 shifts and six from the 2025 shifts. Each one is a single mover on a single road: find the missing quantity, compare two speeds on the same distance, or use the minutes early and late to find the distance. Get the units right and most of them take one line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsltdba-formula",
      name: "Distance equals speed times time, in matching units",
      intuition:
        "A bus at 40 km/h covers 40 km in every hour it runs. Run it for 3 hours and it has gone 120 km. That is the whole idea: speed is the distance in one unit of time, so multiply by the number of units.",
      definition:
        "- **Distance** \\(= \\) speed \\(\\times\\) time. Turn it round for the other two: speed \\(= \\frac{d}{t}\\), time \\(= \\frac{d}{s}\\).\n" +
        "- Units must match. With km/h, time goes in hours: 45 minutes is \\(\\frac{3}{4}\\) hour, 2 hours 10 minutes is \\(2\\frac{1}{6}\\) hours. Put the minutes over 60.\n" +
        "- **km/h to m/s**: multiply by \\(\\frac{5}{18}\\). **m/s to km/h**: multiply by \\(\\frac{18}{5}\\). A km is 1,000 m.\n" +
        "- **Fast route**: learn the pairs 18 km/h \\(= 5\\) m/s, 36 \\(= 10\\), 54 \\(= 15\\), 72 \\(= 20\\), 90 \\(= 25\\), 108 \\(= 30\\). Every multiple of 18 changes in your head.\n" +
        "- **Journey in parts**: find the distance of each part separately and add. For the speed needed in the last part, subtract what is already done from the total and divide by the time left.",
      formula: {
        label: "Speed, distance and time",
        latex: "d = s \\times t \\qquad s = \\frac{d}{t} \\qquad t = \\frac{d}{s} \\qquad 1 \\text{ km/h} = \\frac{5}{18} \\text{ m/s}",
        symbols: [
          { symbol: "d", meaning: "distance covered" },
          { symbol: "s", meaning: "speed" },
          { symbol: "t", meaning: "time taken" },
        ],
      },
      authoredExample: {
        prompt: "A cyclist rides at 18 km/h for 2 hours 20 minutes. How far does she ride, and what is her speed in metres per second?",
        steps: [
          "20 minutes is \\(\\frac{20}{60} = \\frac{1}{3}\\) hour, so the time is \\(\\frac{7}{3}\\) hours.",
          "Distance \\(= 18 \\times \\frac{7}{3} = 42\\) km.",
          "Speed in m/s \\(= 18 \\times \\frac{5}{18} = 5\\) m/s.",
        ],
        answer: "42 km, at 5 m/s",
      },
      selfCheckExample: {
        prompt: "A truck covers 255 km in 3 hours 45 minutes. Find its speed in km/h.",
        steps: [
          "45 minutes is \\(\\frac{3}{4}\\) hour, so the time is 3.75 hours.",
          "Speed \\(= \\frac{255}{3.75} = 68\\) km/h. Check: \\(68 \\times 3.75 = 255\\).",
        ],
        answer: "68 km/h",
      },
      practiceSet: [
        { prompt: "A scooter runs at 54 km/h. What is its speed in metres per second?", answer: "15 m/s (\\(54 \\times \\frac{5}{18}\\))" },
        { prompt: "A runner keeps up 4 m/s for 25 minutes. How many kilometres does he run?", answer: "6 km (\\(4 \\times 1500 = 6000\\) m)" },
        {
          prompt: "A van must cover 330 km in 6 hours. It runs at 60 km/h for the first 4 hours. At what speed must it run for the last 2 hours?",
          answer: "45 km/h (90 km left for 2 hours)",
        },
        {
          prompt: "A woman drives for 2.5 hours at 64 km/h and then walks for 1.5 hours at 5 km/h. Find the total distance she covers.",
          answer: "167.5 km (160 km plus 7.5 km)",
        },
      ],
      pyqExampleId: "ef2b3787-014c-4db6-939a-84c18592adef",
      traps: [
        {
          title: "Treating minutes as tenths of an hour",
          body:
            "Minutes are sixtieths of an hour, not tenths. 20 minutes is \\(\\frac{1}{3}\\) hour, so 2 hours 20 minutes is \\(2\\frac{1}{3}\\) hours. Write the minutes over 60 before you multiply.",
        },
        {
          title: "Multiplying by 18/5 to get metres per second",
          body:
            "km/h to m/s uses \\(\\frac{5}{18}\\), which makes the number smaller: 72 km/h is 20 m/s. The same speed in m/s is always the smaller number, so a bigger answer means the fraction was upside down.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltdba-ratio",
      name: "Same road at two speeds: time goes the other way",
      intuition:
        "Double your speed and the same road takes half the time. On a fixed distance, speed times time stays the same, so when one goes up the other comes down in the same ratio.",
      definition:
        "- **Same distance**: the times are in the inverse ratio of the speeds. Speeds 5 : 3 mean times 3 : 5.\n" +
        "- **Same time**: the distances are in the ratio of the speeds.\n" +
        "- **Percent changes**: if time becomes \\(\\frac{a}{b}\\) of itself, speed becomes \\(\\frac{b}{a}\\) of itself. A time cut of 25% means time \\(\\times \\frac{3}{4}\\), so speed \\(\\times \\frac{4}{3}\\), a rise of \\(33\\frac{1}{3}\\%\\).\n" +
        "- **Fast route with fractions**: a speed rise of \\(\\frac{1}{n}\\) cuts the time by \\(\\frac{1}{n+1}\\); a time cut of \\(\\frac{1}{n}\\) needs a speed rise of \\(\\frac{1}{n-1}\\). So a 25% speed rise (\\(\\frac{1}{4}\\)) cuts time by 20% (\\(\\frac{1}{5}\\)).\n" +
        "- This works only while the distance stays fixed. If the distance changes too, work out each time on its own.",
      formula: {
        label: "Inverse ratio on a fixed distance",
        latex: "\\frac{s_1}{s_2} = \\frac{t_2}{t_1} \\text{ (same distance)} \\qquad \\frac{d_1}{d_2} = \\frac{s_1}{s_2} \\text{ (same time)}",
        symbols: [
          { symbol: "\\(s_1, s_2\\)", meaning: "the two speeds" },
          { symbol: "\\(t_1, t_2\\)", meaning: "the times at those speeds" },
          { symbol: "\\(d_1, d_2\\)", meaning: "the distances in the same time" },
        ],
      },
      authoredExample: {
        prompt: "A car takes 5 hours for a trip at 48 km/h. How long will the same trip take at 60 km/h, and by what percent does the time fall?",
        steps: [
          "Speeds 48 : 60 \\(= 4 : 5\\), so the times are 5 : 4.",
          "New time \\(= 5 \\times \\frac{4}{5} = 4\\) hours.",
          "The time falls by 1 hour out of 5, which is 20%. Check: \\(48 \\times 5 = 60 \\times 4 = 240\\) km.",
        ],
        answer: "4 hours, 20% less time",
      },
      selfCheckExample: {
        prompt: "On a fixed route, by what percent must a man lower his speed so that his time goes up by 25%?",
        steps: [
          "Time becomes \\(\\frac{5}{4}\\) of itself, so speed becomes \\(\\frac{4}{5}\\) of itself.",
          "That is a fall of \\(\\frac{1}{5}\\), or 20%.",
        ],
        answer: "20%",
      },
      practiceSet: [
        {
          prompt: "The speeds of a scooter and a bicycle are in the ratio 3 : 1. The bicycle takes 9 hours for a trip. How long does the scooter take for the same trip?",
          answer: "3 hours",
        },
        { prompt: "A man walks a fixed road in 50 minutes at 6 km/h. At what speed must he walk to cover it in 40 minutes?", answer: "7.5 km/h (\\(6 \\times \\frac{50}{40}\\))" },
        { prompt: "A cyclist raises his speed by 50% on a fixed route. By what percent does his time fall?", answer: "\\(33\\frac{1}{3}\\%\\) (time becomes \\(\\frac{2}{3}\\))" },
        {
          prompt: "Two cars run for the same time at 54 km/h and 72 km/h. The slower car covers 162 km. How far does the faster car go?",
          answer: "216 km (\\(162 \\times \\frac{72}{54}\\))",
        },
      ],
      pyqExampleId: "cccb8adb-0ec8-4b11-99df-f901a7ab3127",
      traps: [
        {
          title: "Taking a 25% time cut as a 25% speed rise",
          body:
            "When time becomes \\(\\frac{3}{4}\\) of itself, speed becomes \\(\\frac{4}{3}\\), a rise of \\(33\\frac{1}{3}\\%\\), not 25%. The two percents differ because the fraction flips.",
        },
        {
          title: "Keeping the speed ratio the same way round for time",
          body:
            "For the same distance, speeds of 5 : 3 give times of 3 : 5. The faster mover takes less time, so its share of the time ratio must be the smaller number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltdba-late",
      name: "Early or late: the time gap between two speeds",
      intuition:
        "The same road at two speeds takes two different times. The question never gives those times, but it tells you how far apart they are, as minutes late at one speed and minutes early at the other. That gap is the equation.",
      definition:
        "- Late by \\(a\\) minutes at one speed and early by \\(b\\) minutes at the other: the two times differ by \\(a + b\\). Both late, or both early: they differ by the difference of the two.\n" +
        "- Write \\(\\frac{d}{s_1} - \\frac{d}{s_2} = \\) gap, with the slower speed \\(s_1\\) first and the gap in hours.\n" +
        "- **Fast route**: \\(d = \\frac{s_1 s_2}{s_2 - s_1} \\times\\) gap. At 3 and 4 km/h with a 1 hour gap, \\(d = 12 \\times 1 = 12\\) km.\n" +
        "- **A rise in speed that saves time**: each saving gives \\(\\frac{d}{v} - \\frac{d}{v + k} =\\) saving. Two such facts give two equations; solve for \\(v\\), then \\(d\\).\n" +
        "- **Check by options**: put a printed distance in at both speeds and see whether the two times differ by the gap.",
      formula: {
        label: "Distance from the time gap",
        latex: "\\frac{d}{s_1} - \\frac{d}{s_2} = \\text{gap} \\quad \\Rightarrow \\quad d = \\frac{s_1 s_2}{s_2 - s_1} \\times \\text{gap}",
        symbols: [
          { symbol: "\\(s_1\\)", meaning: "the slower speed" },
          { symbol: "\\(s_2\\)", meaning: "the faster speed" },
          { symbol: "gap", meaning: "the difference of the two times, in hours" },
        ],
      },
      authoredExample: {
        prompt: "Walking at 5 km/h, a student reaches school 6 minutes late. Walking at 6 km/h, he reaches 4 minutes early. How far is the school?",
        steps: [
          "One is late and one is early, so the times differ by \\(6 + 4 = 10\\) minutes \\(= \\frac{1}{6}\\) hour.",
          "\\(d = \\frac{5 \\times 6}{6 - 5} \\times \\frac{1}{6} = 30 \\times \\frac{1}{6} = 5\\) km.",
          "Check: 5 km takes 60 minutes at 5 km/h and 50 minutes at 6 km/h, 10 minutes apart. The right time is 54 minutes.",
        ],
        answer: "5 km",
      },
      selfCheckExample: {
        prompt: "A bus running at 40 km/h is 30 minutes late. Running at 50 km/h it is 18 minutes late. Find the distance.",
        steps: [
          "Both are late, so the gap is \\(30 - 18 = 12\\) minutes \\(= \\frac{1}{5}\\) hour.",
          "\\(d = \\frac{40 \\times 50}{10} \\times \\frac{1}{5} = 200 \\times \\frac{1}{5} = 40\\) km. Check: 60 minutes against 48 minutes.",
        ],
        answer: "40 km",
      },
      practiceSet: [
        {
          prompt: "Driving at 45 km/h a man is 20 minutes late, and at 60 km/h he is 10 minutes early. Find the distance.",
          answer: "90 km (gap \\(\\frac{1}{2}\\) hour; 2 hours against 1.5 hours)",
        },
        {
          prompt: "Walking at 6 km/h a girl is 9 minutes late, and at 8 km/h she is 6 minutes early. How far does she walk?",
          answer: "6 km (gap \\(\\frac{1}{4}\\) hour; 60 minutes against 45)",
        },
        {
          prompt: "A car would take 2 hours less on a 240 km trip if it ran 20 km/h faster. Find its usual speed.",
          answer: "40 km/h (6 hours against 4 hours at 60 km/h)",
        },
      ],
      pyqExampleId: "d3f8fb08-7089-4e7c-ad5e-a187d6d23dce",
      traps: [
        {
          title: "Subtracting the minutes when one is late and one early",
          body:
            "30 minutes late at one speed and 30 minutes early at the other is a gap of 60 minutes, not zero. Add when the two arrivals fall on opposite sides of the right time; subtract only when both are late or both are early.",
        },
        {
          title: "Putting minutes into a km/h equation",
          body:
            "With speeds in km/h the gap must be in hours. A 10 minute gap is \\(\\frac{1}{6}\\) hour; putting 10 into the equation gives a distance 60 times too big.",
        },
      ],
    },
  ],
};
