import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_MR_TIME_NOTE: SubtopicNote = {
  subtopicName: "Time and distance",
  title: "Time and distance",
  oneLineDefinition:
    "Distance equals speed times time, read in matching units, together with time and work, which the papers set under the same heading.",
  whyItMatters:
    "13 questions, from twelve of the 20 shifts. Three use distance = speed × time directly (late at one speed and early at another, poles counted from a train, the speed needed for the rest of a journey), two ask the average speed of a round trip, three are a train crossing a platform, a race and two bodies moving towards each other, and five are time and work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ugnmrti-speed",
      name: "Speed, distance and time",
      intuition:
        "The three are tied by one relation. A question gives two of them, sometimes hidden in a story about being late or counting poles, and asks for the third.",
      definition:
        "- **Distance = speed × time.** Keep units together: km/h with hours, m/s with seconds.\n" +
        "- **km/h to m/s:** multiply by \\(\\frac{5}{18}\\). **m/s to km/h:** multiply by \\(\\frac{18}{5}\\).\n" +
        "- **Late at one speed, early at another:** the two travel times differ by the minutes late plus the minutes early.\n" +
        "- **Poles, posts or stones:** \\(n\\) poles mark \\(n-1\\) gaps.\n" +
        "- **Reaching on time after a slow start:** speed needed = distance left ÷ time left.",
      formula: {
        label: "Speed and unit change",
        latex: "d = s \\times t \\qquad 1 \\text{ km/h} = \\frac{5}{18} \\text{ m/s}",
      },
      authoredExample: {
        prompt:
          "Walking at 4 km/h, a woman reaches the station 10 minutes late. Walking at 6 km/h, she is 10 minutes early. How far is the station?",
        steps: [
          "The two times differ by \\(10 + 10 = 20\\) minutes, that is \\(\\frac{1}{3}\\) hour.",
          "\\(\\frac{d}{4} - \\frac{d}{6} = \\frac{d}{12} = \\frac{1}{3}\\), so \\(d = 4\\) km.",
          "Check: 4 km takes 60 minutes at 4 km/h and 40 minutes at 6 km/h, 20 minutes apart.",
        ],
        answer: "4 km",
      },
      selfCheckExample: {
        prompt:
          "A car must cover 120 km in 3 hours. It covers the first 60 km in 2 hours. At what speed must it cover the rest to arrive on time?",
        steps: [
          "Distance left \\(= 60\\) km; time left \\(= 1\\) hour.",
          "Speed needed \\(= 60 \\div 1 = 60\\) km/h.",
        ],
        answer: "60 km/h",
      },
      practiceSet: [
        { prompt: "Change 54 km/h into m/s.", answer: "15 m/s" },
        { prompt: "Change 20 m/s into km/h.", answer: "72 km/h" },
        { prompt: "A bus covers 180 km in 4 hours. What is its speed?", answer: "45 km/h" },
        { prompt: "Lamp posts stand 50 m apart. How far is it from the 1st post to the 9th?", answer: "400 m", method: "8 gaps." },
      ],
      pyqExampleId: "c91dc7ab-925b-40ae-912e-8462c0e54120",
      traps: [
        {
          title: "Counting poles as gaps",
          body:
            "From the first pole to the last, the distance is the number of gaps, which is one less than the number of poles.",
        },
        {
          title: "Mixing units",
          body:
            "A speed in km/h and a time in minutes do not multiply into kilometres. Turn minutes into hours (or km/h into m/s) before using d = s × t.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrti-average",
      name: "Average speed over a round trip",
      intuition:
        "Average speed is total distance over total time. Over equal distances you spend longer at the slower speed, so the average is pulled below the simple mean of the two speeds.",
      definition:
        "- **Average speed = total distance ÷ total time**, never the plain mean of the speeds unless the times are equal.\n" +
        "- **Equal distances** at \\(s_1\\) and \\(s_2\\): \\(\\frac{2 s_1 s_2}{s_1 + s_2}\\).\n" +
        "- **Equal times** at \\(s_1\\) and \\(s_2\\): \\(\\frac{s_1 + s_2}{2}\\).\n" +
        "- A return speed \"increased by 50%\" is 1.5 times the first speed.",
      formula: {
        label: "Average speed for equal distances",
        latex: "\\bar{s} = \\frac{2 s_1 s_2}{s_1 + s_2}",
      },
      authoredExample: {
        prompt: "A cyclist rides to a town at 12 km/h and back at 18 km/h. What is the average speed?",
        steps: [
          "\\(\\frac{2 \\times 12 \\times 18}{12 + 18} = \\frac{432}{30} = 14.4\\) km/h.",
          "Check with a distance of 36 km: 3 hours out, 2 hours back, so 72 km in 5 hours.",
        ],
        answer: "14.4 km/h",
      },
      selfCheckExample: {
        prompt: "A car runs at 40 km/h for 2 hours and then at 60 km/h for 2 hours. What is its average speed?",
        steps: [
          "The times are equal, so the plain mean is right here.",
          "Check: 80 km + 120 km = 200 km in 4 hours.",
        ],
        answer: "50 km/h",
      },
      practiceSet: [
        { prompt: "A man goes at 20 km/h and returns over the same road at 30 km/h. Find the average speed.", answer: "24 km/h" },
        { prompt: "A train goes at 60 km/h and returns at 40 km/h. Find the average speed.", answer: "48 km/h" },
        { prompt: "A car covers 100 km at 50 km/h and the next 100 km at 25 km/h. Find the average speed.", answer: "\\(33\\frac{1}{3}\\) km/h", method: "200 km in 6 hours." },
        { prompt: "On a round trip a driver averages 48 km/h, going out at 40 km/h. What is the return speed?", answer: "60 km/h", method: "\\(\\frac{80v}{40 + v} = 48\\)." },
      ],
      pyqExampleId: "43495b53-24a1-4a13-916d-b5035a34e9b6",
      traps: [
        {
          title: "Averaging the two speeds",
          body:
            "Out at 20 km/h and back at 30 km/h is not 25 km/h but 24 km/h. The plain mean is the option set to catch you.",
        },
        {
          title: "Using the round-trip formula for equal times",
          body:
            "When the two speeds are held for equal times, not equal distances, the plain mean is the right answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrti-relative",
      name: "Trains, races and meeting",
      intuition:
        "When two things move, what matters is how fast the gap between them changes. When a train passes something with length, it must cover that length as well as its own.",
      definition:
        "- **A train passing a pole or a person** covers its own length. **A platform or a bridge:** its own length plus the platform's.\n" +
        "- **Moving towards each other:** the speeds add. **Moving the same way:** they subtract.\n" +
        "- **Races:** \"A beats B by \\(x\\) m\" in a \\(d\\) m race means that when A finishes, B has run \\(d-x\\). In the same time, distances are in the ratio of speeds.\n" +
        "- **Meeting:** time to meet = gap ÷ sum of speeds, and each covers a share of the gap in proportion to its speed.",
      formula: {
        label: "Crossing time and closing speed",
        latex: "t = \\frac{L_1 + L_2}{s} \\qquad \\text{closing speed} = s_1 + s_2 \\text{ or } s_1 - s_2",
        symbols: [
          { symbol: "L", meaning: "lengths of the train and of what it crosses" },
          { symbol: "s", meaning: "speed of the train, or the closing speed" },
        ],
      },
      authoredExample: {
        prompt:
          "In a 400 m race, P beats Q by 40 m and R by 76 m. In a 200 m race at the same speeds, by how much will Q beat R?",
        steps: [
          "When P finishes 400 m, Q has run 360 m and R 324 m.",
          "So Q's speed : R's speed \\(= 360 : 324 = 10 : 9\\).",
          "When Q runs 200 m, R runs \\(200 \\times \\frac{9}{10} = 180\\) m, so Q wins by 20 m.",
        ],
        answer: "20 m",
      },
      selfCheckExample: {
        prompt: "A 150 m long train at 15 m/s crosses a 300 m long bridge. How long does it take?",
        steps: [
          "It must cover \\(150 + 300 = 450\\) m.",
          "Time \\(= 450 \\div 15 = 30\\) seconds.",
        ],
        answer: "30 seconds",
      },
      practiceSet: [
        { prompt: "A 120 m long train runs at 54 km/h. How long does it take to pass a pole?", answer: "8 seconds", method: "54 km/h is 15 m/s." },
        { prompt: "Two cars 210 km apart drive towards each other at 40 km/h and 30 km/h. After how long do they meet?", answer: "3 hours" },
        { prompt: "Train A (100 m, 30 m/s) overtakes train B (150 m, 20 m/s) on a parallel track. How long does the overtaking take?", answer: "25 seconds", method: "250 m at 10 m/s." },
        { prompt: "Two people 24 km apart walk towards each other, one three times as fast as the other. How far from the slower one's start do they meet?", answer: "6 km" },
      ],
      pyqExampleId: "faae6c5d-4c7c-4094-be1d-4801b5e59ceb",
      traps: [
        {
          title: "Forgetting the train's own length",
          body:
            "A train has crossed a platform only when its last coach leaves it, so the distance is the train's length plus the platform's.",
        },
        {
          title: "Adding speeds when one catches up",
          body:
            "Two trains moving the same way close the gap at the difference of their speeds. Add the speeds only when they move towards each other.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrti-work",
      name: "Time and work",
      intuition:
        "Give the job a size and each worker does a fixed share of it a day. Add the shares of the people working together, and divide the job by the total.",
      definition:
        "- **One day's work** = 1 ÷ the days a worker takes alone. Working together, add the day's work.\n" +
        "- **A convenient job size:** take the LCM of the days as the whole job, so every day's work is a whole number.\n" +
        "- **Man-days:** work = men × days (× hours). When workers join part-way, subtract the work done and divide the rest by the new team.\n" +
        "- **\"A takes twice as long as B\"** means A does half of B's work in a day.",
      formula: {
        label: "Two workers together",
        latex: "\\frac{1}{T} = \\frac{1}{a} + \\frac{1}{b} \\qquad T = \\frac{ab}{a + b}",
        symbols: [
          { symbol: "a, b", meaning: "days each takes alone" },
          { symbol: "T", meaning: "days they take together" },
        ],
      },
      authoredExample: {
        prompt: "P can finish a job in 12 days and Q in 15 days. How long will they take working together?",
        steps: [
          "Take the job as 60 units, the LCM of 12 and 15. P does 5 units a day and Q does 4.",
          "Together they do 9 units a day, so they need \\(\\frac{60}{9} = 6\\frac{2}{3}\\) days.",
          "By the formula: \\(\\frac{12 \\times 15}{27} = \\frac{180}{27} = 6\\frac{2}{3}\\).",
        ],
        answer: "\\(6\\frac{2}{3}\\) days",
      },
      selfCheckExample: {
        prompt: "30 workers can finish a road in 20 days. After 8 days, 10 more workers join. How many more days are needed?",
        steps: [
          "Whole job \\(= 30 \\times 20 = 600\\) man-days. In 8 days, \\(30 \\times 8 = 240\\) are done.",
          "The remaining 360 man-days are shared by 40 workers: \\(360 \\div 40 = 9\\) days.",
        ],
        answer: "9 days",
      },
      practiceSet: [
        { prompt: "A does a job in 6 days and B in 3 days. How long do they take together?", answer: "2 days" },
        { prompt: "A and B together take 10 days and A alone takes 15 days. How long does B take alone?", answer: "30 days" },
        { prompt: "20 men finish a job in 12 days. How many days will 16 men take?", answer: "15 days" },
        { prompt: "A takes three times as long as B to do a job, and together they take 9 days. How long does B take alone?", answer: "12 days", method: "\\(\\frac{1}{x} + \\frac{1}{3x} = \\frac{1}{9}\\)." },
      ],
      pyqExampleId: "ca7da1b5-b554-4c1b-b948-bb3d51de8ff2",
      traps: [
        {
          title: "Adding or averaging the days",
          body:
            "Workers taking 6 days and 12 days together need 4 days, not 18 or 9. Add the day's work, never the days.",
        },
        {
          title: "Reading \"twice as long\" as \"twice as fast\"",
          body:
            "If A takes twice as long as B, A's day's work is half of B's, not double.",
        },
      ],
    },
  ],
};
