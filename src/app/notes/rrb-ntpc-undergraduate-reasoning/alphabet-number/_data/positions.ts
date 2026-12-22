import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RAL_POSITIONS_NOTE: SubtopicNote = {
  subtopicName: "Letter Position and Alphabet Test",
  title: "Letter Position and Alphabet Test",
  oneLineDefinition:
    "Every letter has a fixed rank from A = 1 to Z = 26, and these questions ask you to find a letter by its place in a printed row and count the letters between two of them, or to put words in dictionary order.",
  whyItMatters:
    "Nine questions in the bank: six ask you to pick two letters from a printed row and count the alphabet letters between them, and three ask for dictionary order. Seven are EASY and two MODERATE. Each one turns into a small subtraction once the ranks come to you without counting on your fingers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruralpo-ranks",
      name: "Letter ranks and the count between two letters",
      intuition:
        "Think of the alphabet as a numbered line of 26 seats. Once you can name each seat number at a glance, every question on this page is a subtraction, not a count.",
      definition:
        "- **Rank from the left:** A is 1, B is 2, and so on to Z, which is 26.\n" +
        "- **Anchors EJOTY:** E is 5, J is 10, O is 15, T is 20, Y is 25. Every other letter is at most two steps from one of them: R is two before T, so R is 18.\n" +
        "- **Rank from the right end:** a letter that is kth from the right end of the alphabet is the \\((27 - k)\\)th from the left. The 4th from the right is the 23rd letter, W.\n" +
        "- **Letters between two letters:** subtract the smaller rank from the larger and take away 1, because neither end is counted.\n" +
        "- **Vowels:** A, E, I, O and U sit at 1, 5, 9, 15 and 21. To count the vowels between two letters, list only these ranks and see which fall strictly inside.",
      formula: {
        label: "Ranks and gaps in the alphabet",
        latex: "\\text{kth from the right} = 27 - k \\qquad \\text{letters between} = |p - q| - 1",
        symbols: [
          { symbol: "k", meaning: "a place counted from the right end of the alphabet" },
          { symbol: "p and q", meaning: "the ranks of the two letters, A = 1 to Z = 26" },
        ],
      },
      authoredExample: {
        prompt: "How many letters of the English alphabet lie between G and S?",
        steps: [
          "G is two after E, so G is 7. S is one before T, so S is 19.",
          "Letters between: \\(19 - 7 - 1 = 11\\).",
          "Check by listing if time allows: H, I, J, K, L, M, N, O, P, Q, R are 11 letters.",
        ],
        answer: "11",
      },
      selfCheckExample: {
        prompt: "Which letter is 9th from the right end of the English alphabet?",
        steps: ["The 9th from the right is the \\((27 - 9)\\)th from the left, the 18th.", "The 18th letter is R (two before T, which is 20)."],
        answer: "R",
      },
      practiceSet: [
        { prompt: "What is the rank of P in the English alphabet, counting A as 1?", answer: "16" },
        { prompt: "How many letters of the English alphabet lie between C and K?", answer: "7 (D to J)" },
        { prompt: "Which letter is 7th from the right end of the English alphabet?", answer: "T, the 20th letter" },
        { prompt: "How many vowels lie between B and P in the English alphabet?", answer: "3 (E, I and O)" },
      ],
      traps: [
        {
          title: "Counting the two end letters",
          body:
            "The gap between ranks 7 and 19 is 12, but the letters between them are 11. A question that says between never counts the two letters it names.",
        },
        {
          title: "Using 26 minus k for a place from the right",
          body:
            "The 1st letter from the right is Z, the 26th. So the kth from the right is 27 minus k, not 26 minus k, which lands one letter too early.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruralpo-rows",
      name: "Picking letters from either end of a printed row",
      intuition:
        "The row is only a place to find two letters. Once you have them, forget the row: the question counts the letters between them in the alphabet, not in the row.",
      definition:
        "1. Count the letters in the row once and write the total, N, beside it.\n" +
        "2. A letter kth from the left is simply the kth letter. A letter kth from the right is the \\((N - k + 1)\\)th from the left; for a short count from the right, just count back from the right end.\n" +
        "3. Write the rank of each letter you found.\n" +
        "4. Answer with the alphabet gap: larger rank minus smaller rank, minus 1.\n" +
        "- **Speed move:** RRB prints the row with (Left) and (Right) marked. Count from the end the question names, and touch each letter with your pencil as you count, so a crowded row of 20 letters does not trip you.\n" +
        "- **Options like \"More than three\":** such an option can be true alongside an exact count. The exact count is the answer the key carries.",
      formula: {
        label: "Place from the left of the kth from the right",
        latex: "\\text{place from the left} = N - k + 1",
        symbols: [
          { symbol: "N", meaning: "the number of letters in the printed row" },
          { symbol: "k", meaning: "the place counted from the right end of the row" },
        ],
      },
      authoredExample: {
        prompt:
          "Refer to the row (Left) M Q B W E K R A T N F J (Right). How many letters are there in the English alphabet between the letter third from the left and the letter fourth from the right?",
        steps: [
          "Third from the left: M, Q, B, so B.",
          "The row has 12 letters, so fourth from the right is the \\((12 - 4 + 1)\\)th, the 9th from the left: T. Counting back from the right gives J, F, N, T as well.",
          "Ranks: B is 2 and T is 20.",
          "Letters between: \\(20 - 2 - 1 = 17\\).",
        ],
        answer: "17",
      },
      selfCheckExample: {
        prompt:
          "Refer to the row (Left) D H X L P C V G O S (Right). How many letters are there in the English alphabet between the letter seventh from the right and the letter second from the left?",
        steps: [
          "The row has 10 letters, so seventh from the right is the 4th from the left: L.",
          "Second from the left is H.",
          "L is 12 and H is 8, so the letters between are \\(12 - 8 - 1 = 3\\): I, J and K.",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "In a row of 15 letters, a letter is 6th from the right. What is its place from the left?", answer: "10th" },
        { prompt: "In the row (Left) K B Y F R M U (Right), which letter is 3rd from the right?", answer: "R" },
        {
          prompt:
            "In the row (Left) W N C T H A Q E (Right), how many letters lie in the English alphabet between the 2nd letter from the left and the 2nd letter from the right?",
          answer: "2 (N and Q have O and P between them)",
        },
        { prompt: "A letter is 4th from the left in a row of 11 letters. What is its place from the right?", answer: "8th" },
      ],
      pyqExampleId: "4eabab65-e8fb-45d4-b2ea-d5cb4e915dc2",
      traps: [
        {
          title: "Counting the gap inside the row",
          body:
            "The question asks for letters between the two in the English alphabetical series. The letters that happen to sit between them in the printed row do not matter at all.",
        },
        {
          title: "Dropping the plus one",
          body:
            "In a row of 19 letters, the 6th from the right is the 14th from the left (19 minus 6 plus 1), not the 13th. Check with k = 1: the 1st from the right must be the Nth.",
        },
        {
          title: "Reading the row from the wrong end",
          body:
            "Before you count, find the word the question uses: left end or right end. Fifth from the right and fifth from the left are different letters in almost every row.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruralpo-dictionary",
      name: "Putting words in dictionary order",
      intuition:
        "A dictionary compares two words the way you compare two numbers: look at the first place where they differ, and the smaller letter there wins.",
      definition:
        "1. Line the words up and find the first letter position where they are not all the same.\n" +
        "2. Order the words by the letter in that position, from A to Z.\n" +
        "3. For a group that still ties, move one letter to the right and repeat.\n" +
        "4. If one word is the start of another (Pen and Penny), the shorter word comes first.\n" +
        "- Capital letters make no difference.\n" +
        "- **Speed move:** find the word that comes first, then cross out every option that does not start with its number. Usually one or two options are left, and checking the last word settles it.",
      authoredExample: {
        prompt:
          "Select the correct dictionary order of these words: 1. Plant 2. Planet 3. Plain 4. Planned 5. Plank",
        steps: [
          "All begin with PLA. The fourth letter is I in Plain and N in the rest, so Plain comes first.",
          "The other four begin with PLAN. Their fifth letters are E (Planet), K (Plank), N (Planned) and T (Plant).",
          "E, K, N, T is alphabetical, so the order is Plain, Planet, Plank, Planned, Plant.",
        ],
        answer: "3, 2, 5, 4, 1",
      },
      selfCheckExample: {
        prompt:
          "Select the correct dictionary order of these words: 1. Garden 2. Gate 3. Gather 4. Garage 5. Gallon",
        steps: [
          "All begin with GA. Third letters: L (Gallon), R (Garden, Garage), T (Gate, Gather).",
          "Garage before Garden (A before D in the fourth place). Gate before Gather (E before H in the fourth place).",
          "Order: Gallon, Garage, Garden, Gate, Gather.",
        ],
        answer: "5, 4, 1, 2, 3",
      },
      practiceSet: [
        { prompt: "Which comes first in a dictionary: Stand or Stance?", answer: "Stance (C comes before D in the fifth place)" },
        { prompt: "Which comes first in a dictionary: Pen or Penny?", answer: "Pen, the shorter word that starts the longer one" },
        { prompt: "Which of Cover, Count and Court comes last in a dictionary?", answer: "Cover" },
        { prompt: "Arrange Mango, Manage and Manner in dictionary order.", answer: "Manage, Mango, Manner" },
      ],
      pyqExampleId: "44543ef1-0bd9-470e-9a93-0f6805f6bfd4",
      traps: [
        {
          title: "Stopping at the first letter",
          body:
            "When every word starts with the same two or three letters, the first letters decide nothing. Keep moving right until the words differ.",
        },
        {
          title: "Putting the longer word first",
          body:
            "Pass comes before Passage. A word that is the beginning of a longer word always comes first, because a blank is earlier than any letter.",
        },
      ],
    },
  ],
};
