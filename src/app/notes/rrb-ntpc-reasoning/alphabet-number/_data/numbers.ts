import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RAL_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Five Three-Digit Numbers",
  title: "Five Three-Digit Numbers",
  oneLineDefinition:
    "Five three-digit numbers are printed in a row, and the question picks one or two of them by size and does a small sum with their digits.",
  whyItMatters:
    "Fifteen questions in the bank, all EASY. Twelve need only the highest and the lowest number, and three need the full order of all five. The sum at the end is never hard: marks are lost by picking the wrong number or the wrong digit, so this page is about picking.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbralfn-highest",
      name: "Picking the highest and the lowest number",
      intuition:
        "Size is decided from the left. The hundreds digit settles almost every comparison; only when two numbers share it do you look at the tens digit, and only on a second tie at the units. So you can spot the highest and the lowest of five numbers in a few seconds without sorting them.",
      definition:
        "1. Run your eye along the first digits. The biggest first digit gives the highest number, the smallest gives the lowest.\n" +
        "2. If two numbers share that first digit, compare their second digits; if those also match, compare the third.\n" +
        "3. Name the digit the stem asks for. RRB's own example fixes the meaning: in 697 the first digit is 6, the second is 9 and the third is 7. So first means hundreds, second means tens, third means units.\n" +
        "4. Do the sum. The note 'all operations to be done from left to right' means you work in the order written, not by BODMAS: \\(3 + 5 \\times 2\\) is \\(8 \\times 2 = 16\\).\n" +
        "- **Fast route:** you never need the full order for 'highest' and 'lowest'. Circle the two numbers, write the two digits above them, and add. Safe whenever the stem names only the highest and the lowest; once it says 'second highest' or asks how many numbers keep their place, use the next concept.",
      authoredExample: {
        prompt:
          "Five numbers are given: (Left) 628 471 893 315 856 (Right). What is the third digit of the highest number multiplied by the first digit of the lowest number?",
        steps: [
          "First digits: 6, 4, 8, 3, 8. Two numbers start with 8, so compare their second digits: 893 has 9 and 856 has 5. The highest is 893.",
          "The smallest first digit is 3, so the lowest is 315.",
          "Third digit of 893 is 3; first digit of 315 is 3.",
          "\\(3 \\times 3 = 9\\).",
        ],
        answer: "9",
      },
      selfCheckExample: {
        prompt:
          "Five numbers are given: (Left) 534 709 268 741 290 (Right). What is the second digit of the highest number added to the first digit of the lowest number?",
        steps: [
          "First digits 5, 7, 2, 7, 2. The two that start with 7 are 709 and 741; 4 beats 0 in the tens, so 741 is the highest.",
          "The two that start with 2 are 268 and 290; 6 is smaller than 9, so 268 is the lowest.",
          "Second digit of 741 is 4; first digit of 268 is 2. \\(4 + 2 = 6\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Which is the highest of 482, 497, 469, 491 and 438?", answer: "497", method: "All start with 4. The tens digits 9 tie between 497 and 491, and 7 beats 1 in the units." },
        { prompt: "Which is the lowest of 613, 361, 136, 631 and 316?", answer: "136", method: "Only 136 starts with 1." },
        { prompt: "What is the second digit of the number 853?", answer: "5", method: "First is 8 (hundreds), second is 5 (tens), third is 3 (units)." },
        { prompt: "Of the numbers 725, 398, 641, 512 and 287, what is the first digit of the highest number added to the third digit of the lowest number?", answer: "14", method: "Highest 725 gives 7; lowest 287 gives 7; 7 + 7 = 14." },
        { prompt: "With all operations done from left to right, what is 7 + 3 × 4?", answer: "40", method: "7 + 3 = 10 first, then 10 × 4 = 40." },
      ],
      pyqExampleId: "094b712c-cc6b-4530-992b-88c2f65879db",
      traps: [
        {
          title: "Stopping at the first digit when two numbers share it",
          body:
            "846 and 872 both start with 8. The first digit cannot tell them apart, so the tens digit decides: 7 is more than 4, and 872 is the higher number.",
        },
        {
          title: "Reading the second digit from the right",
          body:
            "In these questions the digits are counted from the left, as RRB's 697 example shows. The second digit of 538 is 3, the middle one, and the third digit is 8, the units.",
        },
        {
          title: "Using BODMAS when the stem says left to right",
          body:
            "If a stem chains two operations and says they are done from left to right, 4 + 2 × 3 is 6 × 3 = 18, not 10. Work in the order the words give.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbralfn-ranked",
      name: "Putting all five numbers in order",
      intuition:
        "Some questions want the second highest or the second lowest, or ask how many numbers stay in place after the five are sorted. For these, sort all five once and write the sorted row directly under the printed one. Then every pick is a matter of pointing.",
      definition:
        "1. Write the five numbers in ascending order (smallest first), using the same compare-from-the-left rule as before.\n" +
        "2. In ascending order of five, the 2nd is the second lowest and the 4th is the second highest; the 3rd is the middle one.\n" +
        "3. For 'how many keep their place', write the sorted row under the printed row and count the columns where the same number appears in both.\n" +
        "- **Fast route for second highest:** cross out the highest and pick the highest of the four left. The same works for second lowest. Safe for any one pick; for two picks, or a place count, the written row is quicker and safer.\n" +
        "- **Fast check for 'keeps its place':** a number in the kth place stays only if exactly \\(k - 1\\) of the five are smaller than it. Safe when all five numbers are different.",
      authoredExample: {
        prompt:
          "Five numbers are given: (Left) 438 715 362 694 527 (Right). What is the third digit of the second highest number added to the first digit of the second lowest number?",
        steps: [
          "Ascending order: 362, 438, 527, 694, 715.",
          "Second highest is the 4th: 694, whose third digit is 4.",
          "Second lowest is the 2nd: 438, whose first digit is 4.",
          "\\(4 + 4 = 8\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt:
          "Five numbers are given: (Left) 274 839 516 391 628 (Right). If they are arranged in ascending order, how many numbers keep their place?",
        steps: [
          "Ascending order: 274, 391, 516, 628, 839.",
          "Column by column: 274/274, 839/391, 516/516, 391/628, 628/839.",
          "274 (1st) and 516 (3rd) match: two numbers keep their place.",
        ],
        answer: "Two",
      },
      practiceSet: [
        { prompt: "Which is the second lowest of 541, 312, 865, 709 and 238?", answer: "312", method: "Ascending: 238, 312, 541, 709, 865." },
        { prompt: "Which is the second highest of 457, 912, 386, 643 and 578?", answer: "643", method: "Ascending: 386, 457, 578, 643, 912." },
        { prompt: "When five different numbers are written in ascending order, which place from the left holds the second highest?", answer: "The 4th" },
        { prompt: "Five different numbers are arranged in ascending order. The number printed 3rd keeps its place only if how many of the five are smaller than it?", answer: "Two" },
      ],
      pyqExampleId: "b3408237-e83c-4fbe-89b9-cd452a508aff",
      traps: [
        {
          title: "Taking the second number printed as the second highest",
          body:
            "The printed order is random. 'Second highest' is about size, so find it from the sorted row, never from the number that happens to stand second.",
        },
        {
          title: "Sorting the wrong way round",
          body:
            "Ascending puts the smallest on the left. If you write the row largest first by habit, the 2nd place holds the second highest instead of the second lowest, and a place count changes too.",
        },
      ],
    },
  ],
};
