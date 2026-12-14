import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_AA_ARRANGEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Arrangements and Grouping",
  title: "Arrangements and Grouping",
  oneLineDefinition:
    "Draw the seats or a grid before reading the clues, place the certain facts first, cross out every 'not', and keep each possible arrangement until a clue rules it out.",
  whyItMatters:
    "Twenty-one questions in the bank: six on seating and the order of places, and fifteen grid puzzles that match people with places, subjects, days or groups.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsaaar-seat",
      name: "Seating and placing in order",
      intuition:
        "A seating puzzle (बैठक व्यवस्था) is solved on a drawing. Put down the seats first, then the facts that fix one place exactly, then the looser ones.",
      definition:
        "1. Draw the seats: a line, a circle or a stack.\n" +
        "2. **Facing the centre of a circle,** a person's right is the next seat anticlockwise; facing outwards, it is the next seat clockwise.\n" +
        "3. Place the fixed facts first (an exact place, 'immediately next to', 'opposite'), then 'between' and 'not next to'.\n" +
        "4. If two drawings fit, keep both until a later fact rules one out.\n" +
        "- 'Only X is between A and B' puts A, X and B in three seats side by side.",
      authoredExample: {
        prompt: "P, Q, R, S, T and U sit round a table facing the centre. P is opposite S. Q is immediately to the right of P, and R sits between Q and S. T is immediately to the right of S. Who is immediately to the left of P?",
        steps: [
          "Number the seats 1 to 6 clockwise with P at 1, so S is at 4.",
          "Facing the centre, right is anticlockwise: Q is at 6 and T at 3.",
          "R between Q (6) and S (4) is at 5; U takes seat 2.",
          "P's left is the next seat clockwise, seat 2.",
        ],
        answer: "U",
      },
      selfCheckExample: {
        prompt: "In a row facing north, A is third from the left and B is immediately to A's right. What is B's place from the left?",
        steps: ["Facing north, right is towards the east end, away from the left end."],
        answer: "Fourth",
      },
      practiceSet: [
        { prompt: "Five books are stacked. Maths is on top, History is third from the top, and Science is directly below History. Where is Science?", answer: "Fourth from the top", method: "One place below the third." },
      ],
      pyqExampleId: "f8960350-3285-4be8-9d83-c85845f11481",
      traps: [
        {
          title: "Right and left round a table",
          body: "For people facing the centre, right is anticlockwise. Facing outwards it reverses. Draw an arrow for the direction each person faces.",
        },
        {
          title: "Starting with a loose clue",
          body: "'Between' and 'not next to' allow many places. Fix the exact positions first, or the drawing branches out of control.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsaaar-table",
      name: "Matching grids: people, places and groups",
      intuition:
        "When each person gets one place, subject or day, a grid with a box for every pair turns the puzzle into crossing out. The last empty box in a row or column must be the answer.",
      definition:
        "1. Draw a grid: people down the side, the choices (places, subjects, days) across the top.\n" +
        "2. Put a cross for every 'not' and a tick for every certain fact.\n" +
        "3. A row or column with one box left must take it; then cross that choice out for everyone else.\n" +
        "4. With several features (city and profession, say), add a column for each, or draw one grid per feature.\n" +
        "- For grouping, list the forced pairs ('X with Y', 'X not with Y') before placing anyone.\n" +
        "- 'Data insufficient' is right only when two complete arrangements both fit every fact.",
      authoredExample: {
        prompt: "Asha, Bela and Chitra study Law, Arts and Commerce, one each. Asha studies neither Law nor Arts. Bela does not study Law. Who studies Law?",
        steps: [
          "Asha's row has only Commerce left.",
          "Bela: not Law, and Commerce is taken, so Arts.",
          "Chitra takes the last subject.",
        ],
        answer: "Chitra",
      },
      selfCheckExample: {
        prompt: "Three boxes are labelled 'pens', 'pencils' and 'pens and pencils', and every label is wrong. You take one item from the box labelled 'pens and pencils' and it is a pen. What does that box hold?",
        steps: ["Its label is wrong, so it is not mixed.", "It held a pen."],
        answer: "Pens only",
      },
      practiceSet: [
        { prompt: "P, Q and R live on floors 1, 2 and 3. P is not on floor 1 and Q lives above P. Which floor is R on?", answer: "Floor 1", method: "P on 2, Q on 3." },
      ],
      pyqExampleId: "da16acd2-511f-46ae-bc97-f0de214b682c",
      traps: [
        {
          title: "Stopping before the grid is full",
          body: "A tick in one box crosses out its whole row and column. Keep going until nothing changes; the answer often comes from the last forced box.",
        },
        {
          title: "Taking the listed order as given",
          body: "'Not necessarily in that order' means the two lists do not match up. Use only the clues to pair them.",
        },
      ],
    },
  ],
};
