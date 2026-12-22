import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_TD_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Speed, Time and Distance Basics",
  title: "Speed, Time and Distance Basics",
  oneLineDefinition:
    "Distance is speed multiplied by time, so any one of the three follows from the other two once all three are in matching units.",
  whyItMatters:
    "Fourteen questions in the bank, every one EASY. Seven are one use of the formula (a time, a speed or a two-leg journey), four turn on changing km/h to m/s or minutes to hours, and three compare two movers by a ratio. These are the marks to bank in the first minute.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrutdba-formula",
      name: "Distance is speed times time",
      intuition:
        "A speed of 50 km/h means 50 km in every hour. In 3 hours that is 3 lots of 50 km. Turn it round and you get the time (how many lots of 50 fit into the distance) or the speed (how much distance each hour holds).",
      definition:
        "- **The one rule:** distance \\(=\\) speed \\(\\times\\) time. Divide it to get the other two: time \\(= \\frac{\\text{distance}}{\\text{speed}}\\) and speed \\(= \\frac{\\text{distance}}{\\text{time}}\\).\n" +
        "- **Units must match:** km with hours and km/h, metres with seconds and m/s. Change the units before you divide, not after.\n" +
        "- **A journey in legs:** work out each leg on its own line (its distance, or its time), then add. Never add or average the speeds.\n" +
        "- **A speed that changes:** find the old speed from the first trip, add or take away the change, then use the new speed on the new distance.\n" +
        "- **Fast route:** read the options before you divide. When the numbers are round, the answer is often a whole number of hours, and a wrong option is usually one leg's time on its own.",
      formula: {
        label: "Speed, distance and time",
        latex: "d = s \\times t \\qquad t = \\frac{d}{s} \\qquad s = \\frac{d}{t}",
      },
      authoredExample: {
        prompt: "A lorry runs for 3 hours at 56 km/h and then for 2.5 hours at 48 km/h. How far does it go in all?",
        steps: [
          "First leg: \\(56 \\times 3 = 168\\) km.",
          "Second leg: \\(48 \\times 2.5 = 120\\) km.",
          "Total distance \\(= 168 + 120 = 288\\) km.",
        ],
        answer: "288 km",
      },
      selfCheckExample: {
        prompt: "A scooter covers 117 km in 2 hours 15 minutes. Find its speed.",
        steps: [
          "2 hours 15 minutes is \\(2\\frac{1}{4} = 2.25\\) hours.",
          "Speed \\(= \\frac{117}{2.25} = 52\\) km/h.",
        ],
        answer: "52 km/h",
      },
      practiceSet: [
        { prompt: "A man cycles at 14 km/h for 3.5 hours. How far does he go?", answer: "49 km" },
        { prompt: "How long does a bus running at 48 km/h take to cover 204 km?", answer: "4.25 hours, that is 4 hours 15 minutes" },
        {
          prompt: "A car covers 260 km in 4 hours. Its speed then goes up by 13 km/h. How long will it take to cover 234 km at the new speed?",
          answer: "3 hours (65 km/h becomes 78 km/h, and 234 ÷ 78 = 3)",
        },
        {
          prompt: "A runner covers 15 km at 10 km/h and comes back along the same road at 6 km/h. How long does the whole run take?",
          answer: "4 hours (1.5 hours out and 2.5 hours back)",
        },
      ],
      pyqExampleId: "84a72af6-482a-4787-86e8-c4011df6f48a",
      traps: [
        {
          title: "Averaging the speeds of two legs",
          body:
            "For a trip at 90 km/h and then at 50 km/h, the total time is the sum of the two leg times, each found on its own. Dividing the whole distance by 70 km/h gives a wrong time unless both legs last the same number of hours.",
        },
        {
          title: "Getting the direction of a speed change wrong",
          body:
            "If the same distance takes longer, the speed went down. A route of 240 km in 4 hours and then in 5 hours means the speed fell from 60 to 48 km/h: a decrease of 12 km/h, not an increase.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutdba-units",
      name: "Changing km/h to m/s with 5/18",
      intuition:
        "1 km is 1000 m and 1 hour is 3600 seconds, so 1 km/h is 1000 m in 3600 s, which is \\(\\frac{1000}{3600} = \\frac{5}{18}\\) m/s. A speed in m/s is always the smaller number of the pair.",
      definition:
        "- **km/h to m/s:** multiply by \\(\\frac{5}{18}\\). **m/s to km/h:** multiply by \\(\\frac{18}{5}\\).\n" +
        "- **Minutes to hours:** divide by 60. 20 minutes is \\(\\frac{1}{3}\\) hour, 45 minutes is \\(\\frac{3}{4}\\) hour, 12 minutes is \\(\\frac{1}{5}\\) hour.\n" +
        "- **Fast route:** learn the multiples of 18 km/h by heart: 18 is 5 m/s, 36 is 10, 54 is 15, 72 is 20, 90 is 25 and 108 is 30. Any speed that is a multiple of 18 converts in your head.\n" +
        "- When the speed is not a multiple of 18 (say 50 km/h), keep the fraction \\(\\frac{125}{9}\\) m/s and let it cancel later rather than rounding it to 13.9.",
      formula: {
        label: "Unit change for speed",
        latex: "1 \\text{ km/h} = \\frac{5}{18} \\text{ m/s} \\qquad 1 \\text{ m/s} = \\frac{18}{5} \\text{ km/h}",
      },
      authoredExample: {
        prompt: "A motorbike runs at 81 km/h. How many metres does it cover in 30 seconds?",
        steps: [
          "\\(81 \\times \\frac{5}{18} = 22.5\\) m/s.",
          "In 30 seconds: \\(22.5 \\times 30 = 675\\) m.",
          "Check: 81 km in 3600 s is \\(81000 \\div 3600 = 22.5\\) m each second.",
        ],
        answer: "675 m",
      },
      selfCheckExample: {
        prompt: "A sprinter runs 100 m in 12.5 seconds. What is the speed in km/h?",
        steps: ["\\(100 \\div 12.5 = 8\\) m/s.", "\\(8 \\times \\frac{18}{5} = 28.8\\) km/h."],
        answer: "28.8 km/h",
      },
      practiceSet: [
        { prompt: "Convert 90 km/h to m/s.", answer: "25 m/s" },
        { prompt: "Convert 14 m/s to km/h.", answer: "50.4 km/h" },
        { prompt: "A car runs at 66 km/h for 25 minutes. How far does it go?", answer: "27.5 km (25 minutes is 25/60 of an hour)" },
        {
          prompt: "How many metres does a man walking at 4.5 km/h cover in 8 minutes?",
          answer: "600 m (1.25 m/s for 480 seconds)",
        },
      ],
      pyqExampleId: "0b14c053-7fca-464e-a96d-93348657a552",
      traps: [
        {
          title: "Using 18/5 to go from km/h to m/s",
          body:
            "Going from km/h to m/s the number must get smaller, so the multiplier is 5/18. If 36 km/h comes out as 129.6, the fraction was used upside down: the right answer is 10 m/s.",
        },
        {
          title: "Writing minutes as a decimal of an hour",
          body:
            "20 minutes is one-third of an hour (about 0.33 hours), not 0.2 hours. Divide the minutes by 60 every time; 0.2 hours is 12 minutes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutdba-ratio",
      name: "Ratios when the time or the distance is the same",
      intuition:
        "If two cars drive for the same time, the faster one goes further in exactly the ratio of their speeds. If they drive the same road, the faster one needs less time, so the times come out in the speed ratio turned upside down.",
      definition:
        "- **Same time:** distances are in the ratio of speeds. Speeds 4 : 5 means distances 4 : 5.\n" +
        "- **Same distance:** times are in the ratio of speeds flipped. Speeds 4 : 5 means times 5 : 4.\n" +
        "- **Neither the same:** work out each time (or each speed) first, then write the ratio and cancel.\n" +
        "- **Fast route:** with a ratio given, one known speed or distance gives the other in one step: multiply by the ratio fraction, no unknowns needed.",
      formula: {
        label: "Ratio rules",
        latex: "\\text{same time: } \\frac{d_1}{d_2} = \\frac{s_1}{s_2} \\qquad \\text{same distance: } \\frac{t_1}{t_2} = \\frac{s_2}{s_1}",
      },
      authoredExample: {
        prompt: "The speeds of two cyclists are in the ratio 3 : 4. The slower one takes 2 hours to ride a road. How long does the faster one take on the same road?",
        steps: [
          "Same distance, so the times are in the ratio 4 : 3.",
          "Faster time \\(= 2 \\times \\frac{3}{4} = 1.5\\) hours.",
          "Check: speeds 12 and 16 km/h on a 24 km road give 2 hours and 1.5 hours.",
        ],
        answer: "1.5 hours",
      },
      selfCheckExample: {
        prompt: "In the same time a car covers 216 km and a bus covers 162 km. The bus runs at 54 km/h. Find the car's speed.",
        steps: [
          "Same time, so speeds are in the ratio of distances: \\(216 : 162 = 4 : 3\\).",
          "Car's speed \\(= 54 \\times \\frac{4}{3} = 72\\) km/h.",
        ],
        answer: "72 km/h",
      },
      practiceSet: [
        { prompt: "Two walkers' speeds are in the ratio 2 : 3. What is the ratio of the times they take to walk the same distance?", answer: "3 : 2" },
        {
          prompt: "A man walks 12 km at 4 km/h and then cycles 30 km at 15 km/h. Find the ratio of his walking time to his cycling time.",
          answer: "3 : 2 (3 hours and 2 hours)",
        },
        { prompt: "The speeds of two trains are in the ratio 7 : 9, and the second runs at 72 km/h. Find the speed of the first.", answer: "56 km/h" },
        { prompt: "In the same time, A covers 45 km and B covers 60 km. Find the ratio of their speeds.", answer: "3 : 4" },
      ],
      pyqExampleId: "50a28fcb-60f8-4155-a838-75a6c247b2a2",
      traps: [
        {
          title: "Keeping the speed ratio for times",
          body:
            "Over the same distance the faster mover takes less time. Speeds 3 : 5 give times 5 : 3; writing 3 : 5 for the times picks the printed wrong option.",
        },
        {
          title: "Taking the distance ratio as the time ratio",
          body:
            "When the two parts of a trip have different distances and different speeds, find each time first. 36 km at 4 km/h and 25 km at 5 km/h take 9 and 5 hours, so the ratio is 9 : 5, not 36 : 25.",
        },
      ],
    },
  ],
};
