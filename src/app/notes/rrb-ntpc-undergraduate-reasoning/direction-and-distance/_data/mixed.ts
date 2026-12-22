import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_DD_MIXED_NOTE: SubtopicNote = {
  subtopicName: "Mixed Turns and Positions",
  title: "Mixed Turns and Positions",
  oneLineDefinition:
    "Longer routes that mix left and right turns are traced leg by leg or settled by direction totals, and the same grid with diagonal names tells where one town lies from another.",
  whyItMatters:
    "Fourteen questions in the bank, all MODERATE: eleven routes of six or seven legs with at least one opposite turn, and three town-position puzzles. An opposite turn breaks the four-turn shortcut, so every facing has to be written down before any adding.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruddmx-facing",
      name: "Write the facing after every turn",
      intuition:
        "Once a left turn appears among right turns, the route stops being a neat spiral and no shortcut on leg numbers is safe. The sure way is quick in practice: beside each leg write the direction it goes, then move the point or add the totals.",
      definition:
        "1. Write the legs in a column. Beside each, write its facing: the facing of the leg before it, turned right (clockwise) or left (anticlockwise).\n" +
        "2. An opposite turn resets nothing. A left after a run of rights is still one quarter turn from the leg just driven.\n" +
        "3. Move the point from \\((0, 0)\\) leg by leg, or skip the points and add each direction's legs (next concept).\n" +
        "4. Read the question's last words: the answer is the way back to the start, the opposite of where P lies.\n" +
        "5. **Fast route:** a left followed by a right (or a right followed by a left) leaves the facing as it was, so the leg after such a pair runs the same way as the leg before it.",
      authoredExample: {
        prompt:
          "Om starts from Point A and drives 12 km towards the north. He turns right and drives 10 km, turns right and drives 20 km, turns right and drives 14 km, turns right and drives 5 km, turns left and drives 1 km, and takes a final right turn to drive 3 km to Point P. How far, and in which direction, must he drive to reach A?",
        steps: [
          "Facings: North 12, East 10, South 20, West 14, North 5, West 1 (left from North), North 3 (right from West).",
          "Points: \\((0, 12)\\), \\((10, 12)\\), \\((10, -8)\\), \\((-4, -8)\\), \\((-4, -3)\\), \\((-5, -3)\\), \\((-5, 0)\\).",
          "P is 5 km west of A, so the way back is 5 km to the east.",
        ],
        answer: "5 km to the east",
      },
      selfCheckExample: {
        prompt:
          "Zoya starts from Point A and drives 8 km towards the east. She turns left and drives 11 km, turns left and drives 15 km, turns left and drives 13 km, turns right and drives 3 km, and takes a final right turn to drive 2 km to Point P. How far, and in which direction, must she drive to reach A?",
        steps: [
          "Facings: East 8, North 11, West 15, South 13, West 3 (right from South), North 2 (right from West).",
          "Points: \\((8, 0)\\), \\((8, 11)\\), \\((-7, 11)\\), \\((-7, -2)\\), \\((-10, -2)\\), \\((-10, 0)\\).",
          "P is 10 km west of A, so she drives 10 km to the east.",
        ],
        answer: "10 km to the east",
      },
      practiceSet: [
        { prompt: "You face North, turn right, and then turn left. Which way do you face?", answer: "North" },
        {
          prompt: "A driver going West turns left, drives a while, and then turns right. Which way does the new leg go?",
          answer: "West",
        },
        {
          prompt:
            "Pooja drives 5 km east, turns left and drives 8 km, turns right and drives 3 km, then turns right and drives 8 km. Where is she from her starting point?",
          answer: "8 km east of the start",
          method: "Facings: East 5, North 8, East 3, South 8. The north and south legs cancel; East totals 8.",
        },
        {
          prompt:
            "In a route, a left turn comes right after three right turns. Can the answer be read from legs two and four alone?",
          answer: "No: an opposite turn breaks the four-turn pattern, so write each facing and trace the route.",
        },
      ],
      pyqExampleId: "871c2d5e-0278-4114-84e0-4646f4f2a937",
      traps: [
        {
          title: "Turning from the start direction after a long run",
          body:
            "Each turn is a quarter turn from the leg just driven. After legs going North, East, South and West, a left turn faces South, whatever direction the route began in.",
        },
        {
          title: "Reading a lone left turn as a U-turn",
          body:
            "One left turn after a run of rights does not send you back the way you came. It is a quarter turn anticlockwise from the current facing; only two quarter turns make a U-turn.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruddmx-totals",
      name: "Add up the legs going each way",
      intuition:
        "Legs going the same way add, and legs going opposite ways cancel. Once every leg has its facing, add all the east legs and all the west legs, all the north and all the south. The two differences place P, with no point-by-point arithmetic and fewer slips when the numbers are big.",
      definition:
        "1. Write each leg's facing (concept above).\n" +
        "2. East total minus West total gives the east-west gap. North total minus South total gives the north-south gap.\n" +
        "3. A gap of 0 means P is on that line through the start. In every bank route one gap is 0, so the other gap is the shortest distance back.\n" +
        "4. The bigger total names the side P is on; the way back is the other direction.\n" +
        "5. **Fast route:** the four options are close numbers that print both directions. When every option names the same line (all east or west, or all north or south), total only that line and stop.",
      formula: {
        label: "Gaps from direction totals",
        latex: "\\text{east-west gap} = E - W, \\qquad \\text{north-south gap} = N - S",
      },
      authoredExample: {
        prompt:
          "Harsh starts from Point Y and drives 40 km towards the south. He turns right and drives 27 km, turns right and drives 62 km, turns right and drives 48 km, turns left and drives 22 km, and then turns left to drive 21 km to Point Z. How far, and in which direction, must he drive to reach Y?",
        steps: [
          "Facings: South 40, West 27 (right from South), North 62, East 48, North 22 (left from East), West 21 (left from North).",
          "East total 48; West total \\(27 + 21 = 48\\). The east-west gap is 0.",
          "North total \\(62 + 22 = 84\\); South total 40. Z is \\(84 - 40 = 44\\) km north of Y.",
          "The way back is 44 km towards south.",
        ],
        answer: "44 km towards south",
      },
      selfCheckExample: {
        prompt:
          "Nisha starts from Point Y and drives 30 km towards the east. She turns left and drives 24 km, turns left and drives 52 km, turns left and drives 24 km, and then turns right to drive 14 km to Point Z. How far, and in which direction, must she drive to reach Y?",
        steps: [
          "Facings: East 30, North 24, West 52, South 24, West 14 (right from South).",
          "North 24 and South 24 cancel. West total \\(52 + 14 = 66\\) against East 30 leaves 36 km west.",
          "Z is 36 km west of Y, so she drives 36 km towards east.",
        ],
        answer: "36 km towards east",
      },
      practiceSet: [
        {
          prompt:
            "A route's legs total 34 km east and 53 km west, and its north and south legs cancel. Where is the end point from the start?",
          answer: "19 km west of the start",
        },
        {
          prompt: "A route's north legs total 41 km and its south legs total 41 km. Where does the end point lie?",
          answer: "On the east-west line through the start",
        },
        {
          prompt: "Point Z lies 27 km south of Point Y. How far, and which way, must the driver go to reach Y?",
          answer: "27 km towards north",
        },
        {
          prompt:
            "A driver goes 20 km north, 12 km east, 33 km south and 12 km west. Where is the end point from the start?",
          answer: "13 km south of the start",
          method: "East and west cancel; South 33 beats North 20 by 13.",
        },
      ],
      pyqExampleId: "bc79941e-cf59-4833-b082-7a9e4bd12059",
      traps: [
        {
          title: "Adding a leg to the wrong total",
          body:
            "A leg goes into the total of its own facing, so write every facing before adding. One leg filed under East instead of West moves the answer by twice that leg's length.",
        },
        {
          title: "Taking the smaller total as P's side",
          body:
            "The bigger total names the side P is on. With 70 km of west legs against 52 km of east legs, P is 18 km west, so the way back is east.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruddmx-position",
      name: "Where one town lies from another",
      intuition:
        "Position puzzles give no distances, only statements such as 'Town B is to the east of Town A'. Put each town on the same grid as a route, one statement at a time. The diagonal names, such as north-east, come from comparing two towns' rows and columns.",
      definition:
        "1. The eight directions, going clockwise: North, North-East, East, South-East, South, South-West, West, North-West. North-East lies between North and East, and so on.\n" +
        "2. 'X is to the west of Y' puts X on Y's row, to its left. 'X is to the north of Y' puts X in Y's column, above it.\n" +
        "3. 'X is to the north-east of Y' puts X both above Y and to its right.\n" +
        "4. Place the first town at the centre, then each new town from one already placed. When a statement links two towns already placed, use it to settle which side a town lies on.\n" +
        "5. 'The position of X with respect to Y' stands at Y and looks at X. Compare rows for north or south and columns for east or west, then join the two words.\n" +
        "6. **Fast route:** the reverse direction is the diagonal opposite. If X is south-west of Y, then Y is north-east of X, and the reverse is always among the options, so strike it once you know which town you stand at.",
      authoredExample: {
        prompt:
          "Town B is to the east of Town A. Town C is to the north of Town B. Town D is to the west of Town C, and Town D is to the north of Town A. What is the position of Town B with respect to Town D?",
        steps: [
          "Put A at the centre, and B on A's row to the east.",
          "C is directly above B.",
          "D is on C's row (west of C) and in A's column (north of A), so D sits directly above A.",
          "Seen from D, B is lower (south) and to the right (east).",
        ],
        answer: "South-east",
      },
      selfCheckExample: {
        prompt:
          "Town W is to the south of Town X. Town Y is to the east of Town W. Town Z is to the north of Town Y, and Town X is to the west of Town Z. What is the position of Town W with respect to Town Z?",
        steps: [
          "X at the centre, W directly below it, Y on W's row to the east.",
          "Z is above Y and on X's row, so Z is directly east of X.",
          "Seen from Z, W is lower (south) and to the left (west).",
        ],
        answer: "South-west",
      },
      practiceSet: [
        {
          prompt:
            "Town E is to the north of Town F, and Town F is to the west of Town G. Is Town E to the north-west or the north-east of Town G?",
          answer: "North-west",
        },
        {
          prompt: "Town U is to the south-east of Town V. What is the position of Town V with respect to Town U?",
          answer: "North-west",
        },
        { prompt: "Which direction lies between South and West?", answer: "South-west" },
        {
          prompt:
            "Town F is to the east of Town G, and Town H is to the south of Town F. What is the position of Town H with respect to Town G?",
          answer: "South-east",
        },
      ],
      pyqExampleId: "757cd9ad-0abf-4e2a-8ef4-fb23aa1222af",
      traps: [
        {
          title: "Answering from the wrong town",
          body:
            "'The position of X with respect to Y' stands at Y and looks at X. Reading it from X gives the reverse direction, and the reverse is always one of the options.",
        },
        {
          title: "Placing a diagonal town on a straight line",
          body:
            "'Town Q is to the south-west of Town P' puts Q both below and to the left of P, never directly below it. Keep both differences when you place it.",
        },
        {
          title: "Placing a town from one statement when two name it",
          body:
            "When a town is named in two statements, it must satisfy both. Place it only where both are true; the second statement is usually the one that decides the answer.",
        },
      ],
    },
  ],
};
