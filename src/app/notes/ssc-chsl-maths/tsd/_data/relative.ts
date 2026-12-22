import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_TD_RELATIVE_NOTE: SubtopicNote = {
  subtopicName: "Relative Speed",
  title: "Relative Speed",
  oneLineDefinition:
    "When two things move at once, the gap between them changes at the difference of their speeds if they go the same way and at the sum if they go towards each other.",
  whyItMatters:
    "Eleven questions in the bank, ten EASY and one MODERATE, five from the 2024 shifts and six from the 2025 shifts. They look like four topics (chases, trains, a boat, running tracks) but each is the same move: choose the right combined speed, then divide the right distance by it. A train adds its own length to the distance; a river adds to or takes from the boat's speed; a track turns the gap into one lap.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsltdrs-gap",
      name: "Closing a gap: chasing and meeting",
      intuition:
        "Watch the gap, not the movers. If a chaser runs 12 km/h behind someone running 8 km/h, the gap shrinks by 4 km every hour. If two people walk towards each other at 4 and 5 km/h, the gap shrinks by 9 km every hour.",
      definition:
        "- **Same direction** (a chase): relative speed \\(= s_1 - s_2\\).\n" +
        "- **Opposite directions** (towards each other): relative speed \\(= s_1 + s_2\\).\n" +
        "- Time to catch or to meet \\(= \\frac{\\text{gap}}{\\text{relative speed}}\\).\n" +
        "- **Late start**: first find the head start, the early mover's speed times the extra time. Only then do both move, so the gap you divide is what is left.\n" +
        "- **Clock time of meeting**: add the time found to the moment the SECOND mover starts.\n" +
        "- **Mixed units**: a gap in metres with speeds in km/h needs one change. 24 km/h is \\(\\frac{24000}{60} = 400\\) m a minute.",
      formula: {
        label: "Time to close a gap",
        latex: "t = \\frac{\\text{gap}}{s_1 - s_2} \\text{ (same way)} \\qquad t = \\frac{\\text{gap}}{s_1 + s_2} \\text{ (towards each other)}",
        symbols: [
          { symbol: "\\(s_1, s_2\\)", meaning: "the two speeds, the faster first" },
          { symbol: "gap", meaning: "the distance between them when both are moving" },
        ],
      },
      authoredExample: {
        prompt: "Two towns are 350 km apart. A bus leaves the first at 7 a.m. at 50 km/h towards the second. A car leaves the second at 9 a.m. at 75 km/h towards the first. When do they meet?",
        steps: [
          "By 9 a.m. the bus has run \\(50 \\times 2 = 100\\) km, so the gap is \\(350 - 100 = 250\\) km.",
          "They move towards each other, so the gap closes at \\(50 + 75 = 125\\) km/h.",
          "Time \\(= \\frac{250}{125} = 2\\) hours after 9 a.m. Check: the bus runs 200 km in 4 hours, the car 150 km in 2 hours, and \\(200 + 150 = 350\\).",
        ],
        answer: "11 a.m.",
      },
      selfCheckExample: {
        prompt: "A thief runs at 9 km/h. A guard sees him 250 m ahead and chases him at 12 km/h. In how many minutes does the guard catch him?",
        steps: [
          "Relative speed \\(= 12 - 9 = 3\\) km/h \\(= \\frac{3000}{60} = 50\\) m a minute.",
          "Time \\(= \\frac{250}{50} = 5\\) minutes.",
        ],
        answer: "5 minutes",
      },
      practiceSet: [
        { prompt: "Two cyclists start towards each other from points 84 km apart, at 12 km/h and 16 km/h. After how many hours do they meet?", answer: "3 hours (\\(\\frac{84}{28}\\))" },
        {
          prompt: "A man walks at 5 km/h. His friend starts from the same place 1 hour later along the same road at 7 km/h. After how long does the friend catch him?",
          answer: "2.5 hours (a 5 km gap closing at 2 km/h)",
        },
        { prompt: "A dog is 60 m behind a rabbit. The dog runs at 18 m/s and the rabbit at 15 m/s. How long does the dog take to catch it?", answer: "20 seconds" },
        {
          prompt: "Two trains start at 10 a.m. towards each other from stations 390 km apart, at 70 km/h and 60 km/h. At what time do they meet?",
          answer: "1 p.m. (3 hours at 130 km/h)",
        },
      ],
      pyqExampleId: "e2eca8c2-e53f-44de-b402-b77dc9de0078",
      traps: [
        {
          title: "Using the sum when both run the same way",
          body:
            "In a chase the chaser gains only the difference of the speeds each hour. A guard at 12 km/h after a thief at 9 km/h gains 3 km/h, not 21 km/h.",
        },
        {
          title: "Counting the meeting time from the first start",
          body:
            "When one mover starts later, the time found from the leftover gap runs from the later start. Adding it to the first start gives a meeting hours too early.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltdrs-trains",
      name: "Trains: add the lengths to the distance",
      intuition:
        "A train has not passed a pole until its last coach has passed it. So the front of the train travels its own length to pass a pole, and its own length plus the platform's to clear a platform.",
      definition:
        "- **Pole, standing man, signal post**: distance \\(=\\) the train's length.\n" +
        "- **Platform, bridge, tunnel**: distance \\(=\\) train length \\(+\\) that length.\n" +
        "- **A moving man or another train**: use the relative speed (difference same way, sum opposite). Two trains passing each other cover the sum of both lengths.\n" +
        "- Lengths are in metres and speeds usually in km/h, so change to m/s with \\(\\frac{5}{18}\\) first.\n" +
        "- **Data sufficiency**: a statement is enough if, with the length you already know, it fixes the speed. Check each statement alone before you combine them.",
      formula: {
        label: "Time for a train to pass",
        latex: "t = \\frac{L_{\\text{train}} + L_{\\text{object}}}{\\text{relative speed}}",
        symbols: [
          { symbol: "\\(L_{\\text{train}}\\)", meaning: "length of the train" },
          { symbol: "\\(L_{\\text{object}}\\)", meaning: "length of the platform, bridge or other train; zero for a pole or a man" },
        ],
      },
      authoredExample: {
        prompt: "A train 180 m long runs at 54 km/h. How long does it take to cross a bridge 270 m long?",
        steps: [
          "Speed \\(= 54 \\times \\frac{5}{18} = 15\\) m/s.",
          "Distance \\(= 180 + 270 = 450\\) m.",
          "Time \\(= \\frac{450}{15} = 30\\) seconds.",
        ],
        answer: "30 seconds",
      },
      selfCheckExample: {
        prompt: "A train 150 m long running at 66 km/h passes a man walking at 6 km/h towards the train. How long does it take?",
        steps: [
          "Towards each other, so relative speed \\(= 66 + 6 = 72\\) km/h \\(= 20\\) m/s.",
          "Time \\(= \\frac{150}{20} = 7.5\\) seconds.",
        ],
        answer: "7.5 seconds",
      },
      practiceSet: [
        { prompt: "A train 240 m long passes a signal post in 16 seconds. Find its speed in km/h.", answer: "54 km/h (15 m/s)" },
        { prompt: "A train running at 90 km/h crosses a platform 350 m long in 24 seconds. Find the length of the train.", answer: "250 m (\\(25 \\times 24 - 350\\))" },
        {
          prompt: "Two trains 120 m and 130 m long run towards each other at 40 km/h and 50 km/h. How long do they take to pass each other?",
          answer: "10 seconds (250 m at 25 m/s)",
        },
        {
          prompt: "A train 200 m long runs at 75 km/h in the same direction as a cyclist riding at 15 km/h. How long does the train take to pass the cyclist?",
          answer: "12 seconds (60 km/h \\(= \\frac{50}{3}\\) m/s)",
        },
      ],
      pyqExampleId: "8f885593-490b-4950-a4b6-13ca7f10a3ed",
      traps: [
        {
          title: "Counting only the platform's length",
          body:
            "To clear a 270 m bridge, a 180 m train covers 450 m, not 270 m. The bridge or platform length is only part of the distance; the train must also move its own length past the end.",
        },
        {
          title: "Using the train's own speed past a moving man",
          body:
            "A man walking the same way as the train lowers the speed at which it passes him; a man walking towards it raises it. Use the difference or the sum, never the train's speed alone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltdrs-streams",
      name: "Boats and streams",
      intuition:
        "A river carries whatever floats in it. Rowing with the current, the boat gets the river's speed for free; rowing against it, the river takes that speed away.",
      definition:
        "- **Downstream** (with the current): \\(D = b + s\\). **Upstream** (against it): \\(U = b - s\\).\n" +
        "- Back the other way: still water speed \\(b = \\frac{D + U}{2}\\), stream speed \\(s = \\frac{D - U}{2}\\).\n" +
        "- Most questions give a distance and a time for one direction. Turn that into \\(D\\) or \\(U\\) first, then use the line above to get the rest.",
      formula: {
        label: "Downstream and upstream",
        latex: "D = b + s \\qquad U = b - s \\qquad b = \\frac{D + U}{2} \\qquad s = \\frac{D - U}{2}",
        symbols: [
          { symbol: "b", meaning: "speed of the boat in still water" },
          { symbol: "s", meaning: "speed of the stream" },
          { symbol: "D", meaning: "downstream speed" },
          { symbol: "U", meaning: "upstream speed" },
        ],
      },
      authoredExample: {
        prompt: "A boat goes 54 km downstream in 3 hours and 36 km upstream in 3 hours. Find the speed of the boat in still water and the speed of the stream.",
        steps: [
          "\\(D = \\frac{54}{3} = 18\\) km/h and \\(U = \\frac{36}{3} = 12\\) km/h.",
          "\\(b = \\frac{18 + 12}{2} = 15\\) km/h.",
          "\\(s = \\frac{18 - 12}{2} = 3\\) km/h.",
        ],
        answer: "Boat 15 km/h, stream 3 km/h",
      },
      selfCheckExample: {
        prompt: "A boat's speed in still water is 10 km/h and the stream flows at 2 km/h. How long does the boat take to go 36 km upstream?",
        steps: ["Upstream speed \\(= 10 - 2 = 8\\) km/h.", "Time \\(= \\frac{36}{8} = 4.5\\) hours."],
        answer: "4.5 hours",
      },
      practiceSet: [
        { prompt: "A boat's downstream speed is 21 km/h and its upstream speed is 15 km/h. Find the speed of the stream.", answer: "3 km/h" },
        {
          prompt: "A man rows at 7 km/h in still water and the stream flows at 3 km/h. How far does he go downstream in 2.5 hours?",
          answer: "25 km (10 km/h for 2.5 hours)",
        },
        { prompt: "A boat goes 40 km downstream in 2 hours and the stream flows at 4 km/h. Find the boat's upstream speed.", answer: "12 km/h (still water 16 km/h)" },
      ],
      pyqExampleId: "5b2d20c9-5ac6-4873-b621-44f3430b0527",
      traps: [
        {
          title: "Adding the two speeds and stopping there",
          body:
            "The still water speed is half the sum of the downstream and upstream speeds. With 18 and 12 km/h it is 15 km/h, not 30 km/h, because the stream was counted once in each direction.",
        },
        {
          title: "Taking the speed with the current as the still water speed",
          body:
            "A downstream speed already includes the river. Take the stream's speed away to get the boat's own speed, then take it away again for the upstream speed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltdrs-laps",
      name: "Races and circular tracks",
      intuition:
        "On a circular track the faster runner catches the slower one each time it gains a whole lap, if both run the same way. Running opposite ways, they meet each time their distances together make one lap. In a straight race, the winner's margin is how far the loser still has to go when the winner finishes.",
      definition:
        "- **Same direction** on a track of length \\(L\\): they meet every \\(\\frac{L}{s_1 - s_2}\\).\n" +
        "- **Opposite directions**: they meet every \\(\\frac{L}{s_1 + s_2}\\). The tenth meeting comes after ten of these.\n" +
        "- **Race margin in distance**: the loser's speed times the gap in finishing times. Or: the race length minus what the loser runs in the winner's time.\n" +
        "- **Race margin in time**: the loser's time minus the winner's time.\n" +
        "- Keep units together: a track in metres with speeds in m/s gives seconds; a track in km with km/h gives hours.",
      formula: {
        label: "Meetings on a track and a race margin",
        latex: "t_{\\text{meet}} = \\frac{L}{s_1 - s_2} \\text{ (same way)} \\qquad t_{\\text{meet}} = \\frac{L}{s_1 + s_2} \\text{ (opposite)} \\qquad \\text{margin} = s_B \\times (t_B - t_A)",
        symbols: [
          { symbol: "L", meaning: "length of the track, one lap" },
          { symbol: "\\(s_B\\)", meaning: "speed of the loser, B" },
          { symbol: "\\(t_A, t_B\\)", meaning: "finishing times of the winner and the loser" },
        ],
      },
      authoredExample: {
        prompt: "On a 600 m circular track, P runs at 7 m/s and Q at 5 m/s, both starting from one point at the same time. When do they first meet if they run the same way, and when if they run opposite ways?",
        steps: [
          "Same way: P gains \\(7 - 5 = 2\\) m/s and needs a full lap, so \\(\\frac{600}{2} = 300\\) seconds.",
          "Opposite ways: together they cover \\(7 + 5 = 12\\) m a second, so one lap takes \\(\\frac{600}{12} = 50\\) seconds.",
        ],
        answer: "300 seconds the same way, 50 seconds opposite ways",
      },
      selfCheckExample: {
        prompt: "In a 1000 m race, A finishes in 125 seconds and B in 150 seconds. By how many metres does A beat B?",
        steps: [
          "B's speed \\(= \\frac{1000}{150} = \\frac{20}{3}\\) m/s, and B still has 25 seconds to run when A finishes.",
          "Margin \\(= \\frac{20}{3} \\times 25 = \\frac{500}{3} = 166\\frac{2}{3}\\) m.",
        ],
        answer: "\\(166\\frac{2}{3}\\) m",
      },
      practiceSet: [
        {
          prompt: "Two runners go round a 400 m track in opposite directions at 3 m/s and 5 m/s, starting together. After how many seconds do they meet for the third time?",
          answer: "150 seconds (a meeting every 50 seconds)",
        },
        {
          prompt: "Two cyclists ride round a 1.2 km track in the same direction at 30 km/h and 24 km/h, starting together. After how many minutes do they first meet?",
          answer: "12 minutes (\\(\\frac{1.2}{6}\\) hour)",
        },
        { prompt: "In a 500 m race, A runs at 10 m/s and B at 8 m/s. By how many metres does A win?", answer: "100 m (B runs 400 m in A's 50 seconds)" },
      ],
      pyqExampleId: "4c4f278a-1256-4961-b1fc-0000d2897227",
      traps: [
        {
          title: "Using the sum of speeds on a same way track",
          body:
            "Two runners going the same way round a track meet when the faster has gained one lap, and it gains only the difference of the speeds each second. The sum is for runners going opposite ways.",
        },
        {
          title: "Multiplying the time margin by the winner's speed",
          body:
            "To turn a finishing gap of 25 seconds into metres, use the loser's speed: the loser is the one still running in those 25 seconds. The winner has already stopped.",
        },
      ],
    },
  ],
};
