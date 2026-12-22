import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ROR_SEATING_NOTE: SubtopicNote = {
  subtopicName: "Linear and Circular Seating",
  title: "Linear and Circular Seating",
  oneLineDefinition:
    "Placing people in a row or around a round table from clues such as second to the right, immediate neighbour and at an end, when each person's left and right depend on the way they face.",
  whyItMatters:
    "Nine questions in the CHSL bank, all from the 2025 shifts: six MODERATE and three EASY. Four are rows of six or eight people facing north or south, and five are round tables, four of them with five people facing the centre. Each takes under a minute once the seats are numbered in one fixed direction before the first clue is read.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrorst-row",
      name: "Left and right in a row facing north or south",
      intuition:
        "Left and right belong to the people sitting, not to you. Number the seats from the people's own left, and every clue becomes plus or minus a few seats, whichever way they face.",
      definition:
        "- **Facing north:** you see their backs, so their left is your left on the page.\n" +
        "- **Facing south:** they face you, so their left is on your right. Draw the row and write seat 1 at the right end of your drawing, or simply work in seat numbers.\n" +
        "- Number the seats 1, 2, 3 and so on from the people's own left. Then **kth to the right** is \\(+k\\) and **kth to the left** is \\(-k\\). 'Immediate' means one seat.\n" +
        "- **kth to the right** leaves \\(k - 1\\) people in between. Fifth to the right means four people between.\n" +
        "- **An end clue fixes a seat.** If someone sits to the immediate left of A and A is at an end, A must be at the right end.\n" +
        "- **Chain trick:** when several clues hang off one person, write each seat as that person's seat plus a number, then use the row's length to find the only start that fits.",
      authoredExample: {
        prompt:
          "Six people A, B, C, D, E and F sit in a row facing south. A sits at the extreme left end of the row, counted from their own left. C is third to the right of A. B is to the immediate left of C. E is second to the right of C. F does not sit next to E. Who sits to the immediate right of C?",
        steps: [
          "Number the seats 1 to 6 from the people's own left. A is in seat 1.",
          "C is in seat \\(1 + 3 = 4\\), B in seat 3 and E in seat \\(4 + 2 = 6\\).",
          "Seats 2 and 5 are left. Seat 5 is next to E, so F takes seat 2 and D seat 5.",
          "The immediate right of C is seat 5.",
        ],
        answer: "D",
      },
      selfCheckExample: {
        prompt:
          "Five people P, Q, R, S and T sit in a row facing north. R is at the extreme right end. T is second to the left of R. Q is to the immediate left of T. Who sits in the middle seat?",
        steps: [
          "Facing north, number the seats 1 to 5 from left to right. R is in seat 5.",
          "T is in seat \\(5 - 2 = 3\\) and Q in seat 2.",
          "The middle seat of five is seat 3.",
        ],
        answer: "T",
      },
      practiceSet: [
        {
          prompt: "In a row facing south, A is to the immediate right of B. You stand in front of the row, looking at their faces. Is A on your left or on your right of B?",
          answer: "On your left",
        },
        { prompt: "In a row of 8 people facing north, X is third to the right of the person at the extreme left end. Which seat from the left does X take?", answer: "4th" },
        { prompt: "In a row facing north, P is fifth to the left of Q, and Q is in the 7th seat from the left. Which seat does P take?", answer: "2nd from the left" },
        {
          prompt: "In a row of 8 people facing south, M is to the immediate left of N, and N sits at one end. Is N at the people's left end or their right end?",
          answer: "Their right end",
          method: "N has a neighbour on their left, so N cannot be at the left end.",
        },
      ],
      pyqExampleId: "92ee58ff-b034-4e76-a12d-a99c4c89f463",
      traps: [
        {
          title: "Reading a south-facing row with your own left and right",
          body:
            "When the people face south they face you, so their right hand is on your left. Number the seats from their left and the problem goes away.",
        },
        {
          title: "Leaving k people between for 'kth to the right'",
          body:
            "Second to the right has one person between, fourth to the right has three. Count seats, not the people in between.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrorst-block",
      name: "Neighbours as one block, then test each place",
      intuition:
        "Clues like 'immediate left' and 'neighbour of both' glue people together. Glue them first into one block, then the only open question is where the block starts, and there are just a few places to try.",
      definition:
        "- **Step 1:** join every pair the clues make neighbours. 'X sits next to both Y and Z' puts X between them; another clue says which of Y and Z is on the left.\n" +
        "- **Step 2:** a block of \\(b\\) people in a row of \\(n\\) seats can start in \\(n - b + 1\\) places.\n" +
        "- **Step 3:** test each start against the clues left over: 'not at an end', 'someone sits to the right of F' (so F is not at the right end), 'not next to'.\n" +
        "- **Step 4:** keep the one start that breaks no clue, and read the answer from it.\n" +
        "- **Speed move:** test the start that the end clues hit hardest first. When two of the remaining people must avoid the ends, a start that leaves only end seats fails at once.",
      authoredExample: {
        prompt:
          "Seven people P, Q, R, S, T, U and V sit in a row facing north. R is to the immediate left of S. T sits next to both Q and R. Nobody sits to the left of P. V sits at the right end. U does not sit next to P. Who sits third to the right of Q?",
        steps: [
          "R is just left of S, and T sits beside R on the other side, with Q beyond T: the block is Q T R S, left to right.",
          "P is in seat 1 and V in seat 7, so the block of 4 fits in seats 2 to 6: it starts at 2 or 3.",
          "Start 3 leaves seat 2 for U, next to P: not allowed. So the block starts at 2: Q 2, T 3, R 4, S 5, and U takes 6.",
          "Third to the right of Q is seat 5.",
        ],
        answer: "S",
      },
      selfCheckExample: {
        prompt:
          "Five people A, B, C, D and E sit in a row facing north. B is to the immediate right of A, and C is to the immediate right of B. D is at the extreme left end. E is not at an end. Who sits at the extreme right end?",
        steps: [
          "The block is A B C, and D is in seat 1, so the block starts at seat 2 or 3.",
          "Start 2 leaves seat 5, an end, for E: not allowed.",
          "Start 3 puts A, B, C in seats 3, 4, 5 and E in seat 2.",
        ],
        answer: "C",
      },
      practiceSet: [
        { prompt: "In a row of 9 seats, a group of 4 friends must sit side by side. In how many different seats can the group's first member sit?", answer: "6", method: "\\(9 - 4 + 1 = 6\\)." },
        { prompt: "In a row facing north, some people sit to the right of F. Can F sit at the extreme right end?", answer: "No" },
        { prompt: "In a row of 6 facing north, A, B and C sit side by side in that order from left to right, and A is in the 4th seat from the left. Which seat does C take?", answer: "6th from the left" },
      ],
      pyqExampleId: "1263a152-18fa-4f4a-b40b-1599999d86e6",
      traps: [
        {
          title: "Stopping at the first start that looks right",
          body:
            "A start can fit the first two clues and break the third. Run every leftover clue on every possible start; the answer is the one start that survives all of them.",
        },
        {
          title: "Reading 'some people are to the right of F' as a seat number",
          body:
            "That clue says only that F is not at the right end. It does not say how many sit to F's right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrorst-circle",
      name: "Around a round table",
      visualizationSlug: "imat-seating-circle",
      intuition:
        "A round table has no ends, so pick one person, call their seat 0, and count every other seat by how many steps it is to the right. Going past the last seat brings you back to 0.",
      definition:
        "- **Facing the centre:** seen from above, a person's left is clockwise and their right is anticlockwise. **Facing away from the centre:** both turn round.\n" +
        "- When everyone faces the same way and every clue uses the person's own left or right, the facing does not change the arithmetic. Number the seats 0, 1, 2 and so on in the 'right' direction and work in numbers.\n" +
        "- With \\(n\\) seats, **kth to the right** is \\(+k\\) and **kth to the left** is \\(-k\\), which is the same seat as \\(n - k\\) to the right. In a table of 5, second to the left is third to the right.\n" +
        "- **Opposite** in an even table of \\(n\\) is \\(n \\div 2\\) seats away.\n" +
        "- 'Only one person sits between C and D, towards the right of D' means C is second to the right of D.\n" +
        "- Place the person most clues name in seat 0, then each clue that names a placed person; leave a clue with two unplaced people until one of them is placed.",
      formula: {
        label: "Seats around a table of n",
        latex: "k \\text{ to the left} = (n - k) \\text{ to the right} \\qquad \\text{opposite} = \\tfrac{n}{2} \\text{ away}",
        symbols: [
          { symbol: "n", meaning: "how many seats the table has" },
          { symbol: "k", meaning: "how many steps away a seat is" },
        ],
      },
      authoredExample: {
        prompt:
          "Six people A, B, C, D, E and F sit around a round table facing the centre. B is to the immediate right of A. D sits opposite A. C is second to the left of B. E sits next to B. Who sits to the immediate left of D?",
        steps: [
          "Number the seats 0 to 5 going to the right. A is in seat 0 and B in seat 1.",
          "D, opposite A, is \\(6 \\div 2 = 3\\) seats away: seat 3.",
          "C is second to the left of B: \\(1 - 2\\), which wraps round to seat 5.",
          "B's neighbours are seats 0 and 2, and seat 0 is A, so E is in seat 2. F takes seat 4.",
          "The immediate left of D is seat \\(3 - 1 = 2\\).",
        ],
        answer: "E",
      },
      selfCheckExample: {
        prompt:
          "Five people P, Q, R, S and T sit around a round table facing away from the centre. Q is second to the right of P. R is to the immediate left of P. S is to the immediate right of P. Who sits between Q and R?",
        steps: [
          "Every clue uses the people's own right and left, so number the seats 0 to 4 going to the right, with P in seat 0.",
          "Q is in seat 2, S in seat 1, and R, one to the left of P, wraps round to seat 4.",
          "T takes the last seat, 3, which lies between Q (seat 2) and R (seat 4).",
        ],
        answer: "T",
      },
      practiceSet: [
        { prompt: "Eight people sit around a round table facing the centre. The person third to your left is how many seats to your right?", answer: "5" },
        { prompt: "Six people sit evenly around a round table. How many people sit between a person and the one opposite, going one way round?", answer: "2" },
        { prompt: "People sit around a round table facing the centre. Seen from above, is moving to a person's left clockwise or anticlockwise?", answer: "Clockwise" },
        {
          prompt: "Seven seats around a table are numbered 0 to 6 going to the right. X is in seat 5. Which seat is second to the right of X?",
          answer: "Seat 0",
          method: "\\(5 + 2 = 7\\), and 7 seats round brings you back to 0.",
        },
      ],
      pyqExampleId: "07a6e104-80b0-48dc-9a06-cd7a3c6c6f20",
      traps: [
        {
          title: "Forgetting that a table wraps round",
          body:
            "In a table of 5, second to the left of a person is the same seat as third to the right. A count that runs past the last seat starts again from seat 0.",
        },
        {
          title: "Turning clockwise into 'right' when people face outward",
          body:
            "Facing the centre, right is anticlockwise; facing away, right is clockwise. If you only need seat numbers, skip the picture and count in each person's own right.",
        },
      ],
    },
  ],
};
