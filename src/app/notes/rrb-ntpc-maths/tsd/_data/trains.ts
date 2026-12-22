import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TD_TRAINS_NOTE: SubtopicNote = {
  subtopicName: "Trains and Relative Speed",
  title: "Trains and Relative Speed",
  oneLineDefinition:
    "When two things move, work with their relative speed (the sum when they move towards each other, the difference when one follows the other), and when a train passes something, add the lengths it has to clear.",
  whyItMatters:
    "Ten questions in the bank, nine EASY and one MODERATE. Seven are two trains crossing in opposite directions, two are an overtake on parallel tracks, and one is a car and a bus driving towards each other with different start times. Each is a relative speed times a time, so the km/h to m/s change from the first page decides most of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtdtr-closing",
      name: "Relative speed on a road",
      intuition:
        "Sit in one vehicle and watch the other. If it comes towards you, the gap shrinks by both speeds every hour; if it follows you, the gap shrinks only by the difference. That shrinking rate is the relative speed.",
      definition:
        "- **Towards each other** (or moving apart): relative speed \\(=\\) sum of the speeds.\n" +
        "- **Same direction** (a chase): relative speed \\(=\\) difference of the speeds.\n" +
        "- Time to meet or catch up \\(=\\) gap \\(\\div\\) relative speed.\n" +
        "- **One starts later:** move the early starter alone until the second one starts, then close the gap that is left at the relative speed. Or give each its own travel time and say that their two distances add up to the full distance.\n" +
        "- In the same time, the distances two movers cover are in the ratio of their speeds. So the meeting point splits the road in the ratio of the speeds when they start together.",
      formula: {
        label: "Relative speed",
        latex:
          "\\text{towards: } s_1 + s_2 \\qquad \\text{same way: } s_1 - s_2 \\qquad t = \\frac{\\text{gap}}{\\text{relative speed}}",
        symbols: [{ symbol: "\\(s_1, s_2\\)", meaning: "the two speeds" }],
      },
      authoredExample: {
        prompt: "Towns P and Q are 370 km apart. A truck leaves P at 8 AM and drives towards Q at 40 km/h. A car leaves Q at 9 AM and drives towards P at 70 km/h. At what time do they meet, and how far from P?",
        steps: [
          "By 9 AM the truck has gone 40 km alone, so the gap left is \\(370 - 40 = 330\\) km.",
          "From 9 AM they close the gap at \\(40 + 70 = 110\\) km/h, which takes \\(\\frac{330}{110} = 3\\) hours. They meet at 12 noon.",
          "The truck has driven 4 hours: \\(40 \\times 4 = 160\\) km from P.",
          "Check: the car has driven 3 hours, \\(70 \\times 3 = 210\\) km, and \\(160 + 210 = 370\\).",
        ],
        answer: "12 noon, 160 km from P",
      },
      selfCheckExample: {
        prompt: "A thief runs at 8 km/h. A policeman 150 m behind him starts chasing at 11 km/h. How long does the policeman take to catch him?",
        steps: [
          "Same direction: relative speed \\(= 11 - 8 = 3\\) km/h \\(= 3 \\times \\frac{5}{18} = \\frac{5}{6}\\) m/s.",
          "Time \\(= 150 \\div \\frac{5}{6} = 180\\) s, which is 3 minutes.",
        ],
        answer: "3 minutes",
      },
      practiceSet: [
        { prompt: "Two cyclists start together from one point and ride in opposite directions at 12 km/h and 15 km/h. How far apart are they after 2 hours?", answer: "54 km" },
        { prompt: "Two cars 210 km apart drive towards each other at 50 km/h and 55 km/h. After how long do they meet?", answer: "2 hours" },
        { prompt: "A scooter at 40 km/h chases a bus at 30 km/h that is 5 km ahead. How long does the scooter take to catch the bus?", answer: "30 minutes" },
        {
          prompt: "Two walkers start at the same time from points 18 km apart and walk towards each other at 4 km/h and 5 km/h. How far from the first walker's start do they meet?",
          answer: "8 km",
          method: "They meet after \\(\\frac{18}{9} = 2\\) hours; the first walker covers \\(4 \\times 2 = 8\\) km.",
        },
      ],
      pyqExampleId: "58c832e2-efc2-483a-a544-086f00b5dc4d",
      traps: [
        {
          title: "Giving the late starter the early starter's time",
          body:
            "When one vehicle leaves an hour later, it travels an hour less. Count each one's time from its own departure.",
        },
        {
          title: "Adding the speeds in a chase",
          body:
            "When one follows the other in the same direction, the gap closes only at the difference of their speeds. The sum is for moving towards each other.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtdtr-opposite",
      name: "Trains crossing in opposite directions",
      intuition:
        "Two trains pass each other completely from the moment their engines meet to the moment their last coaches part. In that time the two of them together cover both their lengths.",
      definition:
        "- What a train must cover to pass something: a pole, a signal or a standing man, **its own length**; a platform, bridge or tunnel, **its length plus that length**; another train, **both lengths**.\n" +
        "- In opposite directions the relative speed is the **sum** of the two speeds.\n" +
        "- Time to cross \\(= \\frac{L_1 + L_2}{s_1 + s_2}\\), with the speeds in m/s.\n" +
        "- The reverse question: the other train's length \\(=\\) relative speed \\(\\times\\) time \\(-\\) the known length.\n" +
        "- **Fast route:** add the two km/h speeds first and change units once. When the sum is a multiple of 18, the m/s value is a whole number.\n" +
        "- When the answer is \"rounded to 2 decimal places\", keep the exact fraction until the last step and round only then.",
      formula: {
        label: "Two trains in opposite directions",
        latex: "t = \\frac{L_1 + L_2}{s_1 + s_2} \\qquad L_2 = (s_1 + s_2) \\times t - L_1",
        symbols: [
          { symbol: "\\(L_1, L_2\\)", meaning: "the lengths of the two trains" },
          { symbol: "\\(s_1, s_2\\)", meaning: "their speeds, in m/s" },
        ],
      },
      authoredExample: {
        prompt: "Two trains, 260 m and 280 m long, run towards each other on parallel tracks at 75 km/h and 87 km/h. How long do they take to pass each other completely?",
        steps: [
          "Relative speed \\(= 75 + 87 = 162\\) km/h. Since \\(162 = 9 \\times 18\\), this is \\(9 \\times 5 = 45\\) m/s.",
          "Distance to clear \\(= 260 + 280 = 540\\) m.",
          "Time \\(= \\frac{540}{45} = 12\\) seconds.",
        ],
        answer: "12 seconds",
      },
      selfCheckExample: {
        prompt: "A train 300 m long runs at 54 km/h. How long does it take to cross a platform 150 m long?",
        steps: [
          "Speed \\(= 54 \\times \\frac{5}{18} = 15\\) m/s.",
          "It must cover its own length and the platform: \\(300 + 150 = 450\\) m.",
          "Time \\(= \\frac{450}{15} = 30\\) seconds.",
        ],
        answer: "30 seconds",
      },
      practiceSet: [
        { prompt: "A train 200 m long runs at 72 km/h. How long does it take to pass a signal pole?", answer: "10 seconds" },
        {
          prompt: "Two trains running in opposite directions at 35 km/h and 55 km/h cross each other in 16 seconds. What is their combined length?",
          answer: "400 m",
          method: "\\(90\\) km/h \\(= 25\\) m/s, and \\(25 \\times 16 = 400\\).",
        },
        {
          prompt: "Two trains in opposite directions at 50 km/h and 40 km/h cross each other in 20 seconds. One is 300 m long. How long is the other?",
          answer: "200 m",
        },
        {
          prompt: "A train 180 m long running at 36 km/h crosses a bridge in 30 seconds. How long is the bridge?",
          answer: "120 m",
          method: "\\(10 \\times 30 = 300\\) m covered, less the train's 180 m.",
        },
      ],
      pyqExampleId: "43dff04e-af59-42b6-8158-3c01c7545c55",
      traps: [
        {
          title: "Leaving out one length",
          body:
            "A train passing a platform or another train covers both lengths. Only a pole, a signal or a person standing still needs the train's own length alone.",
        },
        {
          title: "Rounding before you subtract",
          body:
            "When the distance comes out as a fraction such as \\(\\frac{3500}{9}\\), keep it as a fraction, subtract the known length, and round at the very end. Early rounding can land on the wrong option when the options differ in the second decimal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtdtr-same",
      name: "One train overtaking another",
      intuition:
        "When a fast train overtakes a slow one on the next track, only its extra speed helps it get past. To pass completely it must gain both lengths at that extra speed.",
      definition:
        "- In the same direction the relative speed is the **difference** of the speeds.\n" +
        "- Time to overtake completely \\(= \\frac{L_1 + L_2}{s_1 - s_2}\\).\n" +
        "- A train passing a person walking or cycling the same way: \\(\\frac{L}{s_1 - s_2}\\); a person coming towards it: \\(\\frac{L}{s_1 + s_2}\\). The person adds no length.\n" +
        "- **Fast route:** subtract the km/h speeds first. A difference of 18 km/h is 5 m/s and 36 km/h is 10 m/s.",
      formula: {
        label: "Overtaking in the same direction",
        latex: "t = \\frac{L_1 + L_2}{s_1 - s_2}",
      },
      authoredExample: {
        prompt: "A train 160 m long running at 81 km/h overtakes a train 90 m long running at 45 km/h on a parallel track in the same direction. How long does the overtaking take?",
        steps: [
          "Relative speed \\(= 81 - 45 = 36\\) km/h \\(= 10\\) m/s.",
          "Distance to gain \\(= 160 + 90 = 250\\) m.",
          "Time \\(= \\frac{250}{10} = 25\\) seconds.",
        ],
        answer: "25 seconds",
      },
      selfCheckExample: {
        prompt: "A train 120 m long runs at 60 km/h. A man walks beside the track at 6 km/h in the same direction. How long does the train take to pass him?",
        steps: [
          "Relative speed \\(= 60 - 6 = 54\\) km/h \\(= 15\\) m/s.",
          "Only the train's length counts: \\(\\frac{120}{15} = 8\\) seconds.",
        ],
        answer: "8 seconds",
      },
      practiceSet: [
        { prompt: "A train at 90 km/h overtakes a train at 72 km/h on a parallel track. What is its speed relative to the slower train, in m/s?", answer: "5 m/s" },
        {
          prompt: "Two trains, 200 m and 150 m long, run the same way at 64 km/h and 46 km/h. How long does the faster one take to pass the slower one?",
          answer: "70 seconds",
        },
        { prompt: "A train 100 m long at 50 km/h passes a cyclist riding the same way at 14 km/h. How long does it take?", answer: "10 seconds" },
        {
          prompt: "A train at 75 km/h passes a car going the same way at 57 km/h in 40 seconds. Treating the car as a point, how long is the train?",
          answer: "200 m",
        },
      ],
      pyqExampleId: "6c8b0c15-5714-4d94-a5f1-58c6525d951e",
      traps: [
        {
          title: "Adding the speeds for an overtake",
          body:
            "Trains on parallel tracks moving the same way pass each other at the difference of their speeds. Adding them gives a time far too short.",
        },
      ],
    },
  ],
};
