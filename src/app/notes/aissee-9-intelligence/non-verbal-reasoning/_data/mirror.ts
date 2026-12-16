import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_NO_MIRROR_NOTE: SubtopicNote = {
  subtopicName: "Mirror Images and Hidden Figures",
  title: "Mirror Images and Hidden Figures",
  oneLineDefinition:
    "A mirror image swaps the two sides that face the mirror and keeps the rest, a hidden figure must appear in an option at the same size and the same way up, and a missing square or a dot must fit every rule the rest of the figure follows.",
  whyItMatters:
    "Seven of the fifteen questions, one EASY, five MODERATE and one HARD, and each needs its picture. Four are mirror or water images, one finds a figure hidden inside another, one completes a grid of stars, and one places dots in the same regions of overlapping shapes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9nomi-mirror",
      name: "Mirror and water images",
      intuition:
        "Stand in front of a mirror and raise your right hand: the image raises the hand on the other side, but your head stays at the top. A mirror swaps only the two sides that face it. A water image is a mirror lying flat below the figure, so it swaps top and bottom instead.",
      definition:
        "- **Upright mirror** (on the left or right, the usual mirror image): **left and right swap**; top and bottom stay.\n" +
        "- **Mirror above or below**, and a **water image**: **top and bottom swap**; left and right stay.\n" +
        "- **Every part flips**, letters and numbers too: a letter is drawn reversed unless it looks the same in that mirror.\n" +
        "- Letters that look the same in an **upright mirror**: A, H, I, M, O, T, U, V, W, X, Y.\n" +
        "- Letters that look the same in a **water image**: B, C, D, E, H, I, K, O, X.",
      table: {
        columns: ["Mirror", "A dot in the top left goes to", "An arrow pointing right becomes"],
        rows: [
          { cells: ["Upright, on the right or left", "the top right", "an arrow pointing left"] },
          { cells: ["Above or below (water image)", "the bottom left", "an arrow still pointing right"] },
        ],
        caption: "A figure turned through 180° is not a mirror image: it swaps both left and right and top and bottom.",
      },
      selfCheckExample: {
        prompt: "A box has a dot in its bottom right corner. Where is the dot in its mirror image, with the mirror standing upright on the right?",
        steps: ["An upright mirror swaps left and right; the bottom stays at the bottom."],
        answer: "The bottom left corner",
      },
      practiceSet: [
        { prompt: "A box has a dot in its top right corner. Where is the dot in its water image?", answer: "The bottom right corner" },
        { prompt: "Which of the letters B, M and R looks the same in an upright mirror?", answer: "M" },
        { prompt: "Which of the letters E, F and G looks the same in a water image?", answer: "E" },
        { prompt: "An arrow points up. Which way does it point in a water image?", answer: "Down" },
      ],
      pyqExampleId: "987684c1-d85a-472d-b393-697ad603876e",
      traps: [
        {
          title: "Using the wrong kind of flip",
          body: "Find where the mirror line is first. With the mirror above the figure, the top goes to the bottom and left and right stay; with it on the right, left and right swap.",
        },
        {
          title: "Moving a letter without reversing it",
          body: "A letter changes sides and is also drawn reversed. An option with R on the correct side but facing the usual way is wrong.",
        },
        {
          title: "Taking a turn for a mirror image",
          body: "An option that is the figure turned upside down swaps both directions at once. A mirror swaps only one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9nomi-hidden",
      name: "Hidden figures, missing squares and dot places",
      intuition:
        "These questions all ask you to match a rule exactly. A hidden figure must be found whole, the same size and the same way up. A missing square must keep every row's count or pattern. A dot must sit in a region that is inside and outside exactly the same shapes as before.",
      definition:
        "- **Hidden figure:** look for the figure's most unusual part first (a triangle inside a circle, a sharp corner), then check every line of it is there, at the same size and the same way up.\n" +
        "- **Missing square of a grid:** count what each complete row (or column) holds in all, then fill the gap so the last row matches.\n" +
        "- **Placing dots:** for each dot, name the shapes it is **inside** and the shapes it is **outside**. The right option has a region for every dot with exactly the same list.",
      table: {
        columns: ["Question", "What must match"],
        rows: [
          { cells: ["Hidden figure", "every line of the figure, its size and which way up it is"] },
          { cells: ["Missing square", "the total or pattern of each complete row and column"] },
          { cells: ["Placing dots", "the shapes each dot is inside and the shapes it is outside"] },
        ],
        caption: "An option with the right shapes in the wrong arrangement, such as a circle inside a triangle instead of a triangle inside a circle, is a trap.",
      },
      selfCheckExample: {
        prompt: "A dot lies inside a circle and a square but outside a triangle. What must an option have for a dot to be placed in the same way?",
        steps: ["Name the region: inside the circle, inside the square, outside the triangle."],
        answer: "A part that is inside both the circle and the square but outside the triangle",
      },
      practiceSet: [
        { prompt: "Each row of a grid holds 3 black and 2 white circles in all. One row so far has 2 black and 1 white. What must its missing square hold?", answer: "1 black and 1 white circle" },
        { prompt: "A hidden figure is a small triangle with its point upward. An option has the same triangle with its point downward. Does it contain the figure?", answer: "No, it must be the same way up" },
        { prompt: "A dot lies inside a circle, a square and a triangle all at once. What region must an option have?", answer: "A part common to all three shapes" },
        { prompt: "Each row of a grid has one red, one blue and one green square. One row has red and green. What is missing?", answer: "Blue" },
      ],
      pyqExampleId: "ffb81dc1-0785-4fa4-8a0e-28bdb581d0a6",
      traps: [
        {
          title: "Matching the shapes but not their places",
          body: "A circle with a triangle inside it is not the same as a triangle with a circle inside it. Check which shape is inside which.",
        },
        {
          title: "Checking only one dot",
          body: "When there are two dots, the option needs a region for each. An option that fits one dot but has no region for the other is wrong.",
        },
      ],
    },
  ],
};
