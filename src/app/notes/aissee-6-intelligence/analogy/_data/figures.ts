import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_AN_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Figure Analogies",
  title: "Figure Analogies",
  oneLineDefinition:
    "In a figure analogy the first figure changes into the second in one way, such as a turn or two parts swapping places, and the third figure must change in exactly the same way.",
  whyItMatters:
    "Six of the thirty-six questions, all MODERATE, and every one needs its picture. Three turn an arrow or shaded slices (a quarter turn, one slice, three eighths of a turn) and three swap an inner and an outer shape or move the parts of a cross.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6anfi-turn",
      name: "Turning a figure",
      intuition:
        "Pick one clear part of the first figure, like the tip of an arrow or one shaded slice, and see where it has gone in the second figure. Say how far it turned and which way: clockwise (the way a clock's hands move) or anticlockwise. Then turn the third figure by exactly that much, the same way.",
      definition:
        "- Follow **one part** (an arrow tip, a shaded slice) from the first figure to the second.\n" +
        "- A **full turn** is 360°; a **half turn** is 180°; a **quarter turn** is 90°; an **eighth** of a turn is 45°.\n" +
        "- A circle or square cut into **8 equal slices**: moving one slice is a turn of 45°.\n" +
        "- Note the **direction**: clockwise or anticlockwise.\n" +
        "- Turn the third figure by the **same amount, the same way**, and every shaded part with it.",
      table: {
        columns: ["Pointing at the start", "After a quarter turn clockwise", "After a half turn"],
        rows: [
          { cells: ["Up", "Right", "Down"] },
          { cells: ["Right", "Down", "Left"] },
          { cells: ["Down", "Left", "Up"] },
          { cells: ["Left", "Up", "Right"] },
          { cells: ["Upper right", "Lower right", "Lower left"] },
          { cells: ["Lower left", "Upper left", "Upper right"] },
        ],
        caption: "A quarter turn anticlockwise is the same as three quarter turns clockwise.",
      },
      selfCheckExample: {
        prompt: "An arrow points right. It turns through 90° anticlockwise. Which way does it point now?",
        steps: ["Anticlockwise from right goes up."],
        answer: "Up",
      },
      practiceSet: [
        { prompt: "An arrow points up and turns through 180°. Which way does it point now?", answer: "Down" },
        { prompt: "An arrow points to the upper right and turns a quarter turn clockwise. Which way does it point now?", answer: "Lower right" },
        { prompt: "An arrow pointing up turns to point right. An arrow pointing down turns in the same way. Which way does it point now?", answer: "Left (a quarter turn clockwise)" },
        { prompt: "A circle is cut into 8 equal slices. A shaded slice moves 2 slices round. Through how many degrees has it turned?", answer: "90° (2 × 45°)" },
      ],
      pyqExampleId: "7b9c0210-dadd-4061-b8aa-9673ab6dd79d",
      traps: [
        {
          title: "Turning the wrong way",
          body: "A turn of 135° clockwise and 135° anticlockwise end in different places. Find the direction from the first pair before turning the third figure.",
        },
        {
          title: "Taking a flip for a turn",
          body: "A turn keeps the figure the same way round; a flip makes a mirror image. If an option is a mirror image of the right answer, it is wrong.",
        },
        {
          title: "Moving only one shaded part",
          body: "When a figure has two shaded slices, both turn by the same amount. An option where only one has moved is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6anfi-swap",
      name: "Swapping and moving parts",
      intuition:
        "Sometimes nothing turns; instead parts change places. The shape outside may go inside and the shape inside come out, or the boxes of a cross may move around. Write each move as a short list (top goes to left, left goes to top) and do the same moves to the third figure.",
      definition:
        "- **Inside and outside swap:** the outer shape becomes the inner one and the inner becomes the outer.\n" +
        "- Lines or marks **belong to a shape**: they move with that shape.\n" +
        "- **Parts moving:** list where each part goes (top to left, left to top, bottom to right, right to bottom).\n" +
        "- Apply **every** move to the third figure, then compare it with each option.",
      table: {
        columns: ["Change", "What to check"],
        rows: [
          { cells: ["Inside and outside swap", "the shapes have changed places, and each keeps its own lines"] },
          { cells: ["Two parts swap", "the two parts have changed places and the rest stay put"] },
          { cells: ["Parts go round", "every part has moved one place the same way"] },
          { cells: ["Middle stays", "the centre part has not moved"] },
        ],
        caption: "Most wrong options get one move right and another wrong, so check every part.",
      },
      selfCheckExample: {
        prompt: "A circle inside a square becomes a square inside a circle. What does a triangle inside a hexagon become?",
        steps: ["The inner and outer shapes swap places."],
        answer: "A hexagon inside a triangle",
      },
      practiceSet: [
        { prompt: "A star inside a circle becomes a circle inside a star. What does a square inside a triangle become?", answer: "A triangle inside a square" },
        { prompt: "In a cross of five boxes, every outer letter moves one place clockwise (top to right, right to bottom, bottom to left, left to top) and the middle stays. P is on top, Q on the right, R in the middle, S at the bottom and T on the left. Which letter is on top after the move?", answer: "T" },
        { prompt: "Square, circle, triangle stand in a row. The first and the last swap places. What is the new order?", answer: "Triangle, circle, square" },
        { prompt: "A rectangle with a cross drawn in it sits around an oval. The two shapes swap places. Which shape still has the cross?", answer: "The rectangle, now on the inside" },
      ],
      pyqExampleId: "39ea0f2e-4a05-43e2-9254-132471a5173e",
      traps: [
        {
          title: "Leaving the lines behind",
          body: "When a rectangle with lines inside it swaps places with an oval, the lines go with the rectangle, not with the oval.",
        },
        {
          title: "Doing only some of the moves",
          body: "If top and left swap and bottom and right swap, an option where only top and left have swapped is wrong.",
        },
      ],
    },
  ],
};
