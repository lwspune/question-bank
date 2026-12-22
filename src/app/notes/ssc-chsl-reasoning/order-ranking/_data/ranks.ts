import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ROR_RANKS_NOTE: SubtopicNote = {
  subtopicName: "Ranking and Position",
  title: "Ranking and Position",
  oneLineDefinition:
    "Where one person stands in a row, a queue or a class list, counted from either end, and how many people stand between two such places.",
  whyItMatters:
    "Nineteen questions in the CHSL bank, all from the 2025 shifts: fourteen EASY and five MODERATE. Six ask for the whole row from one person's two ranks, two are swaps, five count the people between two ranks and six find the row's size from two people and the gap between them. Each is one line of arithmetic once both ranks are read from the same end.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrorrk-total",
      name: "One person ranked from both ends",
      visualizationSlug: "ssc-rank-row",
      intuition:
        "Picture the person standing in the row. The rank from the left counts everyone up to and including them; the rank from the right does the same from the other side. Add the two and the person has been counted twice, so take one away.",
      definition:
        "- **Size of the row:** rank from one end plus rank from the other end, minus 1.\n" +
        "- **Rank from the far end:** size minus the known rank, plus 1.\n" +
        "- **People on one side only:** size minus the rank. A lamp 3rd from the left in a line of 10 has 7 lamps on its right, but it is 8th from the right.\n" +
        "- Left and right, top and bottom, front and back, first and last in a class list: the rule is the same for every pair of ends.\n" +
        "- **Speed move:** the wrong options are usually the sum without the minus 1, and one more than that. Do the sum in your head and step down by one.",
      formula: {
        label: "One person, two ends",
        latex: "N = L + R - 1 \\qquad R = N - L + 1",
        symbols: [
          { symbol: "N", meaning: "how many people are in the row" },
          { symbol: "L", meaning: "the person's rank from one end" },
          { symbol: "R", meaning: "the same person's rank from the other end" },
        ],
      },
      authoredExample: {
        prompt: "In a queue at a ticket window, Kiran is 14th from the front and 23rd from the back. How many people are in the queue?",
        steps: [
          "Kiran has 13 people ahead and 22 behind.",
          "Queue \\(= 13 + 22 + 1 = 36\\), the same as \\(14 + 23 - 1\\).",
        ],
        answer: "36",
      },
      selfCheckExample: {
        prompt: "There are 41 chairs in a row. A red chair is 17th from the left. What is its position from the right, and how many chairs are on its right?",
        steps: [
          "Position from the right: \\(41 - 17 + 1 = 25\\)th.",
          "Chairs on its right: \\(41 - 17 = 24\\), one fewer than its rank from the right.",
        ],
        answer: "25th from the right, with 24 chairs on its right",
      },
      practiceSet: [
        { prompt: "Neha is 7th from the left and 19th from the right in a row. How many people are in the row?", answer: "25", method: "\\(7 + 19 - 1 = 25\\)." },
        { prompt: "In a list of 52 names, Arjun's name is 30th from the top. What is its position from the bottom?", answer: "23rd", method: "\\(52 - 30 + 1 = 23\\)." },
        { prompt: "In a line of 18 cars, a blue car is 6th from the front. How many cars are behind it?", answer: "12", method: "\\(18 - 6 = 12\\)." },
        { prompt: "A student is 13th from the top and 13th from the bottom of a class list. How many students are in the class?", answer: "25" },
      ],
      pyqExampleId: "920937b2-1c0a-4d17-900b-f304eacc73f6",
      traps: [
        {
          title: "Forgetting to take away 1",
          body:
            "A person 12th from one end and 17th from the other is counted in both numbers, so the row holds \\(12 + 17 - 1 = 28\\). The option 29 is there for anyone who just adds.",
        },
        {
          title: "Mixing up 'position from the right' with 'how many on the right'",
          body:
            "In a row of 15, the 5th from the left has 10 on its right and is 11th from the right. Read which of the two the stem asks for before you subtract.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrorrk-swap",
      name: "Two people interchange their places",
      intuition:
        "When two people swap, the seats stay put and the people move. Each person takes over the other's seat, and with it the ranks that seat had from both ends.",
      definition:
        "- After a swap, a person's new rank from an end is the old rank of the seat they moved into, from that same end.\n" +
        "- A swap question usually gives one new rank from one end and one old rank of that seat from the other end. Those two belong to the **same seat**, so they give the row: add them and take away 1.\n" +
        "- Then any other rank follows from the row's size, using rank from the far end \\(=\\) size \\(-\\) rank \\(+ 1\\).\n" +
        "- **Speed move:** write the two seats as two columns, each with its left rank and right rank, and fill the blanks. Every swap question is a lookup in that small table.",
      authoredExample: {
        prompt:
          "In a row, Aman is 9th from the left and Bilal is 14th from the right. They interchange their places, and Aman becomes 17th from the left. How many people are in the row?",
        steps: [
          "After the swap Aman stands in Bilal's old seat, so that seat is 17th from the left.",
          "The same seat was 14th from the right.",
          "Row \\(= 17 + 14 - 1 = 30\\).",
        ],
        answer: "30",
      },
      selfCheckExample: {
        prompt:
          "In a row of 28 people, X is 5th from the left and Y is 8th from the right. X and Y interchange their places. What is X's new position from the left?",
        steps: [
          "X moves into Y's old seat, which is 8th from the right.",
          "From the left that seat is \\(28 - 8 + 1 = 21\\)st.",
        ],
        answer: "21st from the left",
      },
      practiceSet: [
        { prompt: "P and Q interchange their places in a row. Before the swap, Q was 11th from the right. What is P's new position from the right?", answer: "11th" },
        {
          prompt: "In a row, R is 4th from the left and S is 10th from the right. They interchange their places, and R becomes 15th from the left. How many people are in the row?",
          answer: "24",
          method: "R's new seat is S's old one: \\(15 + 10 - 1 = 24\\).",
        },
        {
          prompt: "In a row of 31, K is 9th from the left. K and L interchange their places. What is L's new position from the right?",
          answer: "23rd",
          method: "L takes K's old seat, 9th from the left: \\(31 - 9 + 1 = 23\\).",
        },
      ],
      pyqExampleId: "6e6f26f0-ce49-4ab4-8f9c-8423d88b26c5",
      traps: [
        {
          title: "Adding a person's old rank to their new rank",
          body:
            "A swapped person's old rank and new rank belong to two different seats, so they never add up to the row. Only the two ranks of one seat, from opposite ends, give the row's size.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrorrk-between",
      name: "People between two ranks in a row of known size",
      intuition:
        "To count the gap between two people, both ranks must be counted from the same end. Turn one rank round, then subtract, and take away 1 because the person at the far end of the gap is not in it.",
      definition:
        "- **Same end:** between the \\(a\\)th and the \\(b\\)th from the left stand \\(b - a - 1\\) people (\\(b\\) the larger).\n" +
        "- **Opposite ends:** first turn one rank round with size \\(-\\) rank \\(+ 1\\), then use the same-end rule.\n" +
        "- **Fast route:** if A is \\(L\\)th from the left and B is \\(R\\)th from the right, and \\(L + R\\) is smaller than the size \\(N\\), the gap is \\(N - L - R\\).\n" +
        "- **Crossed:** if \\(L + R\\) is larger than \\(N\\), the two have passed each other (B stands to the left of A) and the gap is \\(L + R - N - 2\\).\n" +
        "- **Check:** if \\(L + R - 1 = N\\) exactly, the two ranks name the same person.",
      formula: {
        label: "People between two ranks",
        latex: "\\text{same end: } b - a - 1 \\qquad \\text{opposite ends: } N - L - R \\qquad \\text{crossed: } L + R - N - 2",
        symbols: [
          { symbol: "\\(a, b\\)", meaning: "two ranks counted from the same end, b the larger" },
          { symbol: "L", meaning: "one person's rank from the left" },
          { symbol: "R", meaning: "the other person's rank from the right" },
          { symbol: "N", meaning: "how many are in the row" },
        ],
      },
      authoredExample: {
        prompt: "In a row of 52 chairs, chair P is 15th from the left and chair Q is 21st from the right. How many chairs are between P and Q?",
        steps: [
          "Full method: Q is \\(52 - 21 + 1 = 32\\)nd from the left.",
          "Between the 15th and the 32nd: \\(32 - 15 - 1 = 16\\).",
          "Fast route: \\(15 + 21 = 36\\) is less than 52, so the gap is \\(52 - 15 - 21 = 16\\).",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "In a row of 24 students, A is 16th from the left and B is 13th from the right. How many students are between A and B?",
        steps: [
          "B is \\(24 - 13 + 1 = 12\\)th from the left, so B is to the left of A.",
          "Between the 12th and the 16th: \\(16 - 12 - 1 = 3\\).",
          "Crossed rule check: \\(16 + 13 - 24 - 2 = 3\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "In a row of 40, J is 8th from the left and K is 27th from the left. How many people are between J and K?", answer: "18", method: "\\(27 - 8 - 1 = 18\\)." },
        {
          prompt: "In a row of 36, U is 10th from the left and V is 11th from the right. How many people are between U and V?",
          answer: "15",
          method: "\\(36 - 10 - 11 = 15\\).",
        },
        {
          prompt: "In a row of 20, G is 14th from the left and H is 12th from the right. How many people are between G and H?",
          answer: "4",
          method: "H is 9th from the left: \\(14 - 9 - 1 = 4\\).",
        },
        { prompt: "In a row of 15, W is 3rd from the left and Z is 3rd from the right. How many people are between W and Z?", answer: "9" },
      ],
      pyqExampleId: "13fa433a-f7fc-4ba5-8ad2-d363b444c8d5",
      traps: [
        {
          title: "Subtracting ranks taken from opposite ends",
          body:
            "26th from the left and 18th from the right are not 8 places apart. Change one rank so both count from the left, and only then subtract.",
        },
        {
          title: "Leaving out the minus 1 in a gap",
          body:
            "Between the 8th and the 15th stand the 9th to the 14th: six people. \\(15 - 8 = 7\\) counts one of the two people as well.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrorrk-gap",
      name: "Size of the row from two ranks and the gap",
      intuition:
        "When the stem gives two people, one counted from each end, and the number between them, the row is three pieces laid end to end: the stretch up to the first person, the gap, and the stretch from the second person to the far end. If the two have crossed, the pieces overlap instead.",
      definition:
        "- **Not crossed** (the one counted from the left is nearer the left end): size \\(=\\) left rank \\(+\\) gap \\(+\\) right rank.\n" +
        "- **Crossed** (the one counted from the right is nearer the left end, or the stem says that person is ahead): size \\(=\\) left rank \\(+\\) right rank \\(-\\) gap \\(- 2\\).\n" +
        "- **'Maximum' number in the row** is the not-crossed case; **'minimum'** is the crossed case.\n" +
        "- **'From one of the ends'** leaves two cases. Place the person both ways and drop the case that pushes someone off the row.\n" +
        "- **Speed move:** check every answer once. In the crossed case, turn the right rank into a left rank with the size you found and count the gap again.",
      formula: {
        label: "Row size from two ranks and a gap",
        latex: "\\text{not crossed: } N = L + g + R \\qquad \\text{crossed: } N = L + R - g - 2",
        symbols: [
          { symbol: "L", meaning: "one person's rank from the left or front" },
          { symbol: "R", meaning: "the other person's rank from the right or back" },
          { symbol: "g", meaning: "how many stand between them" },
          { symbol: "N", meaning: "how many are in the row" },
        ],
      },
      authoredExample: {
        prompt:
          "In a row, Dev is 14th from the left and Om is 11th from the right, with 6 people between them. How many people are in the row if Dev is to the left of Om, and how many if Om is to the left of Dev?",
        steps: [
          "Dev to the left of Om: \\(14 + 6 + 11 = 31\\).",
          "Om to the left of Dev (crossed): \\(14 + 11 - 6 - 2 = 17\\).",
          "Check the crossed case: in 17, Om is \\(17 - 11 + 1 = 7\\)th from the left, and between the 7th and the 14th stand \\(14 - 7 - 1 = 6\\).",
        ],
        answer: "31 if Dev is to the left, 17 if Om is to the left",
      },
      selfCheckExample: {
        prompt:
          "In a queue, Nisha is 9th from the front and Rita is 7th from the back, with 3 people between them. What is the smallest possible number of people in the queue?",
        steps: [
          "The smallest queue is the crossed case, with Rita ahead of Nisha.",
          "Queue \\(= 9 + 7 - 3 - 2 = 11\\).",
          "Check: Rita is \\(11 - 7 + 1 = 5\\)th from the front, and between the 5th and the 9th stand 3 people.",
        ],
        answer: "11",
      },
      practiceSet: [
        {
          prompt: "In a row, A is 6th from the left and B is 9th from the right. A is to the left of B, with 2 people between them. How many people are in the row?",
          answer: "17",
          method: "\\(6 + 2 + 9 = 17\\).",
        },
        {
          prompt: "In a row, C is 10th from the left and D is 10th from the right. D is to the left of C, with 4 people between them. How many people are in the row?",
          answer: "14",
          method: "\\(10 + 10 - 4 - 2 = 14\\).",
        },
        {
          prompt: "In a row, P is 7th from the left. Two people stand between P and Q, and Q is at the right end of the row. How many people are in the row?",
          answer: "10",
          method: "Q is 4th or 10th from the left; 4th cannot be the right end with P 7th, so Q is 10th.",
        },
        { prompt: "In a line, X is 5th from the front and Y is 12th from the back. X is ahead of Y, with 3 people between them. How many people are in the line?", answer: "20" },
      ],
      pyqExampleId: "37e8af26-ce74-4f8b-bde4-8ca309bb0d04",
      traps: [
        {
          title: "Using the end-to-end sum when the two have crossed",
          body:
            "If the person counted from the back is the one ahead, the two stretches overlap. The row is the two ranks added, minus the gap, minus 2, not the two ranks plus the gap.",
        },
        {
          title: "Keeping the first case of 'one of the ends'",
          body:
            "Second from one of the ends can mean second from the left or second from the right. Try both; usually one of them puts a named person outside the row.",
        },
      ],
    },
  ],
};
