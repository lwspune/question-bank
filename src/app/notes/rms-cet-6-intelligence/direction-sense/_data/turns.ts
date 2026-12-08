import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_DS_TURNS_NOTE: SubtopicNote = {
  subtopicName: "Turns and Facing",
  title: "Turns and Facing",
  oneLineDefinition:
    "A right turn is a quarter turn clockwise and a left turn a quarter turn anticlockwise, whatever way you face; when every direction is renamed, the whole compass has turned by the same angle.",
  whyItMatters:
    "Seven of the eleven questions, three EASY and four MODERATE. Five follow a person through left, right or 45° turns (facing the rising sun, which side is at the back, which road leads to the school) and two rename the directions, such as North becoming West.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6dstu-turns",
      name: "Left and right turns",
      intuition:
        "Left and right depend on the way you face. Facing North, right is East; facing South, right is West. So never think of right as East: picture yourself facing the direction, or turn the compass clockwise for right and anticlockwise for left.",
      definition:
        "- Compass clockwise: **North, East, South, West**, with North-East, South-East, South-West, North-West between them.\n" +
        "- **Right turn** = 90° clockwise; **left turn** = 90° anticlockwise.\n" +
        "- **About turn** = 180°: you face the opposite way, and the side **at your back** is the opposite of the side you face.\n" +
        "- A **45° turn** moves to the next in-between direction (South to South-West clockwise).\n" +
        "- The sun **rises in the East**, so facing the morning sun is facing East.",
      table: {
        columns: ["Facing", "Right is", "Left is", "Behind is"],
        rows: [
          { cells: ["North", "East", "West", "South"] },
          { cells: ["East", "South", "North", "West"] },
          { cells: ["South", "West", "East", "North"] },
          { cells: ["West", "North", "South", "East"] },
        ],
        caption: "Two right turns, or two left turns, make an about turn.",
      },
      selfCheckExample: {
        prompt: "Facing West, you turn left and then left again. Which way do you face?",
        steps: ["West, left to South, left to East."],
        answer: "East",
      },
      practiceSet: [
        { prompt: "Facing North, you turn right, then right again. Which way do you face?", answer: "South" },
        { prompt: "Facing East, you turn 45° anticlockwise. Which way do you face?", answer: "North-East" },
        { prompt: "Facing the setting sun, which direction is on your right?", answer: "North (you face West)" },
        { prompt: "Facing South-West, you turn 90° clockwise. Which way do you face?", answer: "North-West" },
      ],
      pyqExampleId: "dda8bbc0-1e46-47e4-9392-3b71a47efdae",
      traps: [
        {
          title: "Treating right as East every time",
          body: "Right is East only when you face North. Facing South, right is West.",
        },
        {
          title: "Answering the way you face when asked what is behind",
          body: "If you face North, the side at your back is South.",
        },
        {
          title: "Mixing clockwise and anticlockwise",
          body: "Clockwise runs North, East, South, West. 45° clockwise from South is South-West, not South-East.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6dstu-rename",
      name: "Renamed directions",
      intuition:
        "If North is now called West, the compass has been turned a quarter turn anticlockwise. Every other direction turns by the same quarter, so East becomes North and South becomes East.",
      definition:
        "- From the first pair given, find the **angle** and the **way** of the turn (North to West is 90° anticlockwise).\n" +
        "- Check it with the second pair, if there is one.\n" +
        "- Turn the asked direction by the **same angle, the same way**.\n" +
        "- Between neighbouring main and in-between directions is 45°.",
      formula: {
        label: "Same turn for every direction",
        latex: "\\text{new} = \\text{old turned by the same angle}",
        symbols: [
          { symbol: "angle", meaning: "45°, 90°, 135° or 180°, clockwise or anticlockwise" },
        ],
      },
      authoredExample: {
        prompt: "If East becomes South and North becomes East, what does West become?",
        steps: [
          "East to South is 90° clockwise; North to East is also 90° clockwise.",
          "West turned 90° clockwise is North.",
        ],
        answer: "North",
      },
      selfCheckExample: {
        prompt: "If North becomes South, what does East become?",
        steps: ["A half turn."],
        answer: "West",
      },
      practiceSet: [
        { prompt: "If North becomes North-East, what does South become?", answer: "South-West (45° clockwise)" },
        { prompt: "If West becomes North, what does South become?", answer: "West" },
        { prompt: "If South becomes East, what does North-East become?", answer: "North-West (90° anticlockwise)" },
        { prompt: "If East becomes West, what does North-West become?", answer: "South-East" },
      ],
      pyqExampleId: "46c42fdd-31f4-4035-b59f-a5660bd2ed42",
      traps: [
        {
          title: "Swapping the two names",
          body: "If North becomes West, then East becomes North; it is not the same as West becoming North, which is the opposite turn.",
        },
      ],
    },
  ],
};
