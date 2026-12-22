import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_TW_PHASES_NOTE: SubtopicNote = {
  subtopicName: "Pipes Closed or Opened Midway",
  title: "Pipes Closed or Opened Midway",
  oneLineDefinition:
    "When a pipe is shut, opened late or the pipes take turns, the tank fills in stretches: work out each stretch at the rate of the pipes open during it, then add the times.",
  whyItMatters:
    "Eleven questions in the bank, all MODERATE: a pipe closed after some hours, a pipe opened late, a full tank drained, one pipe found from a two-stage fill, and two pipes taking turns. Every one is two or more stretches of time, and the marks are lost by answering for the wrong stretch.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrutwph-closed",
      name: "A pipe closed after some hours",
      intuition:
        "Until the pipe is shut, every pipe works and the tank rises at the net rate. After it is shut, the rest carry on at their own rate. Two stretches, two rates, one total.",
      definition:
        "- **Stretch 1:** net rate of all the open pipes \\(\\times\\) hours before the closing \\(=\\) part filled.\n" +
        "- **Stretch 2:** part left \\(\\div\\) rate of the pipes still open.\n" +
        "- **Total time** \\(=\\) stretch 1 \\(+\\) stretch 2. Check whether the question wants the total or only the second stretch.\n" +
        "- **Fast route (units):** with the tank as the LCM of the times, both stretches become whole-number sums.\n" +
        "- **Fast route (one filler runs throughout):** if a filler of \\(a\\) hours is open all \\(T\\) hours and an outlet of \\(b\\) hours is closed after \\(h\\) hours, then \\(\\frac{T}{a} - \\frac{h}{b} = 1\\). Use it only when exactly one pipe changes.",
      formula: {
        label: "Outlet closed after h hours",
        latex: "\\frac{T}{a} - \\frac{h}{b} = 1",
        symbols: [
          { symbol: "a", meaning: "hours the filling pipe needs alone" },
          { symbol: "b", meaning: "hours the outlet needs to empty a full tank" },
          { symbol: "h", meaning: "hours the outlet stays open" },
          { symbol: "T", meaning: "total hours to fill the tank" },
        ],
      },
      authoredExample: {
        prompt:
          "Pipe A can fill a tank in 12 hours and pipe B in 24 hours. Outlet C can empty it in 16 hours. All three are opened, and after 8 hours C is closed. What is the total time to fill the tank?",
        steps: [
          "Take the tank as 48 units: A adds 4 an hour, B adds 2, C removes 3.",
          "First 8 hours: \\(8 \\times (4 + 2 - 3) = 24\\) units.",
          "The other 24 units at \\(4 + 2 = 6\\) units an hour take 4 hours.",
          "Total \\(= 8 + 4 = 12\\) hours.",
        ],
        answer: "12 hours",
      },
      selfCheckExample: {
        prompt:
          "A tap can fill a tank in 10 hours and an outlet can empty it in 40 hours. Both are opened together, and the outlet is closed after 10 hours. How long does the tank take to fill in all?",
        steps: [
          "The tap runs for all \\(T\\) hours: \\(\\frac{T}{10} - \\frac{10}{40} = 1\\).",
          "\\(\\frac{T}{10} = 1.25\\), so \\(T = 12.5\\) hours.",
        ],
        answer: "12.5 hours",
      },
      practiceSet: [
        {
          prompt:
            "Two pipes fill a tank in 6 hours and 12 hours, and an outlet empties it in 12 hours. All three are opened, and the outlet is closed after 3 hours. What is the total time to fill?",
          answer: "5 hours",
        },
        {
          prompt: "Pipes A and B fill a tank in 20 hours and 30 hours. Both are opened, and A is closed after 6 hours. How many more hours does B take?",
          answer: "15 hours",
        },
        {
          prompt: "A pipe fills a tank in 8 hours and an outlet empties it in 24 hours. Both are opened, and the outlet is closed after 6 hours. Find the total time to fill.",
          answer: "10 hours",
        },
        {
          prompt:
            "A tank holds 60 units. Two inlets add 5 and 4 units an hour and an outlet removes 3 units an hour. All three run for 5 hours, and then the outlet is closed. How many more hours do the inlets need?",
          answer: "\\(3\\frac{1}{3}\\) hours",
        },
      ],
      pyqExampleId: "68ec4f08-9fc4-4747-972b-cb9361b2d9d3",
      traps: [
        {
          title: "Answering only the second stretch",
          body:
            "When the question asks for the total time, add the hours before the closing. The second stretch alone is a printed wrong option.",
        },
        {
          title: "Keeping the outlet in the second stretch",
          body:
            "Once the outlet is closed, the tank rises at the fillers' rate only. Dividing the part left by the old net rate makes the fill far too slow.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutwph-late",
      name: "A pipe opened late, or a full tank drained",
      intuition:
        "The same two stretches in the other order: fewer pipes first, then one more joins. Draining a full tank is the same sum turned round: count the drains as the workers and any inlet as working against them.",
      definition:
        "- **Stretch 1:** rate of the pipes open first \\(\\times\\) its hours.\n" +
        "- **Stretch 2:** part left \\(\\div\\) the net rate once the late pipe is open. If the late pipe is an outlet, it is subtracted.\n" +
        "- **Draining a full tank:** drains count plus and inlets count minus; the \"part left\" is water still in the tank.\n" +
        "- The total time includes the first stretch. The second stretch starts from a part-filled tank, never from an empty one.",
      authoredExample: {
        prompt:
          "Pipe A can fill a tank in 9 hours. After 3 hours, an outlet B that empties a full tank in 27 hours is also opened. How long does the tank take to fill in all?",
        steps: [
          "Take the tank as 27 units: A adds 3 an hour, B removes 1.",
          "In the first 3 hours A fills 9 units, leaving 18.",
          "With B open the net is \\(3 - 1 = 2\\) units an hour: \\(18 \\div 2 = 9\\) hours.",
          "Total \\(= 3 + 9 = 12\\) hours.",
        ],
        answer: "12 hours",
      },
      selfCheckExample: {
        prompt:
          "A full tank can be drained by pipe P in 6 hours and by pipe Q in 12 hours. Inlet R can fill it in 8 hours. P and Q run for 2 hours, and then R is also opened. How long does it take in all to empty the tank?",
        steps: [
          "Take the tank as 24 units: P drains 4 an hour, Q drains 2, R adds 3.",
          "In 2 hours P and Q drain 12 units, leaving 12 in the tank.",
          "With R on, the net drain is \\(6 - 3 = 3\\) units an hour: 4 more hours.",
          "Total \\(= 2 + 4 = 6\\) hours.",
        ],
        answer: "6 hours",
      },
      practiceSet: [
        {
          prompt: "A pipe fills a tank in 10 hours. After 2 hours a second pipe that fills it in 15 hours is also opened. How long does the tank take to fill in all?",
          answer: "6.8 hours",
        },
        {
          prompt: "Inlet A fills a tank in 6 hours. After 2 hours an outlet B that empties it in 18 hours is opened. How many more hours does the tank take to fill?",
          answer: "6 hours",
        },
        {
          prompt:
            "A full tank is emptied by an outlet in 5 hours. An inlet that fills it in 20 hours is opened at the same time. How long does the tank take to empty?",
          answer: "\\(6\\frac{2}{3}\\) hours",
        },
        {
          prompt:
            "A tank holds 40 units. Two pipes add 6 and 4 units an hour for 2 hours, and then an outlet that removes 2 units an hour is also opened. How many more hours until the tank is full?",
          answer: "2.5 hours",
        },
      ],
      pyqExampleId: "fa643469-3224-4fb1-988b-25d3ffe07fb1",
      traps: [
        {
          title: "Starting the second stretch from an empty tank",
          body:
            "The late pipe joins a tank that is already part full. Divide only the part left by the new net rate, not the whole tank.",
        },
        {
          title: "Wrong signs when draining",
          body:
            "When a full tank is being emptied, the drains do the job and an inlet slows them down. Adding the inlet to the drains makes the tank empty faster, which is backwards.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutwph-unknown",
      name: "Finding one pipe from a two-stage fill",
      intuition:
        "You know how fast all the pipes fill together, and how long the rest took after one was shut. The part they filled in that time gives their rate; take it away from the all-together rate and what remains is the shut pipe.",
      definition:
        "- All pipes together fill the tank in \\(T\\) hours, so in \\(h\\) hours they fill \\(\\frac{h}{T}\\).\n" +
        "- Part left \\(= 1 - \\frac{h}{T}\\). The remaining pipes fill it in \\(k\\) hours, so their rate is that part \\(\\div k\\).\n" +
        "- Shut pipe's rate \\(= \\frac{1}{T} -\\) the remaining pipes' rate; its time is 1 over that.\n" +
        "- **Check:** the shut pipe's work in \\(h\\) hours plus the others' work in \\(h + k\\) hours must make exactly one tank.",
      formula: {
        label: "Rate of the pipe that was shut",
        latex: "\\frac{1}{x} = \\frac{1}{T} - \\frac{1}{k}\\left(1 - \\frac{h}{T}\\right)",
        symbols: [
          { symbol: "T", meaning: "hours all the pipes take together" },
          { symbol: "h", meaning: "hours all of them ran" },
          { symbol: "k", meaning: "hours the rest took to finish" },
          { symbol: "x", meaning: "hours the shut pipe needs alone" },
        ],
      },
      authoredExample: {
        prompt:
          "Pipes A, B and C together can fill a tank in 10 hours. All three run for 4 hours, then C is closed, and A and B fill the rest in 9 hours. How long would C take alone?",
        steps: [
          "In 4 hours all three fill \\(\\frac{4}{10} = \\frac{2}{5}\\), leaving \\(\\frac{3}{5}\\).",
          "A and B fill \\(\\frac{3}{5}\\) in 9 hours, so they fill \\(\\frac{3}{5} \\div 9 = \\frac{1}{15}\\) an hour.",
          "C fills \\(\\frac{1}{10} - \\frac{1}{15} = \\frac{3 - 2}{30} = \\frac{1}{30}\\) an hour, so 30 hours alone.",
          "Check: C in 4 hours fills \\(\\frac{4}{30}\\) and A and B in 13 hours fill \\(\\frac{13}{15} = \\frac{26}{30}\\); together \\(\\frac{30}{30}\\).",
        ],
        answer: "30 hours",
      },
      selfCheckExample: {
        prompt:
          "Three pipes together can fill a tank in 12 hours. They run together for 3 hours; then the third pipe is closed and the other two finish in 18 hours. How long does the third pipe take alone?",
        steps: [
          "In 3 hours they fill \\(\\frac{3}{12} = \\frac{1}{4}\\), leaving \\(\\frac{3}{4}\\).",
          "The two fill \\(\\frac{3}{4} \\div 18 = \\frac{1}{24}\\) an hour.",
          "Third pipe: \\(\\frac{1}{12} - \\frac{1}{24} = \\frac{1}{24}\\), so 24 hours.",
        ],
        answer: "24 hours",
      },
      practiceSet: [
        { prompt: "Three pipes together fill a tank in 8 hours. What part of the tank do they fill in 2 hours?", answer: "\\(\\frac{1}{4}\\)" },
        {
          prompt: "Two pipes fill the remaining half of a tank in 10 hours. How long would these two take to fill the whole tank?",
          answer: "20 hours",
        },
        {
          prompt:
            "Three pipes together fill \\(\\frac{1}{6}\\) of a tank an hour, and two of them together fill \\(\\frac{1}{10}\\) an hour. How long does the third take alone?",
          answer: "15 hours",
        },
        {
          prompt:
            "Pipes A, B and C together fill a tank in 5 hours. They run for 1 hour, then C is closed and A and B fill the rest in 8 hours. How long does C take alone?",
          answer: "10 hours",
        },
      ],
      pyqExampleId: "93942d2f-31da-42a9-9e69-94422c3576f5",
      traps: [
        {
          title: "Dividing the whole tank by the second stretch",
          body:
            "The remaining pipes fill only the part that was left, so their rate is that part over the hours, not one tank over the hours.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutwph-turns",
      name: "Pipes taking turns",
      intuition:
        "When two pipes are opened one hour each by turn, every pair of hours is the same block of work. Count how many whole blocks fit, then let the pipe whose turn comes next finish the rest.",
      definition:
        "- Take the tank as the LCM of the times. One round \\(=\\) the units each pipe adds in its own hour.\n" +
        "- Add whole rounds until what is left is less than one round.\n" +
        "- Then go hour by hour: the pipe on turn may finish within its own hour, so stop as soon as the tank is full. The last turn can be part of an hour: units left \\(\\div\\) that pipe's units an hour.\n" +
        "- Who starts matters: the same two pipes can finish at different times when the faster one goes first.",
      authoredExample: {
        prompt:
          "Pipe A can fill a tank in 6 hours and pipe B in 12 hours. They are opened alternately for one hour each, A first. How long does the tank take to fill?",
        steps: [
          "Take the tank as 12 units: A adds 2 an hour and B adds 1, so one round of 2 hours adds 3.",
          "Three rounds (6 hours) add 9 units, leaving 3.",
          "Hour 7 is A's: 2 units, leaving 1. Hour 8 is B's: exactly 1 unit.",
          "The tank is full after 8 hours.",
        ],
        answer: "8 hours",
      },
      selfCheckExample: {
        prompt:
          "Pipe P can fill a tank in 5 hours and pipe Q in 10 hours. They are opened alternately for one hour each, P first. How long does the tank take to fill?",
        steps: [
          "Take the tank as 10 units: P adds 2 an hour and Q adds 1, so a 2-hour round adds 3.",
          "Three rounds (6 hours) add 9 units, leaving 1.",
          "Hour 7 is P's: 1 unit takes P half an hour, so the tank is full at 6.5 hours.",
        ],
        answer: "6.5 hours",
      },
      practiceSet: [
        {
          prompt: "Pipes A and B fill a tank in 2 hours and 4 hours. They open alternately for one hour each, A first. How long does the tank take to fill?",
          answer: "2.5 hours",
        },
        {
          prompt:
            "Two pipes taking one-hour turns add 5 units of a 20-unit tank in every 2-hour round. How many full rounds fill the tank exactly, and how many hours is that?",
          answer: "4 rounds, 8 hours",
        },
        {
          prompt:
            "Pipe X adds 3 units an hour and pipe Y adds 1 unit an hour to a 10-unit tank. They take one-hour turns, X first. How long does the tank take to fill?",
          answer: "\\(4\\frac{2}{3}\\) hours",
        },
        {
          prompt: "Taps P and Q fill a tank in 3 hours and 6 hours. They take one-hour turns, Q first. How long does the tank take to fill?",
          answer: "4 hours",
        },
      ],
      pyqExampleId: "b276df26-d0bd-43f4-ac74-2c345ff612d4",
      traps: [
        {
          title: "Counting whole rounds past the end",
          body:
            "Do not take one more full round just because some water is left. Go hour by hour at the end: the pipe on turn may fill the rest in less than its hour.",
        },
      ],
    },
  ],
};
