import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TD_LAPS_NOTE: SubtopicNote = {
  subtopicName: "Races and Circular Tracks",
  title: "Races and Circular Tracks",
  oneLineDefinition:
    "In a race the loser covers the winner's distance less the margin in the same time, and on a circular track two runners meet each time one gains a full lap on the other or the two together cover a lap.",
  whyItMatters:
    "Ten questions in the bank and the hardest page of the chapter: two HARD, six MODERATE and two EASY. Three are races with a margin or a head start, five ask when two runners meet on a track, and two ask about rounds or meeting points. Each one is the relative-speed idea from the trains page, with a lap in place of a train's length.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtdlp-race",
      name: "Beating by a distance, a time or a head start",
      intuition:
        "A race freezes the moment the winner crosses the line. Whatever the loser has run by then, he ran in the winner's time, so a margin in metres is really a statement about the ratio of their speeds.",
      definition:
        "- **A beats B by \\(x\\) m** in a race of \\(D\\) m: while A runs \\(D\\), B runs \\(D - x\\). Same time, so \\(s_A : s_B = D : (D - x)\\).\n" +
        "- **A beats B by \\(t\\) seconds:** B needs \\(t\\) seconds more for the full distance, and in those seconds B covers the margin: \\(x = s_B \\times t\\).\n" +
        "- **Head start of \\(h\\) m:** the runner given it runs only \\(D - h\\). **A start \\(t\\) seconds late:** that runner's clock starts \\(t\\) seconds later.\n" +
        "- Who wins, and by how much: work out each runner's own time (own distance \\(\\div\\) own speed, plus any late start) and compare.\n" +
        "- **Fast route:** turn the margin into a speed ratio first, then scale to the distance or time asked.",
      formula: {
        label: "Race margins",
        latex: "\\frac{s_A}{s_B} = \\frac{D}{D - x} \\qquad x = s_B \\times t",
        symbols: [
          { symbol: "D", meaning: "the race distance" },
          { symbol: "x", meaning: "the winning margin in metres" },
          { symbol: "t", meaning: "the winning margin in seconds" },
        ],
      },
      authoredExample: {
        prompt: "In a 300 m race, A beats B by 60 m. A runs at 5 m/s. By how many seconds does A beat B?",
        steps: [
          "A finishes in \\(\\frac{300}{5} = 60\\) s, and by then B has run \\(300 - 60 = 240\\) m.",
          "B's speed \\(= \\frac{240}{60} = 4\\) m/s.",
          "B still has 60 m to go, which takes \\(\\frac{60}{4} = 15\\) s. So A wins by 15 seconds.",
          "Check: B's time for 300 m is \\(\\frac{300}{4} = 75\\) s, and \\(75 - 60 = 15\\).",
        ],
        answer: "15 seconds",
      },
      selfCheckExample: {
        prompt: "In a 1000 m race, P gives Q a head start of 100 m. P runs at 8 m/s and Q at 6 m/s. Who wins, and by how many seconds?",
        steps: [
          "P runs 1000 m in \\(\\frac{1000}{8} = 125\\) s.",
          "Q runs only 900 m, in \\(\\frac{900}{6} = 150\\) s.",
          "P wins by \\(150 - 125 = 25\\) seconds.",
        ],
        answer: "P, by 25 seconds",
      },
      practiceSet: [
        {
          prompt: "In a 200 m race, the speeds of A and B are in the ratio 5 : 4. By how many metres does A beat B?",
          answer: "40 m",
          method: "When A runs 200 m, B runs \\(\\frac{4}{5} \\times 200 = 160\\) m.",
        },
        { prompt: "In a 500 m race, A beats B by 25 m. What is the ratio of A's speed to B's speed?", answer: "20 : 19" },
        { prompt: "B runs at 6 m/s, and A beats B by 4 seconds. By how many metres does A beat B?", answer: "24 m" },
        {
          prompt: "In a 600 m race, A runs at 6 m/s. B gets a head start of 120 m and runs at 5 m/s. Who finishes first?",
          answer: "B, by 4 seconds",
          method: "A takes 100 s; B runs 480 m in 96 s.",
        },
      ],
      pyqExampleId: "faf7854b-a8e8-447e-a6b5-565eaeefd421",
      traps: [
        {
          title: "Giving the head-start runner the full distance",
          body:
            "A runner given a head start of 200 m in an 800 m race runs only 600 m. Dividing 800 by his speed gives a time that is too long.",
        },
        {
          title: "Reading a margin in seconds as metres",
          body:
            "\"Beats by 5 seconds\" is a time. To turn it into metres, multiply by the loser's speed, not the winner's.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtdlp-meet",
      name: "When two runners meet on a circular track",
      intuition:
        "On a track the faster runner does not escape: he keeps gaining, and each time he has gained one whole lap he is level with the other runner again. Running towards each other, they meet each time they have covered a lap between them.",
      definition:
        "- **Same direction:** the faster gains at \\(s_1 - s_2\\). From a common start they first meet when the gain is one lap: \\(t = \\frac{L}{s_1 - s_2}\\).\n" +
        "- **Opposite directions:** they close at \\(s_1 + s_2\\) and first meet after \\(t = \\frac{L}{s_1 + s_2}\\).\n" +
        "- **Starting at opposite ends of a diameter:** the gap is half a lap, so use \\(\\frac{L}{2}\\) in place of \\(L\\).\n" +
        "- **Lap times instead of speeds:** take the track length as the LCM of the lap times (in units), so each speed is a whole number of units a minute.\n" +
        "- **Where they meet:** the distance one runner has covered by then, less the whole laps. The number of full rounds is that distance \\(\\div\\) \\(L\\), rounded down.\n" +
        "- **Speeds that change after each meeting:** find the time to each meeting separately with the speeds of that stretch, then add.",
      formula: {
        label: "First meeting on a circular track",
        latex: "t_{\\text{same}} = \\frac{L}{s_1 - s_2} \\qquad t_{\\text{opposite}} = \\frac{L}{s_1 + s_2}",
        symbols: [
          { symbol: "L", meaning: "the length of one lap" },
          { symbol: "\\(s_1, s_2\\)", meaning: "the two speeds, faster first" },
        ],
      },
      authoredExample: {
        prompt: "On a 600 m circular track, X runs at 9 m/s and Y at 6 m/s, starting together from the same point. When do they first meet if they run the same way? When, if they run opposite ways?",
        steps: [
          "Same way: X gains \\(9 - 6 = 3\\) m/s, so one lap takes \\(\\frac{600}{3} = 200\\) s.",
          "Where: X has run \\(9 \\times 200 = 1800\\) m, exactly 3 laps, so they meet at the start.",
          "Opposite ways: they close at \\(9 + 6 = 15\\) m/s, so they meet after \\(\\frac{600}{15} = 40\\) s.",
        ],
        answer: "200 seconds the same way, 40 seconds opposite ways",
      },
      selfCheckExample: {
        prompt: "On a circular track, A completes a round in 6 minutes and B in 9 minutes. They start together from the same point and run the same way. After how many minutes does A first catch up with B?",
        steps: [
          "Take the track as 18 units (the LCM of 6 and 9). A runs 3 units a minute and B runs 2.",
          "A gains 1 unit a minute and must gain 18 units: 18 minutes.",
          "Check: in 18 minutes A runs 3 rounds and B 2 rounds.",
        ],
        answer: "18 minutes",
      },
      practiceSet: [
        { prompt: "Two cyclists start together from one point of a 1200 m circular track and ride in opposite directions at 7 m/s and 5 m/s. When do they first meet?", answer: "100 seconds" },
        { prompt: "Two runners start together from one point of a 500 m circular track and run the same way at 4 m/s and 6.5 m/s. When does the faster one first lap the slower one?", answer: "200 seconds" },
        {
          prompt: "Two runners start from opposite ends of a diameter of a 400 m circular track and run the same way at 5 m/s and 7 m/s. When do they first meet?",
          answer: "100 seconds",
          method: "The gap is half a lap, 200 m, closed at 2 m/s.",
        },
        {
          prompt: "On a 720 m circular track, A at 8 m/s and B at 6 m/s start together from one point and run the same way. How many full rounds has A completed when he first meets B?",
          answer: "4 rounds",
          method: "They meet after \\(\\frac{720}{2} = 360\\) s; A has run 2880 m.",
        },
      ],
      pyqExampleId: "856ba6e1-68d4-4317-84e4-2f86014d2b8b",
      traps: [
        {
          title: "Waiting for more than one lap",
          body:
            "From a common start the first same-way meeting comes when the faster runner has gained exactly one lap, not when he has run one lap.",
        },
        {
          title: "Using a full lap from opposite ends of a diameter",
          body:
            "Runners who start on opposite sides of the track are only half a lap apart, so the first meeting needs half a lap of gain.",
        },
        {
          title: "Cutting every stretch by the same amount",
          body:
            "When the runners slow down after each meeting, the second stretch uses the reduced speeds and the third uses speeds reduced again. Work out each stretch's time with its own relative speed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtdlp-points",
      name: "Rounds and meeting points",
      intuition:
        "Two runners who keep circling meet again and again, but only at a few fixed spots on the track. How many spots depends only on the ratio of their speeds.",
      definition:
        "- **Rounds** in a given time \\(=\\) distance run \\(\\div\\) track length. When two runners finish their rounds in the same time, set their times equal: \\(\\frac{\\text{rounds} \\times \\text{length}}{\\text{speed}}\\) is the same for both.\n" +
        "- **Distinct meeting points:** write the speeds in their lowest ratio \\(a : b\\). Running the same way they meet at \\(|a - b|\\) points; running opposite ways at \\(a + b\\) points. This holds when they start together from the same point.\n" +
        "- **Together at the start again:** the LCM of their lap times.\n" +
        "- Reduce the ratio first: 12 and 8 m/s is \\(3 : 2\\), not \\(12 : 8\\).",
      formula: {
        label: "Meeting points and the start",
        latex:
          "\\text{same way: } |a - b| \\text{ points} \\qquad \\text{opposite ways: } a + b \\text{ points} \\qquad \\text{at the start: LCM of lap times}",
        symbols: [{ symbol: "a : b", meaning: "the two speeds in their lowest ratio" }],
      },
      authoredExample: {
        prompt: "Two runners start together from one point of a circular track with speeds of 15 km/h and 9 km/h. At how many distinct points do they meet if they run the same way? If they run opposite ways?",
        steps: [
          "Lowest ratio of speeds: \\(15 : 9 = 5 : 3\\).",
          "Same way: \\(5 - 3 = 2\\) distinct points.",
          "Opposite ways: \\(5 + 3 = 8\\) distinct points.",
        ],
        answer: "2 points the same way, 8 points opposite ways",
      },
      selfCheckExample: {
        prompt: "P and Q run a circular track with lap times of 12 minutes and 20 minutes, starting together from the same point. After how many minutes are they first together at the starting point again?",
        steps: [
          "They are both at the start at every multiple of their own lap time.",
          "LCM of 12 and 20 \\(= 60\\) minutes.",
        ],
        answer: "60 minutes",
      },
      practiceSet: [
        { prompt: "Two runners start together from one point of a circular track and run the same way at 8 m/s and 6 m/s. At how many distinct points do they meet?", answer: "1" },
        { prompt: "Two runners start together from one point of a circular track and run opposite ways at 8 m/s and 6 m/s. At how many distinct points do they meet?", answer: "7" },
        { prompt: "A runner at 5 m/s runs for 10 minutes on a 250 m circular track. How many rounds does she complete?", answer: "12" },
        { prompt: "Three runners have lap times of 15 s, 18 s and 30 s. They start together from one point. When are all three first at the start together again?", answer: "90 seconds" },
      ],
      pyqExampleId: "29e2e09d-bbcf-407c-98c3-c22efef440f8",
      traps: [
        {
          title: "Counting with an unreduced ratio",
          body:
            "Speeds of 10 m/s and 6 m/s are in the ratio 5 : 3, so runners going the same way meet at 2 points, not 4. Always cut the ratio to its lowest terms first.",
        },
      ],
    },
  ],
};
