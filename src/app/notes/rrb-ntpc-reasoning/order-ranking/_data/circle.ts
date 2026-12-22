import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_ROR_CIRCLE_NOTE: SubtopicNote = {
  subtopicName: "Circular Seating",
  title: "Circular Seating",
  oneLineDefinition:
    "Seven people round a table, all facing the centre, placed from clues such as third to the left, only two between counted from the right, and immediate neighbour of both.",
  whyItMatters:
    "Forty-two questions in the bank, all MODERATE, and every one has seven people facing the centre. They are the slowest type in this chapter: five or six clues to place, against about 54 seconds a question in CBT 1. Numbering the seats turns every clue into adding or taking away, and that is what keeps them near a minute.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrorci-direction",
      name: "Left is clockwise: number the seats 0 to 6",
      intuition:
        "Sit at a round table and look at the centre: your left hand points clockwise round the table. That holds for every person facing the centre, so with the seats numbered 0 to 6 clockwise, 'third to the left' is just 'add 3' and 'second to the right' is 'take away 2'.",
      definition:
        "- **Number the seats** 0 to 6 clockwise, and put the person named in the most clues at 0.\n" +
        "- **Facing the centre:** \\(k\\)th to the left of X is seat \\(s + k\\); \\(k\\)th to the right is seat \\(s - k\\), where \\(s\\) is X's seat.\n" +
        "- **Wrap round:** after seat 6 comes seat 0. Add or take away 7 to bring any number back into 0 to 6, so 9 is seat 2 and \\(-2\\) is seat 5.\n" +
        "- **Immediate left** is \\(s + 1\\); **immediate right** is \\(s - 1\\).\n" +
        "- **Seven seats:** \\(k\\)th to the left is the same seat as \\((7 - k)\\)th to the right. Third to the left is fourth to the right.\n" +
        "- **Facing outward** would swap left and right. Every table in this bank faces the centre.",
      formula: {
        label: "Seat steps when facing the centre",
        latex: "\\text{left: } s + k \\qquad \\text{right: } s - k \\qquad k\\text{th left} = (7 - k)\\text{th right}",
        symbols: [
          { symbol: "s", meaning: "the seat number of the person you count from" },
          { symbol: "k", meaning: "the number of steps" },
        ],
      },
      authoredExample: {
        prompt:
          "Seven people J, K, L, M, N, O and P sit around a round table facing the centre. M sits third to the left of J. O sits to the immediate right of J. K sits second to the right of M. P sits to the immediate left of K. N is not an immediate neighbour of O. Who sits fourth to the left of L?",
        steps: [
          "Seats 0 to 6 clockwise, J at 0. M is at 3; O is at \\(0 - 1 = -1\\), seat 6.",
          "K is at \\(3 - 2 = 1\\) and P at \\(1 + 1 = 2\\).",
          "Seats 4 and 5 are left. O (6) has neighbours 5 and 0, so N is at 4 and L at 5.",
          "Fourth to the left of L: \\(5 + 4 = 9\\), seat 2.",
        ],
        answer: "P",
      },
      selfCheckExample: {
        prompt:
          "Seven people A, B, C, D, E, F and G sit around a round table facing the centre. B sits second to the left of E. D sits to the immediate right of E. G sits third to the left of B. F sits fourth to the left of D. A is not an immediate neighbour of B. Who sits to the immediate left of A?",
        steps: [
          "E at 0: B at 2, D at 6, G at 5, F at \\(6 + 4 = 10\\), seat 3.",
          "Seats 1 and 4 are left. B (2) has neighbours 1 and 3, so A is at 4 and C at 1.",
          "A's immediate left is seat 5.",
        ],
        answer: "G",
      },
      practiceSet: [
        {
          prompt: "Seven people sit round a table facing the centre, seats numbered 0 to 6 clockwise. X is in seat 5. Which seat is second to the left of X?",
          answer: "Seat 0",
          method: "\\(5 + 2 = 7\\), which wraps to 0.",
        },
        {
          prompt: "Seven people sit round a table facing the centre, seats numbered 0 to 6 clockwise. Y is in seat 1. Which seat is third to the right of Y?",
          answer: "Seat 5",
          method: "\\(1 - 3 = -2\\), and \\(-2 + 7 = 5\\).",
        },
        { prompt: "Seven people sit round a table facing the centre. Third to the right of a person is the same seat as which place to that person's left?", answer: "Fourth to the left" },
        { prompt: "People sit round a table facing the centre. Seen from above, is a person's left clockwise or anticlockwise?", answer: "Clockwise" },
      ],
      pyqExampleId: "d847d323-12a2-4625-885d-d30d41015f22",
      traps: [
        {
          title: "Using your own left on the drawing",
          body:
            "A person drawn at the top of your circle faces down the page, so their left is on your right. Do not turn the page for each person: for everyone facing the centre, left is clockwise.",
        },
        {
          title: "Forgetting to wrap round",
          body:
            "With seven seats, seat 8 is seat 1 and seat \\(-1\\) is seat 6. A number outside 0 to 6 is not a dead case; bring it back by adding or taking away 7.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrorci-between",
      name: "Only k between, counted from one side",
      intuition:
        "'Only two people sit between N and Q when counted from the right of N' is a direction clue in disguise. Walk right from N, pass two people, and the next seat is Q's. So Q is third to the right of N. Without the words 'counted from', the gap could be on either side.",
      definition:
        "- **Counted from the left of X:** Y is at \\(s + k + 1\\). **Counted from the right of X:** Y is at \\(s - k - 1\\).\n" +
        "- **No side given:** Y is at \\(s + k + 1\\) or \\(s - k - 1\\). Write both and strike a taken seat.\n" +
        "- **The other side:** seven seats hold X, Y and five others, so only \\(k\\) between on one side means \\(5 - k\\) between on the other.\n" +
        "- **Speed move:** 'only \\(k\\) between, counted from the right of X' is simply '\\((k + 1)\\)th to the right of X'. Rewrite each such clue as a step count before you place anyone.",
      formula: {
        label: "A gap counted from one side",
        latex: "\\text{only } k \\text{ between, from X's left} \\Rightarrow Y = s + k + 1 \\qquad k_{\\text{one side}} + k_{\\text{other side}} = 5",
        symbols: [
          { symbol: "s", meaning: "X's seat number" },
          { symbol: "k", meaning: "people between X and Y on the side counted" },
        ],
      },
      authoredExample: {
        prompt:
          "Seven people P, Q, R, S, T, U and V sit around a round table facing the centre. Only one person sits between P and S when counted from the left of P. Only three people sit between S and V when counted from the right of S. Only two people sit between T and V. U sits to the immediate left of Q. How many people sit between R and T when counted from the right of T?",
        steps: [
          "P at 0. S is at \\(0 + 2 = 2\\). V is at \\(2 - 4 = -2\\), seat 5.",
          "T is at \\(5 + 3 = 8\\) (seat 1) or \\(5 - 3 = 2\\). Seat 2 is S's, so T is at 1.",
          "Seats 3, 4 and 6 are left. U is one seat clockwise of Q, so Q is at 3 and U at 4. R is at 6.",
          "From T (1) going right: P (0), then R (6). One person sits between.",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt:
          "Seven people A, B, C, D, E, F and G sit around a round table facing the centre. Only two people sit between D and A when counted from the left of D. Only one person sits between A and F when counted from the left of A. C sits third to the right of D. Only one person sits between C and E. G sits to the immediate right of B. How many people sit between B and F when counted from the left of F?",
        steps: [
          "D at 0, A at 3, F at \\(3 + 2 = 5\\), C at \\(0 - 3 = -3\\), seat 4.",
          "E is at 6 or 2. If E is at 2, seats 1 and 6 are left, and G (one seat anticlockwise of B) fits in neither way. So E is at 6.",
          "Seats 1 and 2 are left: B at 2 and G at 1.",
          "From F (5) going left: E (6), D (0), G (1), then B (2). Three people sit between.",
        ],
        answer: "3",
      },
      practiceSet: [
        {
          prompt: "Seven people sit round a table facing the centre. Only two people sit between X and Y when counted from the left of X. Where does Y sit, counted from X?",
          answer: "Third to the left of X",
        },
        { prompt: "Seven people sit round a table. Only one person sits between P and Q on one side. How many sit between them on the other side?", answer: "4" },
        {
          prompt: "Seven people sit round a table facing the centre, seats numbered 0 to 6 clockwise. A is in seat 2, and only three people sit between A and B when counted from the right of A. Which seat is B in?",
          answer: "Seat 5",
          method: "\\(2 - 4 = -2\\), which is seat 5.",
        },
        {
          prompt: "Seven people sit round a table. Only one person sits between M and N, and no side is given. Once M is placed, how many seats can N take?",
          answer: "2",
        },
      ],
      pyqExampleId: "0079bee1-8a80-4d6d-adf2-b88a29663169",
      traps: [
        {
          title: "Stepping k seats instead of k + 1",
          body:
            "Only two between, counted from the left of X, puts Y three seats to X's left. Two steps would leave only one person between them.",
        },
        {
          title: "Ignoring 'counted from the left of'",
          body:
            "Those words fix the side. Placing Y on the other side gives the same gap the wrong way round, and the arrangement that follows looks fine until the last clue.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrorci-neighbours",
      name: "Neighbour clues decide the cases",
      intuition:
        "'R is an immediate neighbour of both C and O' says C, R and O sit in three seats in a row with R in the middle. 'K is not an immediate neighbour of Q' rules out two seats. Neither clue places anyone on its own, so use them to kill the wrong case.",
      definition:
        "- **Neighbour of both X and Y:** the person sits in the seat between X and Y, so X and Y are two seats apart.\n" +
        "- **Only Z sits between X and Y:** the same picture, with Z in the middle.\n" +
        "- **Not a neighbour of X:** strike seats \\(s + 1\\) and \\(s - 1\\) for that person.\n" +
        "- **Testing:** when a clue gives two seats, try each. A case dies when a later clue needs a seat that is taken, or when both seats beside a person are already full.\n" +
        "- **Speed move:** follow the case whose next clue is tightest. In this bank the wrong case usually dies on the very next clue.",
      authoredExample: {
        prompt:
          "Seven people B, C, D, E, F, G and H sit around a round table facing the centre. F sits third to the left of B. D is an immediate neighbour of both B and H. C sits second to the left of H. E is not an immediate neighbour of C. Who sits to the immediate right of E?",
        steps: [
          "B at 0, F at 3. D sits between B and H: D at 1 with H at 2, or D at 6 with H at 5.",
          "D at 6, H at 5: C would be at \\(5 + 2 = 7\\), seat 0, which is B's. This case dies.",
          "D at 1, H at 2: C is at 4. Seats 5 and 6 are left; E cannot sit next to C, so E is at 6 and G at 5.",
          "E's immediate right is seat \\(6 - 1 = 5\\).",
        ],
        answer: "G",
      },
      selfCheckExample: {
        prompt:
          "Seven people J, K, L, M, N, O and P sit around a round table facing the centre. O sits fourth to the right of J. Only K sits between J and M. L sits to the immediate right of M. N is not an immediate neighbour of O. Who sits third to the left of N?",
        steps: [
          "J at 0, O at \\(0 - 4 = -4\\), seat 3. K and M: K at 1 with M at 2, or K at 6 with M at 5.",
          "M at 2 puts L at 1, which is K's. So K is at 6, M at 5 and L at 4.",
          "Seats 1 and 2 are left. N cannot sit next to O (3), so N is at 1 and P at 2.",
          "Third to the left of N: \\(1 + 3 = 4\\).",
        ],
        answer: "L",
      },
      practiceSet: [
        {
          prompt: "Seven people sit round a table, seats numbered 0 to 6. R is an immediate neighbour of both S and T, and S is in seat 4. Which seats can T be in?",
          answer: "Seat 2 (with R at 3) or seat 6 (with R at 5)",
        },
        {
          prompt: "Seven people sit round a table, seats numbered 0 to 6. U is in seat 0, and V is not an immediate neighbour of U. Which seats are ruled out for V?",
          answer: "Seats 1 and 6",
        },
        { prompt: "Seven people sit round a table. Only W sits between X and Y. How many seats apart are X and Y?", answer: "2" },
        {
          prompt: "Seven people sit round a table, seats numbered 0 to 6. H is in seat 5, and seats 4 and 6 are both taken. Can G be an immediate neighbour of H?",
          answer: "No: both of H's neighbouring seats are full.",
        },
      ],
      pyqExampleId: "99a1ad24-cdf3-4998-8fdf-27e2758d3fee",
      traps: [
        {
          title: "Placing 'neighbour of both' as two separate pairs",
          body:
            "A person next to both C and O sits between them, so C and O are two seats apart. Placing C on one side of R and O far away breaks the clue.",
        },
        {
          title: "Striking only one side in 'not a neighbour'",
          body:
            "Every seat has two neighbours. 'N is not an immediate neighbour of O' rules out both the seat to O's left and the seat to O's right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrorci-reading",
      name: "Reading the answer off the finished circle",
      intuition:
        "Once all seven seats are filled, the question still has to be read the right way round. 'Counted from the left of S' tells you which way to walk; 'immediate right and immediate left of C, respectively' asks for two names in that order. Most slips here happen after the hard work is done.",
      definition:
        "- **Write the circle as one line:** the seats clockwise from seat 0, for example K, P, L, Q, M, R, N. Each person's left neighbour is the next name; the last name's left neighbour is the first.\n" +
        "- **Between, counted from the left of X:** walk clockwise from X and count the people before you reach Y. Counted from the right, walk anticlockwise. The two counts add up to 5.\n" +
        "- **'Respectively'** keeps the order of the question: 'immediate right and immediate left of C, respectively' means the right neighbour first.\n" +
        "- **Match the column:** work out each row from the finished line, then strike every option that gets any one row wrong. Usually two rows are enough to leave one option.",
      authoredExample: {
        prompt:
          "Seven people sit round a table facing the centre. Going clockwise, the order is K, P, L, Q, M, R, N, and then back to K. How many people sit between P and R when counted from the right of P, and who sit to the immediate left and immediate right of M, respectively?",
        steps: [
          "Seats clockwise: K 0, P 1, L 2, Q 3, M 4, R 5, N 6.",
          "From P going right (anticlockwise): K (0), N (6), then R (5). Two people sit between.",
          "M's left is the next seat clockwise, R (5); M's right is Q (3).",
        ],
        answer: "Two people; R and Q",
      },
      selfCheckExample: {
        prompt:
          "Seven people sit round a table facing the centre. Going clockwise, the order is A, F, C, G, B, E, D. Name the immediate left neighbour of (i) A, (ii) G and (iii) D.",
        steps: [
          "A person's immediate left is the next name clockwise.",
          "A is followed by F, and G by B. D is last, so its left neighbour is the first name, A.",
        ],
        answer: "(i) F, (ii) B, (iii) A",
      },
      practiceSet: [
        {
          prompt: "Seven people sit round a table facing the centre. Only one person sits between X and Y when counted from the left of X. How many sit between them when counted from the right of X?",
          answer: "4",
        },
        { prompt: "Seven people sit round a table facing the centre, clockwise in the order P, Q, R, S, T, U, V. Who sits to the immediate left of P?", answer: "Q" },
        {
          prompt: "Seven people sit round a table facing the centre, clockwise in the order P, Q, R, S, T, U, V. Who sit to the immediate right and immediate left of S, respectively?",
          answer: "R and T",
        },
        {
          prompt: "Seven people sit round a table facing the centre, clockwise in the order A, B, C, D, E, F, G. How many people sit between B and F when counted from the left of B?",
          answer: "3",
          method: "Clockwise from B: C, D, E, then F.",
        },
      ],
      pyqExampleId: "56a2ec4f-abec-49c2-ad1f-3cef635efcf4",
      traps: [
        {
          title: "Answering 'respectively' in the wrong order",
          body:
            "'Immediate left and right of O, respectively' wants the left neighbour first. Two right names in the wrong order are a wrong answer, so read the order in the question once more before you mark.",
        },
        {
          title: "Counting X or Y among the people between",
          body:
            "People between X and Y are the ones you pass, not the two ends. Walk from the seat after X and stop before Y.",
        },
      ],
    },
  ],
};
