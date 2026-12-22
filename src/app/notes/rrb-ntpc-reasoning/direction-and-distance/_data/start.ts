import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_DD_START_NOTE: SubtopicNote = {
  subtopicName: "Distance from the Start",
  title: "Distance from the Start",
  oneLineDefinition:
    "A walk or a drive of right-angle turns, some left and some right, solved by naming the direction faced after every turn and keeping the position as two numbers, East and North.",
  whyItMatters:
    "Nine questions in the bank, six EASY and three MODERATE. Five ask how far and which way to drive to get back to the start, and four ask where the end point lies. Every later shortcut in this chapter rests on the turn table and the x-y count taught here, and the marks are lost on a turn read from the page instead of from the walker.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbddds-turns",
      name: "Left and right turns: which way you face next",
      intuition:
        "A left or right turn is a quarter turn from the way the walker is facing at that moment, not from the top of your page. Someone walking South has East on their left hand. Picture the four directions on a clock face, North at 12, East at 3, South at 6 and West at 9: a right turn moves one step clockwise and a left turn moves one step back.",
      definition:
        "- **Clockwise order:** North, East, South, West, then North again.\n" +
        "- **Right turn:** the next direction in that list. **Left turn:** the one before it.\n" +
        "- **The turn table:** facing North, left is West and right is East. Facing East, left is North and right is South. Facing South, left is East and right is West. Facing West, left is South and right is North.\n" +
        "- Two turns the same way make a U-turn: the walker now faces the opposite way.\n" +
        "- A left followed by a right (or a right followed by a left) brings the walker back to the direction faced before the pair.\n" +
        "- **Fast route:** say the new direction aloud after every turn and write its first letter above that leg. Five legs give five letters, such as N W S E N.",
      authoredExample: {
        prompt:
          "Asha is walking towards the West. She turns right, then right again, then left. Which direction is she facing now?",
        steps: [
          "Facing West, a right turn is one step clockwise: North.",
          "Facing North, a right turn gives East.",
          "Facing East, a left turn is one step back: North.",
        ],
        answer: "North",
      },
      selfCheckExample: {
        prompt:
          "Ravi is walking towards the South. He turns left, then left again, then right. Which direction is he facing now?",
        steps: [
          "Facing South, a left turn is one step back: East.",
          "Facing East, a left turn gives North.",
          "Facing North, a right turn gives East.",
        ],
        answer: "East",
      },
      practiceSet: [
        {
          prompt: "A man walking towards the East turns left. Which direction is he facing now?",
          answer: "North",
        },
        {
          prompt: "A woman walking towards the South turns right. Which direction is she facing now?",
          answer: "West",
        },
        {
          prompt: "A boy walking towards the North turns left twice. Which direction is he facing now?",
          answer: "South",
          method: "Two turns the same way are a U-turn.",
        },
        {
          prompt:
            "A girl walking towards the West turns right, then left, then left. Which direction is she facing now?",
          answer: "South",
          method: "Right then left returns her to West; one more left from West gives South.",
        },
      ],
      pyqExampleId: "e0e45b55-67c2-4696-a533-1918e1df32ed",
      traps: [
        {
          title: "Turning by the page instead of by the walker",
          body:
            "On paper, left is always towards West. For a walker facing South, left is East. Read every turn from the direction the walker faces at that moment, using the turn table.",
        },
        {
          title: "Turning from the first direction every time",
          body:
            "Each turn starts from the direction just reached, not from the direction the walk began in. After North and a left turn the walker faces West, and the next left is from West, which gives South.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbddds-grid",
      name: "Keeping the position as two numbers",
      intuition:
        "Put the start at \\((0, 0)\\), with East to the right and North at the top. A leg towards East or West changes only the first number, and a leg towards North or South changes only the second. So a long route turns into two short sums, and nothing has to be drawn to scale.",
      definition:
        "- Start at \\((0, 0)\\). East adds to \\(x\\), West takes away from \\(x\\). North adds to \\(y\\), South takes away from \\(y\\).\n" +
        "- After each leg, write the new point. A five-leg drive is five short points.\n" +
        "- **Fast route:** once the letters are written over the legs, add all the East legs and take away all the West legs; do the same for North and South. Legs on one line can be added in any order.\n" +
        "- **Reading the point:** \\(x\\) above 0 is East of the start and below 0 is West; \\(y\\) above 0 is North and below 0 is South.\n" +
        "- A point with \\(x = 0\\) lies due North or due South of the start; a point with \\(y = 0\\) lies due East or due West.",
      formula: {
        label: "Position after all the legs",
        latex: "x = \\text{East} - \\text{West} \\qquad y = \\text{North} - \\text{South}",
        symbols: [
          { symbol: "\\(x\\)", meaning: "how far East of the start (a minus value means West)" },
          { symbol: "\\(y\\)", meaning: "how far North of the start (a minus value means South)" },
        ],
      },
      authoredExample: {
        prompt:
          "Meena walks 5 km North, turns right and walks 3 km, turns right and walks 13 km, then turns left and walks 2 km. Where does she end, as a point \\((x, y)\\) with East and North positive?",
        steps: [
          "5 km North: \\((0, 5)\\).",
          "Right from North is East, 3 km: \\((3, 5)\\).",
          "Right from East is South, 13 km: \\((3, -8)\\).",
          "Left from South is East, 2 km: \\((5, -8)\\).",
        ],
        answer: "\\((5, -8)\\): 5 km East and 8 km South of the start",
      },
      selfCheckExample: {
        prompt:
          "Arun walks 10 m West, turns left and walks 3 m, turns left and walks 5 m, then turns left and walks 3 m. Where does he end, as a point \\((x, y)\\) with East and North positive?",
        steps: [
          "10 m West: \\((-10, 0)\\).",
          "Left from West is South, 3 m: \\((-10, -3)\\).",
          "Left from South is East, 5 m: \\((-5, -3)\\).",
          "Left from East is North, 3 m: \\((-5, 0)\\).",
        ],
        answer: "\\((-5, 0)\\): 5 m due West of the start",
      },
      practiceSet: [
        {
          prompt:
            "A route has legs of 5 km East, 2 km North, 8 km West and 9 km North. Where does it end, as a point \\((x, y)\\) with East and North positive?",
          answer: "\\((-3, 11)\\)",
          method: "\\(x = 5 - 8\\), \\(y = 2 + 9\\).",
        },
        {
          prompt:
            "Neha walks 3 km North, then 3 km East, then 3 km South, then 1 km West. Where is she from her start?",
          answer: "2 km due East",
        },
        {
          prompt:
            "A route has legs of 10 km North, 5 km West, 2 km South and 5 km East. Where is the end from the start?",
          answer: "8 km due North",
          method: "The East and West legs cancel; \\(10 - 2 = 8\\).",
        },
        {
          prompt:
            "A walker goes 12 m South, then 7 m East, then 12 m North. Where is the walker from the start?",
          answer: "7 m due East",
        },
      ],
      pyqExampleId: "d616d8df-107d-46f4-afd6-13cefd44d8e5",
      traps: [
        {
          title: "Adding a West or South leg",
          body:
            "West and South legs are taken away, never added. A route of 9 km North and 4 km South ends 5 km North of the start, not 13 km.",
        },
        {
          title: "Stopping before the short last leg",
          body:
            "In the drive questions of this chapter the final leg is only 1 to 15 km, and it is the leg that brings the point onto a line through the start. Leaving it out gives an option that looks right and is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbddds-back",
      name: "Reading the answer: how far, which side and the way back",
      intuition:
        "Once the end point is two numbers, the question asks one of two things. Where is the end point seen from the start? Or which way must the driver go to get back? These are opposite answers with the same distance, and the options always offer both.",
      definition:
        "- **On a line through the start** (one number is 0): the distance is the other number, without its sign.\n" +
        "- **Off both lines:** the shortest distance is the straight line back, by Pythagoras, and the direction is a corner. \\(x\\) and \\(y\\) both positive is North-East; \\(x\\) negative and \\(y\\) positive is North-West; \\(x\\) positive and \\(y\\) negative is South-East; both negative is South-West.\n" +
        "- **'Where is P from A?'** gives the side P lies on, read from the signs of its point.\n" +
        "- **'Which way to drive to reach A again?'** is the opposite: East and West swap, North and South swap, North-East and South-West swap, North-West and South-East swap.\n" +
        "- **Option elimination:** the options often pair one distance with two opposite directions (8 km East and 8 km West). Fix the number from the sums first, then decide the direction once, slowly.",
      formula: {
        label: "Shortest distance from the start",
        latex: "d = \\sqrt{x^2 + y^2}",
        symbols: [
          { symbol: "\\(x\\)", meaning: "the East number of the end point" },
          { symbol: "\\(y\\)", meaning: "the North number of the end point" },
          { symbol: "\\(d\\)", meaning: "the straight-line distance between the start and the end point" },
        ],
      },
      authoredExample: {
        prompt:
          "Kiran drives 20 km North, turns right and drives 9 km, turns right and drives 32 km, then turns left and drives 7 km and stops. How far (shortest distance) and in which direction should she drive to reach her start again?",
        steps: [
          "Directions over the legs: North, East (right of North), South (right of East), East (left of South).",
          "\\(x = 9 + 7 = 16\\); \\(y = 20 - 32 = -12\\). The end point is \\((16, -12)\\), South-East of the start.",
          "\\(d = \\sqrt{16^2 + 12^2} = \\sqrt{400} = 20\\) km.",
          "The way back is opposite to South-East.",
        ],
        answer: "20 km towards the North-West",
      },
      selfCheckExample: {
        prompt:
          "Tara drives 14 km South, turns left and drives 6 km, turns left and drives 14 km, then turns right and drives 5 km and stops. How far and in which direction should she drive to reach her start again?",
        steps: [
          "Directions: South, East (left of South), North (left of East), East (right of North).",
          "\\(x = 6 + 5 = 11\\); \\(y = -14 + 14 = 0\\). She is 11 km due East of the start.",
          "The way back is opposite to East.",
        ],
        answer: "11 km towards the West",
      },
      practiceSet: [
        {
          prompt:
            "A car stops at the point \\((8, 15)\\) from its start, with East and North positive. How far is it from the start, and on which side?",
          answer: "17 km, North-East",
          method: "\\(\\sqrt{64 + 225} = \\sqrt{289} = 17\\).",
        },
        {
          prompt:
            "A car stops 7 km due South of its starting point. How far and in which direction must it drive to return?",
          answer: "7 km towards the North",
        },
        {
          prompt:
            "A walker ends at the point \\((-5, -12)\\) from the start, with East and North positive. How far and in which direction must the walker go to return?",
          answer: "13 km towards the North-East",
          method: "\\(\\sqrt{25 + 144} = 13\\); the end is South-West, so the way back is North-East.",
        },
        {
          prompt: "Point P is 4 km due West of point A. In which direction is A from P?",
          answer: "East",
        },
      ],
      pyqExampleId: "14b27e39-d493-4a1b-940b-282a6f5b60ec",
      traps: [
        {
          title: "Giving the end point's side when the question asks the way back",
          body:
            "If the end point is 6 km North of the start, the driver must go 6 km South to reach it again. 'Drive to reach A again' always wants the opposite of where the end point lies.",
        },
        {
          title: "Right distance, wrong direction",
          body:
            "Options such as '8 km to the east' and '8 km to the west' sit side by side. Getting the number right earns nothing on its own; read the last line of the question again before choosing the direction.",
        },
        {
          title: "Adding the two numbers instead of using Pythagoras",
          body:
            "An end point 9 km East and 12 km North of the start is 15 km away in a straight line, not 21 km. The shortest distance is the square root of the sum of the squares.",
        },
      ],
    },
  ],
};
