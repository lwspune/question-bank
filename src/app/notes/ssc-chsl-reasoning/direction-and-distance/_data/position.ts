import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_DD_POSITION_NOTE: SubtopicNote = {
  subtopicName: "Distance from the Start",
  title: "Distance from the Start",
  oneLineDefinition:
    "Where a walker ends up compared with the starting point: total the legs going east and west, total the legs going north and south, and the two totals give both the distance and the direction.",
  whyItMatters:
    "Six questions in the bank, all from the 2025 shifts: five EASY and one MODERATE. Five of them end on a straight line from the start once opposite legs cancel; the sixth needs one right-angled triangle. The turn rules of the previous page tell you which way each leg goes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslddpo-cancel",
      name: "Cancelling opposite legs",
      intuition:
        "North and south pull against each other, and so do east and west. Keep two running totals, one for each pair, and the walk shrinks to at most two numbers however many legs it has.",
      definition:
        "- **East-west total** = distance walked east minus distance walked west. If it is positive the walker is to the east; if negative, to the west.\n" +
        "- **North-south total** = distance walked north minus distance walked south. Positive means north of the start, negative means south.\n" +
        "- Only opposite legs cancel. An east leg never cancels a north leg.\n" +
        "- If one total is zero, the walker is on a straight line from the start: the distance is the other total and the direction is its side.\n" +
        "- The distance from the start is not the distance walked. The distance walked is every leg added up.\n" +
        "- **Fast route:** in a three-leg walk whose first and last legs are equal and opposite, the answer is simply the middle leg, both its length and its direction.",
      formula: {
        label: "The two totals",
        latex: "x = E - W, \\quad y = N - S",
        symbols: [
          { symbol: "\\(x\\)", meaning: "east-west total, east counted positive" },
          { symbol: "\\(y\\)", meaning: "north-south total, north counted positive" },
          { symbol: "E, W, N, S", meaning: "the total distance walked east, west, north and south" },
        ],
      },
      authoredExample: {
        prompt: "Ravi walks 6 km south, then 14 km east, then 6 km north, then 3 km west. How far is he from the start, and in which direction?",
        steps: [
          "North-south total: 6 north minus 6 south is 0, so he is level with the start.",
          "East-west total: 14 east minus 3 west is 11 east.",
          "One total is zero, so the other total is the answer.",
        ],
        answer: "11 km to the east",
      },
      selfCheckExample: {
        prompt: "A girl walks 8 km east, 5 km north, 8 km west and 2 km south. How far is she from her start, and in which direction?",
        steps: [
          "East-west total: 8 east minus 8 west is 0.",
          "North-south total: 5 north minus 2 south is 3 north.",
        ],
        answer: "3 km to the north",
      },
      practiceSet: [
        { prompt: "A man walks 7 km west, 9 km north and 7 km east. How far is he from the start?", answer: "9 km" },
        { prompt: "A woman walks 6 km south, 10 km west and 6 km north. In which direction is she from the start?", answer: "West" },
        { prompt: "A boy walks 3 km east, 3 km north, 3 km west and 3 km south. How far is he from the start?", answer: "0 km: he is back at the start." },
        { prompt: "A man walks 5 km north, 2 km east and 5 km south. What total distance does he walk?", answer: "12 km", method: "Distance walked adds every leg; he ends only 2 km from the start." },
      ],
      pyqExampleId: "b3d66afc-c311-4c31-b7b2-21e94ae8d9b4",
      traps: [
        {
          title: "Giving the distance walked",
          body:
            "A walk of 9 km north, 4 km east and 9 km south covers 22 km, yet ends only 4 km from the start. When the question asks how far the walker is from the start, add opposite legs with signs, not every leg.",
        },
        {
          title: "Cancelling legs at right angles",
          body:
            "Only north against south and east against west cancel. After 3 km east and 3 km north a walker is not back at the start: he is off to the north-east.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslddpo-turns",
      name: "Walks given as turns",
      intuition:
        "Often the question names only the first direction and then says turn left or turn right. Before adding anything, turn each leg into a compass direction using the rules of the previous page; then the walk is an ordinary list of legs.",
      definition:
        "1. Write the first leg with its compass letter (N, E, S or W) and its length.\n" +
        "2. For each turn, find the new facing from the facing just before it, then write that letter above the next distance. \"Turns left and walks 5 m\" means turn first, then walk 5 m the new way.\n" +
        "3. Total east against west and north against south, exactly as with compass legs.\n" +
        "4. Answer what is asked. The direction the walker FACES at the end is not the direction the walker IS from the start.\n\n" +
        "**Fast route:** do not draw. A row of letters with numbers under them, such as E 20, N 7, E 15, S 7, is enough to total in your head.",
      authoredExample: {
        prompt:
          "Neha walks 12 m north, turns right and walks 5 m, turns right and walks 12 m, then turns left and walks 9 m. How far is she from the start, and in which direction?",
        steps: [
          "Legs as letters: N 12. A right from north faces east: E 5. A right from east faces south: S 12. A left from south faces east: E 9.",
          "North-south total: 12 north minus 12 south is 0.",
          "East-west total: 5 + 9 = 14 east.",
        ],
        answer: "14 m to the east",
      },
      selfCheckExample: {
        prompt:
          "Ajay faces west and walks 10 m. He turns left and walks 4 m, turns left and walks 16 m, then turns left and walks 4 m. How far is he from the start, and in which direction?",
        steps: [
          "Legs as letters: W 10. Left from west faces south: S 4. Left from south faces east: E 16. Left from east faces north: N 4.",
          "North-south total: 4 north minus 4 south is 0.",
          "East-west total: 16 east minus 10 west is 6 east.",
        ],
        answer: "6 m to the east",
      },
      practiceSet: [
        { prompt: "A man facing south walks 3 km, turns right and walks 2 km. In which direction does the 2 km leg go?", answer: "West" },
        { prompt: "A woman walks 5 m east, turns left and walks 5 m. Which way is she facing at the end?", answer: "North" },
        { prompt: "A boy walks 8 m north, turns right and walks 6 m, then turns right and walks 8 m. How far is he from the start?", answer: "6 m", method: "N 8, E 6, S 8: the north and south legs cancel." },
        { prompt: "A man walks 10 m east, makes an about turn and walks 4 m. How far is he from the start, and in which direction?", answer: "6 m to the east" },
      ],
      pyqExampleId: "7f261fd9-e698-42ea-9ed4-c85b6a01b82c",
      traps: [
        {
          title: "Turning from the first direction every time",
          body:
            "Each turn is taken from the facing just before it. A walker who goes north and turns right faces east; a second right turn then faces south, not east again.",
        },
        {
          title: "Answering with the final facing",
          body:
            "A walker can end facing south and still stand east of the start. When the question asks where the walker is from the starting point, use the two totals, not the last turn.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslddpo-diagonal",
      name: "Straight-line distance and corner directions",
      intuition:
        "When neither total is zero, the walker stands off at an angle. The two totals are the two short sides of a right-angled triangle, and the distance from the start is its long side.",
      definition:
        "- **Distance** = the square root of (east-west total squared plus north-south total squared).\n" +
        "- **Direction:** join the two sides. Totals to the north and east give north-east; south and west give south-west.\n" +
        "- **Two walkers:** \"A from R\" means stand at R and look at A. Find each walker's totals, then take A's minus R's. Two walkers who leave one point in opposite directions along a line end up the sum of their two distances apart.\n" +
        "- **Triples worth knowing:** 3, 4, 5 · 6, 8, 10 · 5, 12, 13 · 9, 12, 15 · 8, 15, 17 · 7, 24, 25 · 20, 21, 29.\n" +
        "- **Fast route:** if the two totals match a triple, the third number is the distance. To eliminate options, the distance is always more than the larger total and less than the two totals added.",
      formula: {
        label: "Distance from the start",
        latex: "d = \\sqrt{x^2 + y^2}",
        symbols: [
          { symbol: "\\(x\\)", meaning: "east-west total" },
          { symbol: "\\(y\\)", meaning: "north-south total" },
        ],
      },
      authoredExample: {
        prompt:
          "Tara walks 10 km east, turns left and walks 24 km, then turns left and walks 3 km. How far is she from the start, and in which direction?",
        steps: [
          "Legs as letters: E 10. Left from east faces north: N 24. Left from north faces west: W 3.",
          "Totals: 10 minus 3 is 7 east, and 24 north.",
          "Distance: \\(\\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25\\) km.",
          "North and east give north-east.",
        ],
        answer: "25 km to the north-east",
      },
      selfCheckExample: {
        prompt:
          "P and Q start from the same point. P walks 6 km west and Q walks 8 km south. How far is P from Q, and in which direction?",
        steps: [
          "Stand at Q, 8 km south of the start. P is 6 km west of the start.",
          "From Q, P is 6 km west and 8 km north.",
          "Distance: \\(\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\) km, and north with west gives north-west.",
        ],
        answer: "10 km to the north-west",
      },
      practiceSet: [
        { prompt: "A man ends 5 km east and 12 km north of his start. How far is he from the start?", answer: "13 km" },
        { prompt: "A woman ends 9 km south and 12 km west of her start. In which direction is she from the start?", answer: "South-west" },
        { prompt: "A man ends 6 km north and 8 km west of his start. How far is he from the start?", answer: "10 km" },
        { prompt: "From one point X walks 4 km north and Y walks 5 km south. How far apart are X and Y?", answer: "9 km" },
      ],
      pyqExampleId: "70fe6319-fd27-4bc3-8d4f-98c06ef4bd0e",
      traps: [
        {
          title: "Adding the two sides",
          body:
            "A walker 7 km east and 24 km north of the start is 25 km away, not 31 km. The straight line is the long side of the triangle, which is always shorter than the two sides added.",
        },
        {
          title: "Measuring from the wrong person",
          body:
            "\"A from R\" is read standing at R. If A is north-east of R, then R is south-west of A: swapping the two people flips the direction to the opposite corner.",
        },
        {
          title: "Forgetting the second walker moved",
          body:
            "When two people leave the same point, measure from where the second one ended, not from the starting point. A walker 6 km north of the start is 8 km north of a friend who went 2 km south.",
        },
      ],
    },
  ],
};
