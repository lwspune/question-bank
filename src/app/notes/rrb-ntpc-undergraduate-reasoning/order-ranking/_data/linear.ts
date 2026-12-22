import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_ROR_LINEAR_NOTE: SubtopicNote = {
  subtopicName: "Linear Seating",
  title: "Linear Seating",
  oneLineDefinition:
    "Six to eight people in one row facing north, placed seat by seat from clues about who sits where, who sits together and how many sit between.",
  whyItMatters:
    "33 questions in the bank, all MODERATE, and 31 of them seat exactly seven people in a row facing north. 11 fall to the fixed-seat clues and one pair in the only gap, 10 turn on a block of three or a person sitting between two others, and 12 need an order chain or a quick test of two cases. Numbering the seats 1 to 7 before reading the second clue is what keeps each one inside a minute.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurorli-anchor",
      name: "Seat numbers and anchor clues",
      intuition:
        "Write the seats 1 to 7 from the left before you read anything else. Facing north, the people's left is the page's left, so every clue becomes a seat number. A few clues fix a seat on their own: place those first and the rest fall into the gaps.",
      definition:
        "- **Anchor clues** fix a seat at once: \"only \\(k\\) people sit to the left of X\" puts X in seat \\(k + 1\\); \"only \\(k\\) to the right\" puts X in seat \\(n - k\\); \"no one sits to the right of X\" puts X at the right end; \"X sits \\(k\\)th from the right end\" is seat \\(n - k + 1\\).\n" +
        "- **\"Only X sits to the left of Y\"** fixes two seats: X is 1st and Y is 2nd.\n" +
        "- **\"\\(k\\)th to the left of X\"** is \\(k\\) seats lower: X's seat minus \\(k\\). \"Second to the left\" leaves one person between.\n" +
        "- **\"Only \\(m\\) people sit between X and Y\"** puts them \\(m + 1\\) seats apart. With X placed, try both sides: one side usually runs off the row.\n" +
        "- **Order of work:** anchors, then gap clues from placed people, then a pair (\"immediately to the left\") into the only two free seats side by side, then a \"not a neighbour\" clue to settle the last two.",
      formula: {
        label: "Seats from anchor clues",
        latex: "\\text{only } k \\text{ to the left: seat } k + 1 \\qquad \\text{only } k \\text{ to the right: seat } n - k \\qquad m \\text{ between: } m + 1 \\text{ seats apart}",
        symbols: [
          { symbol: "n", meaning: "number of seats in the row" },
          { symbol: "k", meaning: "number of people the clue counts on one side" },
          { symbol: "m", meaning: "number of people between two named people" },
        ],
      },
      authoredExample: {
        prompt:
          "Seven people P, Q, R, S, T, U and V sit in a row facing north. Only one person sits to the right of T. Only four people sit between T and R. U sits to the immediate left of Q. S sits second to the right of R. V is not an immediate neighbour of T. Who sits at the extreme right end?",
        steps: [
          "Seats 1 to 7 from the left. One person to the right of T: T is in seat 6.",
          "Four people between T and R: R is 5 seats from T, so seat 1 (seat 11 does not exist). S, second to the right of R, is in seat 3.",
          "Free seats: 2, 4, 5, 7. U and Q need two free seats side by side with U on the left: only 4 and 5.",
          "Seats 2 and 7 are left for P and V. V is not next to T (seats 5 and 7), so V is in seat 2 and P in seat 7.",
          "Row: R, V, S, U, Q, T, P.",
        ],
        answer: "P",
      },
      selfCheckExample: {
        prompt:
          "Six people A, B, C, D, E and F sit in a row facing north. Only two people sit to the left of D. F sits at the extreme right end. Only one person sits between D and B, and B is to the right of D. A sits to the immediate right of E. How many people sit between E and F?",
        steps: [
          "D is in seat 3 and F in seat 6. B is two seats to the right of D: seat 5.",
          "Free seats: 1, 2, 4. E and A side by side with A on the right: seats 1 and 2. C takes seat 4.",
          "Row: E, A, D, C, B, F. Between E (1) and F (6) sit four people.",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "In a row of 8 people facing north, only three people sit to the right of K. Counting from the left, which seat is K in?", answer: "5th", method: "\\(8 - 3 = 5\\)." },
        { prompt: "In a row of 7 people facing north, M sits third from the right end. Which seat is M in, counted from the left?", answer: "5th", method: "\\(7 - 3 + 1 = 5\\)." },
        { prompt: "In a row of 7 people facing north, X is in seat 2 from the left and only three people sit between X and Y. Which seat is Y in?", answer: "6th", method: "Seat \\(2 - 4\\) does not exist, so \\(2 + 4 = 6\\)." },
        { prompt: "In a row facing north, G is in seat 6 from the left and H sits second to the left of G. Which seat is H in?", answer: "4th" },
      ],
      pyqExampleId: "1934912b-3d57-4507-9779-602cd7482d3a",
      traps: [
        {
          title: "Putting X in seat k when only k sit to its left",
          body:
            "If only three people sit to the left of R, those three fill seats 1 to 3 and R is in seat 4. The seat number is one more than the count.",
        },
        {
          title: "Leaving two people between for second to the left",
          body:
            "Second to the left of A is two seats along, with one person between. Third to the left has two people between.",
        },
        {
          title: "Writing both sides of a gap without checking the ends",
          body:
            "When X is in seat 2 and three people sit between X and Y, seat \\(-2\\) is off the row, so Y is in seat 6. Test the edge first: it often leaves only one side.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurorli-block",
      name: "Blocks of three and a person between two",
      intuition:
        "Some clues tie three people together: \"only U sits between I and L\" or \"K is the immediate neighbour of J and E\". The three need three free seats in a row, and after the anchors there is usually just one such run.",
      definition:
        "- **\"Only Y sits between X and Z\"** is a block of three: X, Y, Z in three seats side by side, Y in the middle. The clue does not say which end X is at.\n" +
        "- **\"K is the immediate neighbour of both J and E\"** is the same block with K in the middle.\n" +
        "- **Find the run:** after the anchors, list the free seats and look for three in a row. Seven seats with two or three taken rarely leave more than one run.\n" +
        "- **Settle the ends:** a clue like \"X is not an immediate neighbour of T\" decides which end of the block X takes.\n" +
        "- **Fast route:** a block of three with a known middle person and one known neighbour leaves only one seat for the third. Place the middle person first.",
      authoredExample: {
        prompt:
          "Seven people A, B, C, D, E, F and G sit in a row facing north. Only C sits to the right of E. Only three people sit between E and A. Only G sits between B and D, and B is not an immediate neighbour of A. Who sits at the extreme left end?",
        steps: [
          "Only C is to the right of E: E is in seat 6 and C in seat 7.",
          "Three people between E and A: A is in seat 2.",
          "Free seats: 1, 3, 4, 5. B, G, D need three in a row: seats 3, 4, 5, with G in seat 4.",
          "B is not next to A (seats 1 and 3), so B is in seat 5 and D in seat 3. F takes seat 1.",
          "Row: F, A, D, G, B, E, C.",
        ],
        answer: "F",
      },
      selfCheckExample: {
        prompt:
          "Six people P, Q, R, S, T and U sit in a row facing north. Q sits at the extreme left end. Only one person sits to the right of S. R is the immediate neighbour of both T and S. U sits to the immediate right of Q. Who sits at the extreme right end?",
        steps: [
          "Q is in seat 1 and S in seat 5. U is in seat 2.",
          "R sits next to S, in seat 4 or 6. In seat 6, T would need seat 7, which does not exist. So R is in seat 4 and T in seat 3.",
          "P takes seat 6. Row: Q, U, T, R, S, P.",
        ],
        answer: "P",
      },
      practiceSet: [
        { prompt: "In a row facing north, only Y sits between X and Z. How many seats side by side do X, Y and Z take, and who is in the middle?", answer: "Three seats, with Y in the middle" },
        { prompt: "In a row of 7 seats, seats 2 and 6 are taken. Which free seats can hold three people sitting together?", answer: "Seats 3, 4 and 5" },
        { prompt: "In a row facing north, B is the immediate neighbour of both A and C. Who sits in the middle of the three?", answer: "B" },
        {
          prompt: "In a row of 7 facing north, L, M and N sit in seats 3, 4 and 5 with M in the middle, and L is not an immediate neighbour of the person in seat 6. Which seat is L in?",
          answer: "Seat 3",
        },
      ],
      pyqExampleId: "2146e7f3-3890-439e-ba55-29cdde42f1ba",
      traps: [
        {
          title: "Reading the block in the stem's order",
          body:
            "\"Only U sits between I and L\" does not put I on the left. Both orders fit until another clue, usually a \"not a neighbour\" clue, picks one.",
        },
        {
          title: "Putting the wrong person in the middle",
          body:
            "\"K is the immediate neighbour of J and E\" puts K between J and E. J and E are the two ends of the block, not neighbours of each other.",
        },
        {
          title: "Trying the block in every place",
          body:
            "List the free seats first. A block of three fits only where three free seats sit side by side, and after the anchors there is usually one such run.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurorli-cases",
      name: "Order chains and testing two cases",
      intuition:
        "Two kinds of clue never fix a seat on their own. A chain (\"I sits somewhere to the left of T but to the right of N\") only gives an order, and a gap with room on both sides gives two seats. Leave both until the end: by then only three seats are left for the chain, and one of the two cases breaks a clue.",
      definition:
        "- **Order chain:** \"I sits at some place to the left of T but to the right of N\" means N, I, T from left to right, with any number of people between. When exactly three seats remain for them, fill those seats in that order.\n" +
        "- **Somewhere is not immediately:** an order chain allows gaps; \"immediately\" does not.\n" +
        "- **Two cases:** when a clue gives two possible seats, write both. Push each with the next clue until one fails: a pair with no two free seats side by side, a person who must sit off the row, or a seat already taken.\n" +
        "- **Speed move:** if both cases give the same answer to the question asked, stop. If not, use the options: a case whose answer is not among them is the wrong one.",
      authoredExample: {
        prompt:
          "Seven people J, K, L, M, N, O and P sit in a row facing north. Only two people sit to the right of K. Only three people sit between K and M. N sits to the immediate left of J, and N is an immediate neighbour of K. O sits at some place to the left of P but to the right of L. Who sits in the middle of the row?",
        steps: [
          "K is in seat 5. Three people between K and M: M is in seat 1 (seat 9 does not exist).",
          "N is next to K, so N is in seat 4 or 6. In seat 4, J would need seat 5, which is K's. So N is in seat 6 and J in seat 7.",
          "Seats 2, 3 and 4 are left for L, O and P in that order: L 2, O 3, P 4.",
          "Row: M, L, O, P, K, N, J. The middle seat is the 4th.",
        ],
        answer: "P",
      },
      selfCheckExample: {
        prompt:
          "Seven people A, B, C, D, E, F and G sit in a row facing north. Only two people sit to the left of D. Only one person sits between D and G. E sits second to the right of G. A sits to the immediate right of F. C is not an immediate neighbour of E. Who sits to the immediate left of G?",
        steps: [
          "D is in seat 3, so G is in seat 1 or 5.",
          "Case G in 1: E would be in seat 3, which is D's. So G is in seat 5 and E in seat 7.",
          "Free seats: 1, 2, 4, 6. F and A side by side with A on the right: seats 1 and 2.",
          "B and C take 4 and 6. C is not next to E, so C is in seat 4 and B in seat 6.",
          "Row: F, A, D, C, G, B, E.",
        ],
        answer: "C",
      },
      practiceSet: [
        {
          prompt: "In a row facing north, P sits somewhere to the left of Q and Q sits somewhere to the left of R. The only free seats are 2, 5 and 6. Who sits in seat 5?",
          answer: "Q",
          method: "Fill the free seats in the order P, Q, R.",
        },
        { prompt: "In a row of 7 facing north, Z is in seat 3 and only one person sits between Z and W. Which two seats could W be in?", answer: "Seat 1 or seat 5" },
        { prompt: "In a row of 6 facing north, M is in seat 5 and only two people sit between M and N. Which seat is N in?", answer: "Seat 2", method: "Seat 8 does not exist." },
        { prompt: "In a row of 7, the free seats are 1, 3, 5 and 7. Can two people who sit side by side be placed?", answer: "No, no two free seats are next to each other" },
      ],
      pyqExampleId: "02b70129-96d5-47d9-8b6a-fdf6a387d041",
      traps: [
        {
          title: "Writing the chain backwards",
          body:
            "\"I sits to the left of T but to the right of N\" reads N, I, T from the left. Write the chain as three letters in order before you place anyone.",
        },
        {
          title: "Treating somewhere as next to",
          body:
            "\"O sits at some place to the left of P\" allows people between them. Only \"immediately\" means side by side.",
        },
        {
          title: "Keeping the first case that seems to work",
          body:
            "A case can look fine for three clues and break on the fourth. Run every clue on the case you keep, and drop the other only when a clue truly fails in it.",
        },
      ],
    },
  ],
};
