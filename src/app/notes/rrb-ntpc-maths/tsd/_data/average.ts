import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TD_AVERAGE_NOTE: SubtopicNote = {
  subtopicName: "Speed, Time and Average Speed",
  title: "Speed, Time and Average Speed",
  oneLineDefinition:
    "Distance is speed times time, and the average speed of a whole journey is the total distance divided by the total time, not the plain mean of the speeds.",
  whyItMatters:
    "Sixteen questions in the bank, eight EASY and eight MODERATE. Eleven give a journey in parts and ask for its average speed, three use the equal-distance or equal-time shortcut, and two ask how late a slower walker will be. The unit change taught first is used on every later page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtdav-units",
      name: "Distance, speed, time and the unit change",
      intuition:
        "Speed tells you how much distance you cover in one unit of time. Know any two of distance, speed and time and the third follows in one step, as long as all three use matching units.",
      definition:
        "- **Distance \\(=\\) speed \\(\\times\\) time**, so speed \\(=\\) distance \\(\\div\\) time and time \\(=\\) distance \\(\\div\\) speed.\n" +
        "- The units must match: kilometres with hours, metres with seconds (or metres with minutes).\n" +
        "- **km/h to m/s:** multiply by \\(\\frac{5}{18}\\), because 1 km is 1000 m and 1 hour is 3600 s. **m/s to km/h:** multiply by \\(\\frac{18}{5}\\).\n" +
        "- Pairs worth knowing by heart: 18 km/h \\(=\\) 5 m/s, 36 \\(=\\) 10, 54 \\(=\\) 15, 72 \\(=\\) 20, 90 \\(=\\) 25, 108 \\(=\\) 30, 144 \\(=\\) 40. Any multiple of 18 km/h gives a whole number of m/s.\n" +
        "- Minutes to hours: divide by 60. So 12 minutes \\(= 0.2\\) h, 20 minutes \\(= \\frac{1}{3}\\) h and 3 hours 12 minutes \\(= 3.2\\) h.",
      formula: {
        label: "Distance, speed and time",
        latex:
          "d = s \\times t \\qquad 1\\ \\text{km/h} = \\frac{5}{18}\\ \\text{m/s} \\qquad 1\\ \\text{m/s} = \\frac{18}{5}\\ \\text{km/h}",
        symbols: [
          { symbol: "d", meaning: "distance" },
          { symbol: "s", meaning: "speed" },
          { symbol: "t", meaning: "time" },
        ],
      },
      authoredExample: {
        prompt: "A cyclist rides at 27 km/h for 40 seconds. How many metres does he cover?",
        steps: [
          "The time is in seconds, so change the speed to m/s: \\(27 \\times \\frac{5}{18} = 7.5\\) m/s.",
          "Distance \\(= 7.5 \\times 40 = 300\\) m.",
          "Fast route: 27 km/h is \\(1.5 \\times 18\\) km/h, so it is \\(1.5 \\times 5 = 7.5\\) m/s without any division.",
        ],
        answer: "300 m",
      },
      selfCheckExample: {
        prompt: "A scooter covers 750 m in 50 seconds. What is its speed in km/h?",
        steps: [
          "Speed \\(= \\frac{750}{50} = 15\\) m/s.",
          "In km/h: \\(15 \\times \\frac{18}{5} = 54\\) km/h.",
        ],
        answer: "54 km/h",
      },
      practiceSet: [
        { prompt: "Convert 126 km/h into m/s.", answer: "35 m/s" },
        { prompt: "Convert 12 m/s into km/h.", answer: "43.2 km/h" },
        {
          prompt: "A bus runs at 45 km/h for 1 hour 20 minutes. How far does it go?",
          answer: "60 km",
          method: "1 hour 20 minutes \\(= \\frac{4}{3}\\) h, and \\(45 \\times \\frac{4}{3} = 60\\).",
        },
        { prompt: "How many seconds does a runner at 6 m/s take to cover 1.5 km?", answer: "250 seconds" },
      ],
      traps: [
        {
          title: "Multiplying km/h by seconds",
          body:
            "A speed in km/h times a time in seconds gives a meaningless number. Change the speed to m/s (or the time to hours) before you multiply.",
        },
        {
          title: "Using the conversion factor the wrong way round",
          body:
            "Going from km/h to m/s makes the number smaller (multiply by \\(\\frac{5}{18}\\)). If your m/s figure is bigger than the km/h figure, you used \\(\\frac{18}{5}\\) by mistake.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtdav-slower",
      name: "A slower or faster speed on the same route",
      intuition:
        "On a fixed route, going slower stretches the time in the same proportion. Walk at half your speed and the trip takes twice as long, so speed and time are inverse partners.",
      definition:
        "- On the same distance, **time is inversely proportional to speed**.\n" +
        "- If the new speed is \\(\\frac{a}{b}\\) of the usual speed, the new time is \\(\\frac{b}{a}\\) of the usual time \\(T\\).\n" +
        "- The minutes late (or early) are the difference between the new time and \\(T\\), not the new time itself.\n" +
        "- **Fast route with parts:** at \\(\\frac{a}{b}\\) of the speed, call the usual time \\(a\\) parts and the new time \\(b\\) parts. The gap is \\(b - a\\) parts. At \\(\\frac{2}{5}\\) of the speed: usual 2 parts, new 5 parts, late by 3 parts.\n" +
        "- The rule needs the whole route at the new speed. If only part of it is slower, apply it to that part alone.",
      formula: {
        label: "New speed a over b of the usual speed",
        latex: "\\text{new time} = \\frac{b}{a} \\times T \\qquad \\text{time lost} = \\frac{b - a}{a} \\times T",
        symbols: [
          { symbol: "T", meaning: "the usual time" },
          { symbol: "\\(\\frac{a}{b}\\)", meaning: "the new speed as a fraction of the usual speed" },
        ],
      },
      authoredExample: {
        prompt: "Walking at \\(\\frac{5}{8}\\) of her usual speed, Rina reaches the station 24 minutes late. What is her usual time for the walk?",
        steps: [
          "At \\(\\frac{5}{8}\\) of the speed the walk takes \\(\\frac{8}{5}\\) of the usual time.",
          "Parts: the usual time is 5 parts and the new time is 8 parts, so the delay is 3 parts.",
          "3 parts \\(= 24\\) minutes, so 1 part \\(= 8\\) minutes and the usual time is \\(5 \\times 8 = 40\\) minutes.",
          "Check: \\(\\frac{8}{5} \\times 40 = 64\\) minutes, which is 24 minutes more than 40.",
        ],
        answer: "40 minutes",
      },
      selfCheckExample: {
        prompt: "A train running at \\(\\frac{6}{5}\\) of its usual speed arrives 10 minutes early. What is its usual time for the journey?",
        steps: [
          "The new time is \\(\\frac{5}{6}\\) of the usual time: usual 6 parts, new 5 parts.",
          "It saves 1 part, and 1 part \\(= 10\\) minutes.",
          "Usual time \\(= 6 \\times 10 = 60\\) minutes.",
        ],
        answer: "60 minutes",
      },
      practiceSet: [
        {
          prompt: "At \\(\\frac{2}{3}\\) of his usual speed a man takes 30 minutes more than usual. What is his usual time?",
          answer: "60 minutes",
          method: "Usual 2 parts, new 3 parts; 1 part \\(= 30\\) minutes.",
        },
        { prompt: "A cyclist usually takes 45 minutes for a ride. How long does the ride take at \\(\\frac{3}{4}\\) of her usual speed?", answer: "60 minutes" },
        { prompt: "A bus normally takes 3 hours for a trip. How long does the trip take if the bus goes 1.5 times as fast?", answer: "2 hours" },
        { prompt: "Walking at \\(\\frac{4}{5}\\) of his usual speed, a boy is 6 minutes late. What is his usual time?", answer: "24 minutes" },
      ],
      pyqExampleId: "31d378b6-22de-44e8-a2b1-f6b382f0aea2",
      traps: [
        {
          title: "Using the speed fraction for the time",
          body:
            "At \\(\\frac{3}{5}\\) of the usual speed the time becomes \\(\\frac{5}{3}\\) of the usual time, not \\(\\frac{3}{5}\\) of it. Slower always means more time.",
        },
        {
          title: "Reading the delay as the new time",
          body:
            "\"20 minutes late\" is the extra time over the usual time. Set the difference of the two times equal to 20, not the new time.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtdav-parts",
      name: "Average speed of a journey in parts",
      intuition:
        "The average speed is the one steady speed that would cover the same total distance in the same total time. So it comes from the two totals, and the speeds of the stages only help you find those totals.",
      definition:
        "- **Average speed \\(=\\) total distance \\(\\div\\) total time.**\n" +
        "- Distances and speeds given: find each stage's time (distance \\(\\div\\) speed), then add the times.\n" +
        "- Times and speeds given: find each stage's distance (speed \\(\\times\\) time), then add the distances. The answer is the time-weighted mean of the speeds.\n" +
        "- Stages given as fractions or a ratio of the whole: choose a total distance that every fraction divides neatly. The answer does not depend on the total you choose.\n" +
        "- \"The remaining distance\" is a stage too: work out its length before you add the times.\n" +
        "- A speed that follows a pattern hour by hour: the total distance is the sum of the pattern. Use \\(1 + 2 + \\dots + n = \\frac{n(n+1)}{2}\\) and \\(1^3 + 2^3 + \\dots + n^3 = \\left(\\frac{n(n+1)}{2}\\right)^2\\).\n" +
        "- **Speed check on the options:** the average lies between the slowest and the fastest speed, nearer the speed held for longer. RRB usually builds the numbers so each stage's time is whole, so a messy stage time is a sign of a slip.",
      formula: {
        label: "Average speed",
        latex:
          "\\bar{s} = \\frac{d_1 + d_2 + \\dots}{t_1 + t_2 + \\dots} = \\frac{s_1 t_1 + s_2 t_2 + \\dots}{t_1 + t_2 + \\dots} \\qquad 1^3 + 2^3 + \\dots + n^3 = \\left(\\frac{n(n+1)}{2}\\right)^2",
        symbols: [
          { symbol: "\\(\\bar{s}\\)", meaning: "the average speed of the whole journey" },
          { symbol: "\\(d_1, t_1, s_1\\)", meaning: "the distance, time and speed of the first stage" },
        ],
      },
      authoredExample: {
        prompt: "A van goes 150 km at 50 km/h, then 140 km at 35 km/h, then 90 km at 45 km/h. What is its average speed for the whole trip?",
        steps: [
          "Stage times: \\(\\frac{150}{50} = 3\\) h, \\(\\frac{140}{35} = 4\\) h and \\(\\frac{90}{45} = 2\\) h, a total of 9 h.",
          "Total distance \\(= 150 + 140 + 90 = 380\\) km.",
          "Average speed \\(= \\frac{380}{9} = 42\\frac{2}{9}\\) km/h.",
          "Check: the answer lies between 35 and 50, and nearer 35, the speed held longest. A plain mean of the three speeds (about 43.3) would be wrong.",
        ],
        answer: "\\(42\\frac{2}{9}\\) km/h",
      },
      selfCheckExample: {
        prompt: "A man drives at 60 km/h for 2 hours and then at 45 km/h for 3 hours. What is his average speed?",
        steps: [
          "Distances: \\(60 \\times 2 = 120\\) km and \\(45 \\times 3 = 135\\) km, a total of 255 km.",
          "Total time \\(= 5\\) h, so the average speed is \\(\\frac{255}{5} = 51\\) km/h.",
        ],
        answer: "51 km/h",
      },
      practiceSet: [
        {
          prompt: "A girl walks 3 km at 6 km/h and then 4 km at 8 km/h. What is her average speed?",
          answer: "7 km/h",
          method: "Times 0.5 h and 0.5 h; \\(\\frac{7}{1} = 7\\).",
        },
        {
          prompt: "A car covers one-quarter of a trip at 30 km/h and the rest at 45 km/h. What is its average speed?",
          answer: "40 km/h",
          method: "Take 180 km: 45 km takes 1.5 h and 135 km takes 3 h, so \\(\\frac{180}{4.5} = 40\\).",
        },
        {
          prompt: "A cyclist rides for 25 minutes at 12 km/h and then for 35 minutes at 18 km/h. What is the average speed in km/h?",
          answer: "15.5 km/h",
          method: "Distances 5 km and 10.5 km in 1 hour.",
        },
        {
          prompt: "A toy car's speed in the \\(i\\)th second is \\(2i\\) m/s, for \\(i = 1\\) to 5. What is its average speed over the 5 seconds?",
          answer: "6 m/s",
          method: "Distance \\(= 2(1 + 2 + 3 + 4 + 5) = 30\\) m, and \\(\\frac{30}{5} = 6\\).",
        },
      ],
      pyqExampleId: "1d97130c-8eb9-47a0-b42a-19fee8358e99",
      traps: [
        {
          title: "Taking the plain mean of the speeds",
          body:
            "A car that goes 120 km at 40 km/h and then 60 km at 60 km/h averages \\(\\frac{180}{3 + 1} = 45\\) km/h, not 50. Unless the times are equal, the speeds do not count equally.",
        },
        {
          title: "Dropping the remaining stage",
          body:
            "When a trip is described as a first half, a fixed stretch and \"the remaining distance\", that last stretch has its own time. Leave it out and the total time, and so the answer, is wrong.",
        },
        {
          title: "Adding minutes to hours",
          body:
            "Before you add stage times, put them all in one unit. 40 minutes added to 2 hours is 2 hours 40 minutes, not 42 hours or 2.4 hours.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtdav-equal",
      name: "Equal distances and equal times",
      intuition:
        "Over two equal distances you spend longer at the slower speed, so the average leans towards the slower speed. When the times are equal instead, each speed counts exactly once and the plain mean is right.",
      definition:
        "- **Equal distances** at \\(u\\) and \\(v\\) (there and back on one road, or two halves of a trip): average speed \\(= \\frac{2uv}{u + v}\\). It is always less than \\(\\frac{u + v}{2}\\).\n" +
        "- Three equal distances at \\(u\\), \\(v\\) and \\(w\\): \\(\\frac{3uvw}{uv + vw + wu}\\).\n" +
        "- **Equal times** at any number of speeds: the average speed is the plain mean of the speeds.\n" +
        "- Reverse questions give the average and one speed: set \\(\\frac{2uv}{u + v}\\) equal to the average and solve, or put each option into the formula, which is often quicker.\n" +
        "- Each shortcut has one condition. \\(\\frac{2uv}{u+v}\\) needs equal distances; the plain mean needs equal times. Otherwise go back to total over total.",
      formula: {
        label: "Equal distances or equal times",
        latex:
          "\\text{equal distances: } \\frac{2uv}{u + v} \\qquad \\frac{3uvw}{uv + vw + wu} \\qquad \\text{equal times: } \\frac{u + v + w}{3}",
        symbols: [{ symbol: "u, v, w", meaning: "the speeds on the equal parts" }],
      },
      authoredExample: {
        prompt: "A courier rides to a depot at 30 km/h and returns along the same road at 20 km/h. What is his average speed for the round trip?",
        steps: [
          "Equal distances, so average \\(= \\frac{2 \\times 30 \\times 20}{30 + 20} = \\frac{1200}{50} = 24\\) km/h.",
          "Check with a made-up distance of 60 km each way: 2 h out and 3 h back, so \\(\\frac{120}{5} = 24\\) km/h.",
        ],
        answer: "24 km/h",
      },
      selfCheckExample: {
        prompt: "A bus spends equal time travelling at 40 km/h, 50 km/h and 66 km/h. What is its average speed?",
        steps: [
          "Equal times, so the average is the plain mean: \\(\\frac{40 + 50 + 66}{3} = \\frac{156}{3} = 52\\) km/h.",
        ],
        answer: "52 km/h",
      },
      practiceSet: [
        { prompt: "A man walks to the market at 4 km/h and back home along the same road at 6 km/h. What is his average speed?", answer: "4.8 km/h" },
        {
          prompt: "A boat sails three equal legs at 10 km/h, 15 km/h and 30 km/h. What is its average speed?",
          answer: "15 km/h",
          method: "\\(\\frac{3 \\times 4500}{150 + 450 + 300} = \\frac{13500}{900} = 15\\).",
        },
        {
          prompt: "A car goes out at 60 km/h and back along the same road, averaging 48 km/h for the round trip. At what speed did it return?",
          answer: "40 km/h",
          method: "\\(\\frac{120v}{60 + v} = 48\\) gives \\(72v = 2880\\).",
        },
        { prompt: "A runner spends 10 minutes at 9 km/h and 10 minutes at 12 km/h. What is his average speed?", answer: "10.5 km/h" },
      ],
      pyqExampleId: "1efb2f23-62dc-4630-b2e0-4236f8b99b30",
      traps: [
        {
          title: "Using the plain mean for a there-and-back trip",
          body:
            "Out at 30 km/h and back at 20 km/h averages 24 km/h, not 25. Equal distances mean unequal times, so use \\(\\frac{2uv}{u+v}\\).",
        },
        {
          title: "Using the equal-distance formula on unequal distances",
          body:
            "\\(\\frac{2uv}{u+v}\\) holds only when the two parts are the same length. For 100 km at one speed and 50 km at another, add the times instead.",
        },
      ],
    },
  ],
};
