import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_TD_AVERAGE_NOTE: SubtopicNote = {
  subtopicName: "Average Speed",
  title: "Average Speed",
  oneLineDefinition:
    "Average speed is the whole distance divided by the whole time, stops included, and it is almost never the plain mean of the speeds.",
  whyItMatters:
    "Eighteen questions in the bank, 12 EASY and 6 MODERATE. Eleven give two or three legs and want total distance over total time, four have equal distances or equal times (where a shortcut works), and three give the legs only as fractions of the trip. The wrong options are nearly always the plain mean of the speeds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrutdav-total",
      name: "Whole distance over whole time",
      intuition:
        "Average speed asks one thing: if you had driven at one steady speed, which speed would have finished the same distance in the same total time? So you need only two numbers, the total distance and the total time.",
      definition:
        "- **Method:** find the time of every leg (distance ÷ speed), add the times, add the distances, then divide.\n" +
        "- **When the legs are given as times** (2 hours at one speed, 3 hours at another), find each leg's distance instead (speed × time) and add.\n" +
        "- **Stops count.** A rest or a shopping break adds to the time and adds nothing to the distance, when the question asks about the whole trip.\n" +
        "- **Fast route for given times:** the average is the time-weighted mean, \\(\\frac{t_1 s_1 + t_2 s_2}{t_1 + t_2}\\). It is safe only when the times are given; when the distances are given, work out the times first.\n" +
        "- **Sense check:** the average always lies between the slowest and the fastest speed, and it leans towards the speed held for longer.",
      formula: {
        label: "Average speed",
        latex: "\\text{average speed} = \\frac{d_1 + d_2 + d_3}{t_1 + t_2 + t_3}",
      },
      authoredExample: {
        prompt: "A truck goes 90 km at 30 km/h, then 160 km at 40 km/h, then 50 km at 25 km/h. Find its average speed for the whole journey.",
        steps: [
          "Times: \\(\\frac{90}{30} = 3\\) h, \\(\\frac{160}{40} = 4\\) h, \\(\\frac{50}{25} = 2\\) h, so 9 hours in all.",
          "Distance: \\(90 + 160 + 50 = 300\\) km.",
          "Average speed \\(= \\frac{300}{9} = 33\\frac{1}{3}\\) km/h.",
          "Check: the plain mean of 30, 40 and 25 is \\(31\\frac{2}{3}\\), a different number, because the truck spent longest at 40 km/h.",
        ],
        answer: "\\(33\\frac{1}{3}\\) km/h",
      },
      selfCheckExample: {
        prompt: "A man drives for 2 hours at 50 km/h, rests for 30 minutes, then drives for 1.5 hours at 60 km/h. What is his average speed for the whole trip, the rest included?",
        steps: [
          "Distance: \\(100 + 90 = 190\\) km.",
          "Time: \\(2 + 0.5 + 1.5 = 4\\) hours.",
          "Average speed \\(= \\frac{190}{4} = 47.5\\) km/h.",
        ],
        answer: "47.5 km/h",
      },
      practiceSet: [
        { prompt: "A bus runs for 4 hours at 45 km/h and then for 2 hours at 60 km/h. Find its average speed.", answer: "50 km/h (300 km in 6 hours)" },
        { prompt: "A cyclist rides 24 km at 12 km/h and then 36 km at 18 km/h. Find the average speed.", answer: "15 km/h (60 km in 4 hours)" },
        {
          prompt: "A walker covers 10 km in 2 hours, rests for 1 hour, then covers 8 km in 2 hours. What is the average speed for the whole outing?",
          answer: "3.6 km/h (18 km in 5 hours)",
        },
        { prompt: "A car travels 120 km at 40 km/h and then 210 km at 70 km/h. Find its average speed.", answer: "55 km/h (330 km in 6 hours)" },
      ],
      pyqExampleId: "7e079c8d-8344-48e4-bac5-98bfd2ee30d0",
      traps: [
        {
          title: "Taking the plain mean of the speeds",
          body:
            "With different distances at different speeds, the plain mean is wrong. 150 km at 50 km/h and 40 km at 80 km/h take 3 hours and half an hour, so the average is 190 ÷ 3.5, about 54.29 km/h, not the plain mean of 65 km/h. Add the times; never add the speeds.",
        },
        {
          title: "Leaving a stop out of the time",
          body:
            "If a rider waits an hour at the market, that hour belongs to the total time of the whole trip. Leaving it out makes the average too high, and that higher value is usually printed as an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutdav-equal",
      name: "Equal distances and equal times",
      intuition:
        "When the two legs are the same length, you spend longer on the slow leg, so the average is pulled towards the slower speed and sits below the plain mean. When the two legs last the same time, both speeds count equally, and the plain mean is exact.",
      definition:
        "- **Equal distances at two speeds** (a round trip, or half the way each): average \\(= \\frac{2xy}{x + y}\\).\n" +
        "- **Three equal distances:** average \\(= \\frac{3}{\\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z}}\\).\n" +
        "- **Equal times at each speed:** average \\(= \\) the plain mean, \\(\\frac{x + y}{2}\\) or \\(\\frac{x + y + z}{3}\\).\n" +
        "- **Fast route:** the formula skips the distance altogether, so a round trip with speeds alone is one line. It is safe only when the distances (or the times) really are equal; check the stem says the same route, halves, or equal segments.",
      formula: {
        label: "Average speed for equal parts",
        latex:
          "\\text{equal distances: } \\frac{2xy}{x + y} \\qquad \\text{equal times: } \\frac{x + y}{2}",
      },
      authoredExample: {
        prompt: "A man drives to a town at 36 km/h and returns along the same road at 45 km/h. Find his average speed for the round trip.",
        steps: [
          "Same road both ways, so the distances are equal.",
          "Average \\(= \\frac{2 \\times 36 \\times 45}{36 + 45} = \\frac{3240}{81} = 40\\) km/h.",
          "Check with a 180 km road: 5 hours out, 4 hours back, and \\(\\frac{360}{9} = 40\\).",
        ],
        answer: "40 km/h",
      },
      selfCheckExample: {
        prompt: "A car runs for 2 hours each at 40 km/h, 55 km/h and 70 km/h. Find its average speed.",
        steps: ["The times are equal, so the plain mean is exact.", "\\(\\frac{40 + 55 + 70}{3} = 55\\) km/h."],
        answer: "55 km/h",
      },
      practiceSet: [
        { prompt: "Half of a journey is covered at 20 km/h and the other half at 30 km/h. Find the average speed.", answer: "24 km/h" },
        { prompt: "A cyclist goes up a hill road at 12 km/h and comes down the same road at 24 km/h. Find the average speed.", answer: "16 km/h" },
        {
          prompt: "A route has three equal stretches, covered at 30 km/h, 45 km/h and 90 km/h. Find the average speed.",
          answer: "45 km/h",
        },
        { prompt: "A bus runs for 1 hour at 48 km/h and for another hour at 64 km/h. Find the average speed.", answer: "56 km/h" },
      ],
      pyqExampleId: "a7f26c51-fe8a-4e67-abca-ddfb31514d2c",
      traps: [
        {
          title: "Using the harmonic formula when the times are equal",
          body:
            "\\(\\frac{2xy}{x + y}\\) is only for equal distances. If a car runs 1 hour at 40 km/h and 1 hour at 60 km/h, the average is 50 km/h, not 48 km/h.",
        },
        {
          title: "Picking the plain mean for a round trip",
          body:
            "For equal distances the average is always below the plain mean. A round trip at 30 km/h and 60 km/h averages 40 km/h; the option 45 km/h is the trap.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutdav-parts",
      name: "Legs given as fractions: pick a handy total",
      intuition:
        "When a question says one-third of the way at one speed and the rest at another, no distance is given because the answer does not depend on it. Choose a total that every fraction and every speed divides into, and the arithmetic becomes whole numbers.",
      definition:
        "- **Fractions of the distance:** choose a total distance (the LCM of the denominators and the speeds works well), find each part, then each part's time.\n" +
        "- **Fractions of the time:** choose a total time instead, and find each part's distance.\n" +
        "- **A round trip with each way in parts:** do the outward and return trips separately on the same chosen distance, then divide twice the distance by the two times added.\n" +
        "- **Fast route for fractions of time:** the average is the fraction-weighted mean of the speeds. One-third of the time at 30 and two-thirds at 60 gives \\(\\frac{1}{3} \\times 30 + \\frac{2}{3} \\times 60 = 50\\). This does not work for fractions of the distance.",
      formula: {
        label: "Fractions of the time",
        latex: "\\text{average} = f_1 s_1 + f_2 s_2 \\quad (f_1 + f_2 = 1, \\text{ fractions of the time})",
      },
      authoredExample: {
        prompt: "A rider covers one-fourth of a road at 10 km/h and the rest at 20 km/h. Find the average speed.",
        steps: [
          "Pick a 40 km road: 10 km at 10 km/h and 30 km at 20 km/h.",
          "Times: \\(\\frac{10}{10} = 1\\) h and \\(\\frac{30}{20} = 1.5\\) h, so 2.5 h in all.",
          "Average \\(= \\frac{40}{2.5} = 16\\) km/h.",
        ],
        answer: "16 km/h",
      },
      selfCheckExample: {
        prompt: "A car runs for one-third of its total time at 36 km/h and for the rest of the time at 54 km/h. Find its average speed.",
        steps: [
          "Fractions of the time, so weight the speeds by them.",
          "\\(\\frac{1}{3} \\times 36 + \\frac{2}{3} \\times 54 = 12 + 36 = 48\\) km/h.",
        ],
        answer: "48 km/h",
      },
      practiceSet: [
        {
          prompt: "Two-thirds of a distance is covered at 40 km/h and the rest at 20 km/h. Find the average speed.",
          answer: "30 km/h (on 120 km: 2 hours plus 2 hours)",
        },
        { prompt: "A bus runs half of its total time at 30 km/h and the other half at 50 km/h. Find its average speed.", answer: "40 km/h" },
        {
          prompt: "A cyclist rides one-fifth of a route at 8 km/h and the rest at 16 km/h. Find the average speed.",
          answer: "\\(13\\frac{1}{3}\\) km/h (on 80 km: 2 hours plus 4 hours)",
        },
        {
          prompt: "A man averages 30 km/h going to a town and 45 km/h coming back by the same road. Find his average speed for the round trip.",
          answer: "36 km/h",
        },
      ],
      pyqExampleId: "8e1ef275-b8df-486f-8364-4f3b74a430e2",
      traps: [
        {
          title: "Weighting by fractions of the distance",
          body:
            "One-fourth of the way at 10 km/h and three-fourths at 20 km/h does not average \\(\\frac{1}{4} \\times 10 + \\frac{3}{4} \\times 20 = 17.5\\). Fractions of the distance must be turned into times first; the true average is 16 km/h.",
        },
        {
          title: "Picking a total that breaks the arithmetic",
          body:
            "Any total gives the same average, but a total that the fractions and speeds do not divide into leaves you with long decimals. Take the LCM: for one-quarter at 15 km/h and the rest at 25 km/h, a 300 km road makes both times whole numbers (5 hours and 9 hours).",
        },
      ],
    },
  ],
};
