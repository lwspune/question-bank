import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_REF_HIDDEN_NOTE: SubtopicNote = {
  subtopicName: "Hidden Figures and Missing Pieces",
  title: "Hidden Figures and Missing Pieces",
  oneLineDefinition:
    "Find the option drawing that holds a small figure among its lines, kept exactly the same way up, or the piece that completes a pattern by mirroring the part across its line of symmetry.",
  whyItMatters:
    "Twelve questions in the bank, 8 from the 2024 shifts and 4 from the 2025 shifts, 9 MODERATE and 3 HARD. Ten hide a figure inside one of four busy drawings and two ask for the missing piece of a symmetric pattern. None needs a calculation: the marks go to the student who looks in the right order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrefhi-feature",
      name: "Strike options by the rarest feature",
      intuition:
        "A busy option drawing has dozens of lines, so tracing the small figure in all four of them is slow. But the small figure almost always has one feature that is rare: a curve bulging one way, a slant in one direction, a small triangle at one end. Three of the options usually lack that feature, or show it flipped, and you can see that at a glance.",
      definition:
        "1. Read the small figure and name its rarest feature in words: \"half circle bulging right\", \"line rising to the right\", \"corner at the bottom left\".\n" +
        "2. Look for that feature in each option, the same way up. Strike every option that does not have it.\n" +
        "3. Strike an option that has the feature only turned (on its side, upside down) or flipped (left and right swapped). The stem says rotation is not allowed, and a flip is not allowed either.\n" +
        "4. Only now trace the whole figure in the one or two options left.\n" +
        "- **Same way up:** a line rising to the right must rise to the right; a curve bulging right must bulge right.\n" +
        "- **Same order:** if marks run in a fixed order along a line (below, above, below), the option must keep that order from the same end. The reversed order is the flipped figure.\n" +
        "- **Same angles:** a square standing on a corner has four right angles. A diamond with sharp and wide angles is a different figure.\n" +
        "- **Fast route:** this one check often leaves a single option. It fails only when two options share the rare feature; then go to the full trace.",
      authoredExample: {
        prompt:
          "The given figure is the capital letter L: a vertical line with a horizontal line going right from its bottom end. Rotation is not allowed. In which of these capital letters is it hidden: J, T, E or Γ (a vertical line with a horizontal line going right from its top end)?",
        steps: [
          "Rarest feature of L: a corner at the bottom, with the horizontal line leaving to the right.",
          "J has its corner at the bottom, but its line leaves to the left. That is the flipped figure: strike it.",
          "T has no corner at the bottom at all: strike it. Γ has its corner at the top, which is L turned upside down: strike it.",
          "E has a vertical line with a line going right from its bottom end, the same way up. The extra lines of E do not matter.",
        ],
        answer: "E",
      },
      selfCheckExample: {
        prompt:
          "Is the capital letter V hidden in the capital letter A, with rotation not allowed?",
        steps: [
          "V's rarest feature: two slanting lines that meet at a point at the bottom.",
          "A's two slanting lines meet at a point at the top. That is V turned upside down, which is not allowed.",
        ],
        answer: "No",
      },
      practiceSet: [
        {
          prompt:
            "A given figure has a half circle bulging to the right. An option holds the same half circle bulging to the left. With rotation not allowed, can that option hold the figure?",
          answer: "No: a bulge on the other side is the flipped figure.",
        },
        {
          prompt:
            "Along a slanting line, a given figure has small half circles in the order below, above, below, counted from its lower end. An option has the same line with above, below, above from the lower end. Is the figure hidden in it?",
          answer: "No: the order is reversed, so it is the flipped figure.",
        },
        {
          prompt:
            "Why should you look for the rarest feature of the given figure before tracing it?",
          answer: "Because most options lack that feature or show it flipped, so one look strikes them.",
        },
        {
          prompt:
            "An option holds every line of the given figure, the same way up, plus four extra lines crossing it. Can it be the answer?",
          answer: "Yes: extra lines around or across the figure do not matter.",
        },
      ],
      pyqExampleId: "88b34ad8-9d5f-41db-99a5-ba3a75d176fe",
      traps: [
        {
          title: "Choosing the flipped figure",
          body:
            "The most common wrong option holds the figure with left and right swapped: a bulge on the other side, or marks along a line in the reverse order. A flip is not allowed, so that option is wrong even though every line is there.",
        },
        {
          title: "Choosing a turned figure",
          body:
            "A figure that appears only on its side or upside down is not hidden in the option. Rotation is not allowed, so keep the figure exactly as printed while you search.",
        },
        {
          title: "Taking any diamond for a square on its corner",
          body:
            "A square standing on a corner has four right angles. The diamonds inside a six-pointed star have two sharp and two wide angles, so they are a different figure. Check the angles, not only the outline.",
        },
        {
          title: "Tracing every option from the start",
          body:
            "Tracing the whole figure in four busy drawings eats a minute. Check the rare feature first; it usually leaves one option, and you trace only that one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrefhi-trace",
      name: "Trace every line from joint to joint",
      intuition:
        "When the rare feature leaves two options, or when every option has it, the answer comes from a full trace. Start at one end of the figure and walk along it: each line must be in the option, run its full length, and meet the next line at the same kind of joint. The lines may belong to different shapes in the option; only their positions matter.",
      definition:
        "1. Start at an end or a corner of the given figure.\n" +
        "2. Follow its first line in the option. It must have the same direction and the same length compared with the figure's other lines.\n" +
        "3. At the end of that line, check the joint: a corner, a branch, a point where a line touches a curve, or a point where it crosses. The option must have the same joint at the same place.\n" +
        "4. Go on to the next line until every line of the figure is found. One missing or broken line rules the option out.\n" +
        "- **Lines, not shapes:** the hidden figure is often built from the side of a triangle, part of a rectangle and the edge of a circle. Search for the lines wherever they are.\n" +
        "- **Touch or cross:** a line that only touches a circle and a line that runs through its middle are different joints.\n" +
        "- **One branching point:** when two lines leave a third from one point, they must leave from the same point in the option, not from two points close together.\n" +
        "- **Fast route:** in the options left, check the figure's shortest line first. A short stroke is the line setters most often leave out.",
      authoredExample: {
        prompt:
          "A digital display draws digits with seven bars: top, upper left, upper right, middle, lower left, lower right and bottom. The given figure is the digit 4 (upper left, upper right, middle, lower right). The options are 9 (top, upper left, upper right, middle, lower right, bottom), 3 (top, upper right, middle, lower right, bottom) and 0 (every bar except the middle). In which option is 4 hidden?",
        steps: [
          "Walk along 4: upper left, then the middle bar, then upper right and lower right.",
          "3 has no upper left bar, so the walk stops at the first line: strike it.",
          "0 has no middle bar, so the joint between the left and right bars is missing: strike it.",
          "9 has the upper left, middle, upper right and lower right bars. Its top and bottom bars are extra and do not matter.",
        ],
        answer: "9",
      },
      selfCheckExample: {
        prompt:
          "On a seven-bar digital display, the digit 2 uses the top, upper right, middle, lower left and bottom bars, and the digit 6 uses the top, upper left, middle, lower left, lower right and bottom bars. Is 2 hidden in 6?",
        steps: [
          "Walk along 2: top, then upper right, then middle, lower left and bottom.",
          "6 has no upper right bar, so the second line of 2 is missing.",
        ],
        answer: "No",
      },
      practiceSet: [
        {
          prompt:
            "In a given figure, a slanting line just touches a small circle. In an option, the same slanting line runs through the middle of that circle. Is the figure hidden in the option?",
          answer: "No: touching and crossing are different joints.",
        },
        {
          prompt:
            "In an option, one line of the given figure stops halfway, short of the corner it should reach. Does the option hold the figure?",
          answer: "No: every line must run its full length.",
        },
        {
          prompt:
            "Can a hidden figure be made from the edges of two different shapes in the option drawing?",
          answer: "Yes: only the lines and where they meet matter, not which shape they belong to.",
        },
        {
          prompt:
            "Two lines leave a third line from one point in the given figure. In an option they leave it from two points a little apart. Is the figure hidden in that option?",
          answer: "No: the two lines must branch from the same point.",
        },
      ],
      pyqExampleId: "9ea84454-fd81-4026-839d-4a6e2eaf4599",
      traps: [
        {
          title: "Reading a touch as a cross",
          body:
            "If the figure's line only touches a circle, an option where the line cuts through the circle's middle is wrong, even when every other line is in place.",
        },
        {
          title: "Accepting a line that breaks off",
          body:
            "An option can hold most of the figure while one line stops early or turns away before the joint. One missing piece of one line rules the option out.",
        },
        {
          title: "Two branch points that look like one",
          body:
            "When lines branch from a single point, an option whose lines leave a little apart is a near copy, not the figure. Look closely at the branching point.",
        },
        {
          title: "Searching for whole shapes",
          body:
            "The hidden figure is rarely a complete triangle or square in the option. It is usually made of edges from several shapes, so follow lines, not outlines.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrefhi-mirror",
      name: "Complete a pattern by its line of symmetry",
      intuition:
        "In a pattern completion question, the full figure is symmetric and one piece is missing. Find the line the figure mirrors across. The missing piece is the reflection of the piece on the other side of that line: each mark keeps its distance from the line, and only the direction across the line changes.",
      definition:
        "1. Compare the complete parts and find the line of symmetry: the vertical middle line, the horizontal middle line, or both.\n" +
        "2. Take the piece on the other side of that line from the gap.\n" +
        "3. Reflect it: a mark next to the line stays next to it, a mark at the edge stays at the edge.\n" +
        "4. In a left and right mirror, slants change direction (rising to the right becomes rising to the left) but up and down stay: a triangle pointing down still points down.\n" +
        "5. In a grid with a vertical line of symmetry, the first column mirrors the last, the second mirrors the second last, and so on.\n" +
        "- **Fast route:** check one slanting line and one off-centre shape in the options. Then compare the last two options detail by detail: a line that should run corner to corner must reach both corners.",
      authoredExample: {
        prompt:
          "A strip of six cells is symmetric about its vertical middle line. Cells 1 to 3 hold a dot, a line rising to the right, and a star. What do cells 4, 5 and 6 hold?",
        steps: [
          "Cell 4 mirrors cell 3, cell 5 mirrors cell 2 and cell 6 mirrors cell 1.",
          "A star and a dot look the same in a mirror.",
          "A line rising to the right becomes a line rising to the left.",
        ],
        answer: "Cell 4 a star, cell 5 a line rising to the left, cell 6 a dot",
      },
      selfCheckExample: {
        prompt:
          "A square is cut into four quarters and is symmetric about its horizontal middle line only. The top left quarter holds a filled triangle pointing up, close to the square's top edge. What does the bottom left quarter hold?",
        steps: [
          "A mirror in a horizontal line swaps up and down, and keeps left and right.",
          "So the triangle points down, and it sits close to the square's bottom edge.",
        ],
        answer: "A filled triangle pointing down, close to the bottom edge",
      },
      practiceSet: [
        {
          prompt:
            "A pattern is symmetric about its vertical middle line. On the left side, a filled triangle points down. Which way does its partner on the right point?",
          answer: "Down: a left and right mirror keeps up and down.",
        },
        {
          prompt:
            "A grid of 4 columns is symmetric about its vertical middle line. Which column mirrors column 2?",
          answer: "Column 3",
        },
        {
          prompt:
            "A pattern is symmetric about its vertical middle line. In a cell on the left, a line runs from the bottom left corner to the top right corner. How does the partner line on the right run?",
          answer: "From the bottom right corner of its cell to the top left corner.",
        },
        {
          prompt:
            "In a pattern symmetric about its vertical middle line, a circle sits next to the middle line on the left. Where is its partner?",
          answer: "Next to the middle line, on the right.",
        },
      ],
      pyqExampleId: "deadcf93-0073-459d-9812-ad44bf2b52ad",
      traps: [
        {
          title: "Copying the piece across",
          body:
            "The missing piece is a mirror image, not a copy. A copied piece keeps its slants pointing the same way, so an option that looks exactly like the opposite piece is usually wrong.",
        },
        {
          title: "Flipping what the mirror keeps",
          body:
            "A left and right mirror never turns a triangle from pointing down to pointing up. Up and down change only in a mirror laid along a horizontal line.",
        },
        {
          title: "Keeping the order of the cells",
          body:
            "In a mirror the cell next to the line stays next to the line. An option that keeps the left to right order puts the shapes in each other's cells.",
        },
        {
          title: "Missing a line that stops short",
          body:
            "Two options often differ only in whether a slanting line reaches the corner of its cell. Its partner across the line of symmetry shows how far it must run.",
        },
      ],
    },
  ],
};
