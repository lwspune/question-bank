import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_ROR_ROWS_NOTE: SubtopicNote = {
  subtopicName: "Rows and Box Stacks",
  title: "Rows and Box Stacks",
  oneLineDefinition:
    "Placing people in one straight row, or boxes in one stack, from clues about how many stand on each side, how many stand between two of them, and who comes before whom.",
  whyItMatters:
    "Twenty-three questions in the bank: 6 on people seated in a row facing north and 17 on boxes kept one over the other. Two are EASY and the rest MODERATE. A row and a stack are the same picture, a line of numbered places, so one method settles both, and it is the base for the floor, week and round-table pages that follow.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrorro-ends",
      name: "Fixing a place from an end",
      intuition:
        "A line has two ends, and most of these puzzles hand you a place for free. 'Only three people sit to the left of P' means P is 4th from the left. Number the places first, say which end is place 1, and turn every 'only so many on one side' clue into a place number.",
      definition:
        "- **Number the line.** Places 1 to \\(n\\) from the left end of a row, or from the top (or bottom) of a stack. Write down which end is place 1 before you place anyone.\n" +
        "- **Only \\(k\\) on one side:** only \\(k\\) to the left of X puts X at place \\(k + 1\\) from the left. Only \\(k\\) boxes above X puts X at place \\(k + 1\\) from the top.\n" +
        "- **No one on a side:** 'no box is kept below B' puts B at the bottom; 'no box is kept above U' puts U at the top.\n" +
        "- **\\(m\\)th from an end:** 'fifth from the bottom' is place 5 counted from the bottom. To count it from the other end, use \\(n - m + 1\\).\n" +
        "- **Facing north:** a person's left is the left of the page. Every row in this bank faces north.\n" +
        "- **Speed move:** place every end clue first. Each needs no other clue, and together they usually leave only two or three places open.",
      formula: {
        label: "Place from an end",
        latex: "\\text{only } k \\text{ on one side} \\Rightarrow \\text{place } k + 1 \\qquad \\text{from the other end} = n - m + 1",
        symbols: [
          { symbol: "k", meaning: "people or boxes on one side of X" },
          { symbol: "m", meaning: "X's place counted from one end" },
          { symbol: "n", meaning: "number of places in the line" },
        ],
      },
      authoredExample: {
        prompt:
          "Six boxes P, Q, R, S, T and U are kept one over the other. Only two boxes are kept above S. No box is kept below Q. Only U is kept above T. R is kept immediately below S. Which box is kept second from the bottom?",
        steps: [
          "Number the places 1 (top) to 6 (bottom).",
          "Only two boxes above S: S is at 3. No box below Q: Q is at 6.",
          "Only U above T: U is at 1 and T at 2. R is immediately below S: R is at 4.",
          "P takes the last place, 5. Second from the bottom is place \\(6 - 2 + 1 = 5\\).",
        ],
        answer: "P",
      },
      selfCheckExample: {
        prompt:
          "Seven people J, K, L, M, N, O and P sit in a row facing north. Only one person sits to the left of N. Only two people sit to the right of K. M sits at the right end. L sits immediately to the right of N. How many people sit between L and M?",
        steps: [
          "Number the places 1 to 7 from the left.",
          "N is at 2, L at 3, M at 7, and K at \\(7 - 2 = 5\\).",
          "Between L (3) and M (7) are places 4, 5 and 6.",
        ],
        answer: "3",
      },
      practiceSet: [
        {
          prompt: "Nine people sit in a row facing north. Only five people sit to the right of W. How many people sit to the left of W?",
          answer: "3",
          method: "W is at place \\(9 - 5 = 4\\) from the left, so 3 people are on the left.",
        },
        {
          prompt: "In a stack of 8 boxes, only three boxes are kept above box H. What is H's place counted from the bottom?",
          answer: "5th",
          method: "H is 4th from the top, so \\(8 - 4 + 1 = 5\\)th from the bottom.",
        },
        { prompt: "In a stack of seven boxes, no box is kept above box C. What is C's place counted from the bottom?", answer: "7th" },
        {
          prompt: "Six people sit in a row facing north. D is third from the right end. What is D's place from the left end?",
          answer: "4th",
          method: "\\(6 - 3 + 1 = 4\\).",
        },
      ],
      pyqExampleId: "5c9002a4-5ddc-4f54-960e-ee8efc4c6983",
      traps: [
        {
          title: "Putting X at place k when only k stand on one side",
          body:
            "Only three people to the left of K means K is 4th from the left: the three are the others, and K comes after them.",
        },
        {
          title: "Counting from the wrong end of a stack",
          body:
            "If you numbered a stack from the top, 'second from the bottom' is place \\(n - 1\\), not place 2. Fix one end as place 1 and convert every clue to it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrorro-between",
      name: "Only k between: two places, then test",
      intuition:
        "'Only two boxes are kept between D and B' fixes the size of the gap, not its side. Once D is placed, B can be three places above it or three below. One of the two often runs off the end of the line or lands on a taken place, and the other one stays.",
      definition:
        "- **Gap rule:** only \\(k\\) between X and Y means their place numbers differ by \\(k + 1\\).\n" +
        "- **Two candidates:** from X at place \\(p\\), Y is at \\(p + k + 1\\) or \\(p - k - 1\\). Strike a place below 1, above \\(n\\), or already taken.\n" +
        "- **Only Z between X and Y:** X, Z and Y fill three places in a row, with Z in the middle.\n" +
        "- **Both candidates survive:** keep two lines of working and let a later clue strike one.\n" +
        "- **'None of whom sits at an end':** the people inside a gap can never be at an end anyway, so these papers mean the two named people. Keep both of them off the end places.",
      formula: {
        label: "Two names with k between them",
        latex: "|p_X - p_Y| = k + 1",
        symbols: [
          { symbol: "\\(p_X, p_Y\\)", meaning: "the two place numbers, counted from the same end" },
          { symbol: "k", meaning: "people or boxes between them" },
        ],
      },
      authoredExample: {
        prompt:
          "Seven boxes A, B, C, D, E, F and G are kept one over the other. B is kept third from the top. Only three boxes are kept between B and E. Only F is kept between E and G. No box is kept above C. D is kept somewhere above A. Which box is kept immediately below B?",
        steps: [
          "Number the places 1 (top) to 7 (bottom). B is at 3.",
          "Three between B and E: E is at \\(3 + 4 = 7\\) or \\(3 - 4 = -1\\). Only 7 exists.",
          "Only F between E and G: F at 6 and G at 5. No box above C: C at 1.",
          "Places 2 and 4 are left for D and A; D is above A, so D is at 2 and A at 4.",
        ],
        answer: "A",
      },
      selfCheckExample: {
        prompt:
          "Six people P, Q, R, S, T and U sit in a row facing north. P sits at the left end. Only one person sits between P and S. Only two people sit between S and U. R sits immediately to the left of U. Q sits somewhere to the left of T. Who sits immediately to the right of S?",
        steps: [
          "Number the places 1 to 6 from the left. P is at 1, so S is at 3.",
          "U is at \\(3 + 3 = 6\\) or \\(3 - 3 = 0\\); only 6 exists. R is at 5.",
          "Places 2 and 4 are left; Q is left of T, so Q is at 2 and T at 4.",
        ],
        answer: "T",
      },
      practiceSet: [
        {
          prompt: "In a row of 9 people facing north, X is 3rd from the left. Only four people sit between X and Y. What is Y's place from the left?",
          answer: "8th",
          method: "\\(3 + 5 = 8\\); \\(3 - 5\\) is below 1.",
        },
        {
          prompt: "In a stack of 6 boxes, box M is 2nd from the top. Only two boxes are kept between M and N. What is N's place from the top?",
          answer: "5th",
          method: "\\(2 + 3 = 5\\); \\(2 - 3\\) is below 1.",
        },
        { prompt: "Only Z sits between U and W in a row. By how many places do U's and W's place numbers differ?", answer: "2" },
        {
          prompt: "In a row of 7 facing north, K is 4th from the left and only one person sits between K and L. Can L's place be fixed from this alone?",
          answer: "No: L is 2nd or 6th from the left.",
        },
      ],
      pyqExampleId: "82d04ea5-46a8-4d89-9616-870529e9b455",
      traps: [
        {
          title: "Moving k places instead of k + 1",
          body:
            "Two people between D and B puts B three places from D. Moving only two places leaves one person between, not two.",
        },
        {
          title: "Trying only one side of the gap",
          body:
            "A gap clue with no side named has two answers. Write both before you strike one; the one you skipped is often the one that fits.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrorro-chains",
      name: "Above, below, before: fill the leftover places in order",
      intuition:
        "A clue like 'A is kept somewhere below C but somewhere above F' places nobody by itself. Leave it to the end. When the fixed clues have used every place but three, C, A and F simply take those three places in that order.",
      definition:
        "- **Chain clue:** 'C above A above F' or 'Q left of O left of D' gives an order, not places.\n" +
        "- **Use it last:** place every end clue and gap clue first. When exactly as many places are left as names in the chain, fill them in the chain's order.\n" +
        "- **Immediately above:** 'C is kept immediately above F' needs two free places next to each other. Scan the free places for the only such pair.\n" +
        "- **Not clues:** 'T is not kept immediately above S', 'C is not second from the bottom' and 'F is not at the bottom' each strike one place. Use them to choose between two cases.\n" +
        "- **Check:** read every clue once against the finished line before you answer.",
      authoredExample: {
        prompt:
          "Seven people P, Q, R, S, T, U and V sit in a row facing north. Only two people sit to the right of R. Only one person sits between R and V. P sits at the right end. Q sits immediately to the left of P. T sits somewhere to the right of U but somewhere to the left of S. How many people sit between T and P?",
        steps: [
          "Number the places 1 to 7 from the left. R is at \\(7 - 2 = 5\\). P is at 7 and Q at 6.",
          "V is at 3 or 7; 7 is P's, so V is at 3.",
          "Places 1, 2 and 4 are left for the chain U, T, S in that order: U at 1, T at 2, S at 4.",
          "Between T (2) and P (7) are places 3, 4, 5 and 6.",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt:
          "Six boxes A, B, C, D, E and F are kept one over the other. Only one box is kept below D. B is kept immediately above D. E is kept immediately above B. F is kept somewhere above A but somewhere below C. How many boxes are kept above F?",
        steps: [
          "Number the places 1 (bottom) to 6 (top). D is at 2, B at 3 and E at 4.",
          "Places 1, 5 and 6 are left for the chain A, F, C from the bottom: A at 1, F at 5, C at 6.",
          "Only C is above F.",
        ],
        answer: "1",
      },
      practiceSet: [
        {
          prompt: "In a row facing north, only the 2nd, 5th and 6th places from the left are empty, and K, L and M must fill them. K sits to the left of L, and L to the left of M. Which place does L take?",
          answer: "5th from the left",
        },
        {
          prompt: "In a stack, box P must be kept immediately above box Q, and the only free places are 1st, 3rd and 4th from the top. Which places do P and Q take?",
          answer: "P 3rd and Q 4th from the top",
        },
        {
          prompt: "In a stack of 7 boxes, the only free places are 2nd and 5th from the bottom, for boxes X and Y. X is not second from the bottom. Which place does X take?",
          answer: "5th from the bottom",
        },
        { prompt: "Does the clue 'R sits somewhere to the right of S' give R's place in the row?", answer: "No, only that R is further right than S." },
      ],
      pyqExampleId: "fe4a696d-87e5-43a7-ab58-baef6e460389",
      traps: [
        {
          title: "Placing a chain clue first",
          body:
            "An order clue fits many arrangements, so starting with it means guessing and repairing. Place the end and gap clues first; the chain then has only one way to fit.",
        },
        {
          title: "Reading 'somewhere below' as 'immediately below'",
          body:
            "'A is kept somewhere below C' allows any number of boxes between them. Only 'immediately below' puts them next to each other.",
        },
      ],
    },
  ],
};
