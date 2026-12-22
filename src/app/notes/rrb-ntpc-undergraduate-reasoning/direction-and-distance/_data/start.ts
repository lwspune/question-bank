import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_DD_START_NOTE: SubtopicNote = {
  subtopicName: "Distance from the Start",
  title: "Distance from the Start",
  oneLineDefinition:
    "A driver goes five legs with four turns the same way; find where the end point lies from the start, then drive the opposite way to get back.",
  whyItMatters:
    "Eighteen questions in the bank, nine EASY and nine MODERATE: nine routes turn right four times and nine turn left four times. In every one the first, third and fifth legs cancel, so the gap is the difference of legs two and four, and the answer names the way back, not the side the end point is on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruddst-compass",
      name: "Right turns go clockwise, left turns go anticlockwise",
      intuition:
        "Picture yourself on a map with North at the top. A right turn swings you a quarter turn clockwise and a left turn a quarter turn anticlockwise. What you face after a turn depends only on what you faced just before it, never on where you are standing.",
      definition:
        "1. Draw the compass once: North at the top, East to the right, South at the bottom, West to the left. Every turn is a quarter turn (90 degrees) unless the question says otherwise.\n" +
        "2. **Right turn:** North becomes East, East becomes South, South becomes West, West becomes North.\n" +
        "3. **Left turn:** North becomes West, West becomes South, South becomes East, East becomes North.\n" +
        "4. Two turns the same way make you face the opposite direction. Four turns the same way bring you back to the first facing.\n" +
        "5. A left and a right in a row cancel: you face the way you faced before the pair.\n" +
        "6. **Fast route:** in a five-leg route with four right turns or four left turns, legs one, three and five lie on one line and legs two and four on the other. Work out only the facing of leg two; leg four is its opposite.",
      authoredExample: {
        prompt: "Sunil faces South. He turns right, then right again, then left. Which way does he face now?",
        steps: [
          "South, turned right (clockwise), faces West.",
          "West, turned right, faces North.",
          "North, turned left (anticlockwise), faces West.",
        ],
        answer: "West",
      },
      selfCheckExample: {
        prompt: "A cyclist sets off towards the West and makes three left turns. Which way does she face at the end?",
        steps: [
          "West, turned left, faces South.",
          "South, turned left, faces East.",
          "East, turned left, faces North.",
        ],
        answer: "North",
      },
      practiceSet: [
        { prompt: "You face East and turn right. Which way do you face?", answer: "South" },
        { prompt: "You face North and turn left twice. Which way do you face?", answer: "South" },
        {
          prompt: "You face West and make four right turns. Which way do you face at the end?",
          answer: "West",
          method: "Four quarter turns the same way make a full circle.",
        },
        {
          prompt: "A man faces South, turns left and then turns right. Which way does he face?",
          answer: "South",
          method: "Left from South is East; right from East is South again.",
        },
      ],
      traps: [
        {
          title: "Turning left from South to West",
          body:
            "A left turn from South faces East. Picture yourself walking down the map: your left hand points to the east side. Only from North does a left turn face West.",
        },
        {
          title: "Turning from the first direction of the route",
          body:
            "Each turn starts from the facing of the leg just driven, not from the direction the route began in. Write the new facing beside every leg as you go.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruddst-grid",
      name: "Plot each leg as a point on a grid",
      intuition:
        "Take the start as (0, 0), East as plus x and North as plus y. Each leg slides the point along one line. After the last leg the point's two numbers say exactly where the end point is, and the way back is simply the opposite of that.",
      definition:
        "1. Start at \\((0, 0)\\). East adds to x, West takes from x, North adds to y, South takes from y.\n" +
        "2. Write the facing of each leg (concept above), then move the point by the leg's length.\n" +
        "3. At the end, P is \\((x, y)\\). If y is 0, P lies on the east-west line through the start: a negative x means West, a positive x East. If x is 0, P lies on the north-south line.\n" +
        "4. The shortest distance back is the number that is not 0. If both were non-zero, the gap would be \\(\\sqrt{x^2 + y^2}\\), but no route in this bank ends off a line.\n" +
        "5. **The way back is the opposite of where P lies.** P 4 km south of A means drive 4 km north. The options print both, so read the question's last words: which direction should he drive to reach A.\n" +
        "6. **Fast route:** skip the in-between points and total one line at a time: the north legs against the south legs, the east legs against the west legs.",
      formula: {
        label: "Gap when the end point is off both lines",
        latex: "d = \\sqrt{x^2 + y^2}",
      },
      authoredExample: {
        prompt:
          "Kavya starts from Point A and drives 11 km towards the east. She turns right and drives 8 km, turns right and drives 15 km, turns right and drives 13 km, and takes a final right turn to drive 4 km to Point P. How far, and in which direction, must she drive to reach A?",
        steps: [
          "East 11: \\((11, 0)\\). Right from East is South, 8: \\((11, -8)\\).",
          "Right from South is West, 15: \\((-4, -8)\\). Right from West is North, 13: \\((-4, 5)\\).",
          "Right from North is East, 4: P is \\((0, 5)\\).",
          "P is 5 km north of A, so the way back is 5 km to the south.",
        ],
        answer: "5 km to the south",
      },
      selfCheckExample: {
        prompt:
          "Rohit starts from Point A and drives 2 km towards the north. He turns right and drives 9 km, turns right and drives 12 km, turns right and drives 5 km, and takes a final right turn to drive 10 km to Point P. How far, and in which direction, must he drive to reach A?",
        steps: [
          "North 2: \\((0, 2)\\). East 9: \\((9, 2)\\). South 12: \\((9, -10)\\).",
          "West 5: \\((4, -10)\\). North 10: P is \\((4, 0)\\).",
          "P is 4 km east of A, so he drives 4 km to the west.",
        ],
        answer: "4 km to the west",
      },
      practiceSet: [
        {
          prompt: "A point starts at (0, 0) and moves 5 km west and then 8 km north. What are its coordinates?",
          answer: "\\((-5, 8)\\)",
        },
        {
          prompt: "A route starts at Point A, taken as (0, 0), and ends at P = (0, \\(-7\\)). Where is P from A?",
          answer: "7 km south of A",
        },
        {
          prompt: "P lies 9 km west of A. Which way, and how far, must the driver go to reach A?",
          answer: "9 km to the east",
        },
        {
          prompt:
            "Meera drives 8 km north, turns right and drives 5 km, then turns right and drives 8 km. Where is she from her starting point?",
          answer: "5 km east of the start",
          method: "North 8, East 5, South 8: the north and south legs cancel.",
        },
      ],
      pyqExampleId: "d01fe7ed-fb86-49ce-9601-d26b4c952bd9",
      traps: [
        {
          title: "Answering where P is, not where to drive",
          body:
            "The question asks for the way back. If P is 10 km east of A, the answer is 10 km to the west; the option '10 km to the East' is printed to catch exactly this slip.",
        },
        {
          title: "Mixing up the minus directions",
          body:
            "South and West are the negative directions. A point at \\((-3, 0)\\) is 3 km west of the start, so the way back from it is east.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruddst-legs",
      name: "Four turns the same way: legs two and four decide",
      intuition:
        "With four turns the same way, the five legs run: the start direction, across, back, across the other way, and the start direction again. In every bank question of this kind the first, third and fifth legs cancel, so the end point sits on the cross line and its distance is the gap between leg two and leg four.",
      definition:
        "1. Name the legs a, b, c, d and e in order.\n" +
        "2. Along the start line the net is \\(a - c + e\\). Across it the net is \\(b - d\\).\n" +
        "3. **Check first** that \\(a - c + e = 0\\). If it is, P is on the cross line and the distance back is the difference of b and d.\n" +
        "4. P lies on the side of the longer of legs two and four, so the way back is the direction of the shorter one. In all 18 bank questions leg four is the longer, so the answer runs in leg two's direction.\n" +
        "5. Leg two's direction is one turn from the start: start North and turn right, leg two goes East; start North and turn left, it goes West.\n" +
        "6. **When it breaks:** if \\(a - c + e\\) is not 0, P is off the cross line, so trace the whole route on the grid. An opposite turn (a left among rights) breaks the pattern too.",
      formula: {
        label: "Five legs, four turns the same way",
        latex: "\\text{start line: } a - c + e, \\qquad \\text{cross line: } b - d",
      },
      authoredExample: {
        prompt:
          "Farhan starts from Point A and drives 14 km towards the west. He turns left and drives 6 km, turns left and drives 20 km, turns left and drives 17 km, and takes a final left turn to drive 6 km to Point P. How far, and in which direction, must he drive to reach A?",
        steps: [
          "Facings: West 14, South 6 (left from West), East 20, North 17, West 6.",
          "Start line: \\(14 - 20 + 6 = 0\\), so P is on the north-south line through A.",
          "Cross line: leg four (North 17) is longer than leg two (South 6) by \\(17 - 6 = 11\\) km, so P is 11 km north of A.",
          "The way back is leg two's direction: 11 km to the south.",
        ],
        answer: "11 km to the south",
      },
      selfCheckExample: {
        prompt:
          "Leela starts from Point A and drives 6 km towards the north. She turns left and drives 12 km, turns left and drives 11 km, turns left and drives 15 km, and turns left again to drive 5 km to Point P. How far, and in which direction, must she drive to reach A?",
        steps: [
          "Facings: North 6, West 12, South 11, East 15, North 5.",
          "Start line: \\(6 - 11 + 5 = 0\\). Cross line: East 15 beats West 12 by 3 km, so P is 3 km east of A.",
          "She drives back 3 km to the west, the direction of leg two.",
        ],
        answer: "3 km to the west",
      },
      practiceSet: [
        {
          prompt:
            "A five-leg route with four right turns has legs of 8, 3, 12, 7 and 4 km. Does the end point lie on the start line or the cross line, and how far from the start?",
          answer: "On the cross line, 4 km from the start",
          method: "\\(8 - 12 + 4 = 0\\), and \\(7 - 3 = 4\\).",
        },
        { prompt: "A route starts towards the East and the first turn is a left. Which way does leg two go?", answer: "North" },
        {
          prompt:
            "A route starts towards the south and turns right four times. Leg two is 6 km, leg four is 11 km, and legs one, three and five cancel. How far, and which way, must the driver go to return?",
          answer: "5 km to the west",
          method: "Leg two goes West and leg four East; East is longer by 5 km, so P is east and the way back is west.",
        },
        {
          prompt:
            "In a four-left-turn route, legs one, three and five are 7, 12 and 4 km. Can the end point be found from legs two and four alone?",
          answer: "No: \\(7 - 12 + 4 = -1\\), so P is off the cross line and the whole route must be traced.",
        },
      ],
      pyqExampleId: "5db71db8-beed-451c-bffa-d2107134cba5",
      traps: [
        {
          title: "Skipping the check on legs one, three and five",
          body:
            "The difference of legs two and four is the answer only when \\(a - c + e = 0\\). Test it before you trust the shortcut; it takes a second.",
        },
        {
          title: "Turning the cross direction the wrong way",
          body:
            "Leg two's direction comes from the first turn. Start West and turn left, and leg two goes South; the same start with a right turn goes North. A slip here picks the opposite option.",
        },
        {
          title: "Driving back in the longer leg's direction",
          body:
            "When leg four is longer, P lies on leg four's side, so the way back runs the other way, in leg two's direction.",
        },
      ],
    },
  ],
};
