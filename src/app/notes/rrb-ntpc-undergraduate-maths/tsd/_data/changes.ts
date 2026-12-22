import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_TD_CHANGES_NOTE: SubtopicNote = {
  subtopicName: "Speed Changes and Equations",
  title: "Speed Changes and Equations",
  oneLineDefinition:
    "When a distance is unknown, write the times of the journey as fractions of it and set them equal to the total time, or to the minutes gained or lost.",
  whyItMatters:
    "Nine questions in the bank: 5 EASY, 3 MODERATE and the chapter's only HARD one. Four give a total time and ask for a distance, three give the minutes late or early, and two cut the speed by a fraction. Each is one equation, and the shortcut formulas below skip most of the algebra.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrutdch-total",
      name: "A known total time gives one equation",
      intuition:
        "Each leg's time is its distance divided by its speed. If the legs together take a known number of hours, adding those fractions and setting the sum equal to that number is one equation in one unknown.",
      definition:
        "- **Round trip with total time T:** \\(\\frac{d}{s_1} + \\frac{d}{s_2} = T\\). Multiply through by the LCM of the speeds to clear the fractions.\n" +
        "- **One distance split between two speeds:** call one part x and the other (total minus x), then \\(\\frac{x}{s_1} + \\frac{D - x}{s_2} = T\\).\n" +
        "- **A slow stretch inside a leg:** take its distance (speed × its time) out first, then the rest of that leg runs at the normal speed.\n" +
        "- **Fast route for a round trip:** \\(d = T \\times \\frac{s_1 s_2}{s_1 + s_2}\\). Safe only when the distance is the same both ways and nothing else (a halt, a slow stretch) is in the time.",
      formula: {
        label: "Round trip with a known total time",
        latex: "\\frac{d}{s_1} + \\frac{d}{s_2} = T \\quad \\Rightarrow \\quad d = \\frac{T s_1 s_2}{s_1 + s_2}",
      },
      authoredExample: {
        prompt: "A boy cycles to school at 12 km/h and walks back home at 4 km/h. The two trips take 2 hours in all. How far is the school?",
        steps: [
          "\\(\\frac{d}{12} + \\frac{d}{4} = 2\\).",
          "Multiply by 12: \\(d + 3d = 24\\), so \\(d = 6\\) km.",
          "Fast route: \\(2 \\times \\frac{12 \\times 4}{12 + 4} = 2 \\times 3 = 6\\) km.",
          "Check: half an hour cycling and an hour and a half walking make 2 hours.",
        ],
        answer: "6 km",
      },
      selfCheckExample: {
        prompt: "A van covers 280 km in 6 hours, partly at 40 km/h and partly at 60 km/h. How far does it travel at 60 km/h?",
        steps: [
          "Let x km be at 40 km/h: \\(\\frac{x}{40} + \\frac{280 - x}{60} = 6\\).",
          "Multiply by 120: \\(3x + 560 - 2x = 720\\), so \\(x = 160\\).",
          "At 60 km/h: \\(280 - 160 = 120\\) km. Check: \\(4 + 2 = 6\\) hours.",
        ],
        answer: "120 km",
      },
      practiceSet: [
        {
          prompt: "A woman drives to a town at 30 km/h and back by the same road at 20 km/h, taking 5 hours in all. How far is the town?",
          answer: "60 km",
        },
        {
          prompt: "A man walks to a village at 3 km/h and returns by bus at 27 km/h, taking 2 hours in all. How far is the village?",
          answer: "5.4 km",
        },
        {
          prompt: "A car covers 200 km in 3 hours, partly at 60 km/h and partly at 80 km/h. How far does it go at 80 km/h?",
          answer: "80 km (120 km at 60 km/h)",
        },
        {
          prompt: "A rider goes out at 15 km/h and comes back by the same road at 10 km/h, taking 2.5 hours in all. Find the one-way distance.",
          answer: "15 km",
        },
      ],
      pyqExampleId: "2946c756-0ccb-462c-ba8a-799ac7e1bca0",
      traps: [
        {
          title: "Using the plain mean of the speeds",
          body:
            "Out at 12 km/h and back at 4 km/h does not mean 8 km/h for the 2 hours. The time on each leg is different, so write the two times as fractions of the distance and add them.",
        },
        {
          title: "Running the whole leg at the normal speed after a slow stretch",
          body:
            "If a car crawls at 20 km/h for 15 minutes on the way back, those 5 km are already covered. Only the rest of the return leg runs at the normal speed, so subtract the 5 km before you divide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutdch-late",
      name: "Late or early: the gap between two times",
      intuition:
        "Two runs over the same road at two speeds take two different times. The question tells you how far apart those times are, so the gap between the two fractions equals the given minutes.",
      definition:
        "- **Equation:** \\(\\frac{d}{s_{\\text{slow}}} - \\frac{d}{s_{\\text{fast}}} = \\) the time gap, in hours.\n" +
        "- **The gap:** late by a and late by b gives a gap of a minus b; late by a and early by b gives a gap of a plus b.\n" +
        "- **Unknown speed:** if the speed rises by k and the time falls by t over a distance d, then \\(\\frac{d}{v} - \\frac{d}{v + k} = t\\), which becomes \\(v(v + k) = \\frac{dk}{t}\\). Find two numbers k apart with that product.\n" +
        "- **Fast route:** \\(d = \\frac{s_1 s_2}{s_1 - s_2} \\times \\text{gap}\\) (larger speed first, so the bottom is positive). Safe only when both runs cover the same distance.",
      formula: {
        label: "Distance from a time gap",
        latex: "d = \\frac{s_1 s_2}{s_1 - s_2} \\times \\text{gap} \\qquad v(v + k) = \\frac{d k}{t}",
      },
      authoredExample: {
        prompt: "Walking at 5 km/h, a boy reaches school 6 minutes late. Walking at 6 km/h, he is 4 minutes early. How far is the school?",
        steps: [
          "Late then early, so the gap is \\(6 + 4 = 10\\) minutes \\(= \\frac{1}{6}\\) hour.",
          "\\(\\frac{d}{5} - \\frac{d}{6} = \\frac{1}{6}\\), so \\(\\frac{d}{30} = \\frac{1}{6}\\) and \\(d = 5\\) km.",
          "Fast route: \\(\\frac{6 \\times 5}{6 - 5} \\times \\frac{1}{6} = 5\\) km.",
          "Check: 60 minutes at 5 km/h and 50 minutes at 6 km/h.",
        ],
        answer: "5 km",
      },
      selfCheckExample: {
        prompt: "Over a 240 km route, a car would take 1 hour less if it ran 12 km/h faster. Find its usual speed.",
        steps: [
          "\\(\\frac{240}{v} - \\frac{240}{v + 12} = 1\\) gives \\(v(v + 12) = 240 \\times 12 = 2880\\).",
          "\\(48 \\times 60 = 2880\\), so \\(v = 48\\) km/h.",
          "Check: 5 hours at 48 km/h and 4 hours at 60 km/h.",
        ],
        answer: "48 km/h",
      },
      practiceSet: [
        {
          prompt: "A man reaches his office 10 minutes late at 24 km/h and 5 minutes early at 30 km/h. How far is the office?",
          answer: "30 km (gap 15 minutes)",
        },
        {
          prompt: "At 45 km/h a bus arrives on time; at 36 km/h it is 12 minutes late. How long is the route?",
          answer: "36 km",
        },
        {
          prompt: "A train covers 300 km. Had it run 10 km/h faster, it would have taken 1 hour less. Find its speed.",
          answer: "50 km/h (50 × 60 = 3000)",
        },
        {
          prompt: "Walking at 4 km/h, a girl misses a bus by 9 minutes; walking at 5 km/h, she is 3 minutes early. How far is the bus stop?",
          answer: "4 km (gap 12 minutes)",
        },
      ],
      pyqExampleId: "04e00076-e0c1-4c86-8e8b-801185c6b3c8",
      traps: [
        {
          title: "Using only one of the two time differences",
          body:
            "When one run is late and the other is early, the two times differ by the late minutes plus the early minutes. 10 minutes late and 5 minutes early is a 15 minute gap, not 10 or 5.",
        },
        {
          title: "Putting minutes into a km/h equation",
          body:
            "The speeds are per hour, so the gap must be in hours too. A 12 minute gap is \\(\\frac{1}{5}\\) hour; writing 12 on the right side makes the distance 60 times too large.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutdch-inverse",
      name: "A speed cut by a fraction: the time grows by the flipped fraction",
      intuition:
        "Over the same road, half the speed needs twice the time. In general, if the speed becomes a fraction of the old one, the time becomes that fraction turned upside down, and the extra time is a fixed share of the usual time.",
      definition:
        "- **Rule:** new speed \\(= \\frac{a}{b}\\) of usual means new time \\(= \\frac{b}{a}\\) of usual.\n" +
        "- **Extra time** \\(= \\left(\\frac{b}{a} - 1\\right) \\times\\) usual time \\(= \\frac{b - a}{a} \\times\\) usual time. Set it equal to the minutes late.\n" +
        "- **Percentages:** speed down 25% (to \\(\\frac{3}{4}\\)) means time up \\(\\frac{1}{3}\\), that is 33.33%. Speed down 20% means time up 25%.\n" +
        "- **An accident partway:** only the stretch after the accident runs slow, so the delay is \\(\\frac{b - a}{a}\\) of the normal time for that stretch alone. Moving the accident further down the line changes the slow stretch, and the change in delay gives the speed.\n" +
        "- **Fast route:** no distance or speed needs to be found; the fraction and the minutes are enough for the usual time.",
      formula: {
        label: "Time after a speed change",
        latex: "s \\to \\tfrac{a}{b}s \\;\\Rightarrow\\; t \\to \\tfrac{b}{a}t \\qquad \\text{extra time} = \\frac{b - a}{a}\\, t",
      },
      authoredExample: {
        prompt: "A cyclist rides at four-fifths of his usual speed and arrives 15 minutes late. What is his usual time for the ride?",
        steps: [
          "Speed \\(\\frac{4}{5}\\) of usual, so time is \\(\\frac{5}{4}\\) of usual.",
          "Extra time \\(= \\frac{1}{4}\\) of the usual time \\(= 15\\) minutes.",
          "Usual time \\(= 4 \\times 15 = 60\\) minutes.",
        ],
        answer: "60 minutes",
      },
      selfCheckExample: {
        prompt: "A speed rises by 60%. By what percentage does the time for the same distance fall?",
        steps: [
          "New speed \\(= \\frac{8}{5}\\) of old, so new time \\(= \\frac{5}{8}\\) of old.",
          "The time falls by \\(\\frac{3}{8} = 37.5\\%\\).",
        ],
        answer: "37.5%",
      },
      practiceSet: [
        {
          prompt: "Walking at three-fourths of his usual speed, a man is 16 minutes late. What is his usual time?",
          answer: "48 minutes (the extra is one-third of the usual time)",
        },
        { prompt: "A speed falls by 20%. By what percentage does the time for the same distance rise?", answer: "25%" },
        {
          prompt: "Running at seven-eighths of its usual speed, a train reaches 9 minutes late. What is its usual time for the journey?",
          answer: "63 minutes (the extra is one-seventh of the usual time)",
        },
        { prompt: "A car doubles its speed. What fraction of the old time does the same trip take?", answer: "One-half" },
      ],
      pyqExampleId: "8b98b45c-7c03-406e-88f1-c0c7bf6d1427",
      traps: [
        {
          title: "Matching the percentage change in speed and time",
          body:
            "A 25% cut in speed does not add 25% to the time. The time becomes \\(\\frac{4}{3}\\) of the old, an increase of 33.33%; 25% is the printed trap.",
        },
        {
          title: "Slowing the whole journey after an accident",
          body:
            "A train that slows down after an accident runs at full speed up to the accident. The delay comes only from the stretch after it, so use the distance remaining, not the whole route.",
        },
      ],
    },
  ],
};
