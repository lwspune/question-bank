import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_ROR_RANKS_NOTE: SubtopicNote = {
  subtopicName: "Ranking and Position",
  title: "Ranking and Position",
  oneLineDefinition:
    "A person's rank counted from the top or bottom of a class, or from either end of a row, and the number of people standing between two ranks.",
  whyItMatters:
    "28 questions in the bank, every one EASY: 12 give a student's rank from the top and from the bottom and ask for the class size, 9 move a person some places along a row and ask for a rank from one end, and 7 ask how many people stand between two ranks. Each is one line of arithmetic, so answer these in well under the 54 seconds a question you have and bank the time for the seating puzzles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurorrk-total",
      name: "Total from a rank at each end",
      intuition:
        "Picture the student standing in the list. Everyone above, everyone below, and the student: that is the whole class. The two ranks count the student twice, so one comes off.",
      definition:
        "- **Class size:** add the rank from the top and the rank from the bottom, then take away 1.\n" +
        "- **The other end:** a rank from the top becomes a rank from the bottom as total minus rank, plus 1. The same rule turns a rank from the left into a rank from the right.\n" +
        "- It works the same for a class list, a queue (front and back) and a row (left and right).\n" +
        "- **Speed check:** the four options usually sit one apart, and the plain sum of the two ranks is almost always one of them. Write the sum, take away 1, and pick.",
      formula: {
        label: "Class size from two ranks",
        latex: "N = T + B - 1 \\qquad B = N - T + 1",
        symbols: [
          { symbol: "N", meaning: "number of students (or people) in all" },
          { symbol: "T", meaning: "rank from the top (or the left)" },
          { symbol: "B", meaning: "rank from the bottom (or the right)" },
        ],
      },
      authoredExample: {
        prompt: "Kiran is 23rd from the top and 31st from the bottom of a merit list. How many names are on the list?",
        steps: [
          "Above Kiran: 22 names. Below Kiran: 30 names.",
          "Total \\(= 22 + 30 + 1 = 53\\).",
          "Fast route: \\(23 + 31 - 1 = 53\\).",
        ],
        answer: "53",
      },
      selfCheckExample: {
        prompt: "In a queue, Farhan is 17th from the front and 40th from the back. How many people are in the queue?",
        steps: [
          "Farhan is counted in both numbers, so add them and take away 1.",
          "\\(17 + 40 - 1 = 56\\).",
        ],
        answer: "56",
      },
      practiceSet: [
        { prompt: "Leela ranks 33rd from the top and 18th from the bottom of her class. How many students are in the class?", answer: "50", method: "\\(33 + 18 - 1 = 50\\)." },
        { prompt: "Omkar is 8th from the left and 8th from the right of a row. How many people are in the row?", answer: "15", method: "\\(8 + 8 - 1 = 15\\)." },
        { prompt: "A class has 61 students and Deepa is 20th from the top. What is her rank from the bottom?", answer: "42nd", method: "\\(61 - 20 + 1 = 42\\)." },
        { prompt: "Sameer is 45th from the top and 45th from the bottom of a list. How many names are on the list?", answer: "89" },
      ],
      pyqExampleId: "5d764410-c59e-4773-b14c-9bead565c00d",
      traps: [
        {
          title: "Giving the plain sum of the two ranks",
          body:
            "A student 30th from the top and 40th from the bottom is in a class of \\(30 + 40 - 1 = 69\\), not 70. The paper puts the plain sum among the options on purpose.",
        },
        {
          title: "Taking away 2 instead of 1",
          body:
            "Only the one student is counted twice, so only 1 comes off. Taking away 2 drops a real student from the class.",
        },
        {
          title: "Turning a rank round without adding 1",
          body:
            "In a class of 50, the 10th from the top is \\(50 - 10 + 1 = 41\\)st from the bottom. Without the 1 you get 40th, one place off.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurorrk-shift",
      name: "Moving along a row and turning the rank round",
      intuition:
        "First put the person you know on the end the question asks about. Then walk the other person the given number of places along the row. Facing north, a person's left is the left end of the row.",
      definition:
        "- **Step 1:** write the known person's rank from the left. If it is given from the right, it is total minus that rank, plus 1.\n" +
        "- **Step 2:** \"\\(k\\)th to the left of P\" means \\(k\\) places nearer the left end, so take \\(k\\) away from P's rank from the left. \"\\(k\\)th to the right\" adds \\(k\\).\n" +
        "- **Step 3:** if the answer is wanted from the other end, turn it round with total minus rank, plus 1.\n" +
        "- **Fast route:** stay on the end you were given. A person 15th from the right with a friend 6th to the left of him (further from the right) has the friend \\(15 + 6 = 21\\)st from the right. Turn it round only once, at the end.\n" +
        "- In every row question of this bank the people face north, so their left and right match the page. If a row faced south, their left would be the page's right.",
      formula: {
        label: "A place moved along the row",
        latex: "L = N - R + 1 \\qquad \\text{k to the left: } L - k \\qquad \\text{k to the right: } L + k",
        symbols: [
          { symbol: "N", meaning: "number of people in the row" },
          { symbol: "L", meaning: "position from the left end" },
          { symbol: "R", meaning: "position from the right end" },
          { symbol: "k", meaning: "number of places moved" },
        ],
      },
      authoredExample: {
        prompt:
          "In a row of 48 girls facing north, Pooja is 19th from the right end. Riya is 11th to the left of Pooja. What is Riya's position from the left end?",
        steps: [
          "Pooja from the left: \\(48 - 19 + 1 = 30\\)th.",
          "Riya is 11 places nearer the left end: \\(30 - 11 = 19\\)th from the left.",
          "Fast route: Riya is \\(19 + 11 = 30\\)th from the right, which is \\(48 - 30 + 1 = 19\\)th from the left.",
        ],
        answer: "19th",
      },
      selfCheckExample: {
        prompt:
          "In a row of 60 boys facing north, Arjun is 25th from the left end. Kunal is 9th to the right of Arjun. What is Kunal's position from the right end?",
        steps: [
          "Kunal from the left: \\(25 + 9 = 34\\)th.",
          "From the right: \\(60 - 34 + 1 = 27\\)th.",
        ],
        answer: "27th",
      },
      practiceSet: [
        { prompt: "In a row of 30 people facing north, Nikhil is 12th from the right end. What is his position from the left end?", answer: "19th", method: "\\(30 - 12 + 1 = 19\\)." },
        { prompt: "In a row facing north, Zoya is 15th from the left end. Mira sits 6th to the left of Zoya. What is Mira's position from the left end?", answer: "9th", method: "\\(15 - 6 = 9\\)." },
        {
          prompt: "In a row of 40 people facing north, Tarun is 22nd from the left end. Vinod is 8th to the right of Tarun. What is Vinod's position from the right end?",
          answer: "11th",
          method: "Vinod is \\(30\\)th from the left, and \\(40 - 30 + 1 = 11\\).",
        },
        { prompt: "In a row of 26 people facing north, Ali is 4th from the right end. Ben is 10th to the left of Ali. What is Ben's position from the right end?", answer: "14th", method: "\\(4 + 10 = 14\\)." },
      ],
      pyqExampleId: "490d78c9-387f-49d1-80ec-248e11feac66",
      traps: [
        {
          title: "Moving the wrong way along the row",
          body:
            "To the left of a person facing north is towards the left end, so the rank from the left goes DOWN. It is the rank from the right that goes up.",
        },
        {
          title: "Answering from the wrong end",
          body:
            "Read the last line again before you choose: the stem gives one end and often asks for the other. The rank before turning round is usually one of the options.",
        },
        {
          title: "Adding k to a rank from the other end",
          body:
            "A person 10th from the right who moves 3 places to the left is 13th from the right, not 13th from the left. Keep every number on one end until the last step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurorrk-between",
      name: "People between two ranks",
      intuition:
        "Two people and the gap between them. Put both on the same end, subtract, and take away 1, because the far person is not inside the gap.",
      definition:
        "- **Same end:** two people \\(a\\)th and \\(b\\)th from the left have the difference of the ranks minus 1 people between them.\n" +
        "- **Opposite ends:** turn one rank round first, or use the fast route.\n" +
        "- **Fast route, no crossing:** A is \\(L\\)th from the left and B is \\(R\\)th from the right. If \\(L + R\\) is less than \\(N\\), the gap holds \\(N - L - R\\) people.\n" +
        "- **Crossed:** if \\(L + R\\) is more than \\(N\\), B stands to the left of A and the gap holds \\(L + R - N - 2\\) people. Check which case you are in before using either rule.\n" +
        "- **Exactly between:** if B is exactly midway between A and C, B is the same number of places from each, so C is as far beyond B as A is before it.",
      formula: {
        label: "People between two ranks",
        latex: "\\text{same end: } |a - b| - 1 \\qquad \\text{opposite ends: } N - L - R \\qquad \\text{crossed: } L + R - N - 2",
        symbols: [
          { symbol: "\\(a, b\\)", meaning: "the two ranks, counted from the same end" },
          { symbol: "L", meaning: "one person's rank from the left" },
          { symbol: "R", meaning: "the other person's rank from the right" },
          { symbol: "N", meaning: "number of people in the row" },
        ],
      },
      authoredExample: {
        prompt:
          "In a row of 70 people facing north, Hari is 21st from the left end and Gopal is 30th from the right end. How many people sit between them?",
        steps: [
          "Full method: Gopal is \\(70 - 30 + 1 = 41\\)st from the left.",
          "Between the 21st and the 41st: \\(41 - 21 - 1 = 19\\).",
          "Fast route: \\(21 + 30 = 51\\) is less than 70, so \\(70 - 21 - 30 = 19\\).",
        ],
        answer: "19",
      },
      selfCheckExample: {
        prompt:
          "In a row of 50 people facing north, Esha is 32nd from the left end and Lata is 26th from the right end. How many people sit between them?",
        steps: [
          "Lata is \\(50 - 26 + 1 = 25\\)th from the left, so she is to the left of Esha.",
          "Between the 25th and the 32nd: \\(32 - 25 - 1 = 6\\).",
          "Crossed rule: \\(32 + 26 - 50 - 2 = 6\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "In a line, Bala is 9th and Chetan is 23rd from the left end. How many people stand between them?", answer: "13", method: "\\(23 - 9 - 1 = 13\\)." },
        { prompt: "In a row of 100 people, Om is 35th from the left end and Raj is 40th from the right end. How many people are between them?", answer: "25", method: "\\(100 - 35 - 40 = 25\\)." },
        {
          prompt: "In a row facing north, Ira is 10th and Jai is 18th from the left end. Jai stands exactly midway between Ira and Kavi. What is Kavi's position from the left end?",
          answer: "26th",
          method: "Jai is 8 places after Ira, so Kavi is 8 places after Jai: \\(18 + 8 = 26\\).",
        },
        {
          prompt: "In a row of 35 people, Uma is 20th from the left end and Vani is 20th from the right end. How many people are between them?",
          answer: "3",
          method: "Crossed: \\(20 + 20 - 35 - 2 = 3\\).",
        },
      ],
      pyqExampleId: "096a4ae7-5933-4f6c-956f-8e86d2b70dd1",
      traps: [
        {
          title: "Subtracting the ranks and stopping",
          body:
            "Between the 12th and the 20th from the left stand 7 people, not 8: the difference counts the 20th person too. Take away 1.",
        },
        {
          title: "Using N minus L minus R when the two have crossed",
          body:
            "In a row of 30, a person 18th from the left and another 17th from the right have crossed, since \\(18 + 17\\) is more than 30. The gap is \\(18 + 17 - 30 - 2 = 3\\), and \\(30 - 18 - 17\\) gives a negative number.",
        },
        {
          title: "Mixing ends when subtracting",
          body:
            "A rank from the left minus a rank from the right means nothing. Bring both to one end, or use one of the two opposite-end rules.",
        },
      ],
    },
  ],
};
