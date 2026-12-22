import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RNV_SERIES_NOTE: SubtopicNote = {
  subtopicName: "Figure Series",
  title: "Figure Series",
  oneLineDefinition:
    "Four figures follow a rule and you pick the fifth: a count that grows, a part that turns or steps round the box, or one part that changes at each step.",
  whyItMatters:
    "Eleven questions in the bank, four from the 2024 shifts and seven from the 2025 shifts, with 2 EASY and 9 MODERATE. Each figure carries two or three parts that move by their own rules, so the mark goes to the student who follows one part at a time and strikes options as soon as one part fails.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrnvse-count",
      name: "Counting and adding parts",
      intuition:
        "Many series simply grow. A row of signs gets one longer, a number goes up by a fixed step, or a new sign walks in at one end while the old ones slide along. Count first: it is the quickest rule to see and the quickest to test on the options.",
      definition:
        "1. Count each kind of part on its own in all four figures: lines, dots, arcs, signs in a row. Write the counts as a number series.\n" +
        "2. Solve that series the usual way: differences first, then a fixed ratio.\n" +
        "3. When a row is full, the next part starts a new line below; it keeps the pattern of the row (if the signs take turns, the new one is the next in turn).\n" +
        "- **Numbers written inside the figures** are a number series at each place: read the top numbers together, then the bottom numbers, and so on.\n" +
        "- **A sliding row:** the right-hand sign of one figure is the left-hand sign of the next, and a new sign comes in on the right.\n" +
        "- **Fast route:** find the count the fifth figure needs and strike every option with a different count before you look at anything else.",
      formula: {
        label: "Count in the nth figure when it grows by a fixed step",
        latex: "c_n = c_1 + (n - 1)\\,d",
        symbols: [
          { symbol: "\\(c_n\\)", meaning: "the number of parts in figure n" },
          { symbol: "\\(d\\)", meaning: "the fixed step from one figure to the next" },
        ],
      },
      authoredExample: {
        prompt:
          "In a figure series the dots number 3, 5, 7 and 9 in the first four figures, and the crosses number 1, 2, 4 and 8. How many dots and how many crosses does the fifth figure hold?",
        steps: [
          "Dots: the difference is 2 each time, so the fifth figure has \\(9 + 2 = 11\\) dots.",
          "Crosses: the differences 1, 2, 4 are not fixed, but each count doubles, so the fifth has \\(8 \\times 2 = 16\\) crosses.",
          "Strike any option without 11 dots first; then check the crosses on what is left.",
        ],
        answer: "11 dots and 16 crosses",
      },
      selfCheckExample: {
        prompt:
          "Each figure of a series holds three numbers. The top numbers run 3, 6, 9, 12, the bottom numbers run 20, 18, 16, 14, and the middle number is always the top plus the bottom. What is the middle number of the fifth figure?",
        steps: [
          "Top: add 3 each time, so 15.",
          "Bottom: take 2 each time, so 12.",
          "Middle: \\(15 + 12 = 27\\).",
        ],
        answer: "27",
      },
      practiceSet: [
        { prompt: "The dots in a figure series number 2, 5, 8 and 11. How many dots are in the fifth figure?", answer: "14" },
        { prompt: "The lines in a figure series number 1, 2, 4 and 7. How many lines are in the fifth figure?", answer: "11 (the differences are 1, 2, 3, so the next is 4)" },
        { prompt: "The shapes in a figure series number 48, 24, 12 and 6. How many shapes are in the fifth figure?", answer: "3" },
        {
          prompt:
            "In a figure series the right-hand sign of each figure's bottom row moves to the left in the next figure, and a new sign comes in on the right. The fourth figure's bottom row is a heart on the left and a kite on the right. Which sign is on the left of the fifth figure's bottom row?",
          answer: "The kite",
        },
      ],
      pyqExampleId: "5ed84718-5633-4959-a18d-b2e61f09c4d0",
      traps: [
        {
          title: "Counting every part as one total",
          body:
            "A figure may add an arc on top while its bottom signs slide along. Adding all the parts into one number hides both rules. Count each kind of part separately, and give each its own rule.",
        },
        {
          title: "Shuffling the old parts",
          body:
            "When a series adds one new sign, the old signs keep their order. An option with the right count but the old signs in a new order is wrong, and setters always include one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrnvse-turn",
      name: "Turning and stepping round the box",
      intuition:
        "A pointer that turns, and a mark that walks round the edge of the box, both move through a fixed ring of places. Name the places in order, find how many places one step covers, and count on from the fourth figure.",
      definition:
        "- **The eight directions in clockwise order:** north, north-east, east, south-east, south, south-west, west, north-west, then north again. Clockwise is the way a clock's hands go; anticlockwise is the reverse.\n" +
        "- A turn of 45 degrees moves a pointer one direction along that ring, 90 degrees two, 135 degrees three and 180 degrees four (the opposite direction, whichever way it turns).\n" +
        "- **Round the box:** the four corners, or the eight edge places (corners and middles of the sides), form a ring the same way. A circle cut into eight equal sectors is also a ring of eight.\n" +
        "- Two parts of one figure often move by different amounts, or in different directions. Find each part's step on its own.\n" +
        "- **Fast route:** read the step from figures 1 to 2, check it on figures 2 to 3, then move the fourth figure's part one step more. Strike options part by part.",
      formula: {
        label: "Places moved on the ring of eight directions",
        latex: "\\text{places} = \\dfrac{\\text{angle}}{45^\\circ}, \\qquad 360^\\circ = 8 \\text{ places}",
        symbols: [{ symbol: "angle", meaning: "the turn at each step, in degrees" }],
      },
      authoredExample: {
        prompt:
          "In a figure series a flag points north-west in the first figure and turns 90 degrees anticlockwise at each step. A dot starts at the bottom right corner of the box and moves one corner clockwise at each step. Where are the flag and the dot in the fourth figure?",
        steps: [
          "Flag: 90 degrees anticlockwise is two places back along the ring. North-west, then south-west, then south-east, then north-east.",
          "Dot: the corners in clockwise order are top left, top right, bottom right, bottom left. From bottom right it goes to bottom left, then top left, then top right.",
          "Both answers are for the fourth figure, three steps after the first.",
        ],
        answer: "The flag points north-east and the dot is at the top right",
      },
      selfCheckExample: {
        prompt:
          "In a figure series a pointer faces south, then south-west, then west in the first three figures. Where does it face in the fifth figure?",
        steps: [
          "South to south-west to west is one place clockwise each time: a 45 degree turn.",
          "Figure 4 faces north-west and figure 5 faces north.",
        ],
        answer: "North",
      },
      practiceSet: [
        { prompt: "A pointer faces north and turns 135 degrees clockwise. Where does it face now?", answer: "South-east" },
        { prompt: "A pointer faces east and turns 45 degrees anticlockwise. Where does it face now?", answer: "North-east" },
        {
          prompt:
            "A dot sits in one of eight equal sectors of a circle and moves two sectors anticlockwise at each step. After how many steps is it back where it started?",
          answer: "4",
        },
        {
          prompt:
            "A star at the top left corner of a box moves one corner anticlockwise at each step. Where is it after three steps?",
          answer: "The top right corner (top left, bottom left, bottom right, top right)",
        },
      ],
      pyqExampleId: "4db356f4-a9aa-405f-ba89-e232a35c6c21",
      traps: [
        {
          title: "Treating every turn as 90 degrees",
          body:
            "South to south-west is 45 degrees, half of a quarter turn. Count the places on the ring of eight directions; a student who assumes 90 degrees lands on the wrong slant and finds that option waiting.",
        },
        {
          title: "Giving two parts one rule",
          body:
            "In one figure a solid triangle can jump 90 degrees at each step while an arrow turns only 45 degrees. Find the step of each part separately and check both on the option you choose.",
        },
        {
          title: "Losing the direction",
          body:
            "Say clockwise or anticlockwise aloud from figures 1 and 2 and keep it to the end. The option that moves the right number of places the wrong way round is always among the four.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrnvse-one",
      name: "One part changes at a time",
      intuition:
        "Some figures hold many parts but only one of them changes from one figure to the next. The changing part travels in a fixed order (down the rows, round the corners), so the question is only where the change lands next.",
      definition:
        "1. Compare figure 1 with figure 2 and list what differs. If it is a single part, do the same for figures 2 to 3 and 3 to 4.\n" +
        "2. Write where the change happened each time: row 7, row 6, row 5; or top right, top left, left side.\n" +
        "3. Carry that order one place on: that is the part that changes in figure 5.\n" +
        "4. Everything else in figure 5 is exactly as in figure 4. Earlier changes stay made.\n" +
        "- **Fast route:** an option that changes two parts of figure 4, or none, is out at once.",
      authoredExample: {
        prompt:
          "A figure series shows five lamps in a row, numbered 1 to 5 from the left. In figure 1 all five are on. In figure 2 lamp 1 is off; in figure 3 lamps 1 and 2 are off; in figure 4 lamps 1, 2 and 3 are off. What does figure 5 show?",
        steps: [
          "One lamp changes at each step, and the change moves one lamp to the right: lamp 1, then 2, then 3.",
          "So in figure 5 lamp 4 goes off.",
          "Lamps 1 to 3 stay off, as in figure 4, and lamp 5 stays on.",
        ],
        answer: "Lamps 1 to 4 off and lamp 5 on",
      },
      selfCheckExample: {
        prompt:
          "In a series of six-letter rows exactly one letter changes at each step, becoming the next letter of the alphabet, and the change moves one place left each time. The first three rows are PQRSTU, PQRSTV and PQRSUV. What is the fourth row?",
        steps: [
          "The changes were at place 6 (U to V) and then place 5 (T to U).",
          "So place 4 changes next: S becomes T.",
          "The other letters stay as in the third row.",
        ],
        answer: "PQRTUV",
      },
      practiceSet: [
        {
          prompt:
            "In a figure series the row that changes is row 6, then row 5, then row 4 in figures 2, 3 and 4. Which row changes in figure 5?",
          answer: "Row 3",
        },
        {
          prompt:
            "In a figure series exactly one part changes at each step. An option for figure 5 differs from figure 4 in two parts. Can it be the answer?",
          answer: "No",
        },
        {
          prompt:
            "The four corner marks of a box turn over one at a time, going clockwise from the top left. Which corner turns over at the fourth step?",
          answer: "The bottom left (top left, top right, bottom right, bottom left)",
        },
      ],
      pyqExampleId: "db88dc4b-1167-4025-aa77-4a82b262c70c",
      traps: [
        {
          title: "Comparing figure 5 with figure 1",
          body:
            "The fifth figure is built from the fourth, not the first. By figure 4 three changes have already been made, and all of them stay in figure 5.",
        },
        {
          title: "Changing the centre as well",
          body:
            "A fixed part, such as a shape in the middle that never changed in figures 1 to 4, must not change in figure 5. An option that alters it is out, however well the rest fits.",
        },
      ],
    },
  ],
};
