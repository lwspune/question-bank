import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_AA_DIRECTIONS_NOTE: SubtopicNote = {
  subtopicName: "Directions, Calendars, Cubes, Sets and Routes",
  title: "Directions, Calendars, Cubes, Sets and Routes",
  oneLineDefinition:
    "Draw directions with north up, move weekdays forward a year at a time, keep a cube's opposite faces apart, count roads at each place to trace a route, and fill set diagrams from the overlap outwards.",
  whyItMatters:
    "Twelve questions in the bank: six on directions, relations, calendars, clocks and the faces of a cube, three trace routes through a road map, and three count members of overlapping sets.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsaadi-place",
      name: "Directions, calendars, clocks and cube faces",
      intuition:
        "Each of these has a fixed frame: the compass, the seven-day week, the 360° of a dial, the six faces of a cube. Put the facts on the frame and read off the answer.",
      definition:
        "1. **Directions:** draw north at the top; a right turn is 90° clockwise, a left turn 90° anticlockwise.\n" +
        "2. **Calendars:** the same date falls one weekday later next year, or two later if 29 February comes in between.\n" +
        "3. **Dials on another scale:** one full turn is 360°; divide by the number of units in a turn to get degrees per unit.\n" +
        "4. **Cube faces:** opposite faces never touch; the four faces between two opposite faces form a band round the cube.\n" +
        "- Relations among several people: draw a tree with one generation per level.",
      authoredExample: {
        prompt: "15 August 2025 was a Friday. What day was 15 August 2026?",
        steps: [
          "2026 has no 29 February, so the date moves one weekday.",
        ],
        answer: "Saturday",
      },
      selfCheckExample: {
        prompt: "Facing north, you turn right, then right again, then left. Which way do you face?",
        steps: ["North, then east, then south, then east."],
        answer: "East",
      },
      practiceSet: [
        { prompt: "A dial is divided into 24 equal hours. How many degrees does the hour hand turn in one hour?", answer: "15°", method: "360 ÷ 24." },
        { prompt: "A cube's red face is opposite blue. Can red and blue both touch the yellow face?", answer: "Yes", method: "Yellow lies on the band between them." },
      ],
      pyqExampleId: "c159c756-1167-452f-a6c3-081f273f7751",
      traps: [
        {
          title: "Forgetting the leap day",
          body: "A year that passes 29 February moves a date two weekdays. Check each year between the two dates, not just the end years.",
        },
        {
          title: "Left and right after turning",
          body: "After a turn, 'left' and 'right' are taken from the new direction you face. Draw each turn rather than doing it in your head.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsaadi-route",
      name: "Routes through a road map",
      intuition:
        "Whether you can travel every road once depends only on how many roads meet at each place. Places with an odd number of roads are where such a route must begin and end.",
      definition:
        "1. Count the roads meeting at each place.\n" +
        "2. A walk along every road exactly once exists only if **0 or 2 places** have an odd number of roads.\n" +
        "3. With 2 odd places, the walk starts at one and ends at the other; with none, it can start anywhere and must end where it began.\n" +
        "4. Two maps drawn differently are the same if the places can be matched so that each has the same roads to the same neighbours.",
      authoredExample: {
        prompt: "Towns P, Q, R and S are joined by roads PQ, QR, RS, SP and PR. Can you drive along every road exactly once, and where must you start?",
        steps: [
          "Roads at each town: P 3, Q 2, R 3, S 2.",
          "Exactly two towns, P and R, are odd.",
        ],
        answer: "Yes, starting at P or R and ending at the other",
      },
      selfCheckExample: {
        prompt: "In a map, four places each have an odd number of roads. Can every road be walked exactly once?",
        steps: ["More than two odd places rules it out."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Five places are joined in a ring, each with exactly two roads. Can you walk every road once and come back to the start?", answer: "Yes", method: "No place is odd." },
      ],
      pyqExampleId: "ff7af9c2-dd26-4974-8ab0-40fec3764b26",
      traps: [
        {
          title: "Starting at an even place",
          body: "With two odd places, a start anywhere else leaves a road unwalked. The route must begin at one odd place and end at the other.",
        },
        {
          title: "Counting a road twice",
          body: "Each road adds one to the count at both its ends. Count from the map place by place, not by adding up roads in your head.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsaadi-sets",
      name: "Overlapping sets",
      intuition:
        "Draw a circle for each group and fill the overlap first. Every other region is then found by subtraction.",
      definition:
        "1. Draw the circles and write the number in the overlap first.\n" +
        "2. **Only A** = A − both.\n" +
        "3. When everyone is in at least one group, total = A + B − both.\n" +
        "4. With three groups, fill the centre (all three), then each 'two only' region, then each 'one only' region.",
      authoredExample: {
        prompt: "In a club of 60, everyone plays chess or carrom or both. 35 play chess and 40 play carrom. How many play both?",
        steps: [
          "35 + 40 counts the 'both' group twice.",
          "75 − 60.",
        ],
        answer: "15",
      },
      selfCheckExample: {
        prompt: "Of 30 students, 18 take Hindi and everyone takes Hindi or Sanskrit. How many take only Sanskrit?",
        steps: ["Those outside the Hindi circle take only Sanskrit.", "30 − 18."],
        answer: "12",
      },
      practiceSet: [
        { prompt: "25 people like tea, 20 like coffee and 10 like both. How many like only tea?", answer: "15", method: "25 − 10." },
      ],
      pyqExampleId: "55c5a62a-9b98-44ed-bcb3-41362858f08a",
      traps: [
        {
          title: "'Only' read as 'at all'",
          body: "'Enrolled for Spanish' includes those who also take the other subject. 'Only Spanish' leaves them out.",
        },
        {
          title: "Adding the groups for the total",
          body: "Members of both groups are counted in each. Subtract the overlap once to get the number of people.",
        },
      ],
    },
  ],
};
