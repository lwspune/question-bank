import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_TW_PIPES_NOTE: SubtopicNote = {
  subtopicName: "Pipes and Cisterns",
  title: "Pipes and Cisterns",
  oneLineDefinition:
    "A pipe is a worker whose job is a tank: a filling pipe adds its share each hour, an outlet or leak takes its share away, and the net rate decides the time.",
  whyItMatters:
    "Twenty-five questions in the bank, twenty EASY, four MODERATE and the chapter's one HARD question. Thirteen of them are a single frame: a fast tap (4 hours, once 2 hours) plus a filling tap and an emptying tap with the same time, and a part of the tank to fill. The matched pair cancels, so each one takes seconds once you see it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrutwpi-net",
      name: "Fillers add, emptiers subtract",
      intuition:
        "Think of a bucket under two taps with a hole in the bottom. Each tap pours in its share every hour and the hole lets out its share. What stays in the bucket each hour is the difference, and that net share decides how long the bucket takes to fill.",
      definition:
        "- A pipe that fills the tank in \\(a\\) hours adds \\(\\frac{1}{a}\\) of it each hour. An outlet or leak that empties it in \\(b\\) hours takes away \\(\\frac{1}{b}\\).\n" +
        "- **Net rate** \\(=\\) sum of the fillers \\(-\\) sum of the emptiers. Time for the full tank \\(= 1 \\div\\) net rate; time for a part \\(=\\) that part \\(\\div\\) net rate.\n" +
        "- **Fast route 1:** a filler and an emptier with the same time cancel exactly. Strike both out and work with what is left.\n" +
        "- **Fast route 2 (LCM units):** take the tank as the LCM of all the times. Times of 18, 9 and 27 hours make a 54-unit tank.\n" +
        "- **Litres:** a pipe that fills 3,000 litres in 6 hours runs at 500 litres an hour. A bigger tank at the same rates takes proportionally longer.\n" +
        "- If the net rate comes out negative, the emptiers win: the tank never fills, and a full tank empties.",
      formula: {
        label: "Net rate of pipes",
        latex: "\\frac{1}{T} = \\frac{1}{a_1} + \\frac{1}{a_2} - \\frac{1}{b}",
        symbols: [
          { symbol: "\\(a_1, a_2\\)", meaning: "hours each filling pipe needs alone" },
          { symbol: "b", meaning: "hours the outlet needs to empty a full tank" },
          { symbol: "T", meaning: "hours to fill the tank with all of them open" },
        ],
      },
      authoredExample: {
        prompt:
          "Two taps can fill a tank in 6 hours and 12 hours, and an outlet can empty it in 8 hours. All three are opened on an empty tank. How long does it take to fill?",
        steps: [
          "Take the tank as 24 units, the LCM of 6, 12 and 8.",
          "The taps add 4 and 2 units an hour; the outlet removes 3.",
          "Net \\(= 4 + 2 - 3 = 3\\) units an hour, so \\(24 \\div 3 = 8\\) hours.",
        ],
        answer: "8 hours",
      },
      selfCheckExample: {
        prompt:
          "Taps P and Q can fill a cistern in 5 hours and 30 hours, and a drain can empty it in 30 hours. With all three open, how long does it take to fill half of the empty cistern?",
        steps: [
          "Q and the drain both take 30 hours, so they cancel.",
          "Only P counts: the full cistern in 5 hours, half in 2.5 hours.",
        ],
        answer: "2.5 hours",
      },
      practiceSet: [
        {
          prompt: "A pipe fills a tank in 10 hours and an outlet empties it in 15 hours. Both are opened on an empty tank. How long does it take to fill?",
          answer: "30 hours",
        },
        {
          prompt: "Two pipes fill a tank in 15 minutes and 10 minutes. Both are opened together. How long does it take to fill three-fifths of the tank?",
          answer: "3.6 minutes",
        },
        {
          prompt:
            "Pipe A fills 2,400 litres in 8 hours and pipe B fills 2,400 litres in 12 hours. Working together, how long do they take to fill 4,000 litres?",
          answer: "8 hours",
        },
        {
          prompt:
            "A tap fills a tank in 4 hours and an outlet empties it in 3 hours. Both are opened on a full tank. Does the tank fill or empty, and how long does it take?",
          answer: "It empties, in 12 hours",
        },
      ],
      pyqExampleId: "7aeab334-e3bb-4ff8-823e-23d66c2edd72",
      traps: [
        {
          title: "Adding an outlet's rate",
          body:
            "An outlet or a leak works against the taps, so its share is subtracted. Adding it makes the tank fill faster than the taps alone could, which is impossible.",
        },
        {
          title: "Missing the matched pair",
          body:
            "A filler and an emptier with the same time do nothing together. With taps of 4 and 21 hours and an emptier of 21 hours, only the 4-hour tap is working.",
        },
        {
          title: "Giving the full-tank time when a part is asked",
          body:
            "If the net rate fills the tank in 4 hours, one-fourth of it takes 1 hour. The full-tank time is usually printed among the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutwpi-leak",
      name: "Finding an unknown leak or outlet",
      intuition:
        "You know how fast the tank fills with no leak and how fast it fills with one. The leak is exactly the gap between those two rates, so subtract rates and turn the gap back into hours.",
      definition:
        "- Leak's rate \\(=\\) rate without the leak \\(-\\) rate with the leak.\n" +
        "- **One pipe, fast route:** if the pipe alone needs \\(a\\) hours and \\(b\\) hours with the leak, the leak empties a full tank in \\(\\frac{ab}{b - a}\\) hours.\n" +
        "- **Several pipes:** write fillers \\(-\\) the unknown \\(\\frac{1}{x} =\\) the given net rate, and solve for \\(\\frac{1}{x}\\).\n" +
        "- This holds only when the leak runs for the whole fill.",
      formula: {
        label: "Time for the leak alone",
        latex: "\\frac{1}{L} = \\frac{1}{a} - \\frac{1}{b} \\qquad L = \\frac{ab}{b - a}",
        symbols: [
          { symbol: "a", meaning: "hours to fill with no leak" },
          { symbol: "b", meaning: "hours to fill with the leak" },
          { symbol: "L", meaning: "hours the leak takes to empty a full tank" },
        ],
      },
      authoredExample: {
        prompt: "A pipe fills a tank in 6 hours. Because of a leak, it takes 8 hours. How long would the leak take to empty the full tank?",
        steps: [
          "Leak's rate \\(= \\frac{1}{6} - \\frac{1}{8} = \\frac{4 - 3}{24} = \\frac{1}{24}\\) of the tank an hour.",
          "So the leak empties it in 24 hours.",
          "Check with the fast route: \\(\\frac{6 \\times 8}{8 - 6} = 24\\).",
        ],
        answer: "24 hours",
      },
      selfCheckExample: {
        prompt:
          "Pipes A and B can fill a tank in 20 minutes and 30 minutes. With an outlet C also open, the three fill it in 20 minutes. How long does C take to empty a full tank alone?",
        steps: [
          "A and B add \\(\\frac{1}{20} + \\frac{1}{30} = \\frac{1}{12}\\) of the tank a minute.",
          "With C the net is \\(\\frac{1}{20}\\), so C removes \\(\\frac{1}{12} - \\frac{1}{20} = \\frac{5 - 3}{60} = \\frac{1}{30}\\).",
          "C alone empties the tank in 30 minutes.",
        ],
        answer: "30 minutes",
      },
      practiceSet: [
        { prompt: "A tap fills a tank in 5 hours. With a leak it takes 6 hours. How long does the leak take to empty the full tank?", answer: "30 hours" },
        {
          prompt: "A tap fills a cistern in 3 hours. With a leak it takes 3 and a half hours. How long does the leak take to empty a full cistern?",
          answer: "21 hours",
        },
        {
          prompt: "A pipe fills a tank in 9 hours, and with a leak in 12 hours. What fraction of the full tank does the leak empty in one hour?",
          answer: "\\(\\frac{1}{36}\\)",
        },
        {
          prompt:
            "Two pipes fill a tank in 12 hours and 24 hours. With an outlet also open, the tank fills in 16 hours. How long does the outlet take to empty the full tank?",
          answer: "16 hours",
        },
      ],
      pyqExampleId: "d7ab6130-2fa3-49eb-9a37-ec4f0f623032",
      traps: [
        {
          title: "Subtracting the times instead of the rates",
          body:
            "A fill that slows from 6 hours to 8 hours does not mean the leak takes 2 hours. Subtract the hourly shares and turn the gap over: 24 hours.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutwpi-pairs",
      name: "Pairs of pipes and linked times",
      intuition:
        "When the question gives pairs of pipes, every pipe appears in two of the pairs. Add the pair rates and each pipe is counted twice, so half the sum is all three together.",
      definition:
        "- **Three pairs given** (A and B, B and C, C and A): sum of the three pair rates \\(= 2(A + B + C)\\). Halve it, then subtract a pair to get the third pipe.\n" +
        "- **Two pairs and one pipe given:** \\(A = (A + B) - B\\) and \\(C = (B + C) - B\\).\n" +
        "- **Check the data:** every single rate you find must be positive. A negative one means the printed numbers cannot all be true.\n" +
        "- **Linked times** (\"the second pipe is 5 hours faster than the first\"): call one time \\(x\\), write the others from it, and set up the rate equation. It often becomes a quadratic; reject a root that makes any time zero or negative.\n" +
        "- **Fast route for linked times:** test the options. Each option fixes \\(x\\), and the right one makes the rates add up.",
      formula: {
        label: "Three pairs of pipes",
        latex: "A + B + C = \\frac{1}{2}\\left(\\frac{1}{t_{AB}} + \\frac{1}{t_{BC}} + \\frac{1}{t_{CA}}\\right)",
        symbols: [
          { symbol: "\\(t_{AB}\\)", meaning: "hours A and B take together (and so on for the other pairs)" },
          { symbol: "A, B, C", meaning: "each pipe's share of the tank an hour" },
        ],
      },
      authoredExample: {
        prompt:
          "Pipes A and B can fill a tank in 15 hours, B and C in 30 hours, and C and A in 20 hours. How long does B alone take to fill it?",
        steps: [
          "Take the tank as 60 units: the pairs fill 4, 2 and 3 units an hour.",
          "\\(4 + 2 + 3 = 9 = 2(A + B + C)\\), so all three fill 4.5 units an hour.",
          "\\(B = 4.5 - (C + A) = 4.5 - 3 = 1.5\\) units an hour, so B takes \\(60 \\div 1.5 = 40\\) hours.",
          "Check: \\(A = 4.5 - 2 = 2.5\\) and \\(C = 4.5 - 4 = 0.5\\), both positive, and \\(A + B = 4\\) as given.",
        ],
        answer: "40 hours",
      },
      selfCheckExample: {
        prompt:
          "Pipes P and Q can fill a tank in 8 hours, and Q and R in 12 hours. Q alone fills it in 48 hours. How long do P and R take together?",
        steps: [
          "Take the tank as 48 units: P and Q fill 6 an hour, Q and R fill 4, Q alone fills 1.",
          "So P fills 5 units an hour and R fills 3.",
          "P and R together fill 8 units an hour: \\(48 \\div 8 = 6\\) hours.",
        ],
        answer: "6 hours",
      },
      practiceSet: [
        { prompt: "Pipes A and B together fill a tank in 4 hours, and A alone fills it in 6 hours. How long does B alone take?", answer: "12 hours" },
        {
          prompt: "Three pipes together fill a tank in 5 hours. Two of them together take 8 hours. How long does the third take alone?",
          answer: "\\(13\\frac{1}{3}\\) hours",
        },
        {
          prompt: "A and B fill a tank in 12 hours, B and C in 15 hours, and C and A in 20 hours. How long do all three take together?",
          answer: "10 hours",
        },
        {
          prompt: "One pipe fills a tank 6 hours faster than another, and together they fill it in 4 hours. How long does the faster pipe take alone?",
          answer: "6 hours",
        },
      ],
      pyqExampleId: "c100afc3-dc38-4046-9a71-6ae0b00bb945",
      traps: [
        {
          title: "Forgetting to halve",
          body:
            "The three pair rates add up to twice the rate of all three pipes, because each pipe sits in two pairs. Using the sum without halving makes every single pipe look twice as fast.",
        },
        {
          title: "Keeping an impossible root",
          body:
            "A quadratic in the time often has one negative root. A time of minus 2 hours has no meaning, so only the positive root that keeps every pipe's time positive is the answer.",
        },
        {
          title: "Reading faster as more hours",
          body:
            "A pipe that is 5 hours faster takes 5 hours fewer. If the second pipe takes x hours and the first is slower, the first takes x + 5, not x minus 5.",
        },
      ],
    },
  ],
};
