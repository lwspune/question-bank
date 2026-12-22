import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TD_BOATS_NOTE: SubtopicNote = {
  subtopicName: "Boats and Streams",
  title: "Boats and Streams",
  oneLineDefinition:
    "With the current a boat moves at its own speed plus the stream's, against it at its own speed minus the stream's, and those two speeds give back both speeds by half their sum and half their difference.",
  whyItMatters:
    "Twelve questions in the bank: seven EASY, four MODERATE and one HARD. Five ask for a time once the two speeds are known, four go the other way and recover the speed in still water, and three need an equation with an unknown speed, where putting the options in is usually the quickest route.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtdbo-speeds",
      name: "Downstream and upstream speeds",
      intuition:
        "A river carries everything on it along. Going with it, the boat gets a free push equal to the stream's speed; going against it, the stream takes the same amount away.",
      definition:
        "- Let \\(b\\) be the boat's speed in still water and \\(s\\) the speed of the stream (the current).\n" +
        "- **Downstream** (with the current): \\(b + s\\). **Upstream** (against it): \\(b - s\\).\n" +
        "- Time for a stretch \\(=\\) distance \\(\\div\\) the speed in that direction. A trip there and back takes \\(\\frac{d}{b + s} + \\frac{d}{b - s}\\).\n" +
        "- Distance of a round trip of total time \\(T\\): \\(d = \\frac{T(b^2 - s^2)}{2b}\\), which saves solving an equation.\n" +
        "- Fix the direction from the stem: if a boat goes downstream from P to Q, then Q to P is upstream, for every boat on that river.",
      formula: {
        label: "Boat speeds with a stream",
        latex: "\\text{down} = b + s \\qquad \\text{up} = b - s \\qquad d = \\frac{T\\,(b^2 - s^2)}{2b}",
        symbols: [
          { symbol: "b", meaning: "the boat's speed in still water" },
          { symbol: "s", meaning: "the speed of the stream" },
          { symbol: "T", meaning: "the total time there and back" },
        ],
      },
      authoredExample: {
        prompt: "A boat's speed in still water is 9 km/h and the stream flows at 3 km/h. How long does the boat take to go 24 km downstream and come back?",
        steps: [
          "Downstream speed \\(= 9 + 3 = 12\\) km/h, so going takes \\(\\frac{24}{12} = 2\\) hours.",
          "Upstream speed \\(= 9 - 3 = 6\\) km/h, so coming back takes \\(\\frac{24}{6} = 4\\) hours.",
          "Total \\(= 6\\) hours.",
          "Check with the round-trip formula: \\(d = \\frac{6 \\times (81 - 9)}{18} = 24\\) km.",
        ],
        answer: "6 hours",
      },
      selfCheckExample: {
        prompt: "A swimmer swims at 5 km/h in still water and the river flows at 1 km/h. He swims to a point and back in 2 hours 30 minutes. How far away is the point?",
        steps: [
          "Round-trip formula: \\(d = \\frac{2.5 \\times (25 - 1)}{2 \\times 5} = \\frac{60}{10} = 6\\) km.",
          "Check: \\(\\frac{6}{6} + \\frac{6}{4} = 1 + 1.5 = 2.5\\) hours.",
        ],
        answer: "6 km",
      },
      practiceSet: [
        { prompt: "A boat goes at 14 km/h in still water and the stream flows at 4 km/h. How long does it take to go 54 km downstream?", answer: "3 hours" },
        { prompt: "A boat goes at 14 km/h in still water and the stream flows at 4 km/h. How long does it take to go 30 km upstream?", answer: "3 hours" },
        { prompt: "A motorboat with a still-water speed of 20 km/h goes 45 km upstream in 3 hours. What is the speed of the stream?", answer: "5 km/h" },
        {
          prompt: "A boat goes at 10 km/h in still water and the current flows at 2 km/h. How long does it take to row 24 km downstream and 16 km upstream?",
          answer: "4 hours",
          method: "\\(\\frac{24}{12} + \\frac{16}{8} = 2 + 2\\).",
        },
      ],
      pyqExampleId: "5ec09d71-45f3-4170-8d4f-b2f24532a668",
      traps: [
        {
          title: "Swapping downstream and upstream",
          body:
            "Downstream is with the current and is always the faster direction. If your upstream time comes out shorter than your downstream time, the two speeds are swapped.",
        },
        {
          title: "Timing the trip at the still-water speed",
          body:
            "The still-water speed is never the speed on a flowing river. Every stretch of the trip uses \\(b + s\\) or \\(b - s\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtdbo-half",
      name: "Boat and stream from the two speeds",
      intuition:
        "The downstream speed is the boat speed pushed up by the stream, and the upstream speed is the same amount pushed down. The boat speed sits exactly halfway between them, and the stream is half the gap.",
      definition:
        "- \\(b = \\frac{\\text{down} + \\text{up}}{2}\\) and \\(s = \\frac{\\text{down} - \\text{up}}{2}\\).\n" +
        "- From two timed trips over one distance: down \\(= \\frac{d}{t_1}\\) and up \\(= \\frac{d}{t_2}\\), then halve the sum and the difference.\n" +
        "- Same distance both ways with times \\(t_1\\) down and \\(t_2\\) up, and \\(s\\) known: \\((b + s)t_1 = (b - s)t_2\\).\n" +
        "- Equal times over different distances: the distances are in the ratio of the speeds, \\(\\frac{b + s}{b - s} = \\frac{d_1}{d_2}\\).\n" +
        "- **Fast route with a ratio:** if down \\(:\\) up \\(= m : n\\), then \\(b : s = (m + n) : (m - n)\\). Scale by the known speed.",
      formula: {
        label: "Still water and stream from the two speeds",
        latex:
          "b = \\frac{\\text{down} + \\text{up}}{2} \\qquad s = \\frac{\\text{down} - \\text{up}}{2} \\qquad b : s = (m + n) : (m - n)",
        symbols: [{ symbol: "m : n", meaning: "the ratio of the downstream speed to the upstream speed" }],
      },
      authoredExample: {
        prompt: "A boat goes 60 km downstream in 4 hours and comes back the same 60 km upstream in 6 hours. Find the boat's speed in still water and the speed of the stream.",
        steps: [
          "Downstream speed \\(= \\frac{60}{4} = 15\\) km/h and upstream speed \\(= \\frac{60}{6} = 10\\) km/h.",
          "Still water \\(= \\frac{15 + 10}{2} = 12.5\\) km/h; stream \\(= \\frac{15 - 10}{2} = 2.5\\) km/h.",
          "Ratio check: down \\(:\\) up \\(= 3 : 2\\), so \\(b : s = 5 : 1\\), and \\(12.5 : 2.5 = 5 : 1\\).",
        ],
        answer: "12.5 km/h and 2.5 km/h",
      },
      selfCheckExample: {
        prompt: "A boat covers 40 km downstream in the same time as it covers 30 km upstream. The stream flows at 2 km/h. What is the boat's speed in still water?",
        steps: [
          "Equal times, so down \\(:\\) up \\(= 40 : 30 = 4 : 3\\).",
          "Then \\(b : s = 7 : 1\\), and with \\(s = 2\\), \\(b = 14\\) km/h.",
          "Check: speeds 16 and 12 km/h; \\(\\frac{40}{16} = \\frac{30}{12} = 2.5\\) hours.",
        ],
        answer: "14 km/h",
      },
      practiceSet: [
        { prompt: "A boat's downstream speed is 22 km/h and its upstream speed is 14 km/h. What is the speed of the stream?", answer: "4 km/h" },
        { prompt: "A boat's downstream speed is 17 km/h and its upstream speed is 11 km/h. What is its speed in still water?", answer: "14 km/h" },
        {
          prompt: "A boat takes 3 hours downstream and 5 hours upstream over the same distance. The stream flows at 3 km/h. What is the boat's speed in still water?",
          answer: "12 km/h",
          method: "\\(3(b + 3) = 5(b - 3)\\) gives \\(2b = 24\\).",
        },
        { prompt: "A boat's downstream and upstream speeds are in the ratio 5 : 3. What is the ratio of its still-water speed to the stream's speed?", answer: "4 : 1" },
      ],
      pyqExampleId: "526aa1ae-1673-497c-b3e7-17f213db8dff",
      traps: [
        {
          title: "Halving the wrong combination",
          body:
            "The still-water speed is half the **sum** of the two speeds and the stream is half the **difference**. Mixing them up gives the stream's speed as the boat's.",
        },
        {
          title: "Turning the distance ratio upside down",
          body:
            "In equal times the longer distance is covered downstream, so it goes with \\(b + s\\) on top of the ratio. Putting it with \\(b - s\\) gives a stream faster than the boat.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtdbo-unknown",
      name: "Equations with an unknown speed",
      intuition:
        "When the stem gives total times rather than speeds, the speeds sit in the bottom of fractions. Either clear the fractions or, faster, test each option, because only one makes the times add up.",
      definition:
        "- **One unknown** (say \\(b\\), with \\(s\\) known): write \\(\\frac{d_1}{b + s} + \\frac{d_2}{b - s} = T\\). Put each option in; RRB's numbers make the right one give whole or simple times.\n" +
        "- **Two trips, both speeds unknown:** call the upstream speed \\(u\\) and the downstream speed \\(v\\), and treat \\(\\frac{1}{u}\\) and \\(\\frac{1}{v}\\) as the unknowns. Scale one equation so that one term matches the other equation, then subtract.\n" +
        "- **A changed stream speed:** a trip of \\(d\\) each way takes \\(\\frac{2bd}{b^2 - s^2}\\). Write it for both stream speeds and test the options in the difference.\n" +
        "- Put metres into km (or km/h into m/s) before you start, and change units once at the end if the options ask for it.\n" +
        "- Quick filter: downstream must beat upstream by exactly \\(2s\\). An option that breaks this is out.",
      formula: {
        label: "Round trip on a stream",
        latex: "\\frac{d}{b + s} + \\frac{d}{b - s} = \\frac{2bd}{b^2 - s^2}",
      },
      authoredExample: {
        prompt: "A boat goes 24 km upstream and 36 km downstream in 7 hours. It goes 30 km upstream and 48 km downstream in 9 hours. Find its speed in still water.",
        steps: [
          "Let \\(x = \\frac{1}{u}\\) and \\(y = \\frac{1}{v}\\): \\(24x + 36y = 7\\) and \\(30x + 48y = 9\\).",
          "Multiply the first by 4 and the second by 3: \\(96x + 144y = 28\\) and \\(90x + 144y = 27\\).",
          "Subtract: \\(6x = 1\\), so \\(u = 6\\) km/h. Then \\(36y = 7 - 4 = 3\\), so \\(v = 12\\) km/h.",
          "Still water \\(= \\frac{6 + 12}{2} = 9\\) km/h.",
          "Check the second trip: \\(\\frac{30}{6} + \\frac{48}{12} = 5 + 4 = 9\\) hours.",
        ],
        answer: "9 km/h",
      },
      selfCheckExample: {
        prompt: "A boat goes 24 km downstream and 16 km upstream in 4 hours in all. The stream flows at 2 km/h. What is the boat's speed in still water?",
        steps: [
          "Try \\(b = 10\\): \\(\\frac{24}{12} + \\frac{16}{8} = 2 + 2 = 4\\) hours. It fits.",
          "A larger \\(b\\) makes both times shorter and a smaller one makes both longer, so no other speed fits.",
        ],
        answer: "10 km/h",
      },
      practiceSet: [
        {
          prompt: "A boat's speed in still water is 6 km/h and the stream flows at 2 km/h. How long does it take to go 16 km downstream and come back?",
          answer: "6 hours",
          method: "\\(\\frac{2 \\times 6 \\times 16}{36 - 4} = \\frac{192}{32} = 6\\).",
        },
        {
          prompt: "A boat with a still-water speed of 5 km/h goes 9 km downstream and comes back, on a stream flowing at 4 km/h. How long does the round trip take?",
          answer: "10 hours",
        },
        {
          prompt: "A boat's upstream speed u and downstream speed v (in km/h) satisfy \\(\\frac{12}{u} + \\frac{20}{v} = 5\\) and \\(\\frac{12}{u} + \\frac{10}{v} = 4\\). What is u?",
          answer: "4 km/h",
          method: "Subtracting gives \\(\\frac{10}{v} = 1\\), so \\(v = 10\\), and then \\(\\frac{12}{u} = 3\\).",
        },
        { prompt: "A boat's speed in still water is 27 km/h. What is this speed in m/s?", answer: "7.5 m/s" },
      ],
      pyqExampleId: "fcbe3f2c-747c-44c0-86ec-84fd108602ae",
      traps: [
        {
          title: "Solving a quadratic when the options would do",
          body:
            "Clearing the fractions in a stream equation often leaves a quadratic. With four options printed, putting each one in takes seconds; RRB gives about 54 seconds a question.",
        },
        {
          title: "Mixing metres with km/h",
          body:
            "A stem in metres with an answer in m/s still needs one unit system while you solve. Change 35,000 m to 35 km first, solve in km/h, then convert the final speed.",
        },
      ],
    },
  ],
};
