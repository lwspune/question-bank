import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_TD_TRAINS_NOTE: SubtopicNote = {
  subtopicName: "Trains and Relative Speed",
  title: "Trains and Relative Speed",
  oneLineDefinition:
    "Two movers going opposite ways close the gap at the sum of their speeds and going the same way at the difference, and a train must cover its own length as well.",
  whyItMatters:
    "Twenty-three questions in the bank, 13 EASY and 10 MODERATE, the biggest page of the chapter. Fourteen have two trains crossing, five have one train passing a bridge, a standing train or people on foot, and four have two movers starting from opposite ends. Every one needs the same two choices: which lengths to add and whether to add or subtract the speeds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrutdtr-object",
      name: "A train passing a pole, a bridge or a person",
      intuition:
        "A train has passed an object only when its back end has cleared it. So it travels its own length plus the length of whatever it is passing. A pole or a person is so short that only the train's length counts.",
      definition:
        "- **Distance to cover:** train length plus object length. For a pole, a signal or a person, the object length is 0.\n" +
        "- **Speed to use:** the train's own speed for anything standing still (a pole, a bridge, a platform, a standing train).\n" +
        "- **A person walking:** use the relative speed: train speed minus walker speed if they go the same way, plus if they come towards each other.\n" +
        "- **Two walkers passed at two times:** the train's length is the same both times, so \\((v - w_1) t_1 = (v - w_2) t_2\\) gives the train's speed v first.\n" +
        "- **Fast route:** keep the speeds in km/h until the last step and convert once. When a speed is a multiple of 18 km/h, the m/s value is easy (54 km/h is 15 m/s).",
      formula: {
        label: "A train passing an object",
        latex: "t = \\frac{L_{\\text{train}} + L_{\\text{object}}}{\\text{relative speed}}",
      },
      authoredExample: {
        prompt: "A 240 m long train running at 54 km/h crosses a platform 210 m long. How long does it take?",
        steps: [
          "Distance \\(= 240 + 210 = 450\\) m.",
          "Speed \\(= 54 \\times \\frac{5}{18} = 15\\) m/s.",
          "Time \\(= \\frac{450}{15} = 30\\) seconds.",
        ],
        answer: "30 seconds",
      },
      selfCheckExample: {
        prompt: "A 150 m long train passes a man walking in the same direction at 6 km/h in 10 seconds. Find the speed of the train.",
        steps: [
          "Relative speed \\(= \\frac{150}{10} = 15\\) m/s \\(= 54\\) km/h.",
          "Same direction, so train speed \\(= 54 + 6 = 60\\) km/h.",
        ],
        answer: "60 km/h",
      },
      practiceSet: [
        { prompt: "A 200 m long train passes a pole in 8 seconds. Find its speed in km/h.", answer: "90 km/h (25 m/s)" },
        {
          prompt: "A train running at 36 km/h crosses a 130 m long bridge in 25 seconds. How long is the train?",
          answer: "120 m (it covers 250 m, of which 130 m is the bridge)",
        },
        {
          prompt: "A 270 m long train at 63 km/h passes a man walking towards it at 9 km/h. How long does it take?",
          answer: "13.5 seconds (relative speed 72 km/h, that is 20 m/s)",
        },
        {
          prompt: "A 130 m long train passes a standing train 220 m long in 25 seconds. Find its speed in km/h.",
          answer: "50.4 km/h (14 m/s)",
        },
      ],
      pyqExampleId: "99d92120-ccfc-4284-8a15-1113c9416bbd",
      traps: [
        {
          title: "Leaving out the train's own length",
          body:
            "To cross a bridge the train covers the bridge plus itself. A 100 m train on a 300 m bridge covers 400 m; dividing 300 m by the speed gives the time for the front to reach the far end, not the time to cross.",
        },
        {
          title: "Adding the walker's speed when he walks the same way",
          body:
            "A train overtaking a man who walks in its own direction gains on him at the difference of their speeds. Add the two speeds only when the man walks towards the train.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutdtr-two",
      name: "Two trains crossing each other",
      intuition:
        "Sit in one train and the other seems to move at the relative speed. To get fully past, the front of one train must travel from meeting the other's front to clearing its back: both lengths together.",
      definition:
        "- **Distance:** the sum of the two lengths, \\(L_1 + L_2\\).\n" +
        "- **Speed:** \\(s_1 + s_2\\) in opposite directions, \\(s_1 - s_2\\) in the same direction (the faster overtakes).\n" +
        "- **A passenger** sitting in one train sees the other train pass in the time it takes to cover the **other** train's length alone.\n" +
        "- **Both crossing times given:** \\(u + v = \\frac{L_1 + L_2}{t_{\\text{opposite}}}\\) and \\(u - v = \\frac{L_1 + L_2}{t_{\\text{same}}}\\). Add and halve for the faster speed.\n" +
        "- **Times past a pole given:** each train's speed is its length over its pole time; then use the crossing rule.\n" +
        "- **Fast route:** add or subtract the speeds in km/h first, then convert that one number with 5/18.",
      formula: {
        label: "Two trains crossing",
        latex: "t = \\frac{L_1 + L_2}{s_1 + s_2} \\text{ (opposite)} \\qquad t = \\frac{L_1 + L_2}{s_1 - s_2} \\text{ (same direction)}",
      },
      authoredExample: {
        prompt: "Trains 210 m and 150 m long run in opposite directions on parallel tracks at 50 km/h and 58 km/h. How long do they take to cross each other?",
        steps: [
          "Opposite directions: \\(50 + 58 = 108\\) km/h \\(= 30\\) m/s.",
          "Distance \\(= 210 + 150 = 360\\) m.",
          "Time \\(= \\frac{360}{30} = 12\\) seconds.",
        ],
        answer: "12 seconds",
      },
      selfCheckExample: {
        prompt: "A 160 m long train at 75 km/h overtakes a 140 m long train running at 39 km/h on a parallel track. How long does the overtaking take?",
        steps: [
          "Same direction: \\(75 - 39 = 36\\) km/h \\(= 10\\) m/s.",
          "Time \\(= \\frac{160 + 140}{10} = 30\\) seconds.",
        ],
        answer: "30 seconds",
      },
      practiceSet: [
        {
          prompt: "Two trains 95 m and 105 m long move towards each other at 10 m/s and 15 m/s. How long do they take to cross?",
          answer: "8 seconds",
        },
        {
          prompt: "Two trains, each 180 m long, run in opposite directions at 20 m/s and 16 m/s. How long do they take to cross each other?",
          answer: "10 seconds",
        },
        {
          prompt: "A passenger in a train running at 50 km/h sees a 225 m long goods train going the other way pass him in 9 seconds. Find the speed of the goods train.",
          answer: "40 km/h (relative speed 25 m/s, that is 90 km/h)",
        },
        {
          prompt: "Trains 100 m and 120 m long run in the same direction at 68 km/h and 50 km/h. How long does the faster one take to pass the slower?",
          answer: "44 seconds (5 m/s relative)",
        },
      ],
      pyqExampleId: "927a7aad-5c0f-4095-b049-18b74fcd16aa",
      traps: [
        {
          title: "Using only one train's length",
          body:
            "Two trains crossing cover the sum of both lengths. Trains of 200 m and 250 m at a relative speed of 25 m/s take 18 seconds, not 8 or 10.",
        },
        {
          title: "Adding the speeds for trains going the same way",
          body:
            "On parallel tracks in the same direction, the faster train gains only the difference of the speeds. Trains at 70 km/h and 52 km/h close in at 18 km/h, that is 5 m/s.",
        },
        {
          title: "Counting both lengths for a passenger",
          body:
            "A passenger is a point inside his train. When another train passes him, only that other train's length goes by him, so the distance is one length, not two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutdtr-meet",
      name: "Starting from opposite ends: when they meet",
      intuition:
        "Two movers coming towards each other eat up the gap between them at the sum of their speeds. After they meet, each still has to run the part the other one has already run, and the times they need for that tell you how their speeds compare.",
      definition:
        "- **Meeting time:** gap ÷ (sum of the speeds). Each one's distance is its own speed times that time.\n" +
        "- **A late start:** first let the early mover run alone until the second starts, take that distance off the gap, then use the sum of the speeds.\n" +
        "- **After-meeting rule:** if after meeting A needs \\(t_A\\) hours and B needs \\(t_B\\) hours to reach the other ends, then \\(\\frac{S_A}{S_B} = \\sqrt{\\frac{t_B}{t_A}}\\).\n" +
        "- **Why it works:** after the meeting A runs what B ran before it, and B runs what A ran. Writing both and dividing gives the square of the speed ratio.\n" +
        "- **Fast route:** the rule needs no distance at all. The one who needs less time afterwards is the faster one, so check that your ratio points that way.",
      formula: {
        label: "Meeting from opposite ends",
        latex: "t_{\\text{meet}} = \\frac{\\text{gap}}{S_A + S_B} \\qquad \\frac{S_A}{S_B} = \\sqrt{\\frac{t_B}{t_A}}",
      },
      authoredExample: {
        prompt: "Two cars start at the same time from two towns 150 km apart and drive towards each other at 35 km/h and 40 km/h. After how long do they meet, and how far from the first town?",
        steps: [
          "They close the gap at \\(35 + 40 = 75\\) km/h.",
          "Meeting time \\(= \\frac{150}{75} = 2\\) hours.",
          "The first car has driven \\(35 \\times 2 = 70\\) km. Check: the second has driven 80 km, and \\(70 + 80 = 150\\).",
        ],
        answer: "After 2 hours, 70 km from the first town",
      },
      selfCheckExample: {
        prompt: "Two trains start together from two cities towards each other. After meeting, train A takes 9 hours and train B takes 4 hours to reach the other city. Train A runs at 40 km/h. Find the speed of train B.",
        steps: [
          "\\(\\frac{S_A}{S_B} = \\sqrt{\\frac{4}{9}} = \\frac{2}{3}\\).",
          "\\(S_B = 40 \\times \\frac{3}{2} = 60\\) km/h.",
        ],
        answer: "60 km/h",
      },
      practiceSet: [
        { prompt: "Two cyclists 84 km apart ride towards each other at 12 km/h and 16 km/h. After how long do they meet?", answer: "3 hours" },
        {
          prompt: "Two trains P and Q start together from opposite ends of a line. After meeting, P takes 25 hours and Q takes 16 hours to finish. Find the ratio of the speeds of P and Q.",
          answer: "4 : 5",
        },
        {
          prompt: "Train P leaves town A at 7 AM at 50 km/h for town B, 330 km away. Train Q leaves B at 8 AM for A at 70 km/h. At what time do they meet?",
          answer: "10:20 AM (280 km left at 8 AM, closed at 120 km/h in 2 hours 20 minutes)",
        },
        {
          prompt: "Two people start together from points 18 km apart and walk towards each other at 4 km/h and 5 km/h. How far does the slower one walk before they meet?",
          answer: "8 km",
        },
      ],
      pyqExampleId: "7028210b-711f-40ca-816c-2ac804bf99c7",
      traps: [
        {
          title: "Adding the speeds before both have started",
          body:
            "If one train leaves an hour later, the gap closes at the sum of the speeds only from that later hour on. First take off the distance the early train ran alone.",
        },
        {
          title: "Turning the after-meeting ratio the wrong way",
          body:
            "The speed ratio is the square root of the times taken the other way round: \\(\\frac{S_A}{S_B} = \\sqrt{\\frac{t_B}{t_A}}\\). The train that needs less time after the meeting is the faster one.",
        },
      ],
    },
  ],
};
