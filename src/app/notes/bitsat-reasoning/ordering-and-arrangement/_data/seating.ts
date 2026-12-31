import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_OR_SEATING_NOTE: SubtopicNote = {
  subtopicName: "Seating and Puzzles",
  title: "Seating and Puzzles",
  oneLineDefinition:
    "Placing people round a table from left and right clues.",
  whyItMatters:
    "4 questions, 3 of them MODERATE. Fix one person, then place the rest by number.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitror-circle",
      name: "Seats round a circle",
      intuition:
        "Number the seats like a clock. When everyone faces the centre, moving to your left means moving clockwise.",
      definition:
        "- **Facing the centre**: left is clockwise, right is anticlockwise.\n" +
        "- **Fix one**: put one named person on seat 1 to remove turning copies.\n" +
        "- **Strong clues first**: exact seats before \"not next to\".\n" +
        "- **Two cases**: when a clue fits two ways, try both and drop the one that clashes.\n" +
        "- **Opposite**: with 6 seats, opposite is 3 away; with 8, it is 4 away.",
      visualizationSlug: "imat-seating-circle",
      formula: {
        label: "Opposite seat among an even number",
        latex: "\\text{opposite}=\\text{seat}+\\dfrac{N}{2}",
      },
      authoredExample: {
        prompt: "Six people sit facing the centre. P is at seat 1 and seats rise clockwise. Q is second to the left of P and R is opposite Q. Which seat has R?",
        steps: [
          "Left is clockwise: Q at 3.",
          "Opposite of 3 is \\(3+3=6\\).",
        ],
        answer: "Seat 6",
      },
      selfCheckExample: {
        prompt: "Five people face the centre. A at seat 1 (seats rise clockwise). B is immediately right of A. Which seat has B?",
        steps: [
          "Right is anticlockwise, so one before 1.",
        ],
        answer: "Seat 5",
      },
      practiceSet: [
        { prompt: "Facing the centre, left moves?", answer: "clockwise" },
        { prompt: "8 seats: opposite of seat 2?", answer: "\\(6\\)" },
        { prompt: "6 seats, seat 5, third to the left?", answer: "seat \\(2\\)" },
        { prompt: "If A is left of B, then B is ... of A?", answer: "right" },
      ],
      pyqExampleId: "2189e876-47f9-4377-9878-3683f882bef2",
      traps: [
        {
          title: "Left and right swapped",
          body: "A person facing you has their left on your right. Decide on clockwise first and stay with it.",
        },
        {
          title: "Negative clues used first",
          body: "Clues with \"not\" only remove cases. Place the fixed seats first and then use them.",
        },
        {
          title: "Stopping at one case",
          body: "When two placements seem possible, test each against the last clue before you answer.",
        },
        {
          title: "Counting the person as seat one",
          body: "\"Third to the left\" means three moves. Do not count the starting seat.",
        },
      ],
    },
  ],
};
