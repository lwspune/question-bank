import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_DI_PATHS_NOTE: SubtopicNote = {
  subtopicName: "Directions, Turns and Distances",
  title: "Directions, Turns and Distances",
  oneLineDefinition:
    "Add up every move north and south and every move east and west separately to find where a walk ends, turn left and right on a compass one quarter at a time, and read directions off a clock face by turning the whole clock.",
  whyItMatters:
    "All seven questions of the chapter are on this page: four EASY, two MODERATE and one HARD. Four ask where someone ends up after a walk or from two places (north-east, north-west, 2 km west), one asks which way a person faces after two turns, and two set a clock's hands on the compass.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9dipa-walks",
      name: "Where a walk ends",
      intuition:
        "Draw the walk with north at the top. Then keep two running totals: how far north (minus south) and how far east (minus west). The two totals tell you where the person stands from the start: 3 north and 4 east is north-east, and straight-line distance comes from the right-angled triangle.",
      definition:
        "- **North at the top**, east on the right, south at the bottom, west on the left.\n" +
        "- Total **north minus south**, and total **east minus west**.\n" +
        "- One total zero: the answer is a plain direction (2 km West). Both non-zero: a **corner** direction (North-East, South-West).\n" +
        "- **Straight-line distance** = \\(\\sqrt{a^2 + b^2}\\), where a and b are the two totals.\n" +
        "- \"A is north of B, and B is west of C\": put B at the centre, place A and C, then read A from C.",
      formula: {
        label: "Straight-line distance",
        latex: "d = \\sqrt{a^2 + b^2}",
        symbols: [
          { symbol: "a", meaning: "the total distance north or south" },
          { symbol: "b", meaning: "the total distance east or west" },
        ],
      },
      authoredExample: {
        prompt: "Sita walks 7 km north, then 8 km east, then 1 km south. How far and in which direction is she from her start?",
        steps: [
          "North minus south: \\(7 - 1 = 6\\) km north. East: 8 km.",
          "Both are non-zero, so she is North-East of the start.",
          "Distance \\(= \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\) km.",
        ],
        answer: "10 km, North-East",
      },
      selfCheckExample: {
        prompt: "P is to the south of Q, and Q is to the east of R. In which direction is P from R?",
        steps: ["From R, Q is east, and P is further south of Q. So P is east and south of R."],
        answer: "South-East",
      },
      practiceSet: [
        { prompt: "A man walks 5 km east, then 3 km north, then 5 km west. Where is he from his start?", answer: "3 km North", method: "East and west cancel." },
        { prompt: "A boy walks 4 km south and then 3 km west. How far is he from his start in a straight line?", answer: "5 km", method: "\\(\\sqrt{16 + 9}\\)." },
        { prompt: "A is to the north of B, and C is to the east of B. In which direction is A from C?", answer: "North-West" },
        { prompt: "Leela walks 10 m west, 6 m north and 2 m east. In which direction is she from her start?", answer: "North-West", method: "8 m west and 6 m north." },
      ],
      pyqExampleId: "9b82a314-aa4b-43bb-8879-1ef3911f7a5c",
      traps: [
        {
          title: "Reading the direction the wrong way round",
          body: "\"Where is the start from him\" and \"where is he from the start\" are opposite answers. If he is North-East of the start, the start is South-West of him.",
        },
        {
          title: "Adding the walk instead of the totals",
          body: "The distance walked is the sum of every leg, but the distance from the start uses only the two totals. Walking 12 km north and 12 km south ends where it began.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9dipa-turns",
      name: "Left and right turns",
      intuition:
        "A right turn is a quarter turn clockwise; a left turn is a quarter turn anticlockwise. Go round the compass N, E, S, W for right turns and N, W, S, E for left turns. Two turns the same way leave you facing back the way you came.",
      definition:
        "- **Right turn:** N to E, E to S, S to W, W to N.\n" +
        "- **Left turn:** N to W, W to S, S to E, E to N.\n" +
        "- Two left turns, or two right turns, make you face the **opposite** way.\n" +
        "- A left turn and then a right turn bring you back to your **first** direction.",
      table: {
        columns: ["Facing", "After a right turn", "After a left turn"],
        rows: [
          { cells: ["North", "East", "West"] },
          { cells: ["East", "South", "North"] },
          { cells: ["South", "West", "East"] },
          { cells: ["West", "North", "South"] },
        ],
        caption: "Three right turns are the same as one left turn.",
      },
      selfCheckExample: {
        prompt: "Facing East, you turn right and then right again. Which way are you facing now?",
        steps: ["East to South, then South to West."],
        answer: "West",
      },
      practiceSet: [
        { prompt: "Facing North, you turn right. Which way are you facing now?", answer: "East" },
        { prompt: "Facing South, you turn left. Which way are you facing now?", answer: "East" },
        { prompt: "Facing West, you turn left and then left again. Which way are you facing now?", answer: "East" },
        { prompt: "Facing North, you turn right three times. Which way are you facing now?", answer: "West" },
      ],
      pyqExampleId: "f00383d6-dbec-46ee-abf2-ee2627ef17cb",
      traps: [
        {
          title: "Turning left as if you faced north",
          body: "A left turn depends on which way you face. Facing South, a left turn takes you to East, not West.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9dipa-clock",
      name: "Directions on a clock face",
      intuition:
        "Lay the clock on a map. Once you know where one number points, the rest follow: going clockwise round the dial is turning clockwise on the compass. Each 3 hours is a quarter turn (90°), and each hour and a half is 45°.",
      definition:
        "- The compass clockwise: **N, NE, E, SE, S, SW, W, NW**, each 45° from the next.\n" +
        "- On a clock, **3 hours = 90°** (two compass steps), and **1½ hours = 45°** (one step).\n" +
        "- Find where **12** points, then turn clockwise for 3, 6 and 9.\n" +
        "- At 3 o'clock the hour hand is 90° **clockwise** from the minute hand; at 9 o'clock it is 90° **anticlockwise**.",
      table: {
        columns: ["If 12 points", "3 points", "6 points", "9 points"],
        rows: [
          { cells: ["North", "East", "South", "West"] },
          { cells: ["East", "South", "West", "North"] },
          { cells: ["West", "North", "East", "South"] },
          { cells: ["North-West", "North-East", "South-East", "South-West"] },
        ],
        caption: "Turning the whole clock does not change the angle between its hands.",
      },
      selfCheckExample: {
        prompt: "On a clock, the 12 points West. Which way does the 3 point?",
        steps: ["3 is a quarter turn clockwise from 12, and a quarter turn clockwise from West is North."],
        answer: "North",
      },
      practiceSet: [
        { prompt: "On a clock, the 12 points South. Which way does the 6 point?", answer: "North" },
        { prompt: "On a clock, the 3 points North. Which way does the 12 point?", answer: "West", method: "12 is a quarter turn anticlockwise from 3." },
        { prompt: "At 9 o'clock the minute hand points East. Which way does the hour hand point?", answer: "North" },
        { prompt: "On a clock, the 12 points North-West. Which way does the 3 point?", answer: "North-East" },
      ],
      pyqExampleId: "ff4a1b9f-ae89-479d-832c-23f5b17dd22a",
      traps: [
        {
          title: "Turning the wrong way round the dial",
          body: "Going from 12 to 3 is clockwise. If 12 points West, 3 points North, not South.",
        },
        {
          title: "Answering the hand instead of its opposite",
          body: "Read the question to the end. If it asks for the direction opposite to a hand, find the hand's direction first, then turn it half way round.",
        },
      ],
    },
  ],
};
