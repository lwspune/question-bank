import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_TI_PIPES_NOTE: SubtopicNote = {
  subtopicName: "Pipes and Cisterns",
  title: "Pipes and Cisterns",
  oneLineDefinition:
    "A pipe that fills a tank in n hours fills 1/n of it each hour, a pipe that empties it takes away its part, and pipes open together add or subtract their parts.",
  whyItMatters:
    "Four of the chapter's 13 questions are on this page: two mix filling and emptying pipes (two inlets with an outlet, and an outlet closed partway through the day), and two use identical pipes (8 pipes instead of 5, and 3 of 6 pipes stopping when the tank is half full).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9tipi-net",
      name: "Filling and emptying together",
      intuition:
        "A pipe is just a worker whose job is filling a tank. A pipe that empties is a worker who undoes the job, so its part is taken away instead of added. Find the net part filled in one hour (or one minute), and the tank fills in 1 ÷ that part.",
      definition:
        "- An inlet that fills in **a** hours adds **1/a** of the tank each hour. An outlet or leak that empties in **b** hours takes away **1/b** each hour.\n" +
        "- Net filled each hour = **sum of the inlets − sum of the outlets**. Time to fill = 1 ÷ (net part).\n" +
        "- A **leak** that makes a 5-hour fill take 6 hours empties 1/5 − 1/6 = 1/30 each hour, so alone it empties a full tank in 30 hours.\n" +
        "- If a pipe is closed partway, the open pipes work for the whole time; the closed pipe works only until it is closed.\n" +
        "- Count clock times carefully: 6 AM to 8 PM is 14 hours.",
      formula: {
        label: "Inlet and outlet",
        latex: "\\frac{1}{T} = \\frac{1}{a} - \\frac{1}{b}",
        symbols: [
          { symbol: "a", meaning: "hours the inlet takes to fill the tank" },
          { symbol: "b", meaning: "hours the outlet takes to empty it" },
          { symbol: "T", meaning: "hours to fill with both open" },
        ],
      },
      authoredExample: {
        prompt: "Pipe A fills a tank in 6 hours and pipe B empties it in 9 hours. If both are opened together in the empty tank, how long does it take to fill?",
        steps: [
          "Each hour: \\(\\frac{1}{6} - \\frac{1}{9} = \\frac{3}{18} - \\frac{2}{18} = \\frac{1}{18}\\) of the tank.",
          "So the tank fills in 18 hours.",
        ],
        answer: "18 hours",
      },
      selfCheckExample: {
        prompt: "Two taps can fill a tank in 20 minutes and 30 minutes. How long do they take together?",
        steps: ["\\(\\frac{1}{20} + \\frac{1}{30} = \\frac{5}{60} = \\frac{1}{12}\\)."],
        answer: "12 minutes",
      },
      practiceSet: [
        { prompt: "An inlet fills a tank in 8 hours and an outlet empties it in 12 hours. Both are opened together in the empty tank. How long does it take to fill?", answer: "1/8 − 1/12 = 1/24, so 24 hours" },
        { prompt: "Pipes A and B fill a tank in 10 and 15 minutes, and pipe C empties it in 12 minutes. All three are opened together in the empty tank. How long does it take to fill?", answer: "6/60 + 4/60 − 5/60 = 1/12, so 12 minutes" },
        { prompt: "A pipe fills a tank in 4 hours, but a leak makes it take 6 hours. How long would the leak take to empty the full tank?", answer: "1/4 − 1/6 = 1/12, so 12 hours" },
        { prompt: "Pipe A fills a tank in 10 hours and pipe B empties it in 15 hours. Both are opened at 8 AM, and B is closed after 3 hours. When is the tank full?", answer: "1/10 filled by 11 AM; A fills the other 9/10 in 9 hours: 8 PM" },
      ],
      pyqExampleId: "a0c4586f-4da9-4342-ac1d-d28bd124c16b",
      traps: [
        {
          title: "Adding the emptying pipe",
          body: "An outlet works against the inlets. Subtract its part each hour; never add it.",
        },
        {
          title: "Counting the hours on the clock wrongly",
          body: "From 8 AM to 8 PM is 12 hours, and from 6 AM to 8 PM is 14 hours. Write the hours out before you divide.",
        },
        {
          title: "Leaving the closed pipe running",
          body: "Once a pipe is closed it does nothing more. Only the pipes still open fill the rest of the tank.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9tipi-identical",
      name: "Identical pipes",
      intuition:
        "Identical pipes are like identical workers. 4 pipes that fill a tank in 90 minutes do 4 × 90 = 360 pipe-minutes of filling. 6 such pipes share the same 360 pipe-minutes, so they need only 60 minutes.",
      definition:
        "- **Pipes × time** is fixed for one tank: more pipes, less time.\n" +
        "- New time = old time × (old number of pipes ÷ new number of pipes).\n" +
        "- Turn hours and minutes into **minutes** first: 1 hour 30 minutes is 90 minutes.\n" +
        "- If the number of pipes changes when the tank is **half full**, work out each half separately and add the times.",
      formula: {
        label: "Identical pipes",
        latex: "P_1 T_1 = P_2 T_2",
        symbols: [
          { symbol: "P", meaning: "number of identical pipes" },
          { symbol: "T", meaning: "time to fill the tank" },
        ],
      },
      authoredExample: {
        prompt: "4 identical pipes fill a tank in 1 hour 30 minutes. How long will 6 such pipes take?",
        steps: [
          "1 hour 30 minutes is 90 minutes, so the tank needs \\(4 \\times 90 = 360\\) pipe-minutes.",
          "6 pipes take \\(360 \\div 6 = 60\\) minutes.",
        ],
        answer: "1 hour",
      },
      selfCheckExample: {
        prompt: "3 identical taps fill a tank in 40 minutes. How long does one tap take alone?",
        steps: ["\\(3 \\times 40 = 120\\) tap-minutes, all done by one tap."],
        answer: "2 hours",
      },
      practiceSet: [
        { prompt: "8 identical pipes fill a tank in 45 minutes. How long will 6 such pipes take?", answer: "360 ÷ 6 = 60 minutes" },
        { prompt: "10 identical pipes fill a tank in 1 hour 12 minutes. How long will 8 such pipes take?", answer: "720 ÷ 8 = 90 minutes, which is 1 hour 30 minutes" },
        { prompt: "4 identical pipes fill a tank in 2 hours. When the tank is half full, 2 pipes are closed. How long does the whole tank take to fill?", answer: "1 hour for the first half, 2 hours for the second: 3 hours" },
        { prompt: "5 identical pipes fill a tank in 1 hour. How many such pipes are needed to fill it in 20 minutes?", answer: "300 ÷ 20 = 15 pipes" },
      ],
      pyqExampleId: "b858fc7b-4470-4cb1-8495-a061c5c57b1e",
      traps: [
        {
          title: "Making more pipes take longer",
          body: "More pipes fill the tank FASTER. Multiply the time by old pipes ÷ new pipes, a fraction less than 1 when pipes are added.",
        },
        {
          title: "Working with hours and minutes mixed",
          body: "1 hour 12 minutes is 72 minutes, not 1.12 hours. Change everything to minutes, then change back at the end.",
        },
        {
          title: "Using the new number of pipes for the whole tank",
          body: "If pipes stop when the tank is half full, the first half still fills at the old rate. Time each half on its own.",
        },
      ],
    },
  ],
};
