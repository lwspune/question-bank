import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_TD_AVERAGE_NOTE: SubtopicNote = {
  subtopicName: "Average Speed",
  title: "Average Speed",
  oneLineDefinition:
    "Average speed is the total distance divided by the total time, which is the one steady speed that would finish the whole trip in the same time.",
  whyItMatters:
    "Six questions in the bank, five EASY and one MODERATE, three from the 2024 shifts and three from the 2025 shifts. Three of the six print the plain mean of the speeds as a wrong option, because that is the slip SSC is testing. Work out the time of each part and the trap goes away.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsltdav-total",
      name: "Total distance over total time",
      intuition:
        "On a trip in parts you spend more hours on the slow part than on the fast part. So the slow speed counts for more, and the average sits nearer to it than the plain mean does. Adding up hours, not speeds, takes care of that.",
      definition:
        "- **Average speed** \\(= \\frac{\\text{total distance}}{\\text{total time}}\\). Find the time of each part first, \\(t = \\frac{d}{s}\\), then add.\n" +
        "- If the times are given instead, find each distance, \\(d = s \\times t\\), then add.\n" +
        "- A halt adds time but no distance. Put it in the total time.\n" +
        "- **Finding a missing speed**: total time \\(= \\frac{\\text{total distance}}{\\text{average}}\\). Take away the known times; the last part's speed is its distance over the time left.\n" +
        "- Parts given as percents of the trip: work out each part's km from the total first.\n" +
        "- **Quick check**: the answer must lie between the slowest and fastest speeds, and nearer the speed held for longer.",
      formula: {
        label: "Average speed",
        latex: "\\text{average speed} = \\frac{d_1 + d_2 + \\dots}{t_1 + t_2 + \\dots} = \\frac{d_1 + d_2 + \\dots}{\\frac{d_1}{s_1} + \\frac{d_2}{s_2} + \\dots}",
        symbols: [
          { symbol: "\\(d_1, d_2\\)", meaning: "the distances of the parts" },
          { symbol: "\\(s_1, s_2\\)", meaning: "the speeds on those parts" },
          { symbol: "\\(t_1, t_2\\)", meaning: "the times of those parts" },
        ],
      },
      authoredExample: {
        prompt: "A van goes 100 km at 50 km/h and then 120 km at 40 km/h. Find its average speed for the whole trip.",
        steps: [
          "Times: \\(\\frac{100}{50} = 2\\) hours and \\(\\frac{120}{40} = 3\\) hours, so 5 hours in all.",
          "Total distance \\(= 220\\) km.",
          "Average speed \\(= \\frac{220}{5} = 44\\) km/h. It is nearer 40 because 3 of the 5 hours were at 40.",
        ],
        answer: "44 km/h",
      },
      selfCheckExample: {
        prompt: "A man drives for 2 hours at 60 km/h and then for 3 hours at 45 km/h. Find his average speed.",
        steps: [
          "Distances: \\(120\\) km and \\(135\\) km, so 255 km in 5 hours.",
          "Average speed \\(= \\frac{255}{5} = 51\\) km/h.",
        ],
        answer: "51 km/h",
      },
      practiceSet: [
        { prompt: "A cyclist rides 24 km at 12 km/h and then 36 km at 18 km/h. Find the average speed.", answer: "15 km/h (60 km in 4 hours)" },
        { prompt: "A train runs 210 km at 70 km/h and then 150 km at 75 km/h. Find the average speed.", answer: "72 km/h (360 km in 5 hours)" },
        {
          prompt: "A 300 km trip has an average speed of 50 km/h. The first 180 km took 4 hours. At what speed was the rest covered?",
          answer: "60 km/h (120 km in the 2 hours left)",
        },
        {
          prompt: "60% of a 200 km trip is by train at 60 km/h and the rest by car at 40 km/h. Find the average speed.",
          answer: "50 km/h (2 hours plus 2 hours for 200 km)",
        },
      ],
      pyqExampleId: "25281762-b1c6-4c48-9f5c-5637eeb0ba48",
      traps: [
        {
          title: "Taking the plain mean of the speeds",
          body:
            "100 km at 50 km/h and 120 km at 40 km/h is not an average of 45 km/h. The total is 220 km in 5 hours, which is 44 km/h. A plain mean is right only when equal times are spent at each speed.",
        },
        {
          title: "Forgetting the time spent standing still",
          body:
            "A 30 minute stop covers no distance but still uses up time. The average speed of the whole journey divides by every hour from start to finish, the stop included.",
        },
        {
          title: "Dividing the average by the number of parts",
          body:
            "To find a missing speed, do not treat the average as a mean of the part speeds. Find the total time from the average, take away the known times, and divide the last distance by what is left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltdav-equal",
      name: "Equal distances at two speeds: the 2ab over a plus b rule",
      intuition:
        "Go to a place and come back on the same road. Both halves are the same length, but the slow half takes longer, so the average falls below the plain mean of the two speeds. When the distances are equal the distance itself cancels, leaving a rule in the speeds alone.",
      definition:
        "- Equal distances at speeds \\(a\\) and \\(b\\): average speed \\(= \\frac{2ab}{a + b}\\). The length of the road does not matter.\n" +
        "- Three equal parts at \\(a\\), \\(b\\), \\(c\\): average \\(= \\frac{3abc}{ab + bc + ca}\\).\n" +
        "- The answer is always below \\(\\frac{a + b}{2}\\) when the two speeds differ.\n" +
        "- **Check route**: pick a distance both speeds divide (their LCM) and do total over total. At 30 and 45 km/h, take 90 km each way.\n" +
        "- **Limit**: the rule needs equal distances. Equal times at each speed give the plain mean \\(\\frac{a + b}{2}\\) instead.",
      formula: {
        label: "Average speed over equal distances",
        latex: "\\bar{v} = \\frac{2ab}{a + b} \\qquad \\bar{v} = \\frac{3abc}{ab + bc + ca}",
        symbols: [
          { symbol: "\\(a, b, c\\)", meaning: "the speeds on the equal parts" },
          { symbol: "\\(\\bar{v}\\)", meaning: "the average speed" },
        ],
      },
      authoredExample: {
        prompt: "A woman drives to her office at 30 km/h and comes back along the same road at 45 km/h. Find her average speed.",
        steps: [
          "The distances are equal, so average \\(= \\frac{2 \\times 30 \\times 45}{30 + 45} = \\frac{2700}{75} = 36\\) km/h.",
          "Check: take 90 km each way. Times are 3 hours and 2 hours, so 180 km in 5 hours, which is 36 km/h.",
        ],
        answer: "36 km/h",
      },
      selfCheckExample: {
        prompt: "A boy runs one lap of a field at 6 m/s and a second lap at 10 m/s. Find his average speed.",
        steps: [
          "Two equal laps: \\(\\frac{2 \\times 6 \\times 10}{6 + 10} = \\frac{120}{16}\\).",
          "That is 7.5 m/s.",
        ],
        answer: "7.5 m/s",
      },
      practiceSet: [
        { prompt: "A car goes from P to Q at 40 km/h and comes back at 60 km/h. Find the average speed for the round trip.", answer: "48 km/h (\\(\\frac{4800}{100}\\))" },
        {
          prompt: "A bus covers three equal parts of a road at 20 km/h, 30 km/h and 60 km/h. Find the average speed.",
          answer: "30 km/h (60 km each: 3 + 2 + 1 = 6 hours for 180 km)",
        },
        { prompt: "A man walks for 1 hour at 4 km/h and then for 1 hour at 6 km/h. Find his average speed.", answer: "5 km/h (equal times, so the plain mean)" },
        { prompt: "A cyclist goes up a hill at 8 km/h and comes down the same road at 24 km/h. Find the average speed.", answer: "12 km/h (\\(\\frac{384}{32}\\))" },
      ],
      pyqExampleId: "d54a9b7d-afd5-42ff-a6d9-c4f25b200625",
      traps: [
        {
          title: "Marking the plain mean for a round trip",
          body:
            "Going at 30 km/h and returning at 45 km/h averages 36 km/h, not 37.5 km/h. The plain mean ignores the extra time spent on the slow leg, and SSC puts it among the options.",
        },
        {
          title: "Using the equal distance rule when the times are equal",
          body:
            "If someone rides 1 hour at each of two speeds, the average is the plain mean of the speeds. The rule \\(\\frac{2ab}{a + b}\\) is only for equal distances, so read which one the question fixes.",
        },
      ],
    },
  ],
};
