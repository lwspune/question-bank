import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_ROR_CIRCULAR_NOTE: SubtopicNote = {
  subtopicName: "Circular Seating",
  title: "Circular Seating",
  oneLineDefinition:
    "Seven or eight people round a table facing the centre, placed seat by seat once each person's left and right are turned into clockwise and anticlockwise.",
  whyItMatters:
    "31 questions in the bank: 27 MODERATE and 4 HARD, which are all the HARD questions in the chapter. 30 seat seven people and one seats eight. 9 need only left and right turned into steps round the table, 12 add the clue \"only n people sit between, counted from one side\", and 10 turn on a block of three or a test of two seats. With seats numbered clockwise, every clue is one addition or subtraction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurorci-turn",
      name: "Left and right round a table",
      intuition:
        "Sit in one of the chairs in your head and look at the centre. Your left hand points clockwise round the table (seen from above) and your right hand anticlockwise. Once that is fixed, number the seats clockwise and \"to the left\" just means \"add\".",
      definition:
        "- **Facing the centre:** a person's left is clockwise, their right is anticlockwise, seen from above. If a stem says the people face away from the centre, both turn round.\n" +
        "- **Number the seats** 0 to \\(n - 1\\) going clockwise, and put the person named most often in seat 0.\n" +
        "- **\"\\(k\\)th to the left of X\"** is X's seat plus \\(k\\); **\"\\(k\\)th to the right\"** is X's seat minus \\(k\\). Past the last seat, go round again: in a table of 7, seat 7 is seat 0 and seat \\(-1\\) is seat 6.\n" +
        "- **Fast route:** \\(k\\)th to the right is the same seat as \\((n - k)\\)th to the left. In a table of 7, third to the right is fourth to the left, so you can work in one direction only.\n" +
        "- **Opposite:** in a table with an even number of seats, the person opposite is \\(n \\div 2\\) seats away either way.",
      formula: {
        label: "Steps round a table",
        latex: "k \\text{ to the left: } X + k \\qquad k \\text{ to the right: } X - k \\qquad k \\text{ to the right} = (n - k) \\text{ to the left}",
        symbols: [
          { symbol: "X", meaning: "the seat number of the person you count from" },
          { symbol: "k", meaning: "number of places counted" },
          { symbol: "n", meaning: "number of seats; add or take away n to stay between 0 and n minus 1" },
        ],
      },
      authoredExample: {
        prompt:
          "Seven friends A, B, C, D, E, F and G sit around a round table facing the centre. C sits third to the left of A. E sits to the immediate right of A. G sits to the immediate right of C. B is the immediate neighbour of both E and F. Who sits third to the right of D?",
        steps: [
          "Number the seats 0 to 6 clockwise, so a step to the left is +1. A is in seat 0.",
          "C is in seat 3. E is in seat \\(0 - 1\\), that is seat 6. G is in seat \\(3 - 1 = 2\\).",
          "Free seats: 1, 4, 5. B sits next to E, whose neighbours are seats 5 and 0. Seat 0 is A, so B is in seat 5, and F, B's other neighbour, in seat 4. D takes seat 1.",
          "Third to the right of D: \\(1 - 3 = -2\\), that is seat 5. Check: fourth to the left is \\(1 + 4 = 5\\).",
        ],
        answer: "B",
      },
      selfCheckExample: {
        prompt:
          "Six people P, Q, R, S, T and U sit around a round table facing the centre. R sits opposite P. Q sits second to the right of P. T sits to the immediate right of R. S is an immediate neighbour of T. Who sits to the immediate right of P?",
        steps: [
          "Seats 0 to 5 clockwise, with P in seat 0. R, opposite, is in seat 3.",
          "Q is in seat \\(0 - 2\\), that is seat 4. T is in seat \\(3 - 1 = 2\\).",
          "Seats 1 and 5 are left. S sits next to T (seats 1 and 3), so S is in seat 1 and U in seat 5.",
          "P's immediate right is seat \\(0 - 1\\), that is seat 5.",
        ],
        answer: "U",
      },
      practiceSet: [
        { prompt: "People sit around a round table facing the centre. Seen from above, does a move to a person's left go clockwise or anticlockwise?", answer: "Clockwise" },
        { prompt: "Seven people sit around a table facing the centre, and X is third to the right of Y. How many places to the left of Y is X?", answer: "Fourth", method: "\\(7 - 3 = 4\\)." },
        { prompt: "Ten people sit evenly round a table facing the centre. Counting to the left, how many places away is the person directly opposite you?", answer: "Fifth", method: "\\(10 \\div 2 = 5\\)." },
        { prompt: "Round a table of seven facing the centre, the seats are numbered 0 to 6 clockwise and K is in seat 5. Which seat is second to the left of K?", answer: "Seat 0", method: "\\(5 + 2 = 7\\), which is seat 0." },
      ],
      pyqExampleId: "7fd39147-4a25-4c09-b892-28fcb44d7478",
      traps: [
        {
          title: "Using your own left on the page",
          body:
            "A person on the far side of a drawn table faces you, so their left is your right. Fix the rule once (left is clockwise) and never read sides off the drawing.",
        },
        {
          title: "Forgetting to go round past the last seat",
          body:
            "In a table of 7, seat 5 plus 3 is seat 1, not seat 8. Add or take away 7 to land back in 0 to 6.",
        },
        {
          title: "Counting the starting person as the first step",
          body:
            "Second to the left of K is two seats along from K, with one person between. K's own seat is step 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurorci-counted",
      name: "People between, counted from one side",
      intuition:
        "Round a table there are two ways from one person to another, so \"two people sit between them\" means nothing until it says which way you walk. \"Counted from the left of X\" says it: start at X, walk to the left, pass the people between, and the next seat is the other person.",
      definition:
        "- **\"Only \\(m\\) people sit between X and Y when counted from the left of X\"** puts Y \\((m + 1)\\)th to the left of X: seat X plus \\((m + 1)\\).\n" +
        "- **From the right of X:** Y is \\((m + 1)\\)th to the right of X: seat X minus \\((m + 1)\\).\n" +
        "- **The other way round:** the rest of the table lies on the other side, so the other way has \\(n - m - 2\\) people between.\n" +
        "- **The question line** often asks the same thing: \"how many sit between B and A counted from the left of A\" means start at A, walk left, and count until B.\n" +
        "- **Fast route:** with seats numbered clockwise, the count to the left from X to Y is Y minus X, minus 1 (add \\(n\\) first if Y minus X is negative). The count to the right is X minus Y, minus 1, with the same rule.",
      formula: {
        label: "Counted between round a table",
        latex: "\\text{from X's left: } Y = X + (m + 1) \\qquad \\text{from X's right: } Y = X - (m + 1) \\qquad \\text{other way: } n - m - 2",
        symbols: [
          { symbol: "X, Y", meaning: "seat numbers, counted clockwise" },
          { symbol: "m", meaning: "number of people between, the way the clue counts" },
          { symbol: "n", meaning: "number of seats" },
        ],
      },
      authoredExample: {
        prompt:
          "Seven people J, K, L, M, N, O and P sit around a round table facing the centre. Only one person sits between J and M when counted from the left of J. Only three people sit between M and O when counted from the right of M. L sits to the immediate left of O. K is not an immediate neighbour of J. P sits to the immediate right of K. How many people sit between N and L when counted from the right of N?",
        steps: [
          "Seats 0 to 6 clockwise (left is +1), with J in seat 0. M is \\(0 + 2\\): seat 2.",
          "O is \\(2 - 4 = -2\\): seat 5. L, immediately left of O, is in seat 6.",
          "Free seats: 1, 3, 4. K is not next to J, so K is in seat 3 or 4. With K in 3, P would be in seat 2, which is M's. So K is in seat 4 and P in seat 3. N takes seat 1.",
          "From N (seat 1) walking right: seat 0 (J), then seat 6 (L). One person sits between them.",
        ],
        answer: "One",
      },
      selfCheckExample: {
        prompt:
          "Six people A, B, C, D, E and F sit around a round table facing the centre. Only one person sits between A and C when counted from the right of A. D sits to the immediate left of A. Only one person sits between D and F when counted from the left of D. E is an immediate neighbour of C. Who sits to the immediate right of A?",
        steps: [
          "Seats 0 to 5 clockwise, with A in seat 0. C is \\(0 - 2\\): seat 4. D is in seat 1.",
          "F is \\(1 + 2\\): seat 3. E sits next to C (seats 3 and 5); seat 3 is F, so E is in seat 5. B takes seat 2.",
          "A's immediate right is seat \\(0 - 1\\), that is seat 5.",
        ],
        answer: "E",
      },
      practiceSet: [
        { prompt: "Seven people sit around a table facing the centre. Only two people sit between P and Q when counted from the left of P. Which place to the left of P is Q?", answer: "Third to the left" },
        { prompt: "Seven people sit around a table. Only one person sits between X and Y when counted from the right of X. How many sit between them when counted from the left of X?", answer: "4", method: "\\(7 - 1 - 2 = 4\\)." },
        { prompt: "Eight people sit around a table facing the centre. Only three people sit between M and N when counted from the left of M. How many sit between them when counted from the right of M?", answer: "3", method: "\\(8 - 3 - 2 = 3\\)." },
        {
          prompt: "Round a table of seven facing the centre, the seats are numbered 0 to 6 clockwise. G is in seat 1, and only four people sit between G and H when counted from the right of G. Which seat is H in?",
          answer: "Seat 3",
          method: "\\(1 - 5 = -4\\), and \\(-4 + 7 = 3\\).",
        },
      ],
      pyqExampleId: "17d010e4-6831-48d4-b9df-a1b3e40967c0",
      traps: [
        {
          title: "Placing Y m seats away instead of m plus 1",
          body:
            "Two people between means the third seat along is Y. Moving only two seats puts Y on one of the people between.",
        },
        {
          title: "Walking the wrong way for the question",
          body:
            "\"Counted from the left of A\" starts at A and walks to A's left. Starting from the other person, or walking right, counts the other arc of the table.",
        },
        {
          title: "Assuming the other way has the same count",
          body:
            "In a table of 7, two people between one way leaves three between the other way. Only directly opposite seats in an even table have equal counts both ways.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurorci-cases",
      name: "Blocks and two-seat tests round a table",
      intuition:
        "A table has no ends, so the trick that kills a case in a row (a seat past the end) never works here. A wrong case dies only when two people need the same seat. Write both cases in one line each and push them clue by clue until one clashes.",
      definition:
        "- **\"S sits immediately between T and V\"** and **\"I is a neighbour of both E and A\"** are blocks of three: the middle person is fixed by name, the two ends can swap.\n" +
        "- **A neighbour clue alone** gives two seats: one on each side.\n" +
        "- **Testing:** write both cases. Apply the next clue to each. A case fails when it sends someone to a seat already taken, or leaves a pair no two free seats side by side.\n" +
        "- **Order of work:** fixed steps from seat 0 first, then the counted gaps, then blocks, then \"not a neighbour\" clues, which only settle the last two people.\n" +
        "- **Speed move:** if both cases answer the question the same way, stop.",
      authoredExample: {
        prompt:
          "Seven people Q, R, S, T, U, V and W sit around a round table facing the centre. Only two people sit between Q and T when counted from the left of Q. S sits immediately between T and V. U sits second to the right of V. W is an immediate neighbour of U. Who sits third to the left of W?",
        steps: [
          "Seats 0 to 6 clockwise (left is +1), with Q in seat 0. T is \\(0 + 3\\): seat 3.",
          "S is next to T with V beyond it. Case 1: S in seat 2, V in seat 1. Case 2: S in seat 4, V in seat 5.",
          "Case 2: U is \\(5 - 2 = 3\\), T's seat. It fails. Case 1: U is \\(1 - 2 = -1\\), seat 6.",
          "Free seats: 4, 5. W is next to U (seats 5 and 0), so W is in seat 5 and R in seat 4.",
          "Third to the left of W: \\(5 + 3 = 8\\), that is seat 1.",
        ],
        answer: "V",
      },
      selfCheckExample: {
        prompt:
          "Six people A, B, C, D, E and F sit around a round table facing the centre. B sits opposite E. A is an immediate neighbour of both B and F. C sits second to the left of F. Who sits to the immediate right of D?",
        steps: [
          "Seats 0 to 5 clockwise, with B in seat 0 and E in seat 3.",
          "A is next to B with F beyond it. Case 1: A in seat 1, F in seat 2. Case 2: A in seat 5, F in seat 4.",
          "Case 2: C would be in seat \\(4 + 2 = 6\\), which is seat 0, B's. It fails. Case 1: C is in seat 4, and D takes seat 5.",
          "D's immediate right is seat 4.",
        ],
        answer: "C",
      },
      practiceSet: [
        { prompt: "Round a table, only K sits between J and L. How many seats side by side do J, K and L take, and who is in the middle?", answer: "Three seats, with K in the middle" },
        { prompt: "Round a table, X is an immediate neighbour of Y. Once Y is seated, how many seats are possible for X?", answer: "Two, one on each side of Y" },
        { prompt: "A round table has seven seats numbered 0 to 6, and seats 0, 2, 4 and 6 are taken. Can two people who must sit side by side be seated?", answer: "No, the free seats 1, 3 and 5 do not touch" },
        { prompt: "In a row, a case can fail because a seat lies past the end. Why can that never happen round a table?", answer: "Counting past the last seat brings you back to the first, so every count lands on a seat" },
      ],
      pyqExampleId: "bbef1407-2e5a-49d0-823b-ddc85bf54cdd",
      traps: [
        {
          title: "Trying only one side of a neighbour",
          body:
            "\"A is an immediate neighbour of B\" has two seats. Writing only the first one that comes to mind is how a puzzle ends with two people in one seat.",
        },
        {
          title: "Rejecting a case because it seems to run out of room",
          body:
            "A circle never runs out: seat 7 in a table of 7 is seat 0. Reject a case only when the seat it needs is already taken.",
        },
        {
          title: "Using a not-a-neighbour clue too early",
          body:
            "\"W is not an immediate neighbour of Q\" rules out two seats but places no one. Keep it until only two people are left to seat.",
        },
      ],
    },
  ],
};
