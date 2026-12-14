import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_NV_COUNTING_NOTE: SubtopicNote = {
  subtopicName: "Counting, Embedded Figures and Diagrams",
  title: "Counting, Embedded Figures and Diagrams",
  oneLineDefinition:
    "Count triangles, rectangles and routes by size or by corner so nothing is missed twice, and find a shape hidden inside a figure or a symbol shared by two rows.",
  whyItMatters:
    "Twelve questions in the bank: six count shapes, routes or one-stroke drawings, and six find a hidden figure, a region in overlapping shapes or a symbol's meaning.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgnvco-count",
      name: "Counting shapes and routes",
      intuition:
        "Counting by eye always misses some. Count by size, the smallest pieces first, then each bigger size made of them, and add.",
      definition:
        "1. **Triangles or rectangles:** count the single pieces, then shapes made of two, then of four, and so on, up to the whole figure.\n" +
        "2. **A grid of m vertical and n horizontal lines:** rectangles = (m choose 2) × (n choose 2).\n" +
        "3. **A triangle cut by lines from one corner to the base:** with k lines meeting the base, there are (k + 1)(k + 2) ÷ 2 triangles.\n" +
        "- **Routes with only two directions allowed:** write at each crossing the number of ways to reach it; it is the sum of the numbers at the crossings that lead into it.\n" +
        "- **One stroke without lifting the pen:** a figure can be drawn this way only if 0 or 2 of its points have an odd number of lines meeting there.",
      authoredExample: {
        prompt: "A rectangle is divided by 2 vertical lines and 1 horizontal line into 6 equal boxes. How many rectangles are there in all?",
        steps: [
          "Counting the sides, there are 4 vertical lines and 3 horizontal lines.",
          "Choose 2 vertical lines in 4 × 3 ÷ 2 = 6 ways and 2 horizontal lines in 3 × 2 ÷ 2 = 3 ways.",
          "6 × 3 = 18 rectangles.",
        ],
        answer: "18",
      },
      selfCheckExample: {
        prompt: "From one corner of a triangle, 3 lines are drawn to points on the opposite side. How many triangles are there?",
        steps: ["The opposite side is cut into 4 pieces by 5 points in all.", "Any two of the 5 points with the corner make a triangle: 5 × 4 ÷ 2 = 10."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "A figure has 4 points where 3 lines meet and every other point has 2 lines. Can it be drawn in one stroke?", answer: "No", method: "Four odd points; one stroke allows 0 or 2." },
        { prompt: "On a grid of streets 2 blocks east and 2 blocks north, moving only east or north, how many routes are there from one corner to the opposite one?", answer: "6", method: "Choose which 2 of the 4 moves go east." },
      ],
      pyqExampleId: "e081021e-658c-477a-8e56-6cd8eb6ee921",
      traps: [
        {
          title: "Counting only the small pieces",
          body: "The figure's bigger shapes, made of two, four or all of the small ones, are triangles too. The answer is almost always well above the count of pieces.",
        },
        {
          title: "Counting a route twice",
          body: "Count routes by the numbers at each crossing, not by tracing paths. Tracing misses some and repeats others.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgnvco-embed",
      name: "Hidden figures, overlapping shapes and symbol meanings",
      intuition:
        "A hidden figure keeps its exact size and angle inside the bigger one. A dot in overlapping shapes names the shapes it is inside and the ones it is outside. A symbol shared by two sentences carries the word they share.",
      definition:
        "- **Embedded figure:** trace the small figure's most unusual corner or curve, find it in each option, and check every line around it at the same size and turn.\n" +
        "- **Overlapping shapes:** for a marked region, list the shapes it lies inside. The right option puts a dot inside exactly those shapes and outside the rest.\n" +
        "- **Venn diagram (वेन आकृती) pairs:** two diagrams are alike when the same kinds of overlap and inclusion appear, whatever the shapes.\n" +
        "- **Symbol coding:** two rows that share one word share one symbol. Match words common to two rows with symbols common to the same rows.",
      authoredExample: {
        prompt: "Row 1 of symbols means 'red rose garden', row 2 'rose water bottle', row 3 'garden water tap'. Row 1 and row 2 share a square; row 1 and row 3 share a circle; row 2 and row 3 share a star. What does the star mean?",
        steps: [
          "Rows 2 and 3 share the word 'water'.",
          "They also share the star.",
          "So the star means water.",
        ],
        answer: "water",
      },
      selfCheckExample: {
        prompt: "A circle, a square and a triangle overlap. A dot lies inside the circle and the triangle but outside the square. Which option is right?",
        steps: ["The answer must place a dot in the circle-and-triangle region.", "The dot must not touch the square."],
        answer: "The figure with a dot inside the circle and the triangle only",
      },
      practiceSet: [
        { prompt: "In the same code, what does the square mean?", answer: "rose", method: "Rows 1 and 2 share 'rose'." },
      ],
      pyqExampleId: "c1db7fc0-a9bd-40f7-970a-076b81331fb0",
      traps: [
        {
          title: "A hidden figure turned",
          body: "The figure must appear at the same angle and size. One that fits only when turned or enlarged is not the answer.",
        },
        {
          title: "Inside one shape too many",
          body: "A dot inside the right shapes but also inside an extra one names a different region. Check every shape for each dot.",
        },
      ],
    },
  ],
};
