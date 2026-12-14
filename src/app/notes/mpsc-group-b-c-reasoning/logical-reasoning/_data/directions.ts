import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LR_DIRECTIONS_NOTE: SubtopicNote = {
  subtopicName: "Direction Sense",
  title: "Direction Sense",
  oneLineDefinition:
    "Track which way a person faces after a set of turns, and find how far, and in which direction, a walk ends from where it began.",
  whyItMatters:
    "Nineteen questions in the bank: 12 ask how far a walk ends from the start, and seven ask which way someone faces after turning, including two on clock hands.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscglrdi-turns",
      name: "Facing after turns",
      intuition:
        "A right turn moves your facing one step clockwise (north to east), a left turn one step anticlockwise. Count the turns and you have the answer without drawing a path.",
      definition:
        "- Clockwise order: north, east, south, west, then north again. Right = one step clockwise, left = one step anticlockwise.\n" +
        "- Two lefts or two rights make an about-turn. A left and a right cancel out.\n" +
        "- A 45° turn lands on a corner: north-east (ईशान्य), south-east (आग्नेय), south-west (नैऋत्य), north-west (वायव्य).\n" +
        "- **Working backwards:** if you know the final facing, undo the turns in reverse order (a left becomes a right).\n" +
        "- **Clock hands:** turn the whole clock face so the given hand points the given way. Every other number turns by the same amount.",
      authoredExample: {
        prompt: "Facing north, Meera turns right, then right again, then left. Which way does she face now?",
        steps: ["Right from north: east.", "Right again: south.", "Left from south: east."],
        answer: "East",
      },
      selfCheckExample: {
        prompt: "At 3 o'clock, a clock is placed so that its hour hand points south. Which way does the minute hand point?",
        steps: [
          "On a normal clock the hour hand at 3 points east. Here it points south, so the face has turned one step clockwise.",
          "The minute hand at 12 normally points north; one step clockwise from north is east.",
        ],
        answer: "East",
      },
      practiceSet: [
        { prompt: "Facing east, Raj turns 135° clockwise. Which way does he face?", answer: "South-west", method: "90° clockwise from east is south; 45° more is south-west." },
        { prompt: "A man walks south, turns left, and turns left again. In which direction is he walking?", answer: "North", method: "Left from south is east; left from east is north." },
      ],
      pyqExampleId: "1c39163b-8e9f-45b5-9d86-87daf12d13f5",
      traps: [
        {
          title: "Left and right from your own seat",
          body: "Left and right belong to the person walking. A person facing south has west on the right, not east.",
        },
        {
          title: "Undoing turns in the same order",
          body: "To go back from the end, undo the last turn first and turn the other way: the last right becomes your first left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrdi-distance",
      name: "Distance from the start",
      intuition:
        "Forget the path. Add up how far east and how far north the person ends up; the straight line home is the long side of a right-angled triangle.",
      definition:
        "1. Take east and north as plus, west and south as minus.\n" +
        "2. Add every east-west move into one total, and every north-south move into another.\n" +
        "3. If one total is zero, the distance is the other total. Otherwise, distance = √(east² + north²).\n" +
        "4. The signs of the two totals give the direction: plus east and minus north is south-east.\n" +
        "- Remember the triples 3, 4, 5 and 5, 12, 13 and 6, 8, 10: they make most answers whole numbers.\n" +
        "- People 'to the right of' someone facing north stand to the east of them.",
      authoredExample: {
        prompt: "Kiran walks 7 km north, turns right and walks 6 km, then turns right again and walks 15 km. How far is she from the start, and in which direction?",
        steps: [
          "North 7 then right is east 6, then right again is south 15.",
          "East-west total: 6 km east. North-south total: 7 − 15 = 8 km south.",
          "Distance = √(6² + 8²) = √100 = 10 km, towards the south-east.",
        ],
        answer: "10 km, south-east",
      },
      selfCheckExample: {
        prompt: "A boy walks 4 km east, 3 km north and then 8 km west. How far is he from where he started?",
        steps: ["East-west total: 4 − 8 = 4 km west. North-south total: 3 km north.", "√(4² + 3²) = 5."],
        answer: "5 km",
      },
      practiceSet: [
        { prompt: "Om walks 12 m south and then 5 m west. How far is he from his starting point, and in which direction?", answer: "13 m, south-west", method: "√(12² + 5²) = 13." },
      ],
      pyqExampleId: "5e636c33-a5df-4cb2-90fb-5a0b21576af2",
      traps: [
        {
          title: "Adding up the whole walk",
          body: "'How far from the start' means the straight line from start to end, not the total distance walked.",
        },
        {
          title: "Direction of whom from whom",
          body: "'Where is the house from him' is the opposite of 'where is he from the house'. Check which point the question starts from.",
        },
      ],
    },
  ],
};
