import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RAL_ARRANGING_NOTE: SubtopicNote = {
  subtopicName: "Arranging Digits in Order",
  title: "Arranging Digits in Order",
  oneLineDefinition:
    "The digits of one number are rewritten in ascending or descending order, and the question asks how many stay in place or which digits stand in given places.",
  whyItMatters:
    "Eleven questions in the bank, all EASY: seven ask how many digits keep their place after sorting, and four read one or two places of the sorted number, one of them after taking 2 from every digit. Each is one careful sort, so a slip in writing the sorted row is the only way to lose the mark.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbralar-unchanged",
      name: "Digits that keep their place after sorting",
      intuition:
        "Write the number, write its digits in order directly underneath, and read down the columns. A digit sitting above itself has kept its place. There is also a counting test that can settle a digit without writing the sorted row at all.",
      definition:
        "1. Write the digits of the number with a gap between them.\n" +
        "2. Under them, write the same digits in the order asked: ascending means smallest on the left, descending means largest on the left. Keep every repeated digit.\n" +
        "3. Count the columns where the top and bottom digits are the same.\n" +
        "- **Counting test:** in ascending order, a digit in the kth place stays only if exactly \\(k - 1\\) digits of the number are smaller than it (for descending, larger). Safe when no digit repeats.\n" +
        "- **Nine-digit shortcut:** when a number uses each of 1 to 9 exactly once, ascending order is 123456789, so a digit stays only if it stands in the place equal to its own value (a 4 in the 4th place). It fails as soon as a digit is missing or repeated, or a 0 is present: then use the counting test.",
      authoredExample: {
        prompt:
          "Each of the digits in the number 6213874 is arranged in ascending order from left to right. How many digits keep their place?",
        steps: [
          "Original: 6 2 1 3 8 7 4. Ascending: 1 2 3 4 6 7 8.",
          "Column by column: 6/1, 2/2, 1/3, 3/4, 8/6, 7/7, 4/8.",
          "The 2 (2nd place) and the 7 (6th place) match: two digits.",
          "Counting test on the 7: five digits (6, 2, 1, 3, 4) are smaller and it sits 6th, so it stays.",
        ],
        answer: "Two",
      },
      selfCheckExample: {
        prompt:
          "Each of the digits in the number 413526987 is arranged in ascending order from left to right. How many digits keep their place?",
        steps: [
          "The number uses each of 1 to 9 once, so ascending order is 123456789.",
          "Look for a digit standing in the place of its own value: 3 is 3rd, 6 is 6th, 8 is 8th.",
          "No other digit does, so three digits keep their place.",
        ],
        answer: "Three",
      },
      practiceSet: [
        { prompt: "Each of the digits in the number 2143 is arranged in ascending order. How many digits keep their place?", answer: "None", method: "Ascending: 1234. Columns 2/1, 1/2, 4/3, 3/4." },
        { prompt: "Each of the digits in the number 54321 is arranged in descending order. How many digits keep their place?", answer: "All five", method: "54321 is already in descending order." },
        { prompt: "Each of the digits in the number 83512 is arranged in descending order. How many digits keep their place?", answer: "One", method: "Descending: 85321. Only the 8 in the 1st place matches." },
        { prompt: "In the number 7163 the digit 6 stands 3rd. When the digits are arranged in ascending order, does the 6 keep its place?", answer: "Yes", method: "Two digits (1 and 3) are smaller than 6, which is what the 3rd place needs. Ascending: 1367." },
      ],
      pyqExampleId: "26663f6d-e8b3-4cdf-a3e1-5d0902572f79",
      traps: [
        {
          title: "Using the own-value shortcut on the wrong number",
          body:
            "The rule 'a digit stays only in the place of its own value' needs every digit 1 to 9 exactly once. In 6241 the 4 stands 3rd and still keeps its place, because only two digits (2 and 1) are smaller than it.",
        },
        {
          title: "Sorting the wrong way",
          body:
            "Ascending order starts with the smallest digit on the left and descending with the largest. Sorting the wrong way changes which columns match, and it rarely gives the same count.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbralar-places",
      name: "Reading places in the arranged number",
      intuition:
        "Once the digits are in order, each place has a plain meaning. In ascending order the 1st from the left is the smallest digit and the 1st from the right is the largest. So 'third from the left' in ascending order just means the third smallest digit, which you can often pick without writing the whole row.",
      definition:
        "1. If the stem changes the digits (subtract 2 from each, and so on), change them first.\n" +
        "2. Arrange the digits as asked, keeping repeats.\n" +
        "3. Read the places. In ascending order the kth from the left is the kth smallest digit and the kth from the right is the kth largest; in descending order it is the other way round.\n" +
        "4. Do the sum or product the stem asks for.\n" +
        "- **Fast route:** pick the kth smallest or kth largest digit straight from the number. Safe when k is 1, 2 or 3 and no digit repeats; with repeats, count every copy (in 5, 5, 3 the second largest digit is 5), and for a middle place write the row.",
      authoredExample: {
        prompt:
          "Each of the digits in the number 63815942 is arranged in descending order from left to right. What is the sum of the digits second from the left and third from the right?",
        steps: [
          "Descending: 9 8 6 5 4 3 2 1.",
          "Second from the left is the second largest digit, 8.",
          "In descending order the right end holds the smallest digits, so third from the right is the third smallest, 3.",
          "\\(8 + 3 = 11\\).",
        ],
        answer: "11",
      },
      selfCheckExample: {
        prompt:
          "If 1 is subtracted from each digit of the number 7438265 and the new digits are arranged in ascending order, which digit is third from the left?",
        steps: [
          "Change first: 7, 4, 3, 8, 2, 6, 5 become 6, 3, 2, 7, 1, 5, 4.",
          "Ascending: 1 2 3 4 5 6 7.",
          "Third from the left is 3.",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Each of the digits in the number 4729 is arranged in ascending order. Which digit is second from the right?", answer: "7", method: "Ascending: 2479." },
        { prompt: "When the digits of a number are arranged in descending order, which end holds the smallest digit?", answer: "The right end" },
        { prompt: "Each of the digits in the number 96621 is arranged in ascending order. Which digit is third from the left?", answer: "6", method: "Ascending: 12669, keeping both 6s." },
        { prompt: "Each of the digits in the number 3157 is arranged in descending order. What is the product of the first and the last digits?", answer: "7", method: "Descending: 7531, and 7 × 1 = 7." },
      ],
      pyqExampleId: "f7fad884-4ab0-4d76-af6e-9030134a5f9f",
      traps: [
        {
          title: "Sorting before an odd and even rule",
          body:
            "When each digit is changed by a rule that treats odd and even digits differently, change first and sort after. Sorted 1 2 3 4 under 'add 1 to odd digits, subtract 1 from even digits' turns into 2 1 4 3, which is no longer in order.",
        },
        {
          title: "Losing a repeated digit",
          body:
            "The digits of 8448 sorted in ascending order are 4 4 8 8, four digits. Writing each digit once gives 4 8, and every place after the first one is then wrong.",
        },
      ],
    },
  ],
};
