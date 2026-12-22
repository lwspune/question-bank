import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RAL_ARRANGING_NOTE: SubtopicNote = {
  subtopicName: "Arranging Letters and Digits",
  title: "Arranging Letters and Digits",
  oneLineDefinition:
    "The letters of a word are put in alphabetical order, or the digits of a number in ascending order, and you either count the places that did not change or read two places of the new order.",
  whyItMatters:
    "The largest page of the chapter: 36 questions, all EASY. Nineteen ask how many letters or digits keep their places, eleven ask for the alphabet letters between two places of a sorted word, and six add two digits of a sorted number. One habit covers them all: write the sorted order directly under the original before you answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruralar-places",
      name: "Sort, then compare place by place",
      intuition:
        "Write the old order and the new order as two lines, one under the other. A place that did not change is a column where the top and bottom match, so the answer is a count of matching columns.",
      definition:
        "1. Write the word or number with a little gap between its characters.\n" +
        "2. Under it, write the same characters sorted: letters from A to Z, digits from smallest to largest (ascending).\n" +
        "3. Go column by column and tick each place where the two lines show the same character.\n" +
        "4. The number of ticks is the answer. None is a common answer, so do not doubt a zero.\n" +
        "- **Fast check for one character:** when all characters are different, a character stays in place k only if exactly k minus 1 of the others are smaller than it. The smallest stays only if it is already first; the largest only if it is already last.\n" +
        "- The fast check breaks when a letter or digit repeats (LETTER, 3313): then write both lines out.",
      authoredExample: {
        prompt:
          "Each of the digits in the number 2614378 is arranged in ascending order from left to right. How many digits keep their positions?",
        steps: [
          "Original: 2 6 1 4 3 7 8. Ascending: 1 2 3 4 6 7 8.",
          "Column by column: 2/1, 6/2, 1/3, 4/4, 3/6, 7/7, 8/8.",
          "The 4 (fourth place), the 7 (sixth place) and the 8 (seventh place) match.",
          "Fast check on the 4: three digits (2, 1, 3) are smaller, and it sits in place 4. It stays.",
        ],
        answer: "Three",
      },
      selfCheckExample: {
        prompt:
          "The letters of the word FOREST are arranged in alphabetical order. How many letters keep their positions?",
        steps: [
          "Original: F O R E S T. Alphabetical: E F O R S T.",
          "Columns: F/E, O/F, R/O, E/R, S/S, T/T.",
          "S and T stay, so two letters.",
        ],
        answer: "Two",
      },
      practiceSet: [
        { prompt: "How many digits keep their places when the digits of 5132467 are arranged in ascending order?", answer: "Three (3, 6 and 7)" },
        { prompt: "How many letters keep their places when the letters of PLANT are arranged in alphabetical order?", answer: "Two (L and T)" },
        { prompt: "How many digits keep their places when the digits of 4721 are arranged in ascending order?", answer: "None" },
        { prompt: "When the digits of 1842675 are arranged in ascending order, does the digit 1 keep its place?", answer: "Yes: it is the smallest digit and it is already first" },
      ],
      pyqExampleId: "51fb8a74-576b-40db-97a2-d1276059d3d4",
      traps: [
        {
          title: "Sorting the wrong way",
          body:
            "Ascending means smallest first, from left to right. A descending sort gives a different set of matching places, and the wrong count is usually among the options.",
        },
        {
          title: "Trusting the fast check with repeated letters",
          body:
            "The smaller-than count works only when every character is different. With a repeated letter or digit, write the sorted line in full and compare it column by column.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruralar-gap",
      name: "Sort a word, pick two places, count the letters between",
      intuition:
        "This is two small jobs joined together: sort the word, then do the gap sum from the first page on the two letters you pick.",
      definition:
        "1. Sort the word's letters from A to Z and write the new cluster.\n" +
        "2. Pick the two places the question names. In a 7-letter cluster, the kth from the right is the \\((8 - k)\\)th from the left.\n" +
        "3. Write the rank of each picked letter (use the anchors E5, J10, O15, T20, Y25).\n" +
        "4. Letters between = larger rank minus smaller rank, minus 1.\n" +
        "- **Speed move:** to sort a 7-letter word fast, cross out each letter as you copy it, scanning the alphabet A, B, C and so on. Nothing is copied twice and nothing is missed.",
      formula: {
        label: "Places in a 7-letter cluster",
        latex: "\\text{kth from the right} = (8 - k)\\text{th from the left}",
      },
      authoredExample: {
        prompt:
          "Each letter in the word CAMPING is arranged in alphabetical order. How many letters are there in the English alphabet between the letter second from the left and the letter third from the right in the new cluster?",
        steps: [
          "Sorted: A C G I M N P.",
          "Second from the left is C. Third from the right is the 5th from the left: M (count back P, N, M to check).",
          "C is 3 and M is 13.",
          "Letters between: \\(13 - 3 - 1 = 9\\), that is D to L.",
        ],
        answer: "9",
      },
      selfCheckExample: {
        prompt:
          "Each letter in the word TOWNSHIP is arranged in alphabetical order. How many letters are there in the English alphabet between the letter third from the left and the letter second from the right in the new cluster?",
        steps: [
          "Sorted: H I N O P S T W.",
          "Third from the left is N (14). Second from the right is T (20).",
          "Letters between: \\(20 - 14 - 1 = 5\\), that is O to S.",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "The letters of FROZEN are arranged in alphabetical order. Which letter is 2nd from the right?", answer: "R (the cluster is E F N O R Z)" },
        {
          prompt:
            "The letters of MOTHER are arranged in alphabetical order. How many letters of the alphabet lie between the first and the last letter of the new cluster?",
          answer: "14 (between E and T)",
        },
        { prompt: "The letters of SHRIMP are arranged in alphabetical order. Which letter is 3rd from the left?", answer: "M (the cluster is H I M P R S)" },
        {
          prompt:
            "The letters of WINTER are arranged in alphabetical order. How many letters of the alphabet lie between the 2nd letter from the left and the 2nd letter from the right of the new cluster?",
          answer: "10 (between I and T)",
        },
      ],
      pyqExampleId: "864a8989-b123-4ce8-a45c-e74ccf973420",
      traps: [
        {
          title: "Picking places from the unsorted word",
          body:
            "The places refer to the new cluster. Reading the fourth letter of the original word gives a different letter, and that wrong answer is usually printed.",
        },
        {
          title: "Two letters side by side in the alphabet",
          body:
            "When the two picked letters are neighbours, such as R and S, the answer is 0. Zero is a real option here, not a sign of a slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruralar-digits",
      name: "Sort the digits, then add or compare two places",
      intuition:
        "Sorting digits is easier than sorting letters: you already know the order 0 to 9. Read the two places and do one sum.",
      definition:
        "1. Write the digits in ascending order (smallest first) unless the question says descending.\n" +
        "2. Read the two places. With N digits, the kth from the right is the \\((N - k + 1)\\)th from the left.\n" +
        "3. Add, subtract or compare as the question asks.\n" +
        "- **Speed move:** if the digits are exactly 1 to 7 in some order, the sorted number is 1234567 and the kth digit from the left is k itself. Check that no digit is missing or repeated before you use this.",
      authoredExample: {
        prompt:
          "Each of the digits in the number 6283915 is arranged in ascending order from left to right. What is the sum of the digit third from the left and the digit fourth from the right in the new number?",
        steps: [
          "Ascending: 1 2 3 5 6 8 9.",
          "Third from the left is 3.",
          "Fourth from the right: 9, 8, 6, 5, so 5.",
          "Sum: \\(3 + 5 = 8\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt:
          "Each of the digits in the number 74902615 is arranged in ascending order from left to right. What is the difference between the digit second from the right and the digit second from the left in the new number?",
        steps: ["Ascending: 0 1 2 4 5 6 7 9.", "Second from the right is 7; second from the left is 1.", "Difference: \\(7 - 1 = 6\\)."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "The digits of 5274 are arranged in ascending order. What is the new number?", answer: "2457" },
        { prompt: "The digits of 8136495 are arranged in ascending order. Which digit is 3rd from the right?", answer: "6" },
        { prompt: "The digits of 3927 are arranged in descending order. Which digit is 2nd from the left?", answer: "7" },
        { prompt: "The digits of 6418253 are arranged in ascending order. What is the sum of the first and the last digit?", answer: "9 (1 + 8)" },
      ],
      pyqExampleId: "43d52e04-a445-4b2a-b76a-4072426766f2",
      traps: [
        {
          title: "Using the 1 to 7 shortcut when a digit is missing",
          body:
            "The sorted number equals 1234567 only when each of 1 to 7 appears once. A number such as 2165948 has no 3 or 7 and has an 8 and a 9, so its sorted form is 1245689 and the kth digit is not k.",
        },
        {
          title: "Counting from the left for a place from the right",
          body:
            "Third from the right in 1245689 is 6, while the third from the left is 4. Underline the word right or left in the stem before you count.",
        },
      ],
    },
  ],
};
