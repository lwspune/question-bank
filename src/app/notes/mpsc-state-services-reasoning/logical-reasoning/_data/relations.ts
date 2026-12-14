import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_LR_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Relations, Directions and Puzzles",
  title: "Relations, Directions and Puzzles",
  oneLineDefinition:
    "Draw family trees from plain or coded clues, track turns and dates, rank people from partial facts, find who lies, and work figure and route puzzles.",
  whyItMatters:
    "Twenty-nine questions in the bank: nine are family relations, nine directions, calendars and rankings, five truth-teller puzzles, and six figure and route puzzles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscslrre-relations",
      name: "Family trees from plain and coded clues",
      intuition:
        "A relation (नातेसंबंध) puzzle is a tree waiting to be drawn. One generation per line, each person marked male or female, and the answer reads off the page.",
      definition:
        "1. Translate codes first: if 'A + B' means 'A is the brother of B', write the words, not the symbol.\n" +
        "2. Draw each fact as it comes: marriages across, children below.\n" +
        "3. Mark sex only when a clue fixes it ('C is not his son' makes C a daughter).\n" +
        "- **Mother's brother** (maternal uncle): the brother of the person's mother.\n" +
        "- **'Cannot be determined':** if a clue leaves someone's sex open, a relation like aunt or uncle may not be fixed.",
      authoredExample: {
        prompt: "M is the mother of N. N is the sister of O. P is the brother of M. How is P related to O?",
        steps: [
          "M has children N and O; N is a girl.",
          "P is M's brother, one generation above O.",
          "P is O's mother's brother: O's maternal uncle.",
        ],
        answer: "Maternal uncle",
      },
      selfCheckExample: {
        prompt: "If A × B means A is the husband of B, and A ÷ B means A is the mother of B, what does K × L ÷ M mean for K and M?",
        steps: ["K is L's husband; L is M's mother.", "So K is M's father."],
        answer: "K is M's father",
      },
      practiceSet: [
        { prompt: "X is the son of Y. Z is the daughter of X. W is Y's wife. How is Z related to W?", answer: "Granddaughter", method: "W is X's mother, Z is X's daughter." },
      ],
      pyqExampleId: "41d8f09b-05ab-4f65-b015-73cfa56cf906",
      traps: [
        {
          title: "Assuming a sex from a name",
          body: "Letters and many names tell you nothing about sex. Use only the clues; if none fixes it, the answer may be 'cannot be determined'.",
        },
        {
          title: "Reading a coded chain backwards",
          body: "'A ÷ B' means A is the mother of B, not B of A. Keep the order of each pair as written.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscslrre-order",
      name: "Directions, calendars and ranking",
      intuition:
        "Each of these is a line you can draw: a path on a grid, days on a calendar, people on a ladder. Draw it, then answer from the drawing.",
      definition:
        "- **Turns:** clockwise turns add, anticlockwise turns subtract. 90° is a quarter, 45° moves to the next corner direction (west → north-west → north).\n" +
        "- **Distance:** total east-west and north-south moves; use Pythagoras for the straight line.\n" +
        "- **Calendar:** count days between the dates, divide by 7, move the day by the remainder (forward for later, backward for earlier). Watch for 29 February.\n" +
        "- **Ranking from partial facts:** place each fact on a vertical ladder; a person is 'certainly' in a place only if every arrangement that fits puts them there.\n" +
        "- **Two facts that prove a comparison:** pick the pair that links the two things with no gap.",
      authoredExample: {
        prompt: "A man faces north. He turns 90° clockwise, then 135° clockwise, then 45° anticlockwise. Which way does he face?",
        steps: [
          "Net turn: 90 + 135 − 45 = 180° clockwise.",
          "180° from north is south.",
        ],
        answer: "South",
      },
      selfCheckExample: {
        prompt: "1 August of a year is a Tuesday. What day is 25 December of the same year?",
        steps: ["Days after 1 August: 30 (Aug) + 30 (Sep) + 31 (Oct) + 30 (Nov) + 25 (Dec) = 146.", "146 = 20 weeks and 6 days.", "Tuesday + 6 = Monday."],
        answer: "Monday",
      },
      practiceSet: [
        { prompt: "P is taller than Q, R is shorter than Q, and S is taller than P. Who is the shortest?", answer: "R", method: "S > P > Q > R." },
        { prompt: "Two friends walk 3 km in opposite directions, then each turns left and walks 4 km. How far apart are they?", answer: "10 km", method: "6 km apart along one line and 8 km along the other: √(36 + 64)." },
      ],
      pyqExampleId: "95aae990-bcce-4f28-b24c-4b0033205090",
      traps: [
        {
          title: "Counting the start date",
          body: "Count the days after the known date. Including the known date itself moves the answer by one day.",
        },
        {
          title: "Clockwise as left",
          body: "Clockwise is a right turn. Mixing them flips every later direction in the chain.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscslrre-truth",
      name: "Truth-tellers and liars",
      intuition:
        "Assume one answer, read every statement under it, and count the true ones. The assumption that gives exactly the stated number of truths is the answer.",
      definition:
        "1. List the possible answers (each suspect as the culprit, each person as holding the book).\n" +
        "2. For each, mark every statement true or false.\n" +
        "3. Keep the case whose count of true statements matches the puzzle ('exactly three tell the truth').\n" +
        "- **Two people who contradict each other** cannot both be right; exactly one of them is lying. Start there.\n" +
        "- **People who speak two sentences, one true and one false:** test which sentence is true for one speaker; the rest follow.",
      authoredExample: {
        prompt: "One of P, Q and R broke a vase. P: 'Q did it.' Q: 'P is lying.' R: 'I did not do it.' Exactly one of them tells the truth. Who broke it?",
        steps: [
          "P and Q contradict each other, so exactly one of them is truthful. That uses up the one truth, so R lies.",
          "R lying means R did it.",
          "Check: if R did it, P lies, Q tells the truth, R lies. One truth.",
        ],
        answer: "R",
      },
      selfCheckExample: {
        prompt: "Of X and Y, one always lies and one always tells the truth. X says, 'Y is the liar.' What does Y say about X?",
        steps: ["If X tells the truth, Y lies and calls X a liar.", "If X lies, Y tells the truth and calls X a liar.", "Either way Y says X is the liar."],
        answer: "That X is the liar",
      },
      practiceSet: [
        { prompt: "A says, 'C took it.' B says, 'I did not take it.' C says, 'A is telling the truth.' Only one statement is true. Who took it?", answer: "A", method: "If A took it, only B's statement is true. B as the taker makes none true, C makes all three true." },
      ],
      pyqExampleId: "68545366-6560-46d0-a941-0d9996e0314f",
      traps: [
        {
          title: "Guessing without checking the count",
          body: "A case that makes the right person look guilty may still give the wrong number of true statements. Always count.",
        },
        {
          title: "Ignoring a pair that contradicts",
          body: "Two statements that cannot both be true settle one truth or one lie between them. Use that before testing every case.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscslrre-figure",
      name: "Figure series, folding and routes",
      intuition:
        "Figures follow rules you can state in words: an element moves a fixed step, a fold mirrors a mark, a route passes each road once only if the junctions allow it.",
      definition:
        "- **Figure series and matrices:** track one element at a time; name its move (a turn, a step round the corners, a count going up).\n" +
        "- **Figure operators:** a small box that changes a figure means the same change every time; work out what it does from one example.\n" +
        "- **Folding a transparent sheet:** each fold mirrors the moving part across the fold line; marks on both layers stay visible.\n" +
        "- **Route over every road once:** possible only if 0 or 2 junctions have an odd number of roads; with 2, the route must start at one and end at the other.",
      authoredExample: {
        prompt: "Five villages are joined by roads. Village A has 3 roads, B has 2, C has 4, D has 3 and E has 2. Can a lorry use every road exactly once? Where must it start?",
        steps: [
          "Count villages with an odd number of roads: A (3) and D (3).",
          "Two odd junctions allow such a route.",
          "It must start at one of them and end at the other.",
        ],
        answer: "Yes, starting at A or D",
      },
      selfCheckExample: {
        prompt: "In a figure series, a small triangle sits at the top, then the right, then the bottom of a square. Where is it in the fifth figure?",
        steps: ["It moves one side clockwise each step.", "Fourth: left. Fifth: top."],
        answer: "At the top",
      },
      practiceSet: [
        { prompt: "A road map has 4 junctions, each with 3 roads. Can every road be travelled exactly once?", answer: "No", method: "Four odd junctions; at most two are allowed." },
      ],
      pyqExampleId: "8e854352-fdb4-437b-b4b8-5a3f5048bcd7",
      traps: [
        {
          title: "Counting roads, not junctions",
          body: "The test is the number of junctions with an odd count of roads, not the number of roads.",
        },
        {
          title: "Mirroring left and right on a horizontal fold",
          body: "A fold along a horizontal line swaps top and bottom only. Left and right stay where they were.",
        },
      ],
    },
  ],
};
