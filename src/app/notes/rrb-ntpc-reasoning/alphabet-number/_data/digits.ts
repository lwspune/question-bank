import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RAL_DIGITS_NOTE: SubtopicNote = {
  subtopicName: "Digit Operations",
  title: "Digit Operations",
  oneLineDefinition:
    "Every digit of a number is changed by a rule that depends on whether it is odd or even, and the question asks about one place or about the digits of the new number.",
  whyItMatters:
    "Sixteen questions in the bank, all EASY: eight read one place of the new number and eight ask for the greatest, the smallest or the repeated digits. Eleven of them use the same rule, add 1 to each odd digit and take 2 from each even digit, so one practised routine covers most of the page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbraldo-place",
      name: "Changing the digits, then reading one place",
      intuition:
        "The rule is applied to each digit on its own, and the digits keep their order. So the digit in any place of the new number comes only from the digit in the same place of the old one. If the question names one place, you can change that single digit and leave the rest alone.",
      definition:
        "1. Decide odd or even for each digit of the ORIGINAL number. 0, 2, 4, 6 and 8 are even; 1, 3, 5, 7 and 9 are odd.\n" +
        "2. Apply the rule to each digit once, and write the new digits in the same order.\n" +
        "3. Find the place asked. In a number of n digits, the kth from the right is the \\((n - k + 1)\\)th from the left.\n" +
        "- **Fast route:** for a question about one or two places, find those places in the original number and change only those digits. Safe whenever the digits are not rearranged after the change; if they are, write the whole new number.\n" +
        "- **Option check:** under 'add 1 to each odd digit and subtract 2 from each even digit', every new digit is even (odd plus 1 is even, even minus 2 is even). So any odd option for a single digit is wrong before you start.",
      formula: {
        label: "A place counted from the other end",
        latex: "k\\text{th from the right} = (n - k + 1)\\text{th from the left}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "the number of digits (or items) in the row" },
          { symbol: "\\(k\\)", meaning: "the place counted from the right" },
        ],
      },
      authoredExample: {
        prompt:
          "If 1 is added to each odd digit and 2 is subtracted from each even digit in the number 7426153, which digit will be third from the right in the new number?",
        steps: [
          "The number has 7 digits, so the 3rd from the right is the 5th from the left, since \\(7 - 3 + 1 = 5\\).",
          "The 5th digit of 7426153 is 1, which is odd, so it becomes 2.",
          "Check by writing it all: 8, 2, 0, 4, 2, 6, 4 gives 8204264, and its 5th digit is 2.",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt:
          "If 2 is added to each odd digit and 1 is subtracted from each even digit in the number 3618452, what is the sum of the first and the last digits of the new number?",
        steps: [
          "First digit 3 is odd: \\(3 + 2 = 5\\).",
          "Last digit 2 is even: \\(2 - 1 = 1\\).",
          "\\(5 + 1 = 6\\). (The whole new number is 5537371.)",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "If 1 is added to each odd digit and 2 is subtracted from each even digit in the number 5384, what is the new number?", answer: "6462", method: "5 to 6, 3 to 4, 8 to 6, 4 to 2." },
        { prompt: "In a number of 9 digits, which place from the left is the 4th digit from the right?", answer: "The 6th", method: "9 minus 4 plus 1 = 6." },
        { prompt: "A number has no 0 and no 9. If 1 is added to each of its odd digits and 2 is subtracted from each of its even digits, can any digit of the new number be odd?", answer: "No. Odd plus 1 is even, and even minus 2 is even." },
        { prompt: "If 3 is added to each even digit of the number 2641, what does its 3rd digit from the left become?", answer: "7", method: "The 3rd digit is 4, which is even: 4 + 3 = 7." },
      ],
      pyqExampleId: "0fa882f2-31a3-4563-8788-1bcf9564d3b3",
      traps: [
        {
          title: "Deciding odd or even after the change",
          body:
            "Each digit is tested once, on its original value. Under 'add 1 to odd digits', a 3 becomes 4; do not then treat that 4 as even and take 2 from it.",
        },
        {
          title: "Counting the place from the wrong end",
          body:
            "Second from the left and second from the right are different digits in any number longer than three digits. Underline the word 'left' or 'right' in the stem before you count.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbraldo-set",
      name: "Greatest, smallest and repeated digits after the change",
      intuition:
        "The greatest digit, the smallest digit, their sum, difference or product, and how many digits repeat all depend only on which digits the new number contains, not on their order. So you can change the digits as a loose collection and tally them, without caring where each one sits.",
      definition:
        "1. Change each digit by the rule, as on the first concept.\n" +
        "2. For greatest and smallest, scan the new digits. For repeats, tally how many times each digit appears.\n" +
        "3. 'How many digits appear more than once' counts DIFFERENT digits that repeat: if 4, 6 and 2 each appear twice, the answer is 3.\n" +
        "4. Any product that includes a 0 is 0.\n" +
        "- **Fast route (the swap):** 'add 1 to each odd digit and subtract 1 from each even digit' swaps the pairs 1 and 2, 3 and 4, 5 and 6, 7 and 8. If the number holds both digits of every pair it uses, the new number has exactly the same digits, so its greatest and smallest are the original number's. It breaks when a digit's partner is missing (a 2 with no 1 turns into a new 1), and for 9 and 0, which have no partner digit.",
      authoredExample: {
        prompt:
          "If 1 is added to each odd digit and 2 is subtracted from each even digit in the number 6531874, how many digits will appear more than once in the new number?",
        steps: [
          "6, 5, 3, 1, 8, 7, 4 become 4, 6, 4, 2, 6, 8, 2.",
          "Tally: 2 appears twice, 4 twice, 6 twice, 8 once.",
          "Three different digits repeat.",
        ],
        answer: "Three",
      },
      selfCheckExample: {
        prompt:
          "If 1 is added to each odd digit and 1 is subtracted from each even digit in the number 7364528, what is the difference between the greatest and the smallest digits of the new number?",
        steps: [
          "Pairs present: 7 and 8, 3 and 4, 5 and 6 swap among themselves. But 2 has no 1 beside it, so the swap shortcut does not hold.",
          "Change every digit: 8, 4, 5, 3, 6, 1, 7, so the new number is 8453617.",
          "Greatest 8, smallest 1: \\(8 - 1 = 7\\).",
        ],
        answer: "7",
      },
      practiceSet: [
        { prompt: "Under the rule 'add 1 to each odd digit and subtract 1 from each even digit', what do 5 and 6 become?", answer: "5 becomes 6 and 6 becomes 5" },
        { prompt: "If 1 is added to each odd digit and 1 is subtracted from each even digit in the number 4312, what are the greatest and smallest digits of the new number?", answer: "4 and 1", method: "The new number is 3421: the same four digits, swapped in pairs." },
        { prompt: "How many digits appear more than once in the number 5262405?", answer: "Two", method: "5 and 2 each appear twice; 6, 4 and 0 appear once." },
        { prompt: "If 1 is added to each odd digit and 2 is subtracted from each even digit in the number 8521, what is the product of the greatest and smallest digits of the new number?", answer: "0", method: "The new number is 6602. Greatest 6, smallest 0, and anything times 0 is 0." },
      ],
      pyqExampleId: "17b2a6a8-c019-4fb5-aa5b-27cf3868c35a",
      traps: [
        {
          title: "Counting copies instead of digits",
          body:
            "In 3553770 the repeated digits are 3, 5 and 7, so 'how many digits appear more than once' is 3. Adding up their copies gives 6, which is not what the question asks.",
        },
        {
          title: "Trusting the swap when a partner is missing",
          body:
            "The pair swap keeps the digits only when both members of each pair are present. In 5638 the 3 has no 4 and the 8 has no 7, so the new number is 6547: its greatest digit is 7 and its smallest is 4, not 8 and 3.",
        },
        {
          title: "Reading the greatest digit off the old number",
          body:
            "The question is about the new number. Under 'subtract 2 from each even digit', an 8 becomes 6, so the old number's 8 may not survive as the greatest digit.",
        },
      ],
    },
  ],
};
