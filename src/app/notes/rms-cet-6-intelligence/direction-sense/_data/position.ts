import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_DS_POSITION_NOTE: SubtopicNote = {
  subtopicName: "Distance and Final Position",
  title: "Distance and Final Position",
  oneLineDefinition:
    "To find where a walk ends, add up all the North-South steps and all the East-West steps separately; what is left over on each line gives the distance and direction from the start.",
  whyItMatters:
    "Four of the eleven questions, one EASY and three MODERATE. Each describes a walk or drive of three to five legs and asks where the person ends up from the start, or how far apart two runners are after going opposite ways.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6dspo-net",
      name: "Net distance and direction",
      intuition:
        "Walking 15 km North and then 15 km South brings you back to the same line. So keep two running totals, one for North against South and one for East against West. Whatever is left in each tells you where you are.",
      definition:
        "- Draw the path. At each turn, work out the **new facing** first (see Turns and Facing).\n" +
        "- **North minus South** gives the net North (or South) distance.\n" +
        "- **East minus West** gives the net East (or West) distance.\n" +
        "- If one total is 0, the answer is just the other one. If both are left, the direction is in between (South and West left over means South-West).\n" +
        "- Two people going **opposite ways** from one point are as far apart as the **sum** of their distances.",
      formula: {
        label: "Net shift",
        latex: "\\text{net N} = N - S, \\qquad \\text{net E} = E - W",
        symbols: [
          { symbol: "N, S, E, W", meaning: "total distance walked in each direction" },
        ],
      },
      authoredExample: {
        prompt: "Meera walks 6 km North, 4 km East, 9 km South and 4 km West. Where is she from the start?",
        steps: [
          "North-South: \\(6 - 9 = -3\\), so 3 km South.",
          "East-West: \\(4 - 4 = 0\\).",
        ],
        answer: "3 km South",
      },
      selfCheckExample: {
        prompt: "Ravi walks 5 km East, then 3 km North, then 5 km West. Where is he from the start?",
        steps: ["East and West cancel."],
        answer: "3 km North",
      },
      practiceSet: [
        { prompt: "A boy walks 8 km West, then 6 km South, then 2 km East. In which direction is he from the start?", answer: "South-West (6 km West, 6 km South)" },
        { prompt: "Two girls start together. One walks 30 m East and the other 25 m West. How far apart are they?", answer: "55 m" },
        { prompt: "Facing North, Arun walks 10 m, turns right and walks 4 m, turns right and walks 10 m. How far is he from the start?", answer: "4 m (East)" },
        { prompt: "A car goes 12 km South, 7 km East, then 12 km North. Where is it from the start?", answer: "7 km East" },
      ],
      pyqExampleId: "8ae56f5c-e426-412c-bf46-5e4bdcc639c1",
      traps: [
        {
          title: "Adding every leg",
          body: "The distance from the start is not the total walked. 6 km North and 9 km South leave you only 3 km from the start.",
        },
        {
          title: "Taking a turn as a direction",
          body: "Turned right after driving East means driving South. Work out the facing at each turn before adding the leg.",
        },
        {
          title: "Subtracting when people go opposite ways",
          body: "Runners going 70 m right and 20 m left from the same spot are 90 m apart, not 50 m.",
        },
      ],
    },
  ],
};
