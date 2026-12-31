import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_BR_DIRECTION_NOTE: SubtopicNote = {
  subtopicName: "Directions and Distances",
  title: "Directions and Distances",
  oneLineDefinition:
    "Following a path turn by turn and finding how far the end is from the start.",
  whyItMatters:
    "2 questions, 1 of them EASY. Add east and west moves in one line and north and south moves in another.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrbr-path",
      name: "Turns and net movement",
      intuition:
        "Only the net movement matters. Opposite moves cancel, and what remains forms a right angle triangle.",
      definition:
        "- **Facing north**: right is east, left is west.\n" +
        "- **Facing south**: right is west, left is east.\n" +
        "- **Facing east**: left is north, right is south.\n" +
        "- **Facing west**: right is north, left is south.\n" +
        "- **Net moves**: east minus west, and north minus south.\n" +
        "- **Straight distance**: use Pythagoras.",
      formula: {
        label: "Distance from the start",
        latex: "d=\\sqrt{x^2+y^2}",
      },
      authoredExample: {
        prompt: "A girl walks 9 km North, turns right and walks 12 km. How far is she from the start?",
        steps: [
          "North 9 and East 12.",
          "\\(\\sqrt{81+144}=15\\).",
        ],
        answer: "15 km",
      },
      selfCheckExample: {
        prompt: "A man walks 8 m South, turns right and walks 6 m, then turns right and walks 8 m. How far and in which direction is he from the start?",
        steps: [
          "Heading South, right is West: 6 m West.",
          "Turning right again is North: 8 m.",
          "North and South cancel.",
        ],
        answer: "6 m West",
      },
      practiceSet: [
        { prompt: "Facing East, turn left. Now facing?", answer: "North" },
        { prompt: "Facing South, turn right. Now facing?", answer: "West" },
        { prompt: "Walk 6 East and 8 North: distance?", answer: "\\(10\\)" },
        { prompt: "Walk 9 North and 4 South: net?", answer: "5 North" },
      ],
      pyqExampleId: "5b0be2a6-a7b0-4013-9641-95e40cce89b3",
      traps: [
        {
          title: "Total path for distance",
          body: "Adding every leg gives the distance walked, not the straight distance from the start.",
        },
        {
          title: "Turn taken from north",
          body: "Left and right depend on the way the person faces at that moment, not on the page.",
        },
        {
          title: "Sign of the unknown",
          body: "When a length is written with x, keep east positive and west negative and set the net value as given.",
        },
        {
          title: "Drawing without north",
          body: "Mark north on the sketch first. A rough figure with no fixed direction leads to mirrored turns.",
        },
      ],
    },
  ],
};
