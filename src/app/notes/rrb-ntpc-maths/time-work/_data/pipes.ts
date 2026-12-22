import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TW_PIPES_NOTE: SubtopicNote = {
  subtopicName: "Pipes and Cisterns",
  title: "Pipes and Cisterns",
  oneLineDefinition:
    "A pipe is a worker whose job is a tank: filling pipes add their hourly part, emptying pipes take theirs away, and the net hourly part decides how long any share of the tank takes.",
  whyItMatters:
    "Fifteen questions in the bank: thirteen EASY and two MODERATE, the biggest page of this chapter. Twelve open two filling taps and one emptying tap together and ask for part of the tank, and in eleven of those an emptying tap and a filling tap have the same time and cancel at a glance. The two MODERATE rows need a pipe's time worked out from a part of the tank or from an equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtwpc-net",
      name: "Filling and emptying pipes open together",
      intuition:
        "Think of the tank's level each hour. Every filling pipe pushes it up by its share and every emptying pipe pulls it down by its share. What is left, the net share, is all that matters.",
      definition:
        "- A pipe that fills the tank in \\(f\\) hours adds \\(\\frac{1}{f}\\) of it each hour; one that empties it in \\(e\\) hours removes \\(\\frac{1}{e}\\).\n" +
        "- **Net rate** \\(=\\) sum of the filling shares \\(-\\) sum of the emptying shares.\n" +
        "- Time for a part \\(p\\) of the tank \\(= p \\div\\) net rate. A full tank is \\(p = 1\\); \"half of the empty tank\" is \\(p = \\frac{1}{2}\\).\n" +
        "- **Fast route 1:** a filling pipe and an emptying pipe with the same time cancel. Strike both out before you add anything.\n" +
        "- **Fast route 2:** take the tank as the LCM of the times, in units. Rates become whole numbers of units an hour.\n" +
        "- If the net rate is negative the tank empties, not fills; if it is zero the level never moves.",
      formula: {
        label: "Net rate of a set of pipes",
        latex: "\\text{net} = \\sum \\frac{1}{f} - \\sum \\frac{1}{e} \\qquad \\text{time for part } p = \\frac{p}{\\text{net}}",
        symbols: [
          { symbol: "f", meaning: "hours a filling pipe takes for the full tank alone" },
          { symbol: "e", meaning: "hours an emptying pipe takes to empty the full tank alone" },
          { symbol: "p", meaning: "the part of the tank asked for" },
        ],
      },
      authoredExample: {
        prompt: "Pipes A and B can fill a tank in 6 hours and 12 hours. Pipe C can empty it in 8 hours. All three are opened on the empty tank. How long does it take to fill three-quarters of the tank?",
        steps: [
          "Take the tank as 24 units, the LCM of 6, 12 and 8. A adds 4 units an hour, B adds 2 and C removes 3.",
          "Net \\(= 4 + 2 - 3 = 3\\) units an hour.",
          "Three-quarters of the tank is 18 units, which takes \\(18 \\div 3 = 6\\) hours.",
        ],
        answer: "6 hours",
      },
      selfCheckExample: {
        prompt: "Two taps can fill a tank in 9 hours and 18 hours. A drain can empty it in 18 hours. All three are opened on the empty tank. How long does it take to fill two-thirds of the tank?",
        steps: [
          "The 18-hour tap and the 18-hour drain cancel, leaving a net \\(\\frac{1}{9}\\) of the tank an hour.",
          "Two-thirds of the tank takes \\(\\frac{2}{3} \\times 9 = 6\\) hours.",
        ],
        answer: "6 hours",
      },
      practiceSet: [
        { prompt: "A pipe fills a tank in 10 hours and a leak empties it in 15 hours. With both open on the empty tank, how long does it take to fill it?", answer: "30 hours" },
        { prompt: "Two pipes fill a tank in 12 minutes and 15 minutes, and a third empties it in 20 minutes. All three are opened on the empty tank. How long does it take to fill it?", answer: "10 minutes" },
        { prompt: "A tank is half full. A pipe fills the whole tank in 8 hours and a drain empties it in 12 hours. With both open, how long does it take to fill the rest?", answer: "12 hours" },
        {
          prompt: "A tap fills a tank in 6 hours and a drain empties it in 4 hours. Both are opened on a full tank. How long does it take for the tank to become empty?",
          answer: "12 hours",
          method: "Net \\(= \\frac{1}{6} - \\frac{1}{4} = -\\frac{1}{12}\\): the tank loses \\(\\frac{1}{12}\\) an hour.",
        },
      ],
      pyqExampleId: "b165754f-f23e-484f-bb4f-8d6ca574d843",
      traps: [
        {
          title: "Adding the emptying pipe",
          body:
            "An emptying pipe's share is taken away from the filling shares, never added to them. Adding it makes the tank fill faster with a leak open, which cannot happen.",
        },
        {
          title: "Giving the full-tank time for a part",
          body:
            "If the stem asks for one-fourth or half of the tank, the full-tank time is the wrong answer, and RRB prints it among the options. Multiply the full time by the part asked.",
        },
        {
          title: "Cancelling pipes with different times",
          body:
            "Only a filling pipe and an emptying pipe with exactly the same time cancel. A 4-hour tap and a 6-hour drain leave \\(\\frac{1}{4} - \\frac{1}{6} = \\frac{1}{12}\\) of the tank an hour, not zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtwpc-unknown",
      name: "A pipe's time from a part or from an equation",
      intuition:
        "Some stems hide a pipe's full time. It may fill only part of the tank in the time given, or its time may be tied to another pipe's by a gap of so many hours. Find each full time first; after that it is the net-rate method again.",
      definition:
        "- **Part in a time:** a pipe that fills \\(\\frac{m}{n}\\) of the tank in \\(t\\) hours fills all of it in \\(t \\times \\frac{n}{m}\\) hours.\n" +
        "- **Opened, then closed:** work out the part filled while the pipes ran, then let the next pipe (or a drain) deal with exactly that part.\n" +
        "- **Times tied by a gap:** call one time \\(x\\), write the others as \\(x + 5\\) or \\(x - 12\\), and set the shares equal, for example \\(\\frac{1}{x} + \\frac{1}{x + 5} = \\frac{1}{6}\\).\n" +
        "- \"P and Q together fill it in the time R takes alone\" means \\(\\frac{1}{P} + \\frac{1}{Q} = \\frac{1}{R}\\).\n" +
        "- **Fast route:** put each option in instead of solving the quadratic, and throw away any time that would make another pipe's time zero or negative.",
      formula: {
        label: "Full time from a part",
        latex: "\\text{full time} = t \\times \\frac{n}{m} \\qquad \\frac{1}{P} + \\frac{1}{Q} = \\frac{1}{R}",
        symbols: [
          { symbol: "\\(\\frac{m}{n}\\)", meaning: "the part of the tank filled" },
          { symbol: "t", meaning: "hours taken for that part" },
        ],
      },
      authoredExample: {
        prompt: "Pipe A fills a tank 5 hours faster than pipe B. Together they fill it in 6 hours. How long does A take alone?",
        steps: [
          "Let A take \\(a\\) hours, so B takes \\(a + 5\\): \\(\\frac{1}{a} + \\frac{1}{a + 5} = \\frac{1}{6}\\).",
          "Clearing fractions: \\(6(2a + 5) = a(a + 5)\\), so \\(a^2 - 7a - 30 = 0\\) and \\((a - 10)(a + 3) = 0\\).",
          "Time cannot be negative, so \\(a = 10\\) hours and B takes 15.",
          "Check: \\(\\frac{1}{10} + \\frac{1}{15} = \\frac{3 + 2}{30} = \\frac{1}{6}\\).",
        ],
        answer: "10 hours",
      },
      selfCheckExample: {
        prompt: "Pipe P fills three-eighths of a tank in 6 hours, and pipe Q fills the whole tank in 24 hours. Both are open for 4 hours, then P is closed. How long does Q take to fill the rest?",
        steps: [
          "P fills the whole tank in \\(6 \\times \\frac{8}{3} = 16\\) hours.",
          "In 4 hours both fill \\(4 \\times \\left(\\frac{1}{16} + \\frac{1}{24}\\right) = 4 \\times \\frac{5}{48} = \\frac{5}{12}\\) of the tank.",
          "Q fills the other \\(\\frac{7}{12}\\) in \\(\\frac{7}{12} \\times 24 = 14\\) hours.",
        ],
        answer: "14 hours",
      },
      practiceSet: [
        { prompt: "A pipe fills two-fifths of a tank in 8 hours. How long does it take to fill the whole tank?", answer: "20 hours" },
        {
          prompt: "Two pipes fill a tank in 10 hours and 15 hours. Both are open for 3 hours, then the first is closed. How many more hours does the second pipe take to fill the tank?",
          answer: "7.5 hours",
          method: "In 3 hours they fill \\(3 \\times \\frac{1}{6} = \\frac{1}{2}\\), and the second pipe needs \\(\\frac{1}{2} \\times 15\\) hours for the rest.",
        },
        { prompt: "Pipes A and B together fill a tank in the same time as pipe C alone. A takes 12 hours and B takes 24 hours. How long does C take?", answer: "8 hours" },
        { prompt: "A pipe fills one-third of a tank in 2 hours, and a drain empties the full tank in 18 hours. With both open on the empty tank, how long does it take to fill it?", answer: "9 hours" },
      ],
      pyqExampleId: "8813a016-cd1e-4526-b56e-2e66b3a751cc",
      traps: [
        {
          title: "Taking the time for a part as the full time",
          body:
            "A pipe that fills four-sevenths of a tank in 12 hours does not take 12 hours for the tank. Scale up first: 12 hours times seven-fourths is 21 hours.",
        },
        {
          title: "Keeping the negative root",
          body:
            "A quadratic for a pipe's time has two roots, and one of them makes some pipe's time negative. Keep only the root that gives every pipe a positive time.",
        },
      ],
    },
  ],
};
