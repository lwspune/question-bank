import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RAL_DIGITS_NOTE: SubtopicNote = {
  subtopicName: "Digit Operations",
  title: "Digit Operations",
  oneLineDefinition:
    "A number is changed digit by digit, usually one step for odd digits and another for even digits, and you read a place, count the digits that repeat, or find the largest, smallest or a sum in the new number.",
  whyItMatters:
    "Nineteen questions in the bank, every one EASY. Seven read one or two places of the new number, eight ask how many digits appear more than once, and four ask for the highest minus the lowest digit or a sum of the even digits. They are quick marks, and almost every wrong option is a slip in a single digit.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruraldi-rule",
      name: "Applying an odd and even digit rule, then reading a place",
      intuition:
        "Treat the number as a row of separate digits, not as one big number. Each digit gets its own small sum, and the place of every digit stays the same.",
      definition:
        "1. Mark each digit odd (1, 3, 5, 7, 9) or even (0, 2, 4, 6, 8). **0 is even.**\n" +
        "2. Decide odd or even on the ORIGINAL digit, then apply its step.\n" +
        "3. Write each new digit under the old one.\n" +
        "4. Read the place or places the question names, and do the final sum or difference.\n" +
        "- **Speed move:** for a place question, change only the digits you need. For the 2nd from the right in a 7-digit number, take the 6th digit from the left and apply its rule. The full number is needed only for repeat, highest, lowest or sum questions.",
      authoredExample: {
        prompt:
          "If 1 is added to each odd digit and 2 is subtracted from each even digit in the number 6385274, what is the sum of the digit second from the left and the digit second from the right in the new number?",
        steps: [
          "6 to 4, 3 to 4, 8 to 6, 5 to 6, 2 to 0, 7 to 8, 4 to 2: the new number is 4466082.",
          "Second from the left is 4; second from the right is 8.",
          "Sum: \\(4 + 8 = 12\\).",
          "Fast route: the two digits needed are 3 (odd, becomes 4) and 7 (odd, becomes 8).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt:
          "If 2 is subtracted from each odd digit and 1 is added to each even digit in the number 7354628, which digit is fourth from the left in the new number?",
        steps: ["The fourth digit of 7354628 is 4, which is even.", "\\(4 + 1 = 5\\). The full new number, 5135739, agrees."],
        answer: "5",
      },
      practiceSet: [
        { prompt: "If 1 is added to each odd digit of 3517, what is the new number?", answer: "4628" },
        { prompt: "In these digit rules, is 0 treated as odd or even?", answer: "Even" },
        { prompt: "If 2 is subtracted from each even digit of 8462, what is the new number?", answer: "6240" },
        {
          prompt:
            "If 1 is added to each odd digit and 1 is subtracted from each even digit in 52863, what is the first digit from the right of the new number?",
          answer: "4 (the new number is 61754)",
        },
      ],
      pyqExampleId: "d4176c30-446d-40d0-9c15-df609702e7cf",
      traps: [
        {
          title: "Deciding odd or even after the change",
          body:
            "A 3 with 1 added becomes 4, but it was odd, so it took the odd rule. Never apply a second rule to a digit because its new value is even.",
        },
        {
          title: "Losing your place in a long number",
          body:
            "In an 8-digit number it is easy to apply the rule to the 5th digit while reading the 6th. Write the new number in full, digit under digit, before you read any place.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruraldi-repeats",
      name: "Counting the digits that appear more than once",
      intuition:
        "Two old digits can become the same new digit only if they were already equal, or if an odd digit and an even digit moved towards each other and met.",
      definition:
        "1. Note any digit that already occurs twice in the number: both copies change the same way.\n" +
        "2. **Meeting pairs:** if odd digits go up by a and even digits go down by b, an odd digit o and an even digit e meet when \\(e = o + a + b\\). For +2 and \\(-1\\), or +1 and \\(-2\\), the pairs are 1 and 4, 3 and 6, 5 and 8.\n" +
        "3. **No meetings at all** when a + b is even (for example +1 and \\(-1\\), or +2 and \\(-2\\)): an odd digit and an even digit then always land on different kinds of digit, so only digits repeated in the original can repeat.\n" +
        "4. The same idea works when even digits go up and odd digits go down: then \\(o = e + a + b\\).\n" +
        "5. The answer counts different digits. 5, 5, 3, 3 is two digits appearing more than once, not four.",
      formula: {
        label: "When an odd digit and an even digit meet",
        latex: "e = o + a + b",
        symbols: [
          { symbol: "o and e", meaning: "an odd digit and an even digit of the original number" },
          { symbol: "a and b", meaning: "the step up for odd digits and the step down for even digits" },
        ],
      },
      authoredExample: {
        prompt:
          "If 2 is added to each odd digit and 1 is subtracted from each even digit in the number 3612845, how many digits appear more than once in the new number?",
        steps: [
          "The steps add to 3, so the meeting pairs are 1 and 4, 3 and 6, 5 and 8.",
          "3612845 holds all three pairs: 3 and 6 both become 5, 1 and 4 both become 3, 5 and 8 both become 7.",
          "Check: the new number is 5531737. 5, 3 and 7 each appear twice; 1 once.",
        ],
        answer: "Three",
      },
      selfCheckExample: {
        prompt:
          "If 1 is added to each odd digit and 1 is subtracted from each even digit in the number 7425816, how many digits appear more than once in the new number?",
        steps: [
          "The steps add to 2, an even number, so no odd digit can meet an even digit.",
          "No digit repeats in 7425816, so nothing repeats in the new number, 8316725.",
        ],
        answer: "None",
      },
      practiceSet: [
        {
          prompt: "If 2 is added to each odd digit and 1 is subtracted from each even digit, which even digit gives the same result as 3?",
          answer: "6 (both become 5)",
        },
        {
          prompt: "If 1 is added to each odd digit and 1 is subtracted from each even digit of 2581, how many digits appear more than once?",
          answer: "None (the new number is 1672)",
        },
        {
          prompt: "If 3 is added to each odd digit and 2 is subtracted from each even digit of 1638, how many digits appear more than once?",
          answer: "Two (the new number is 4466)",
        },
        {
          prompt: "If 2 is added to each odd digit and 2 is subtracted from each even digit, can an odd digit and an even digit give the same result?",
          answer: "No: odd digits stay odd and even digits stay even",
        },
      ],
      pyqExampleId: "34c3811e-ecc0-4239-9f25-27dfdb14e5b2",
      traps: [
        {
          title: "Counting copies instead of digits",
          body:
            "If the new number is 9338166, the digits 3 and 6 each appear twice, so the answer is two. Four is the number of copies, and it is often printed as a wrong option.",
        },
        {
          title: "Missing a pair that was already in the number",
          body:
            "A digit that occurs twice in the original changes the same way both times, so it repeats in the new number too. Look for these before you look for meeting pairs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruraldi-extremes",
      name: "Highest, lowest and digit sums in the new number",
      intuition:
        "Write the new number once and the rest is reading: the largest digit, the smallest digit, or the digits of one kind added up.",
      definition:
        "1. Apply the rule to every digit and write the new number in full.\n" +
        "2. For highest minus lowest, scan the new number for its largest and smallest digit. A 0 in the new number is the lowest.\n" +
        "3. For a sum of even or odd digits, decide odd or even on the NEW digits, because the question asks about the number thus formed.\n" +
        "- **Speed move:** the highest new digit comes from either the largest odd digit or the largest even digit of the original. Work out those two and keep the bigger.",
      authoredExample: {
        prompt:
          "If 1 is added to each odd digit and 2 is subtracted from each even digit in the number 3826471, what is the difference between the highest and the lowest digit of the new number?",
        steps: [
          "3 to 4, 8 to 6, 2 to 0, 6 to 4, 4 to 2, 7 to 8, 1 to 2: the new number is 4604282.",
          "Highest digit 8, lowest digit 0.",
          "Difference: \\(8 - 0 = 8\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt:
          "If 2 is added to each odd digit and 2 is subtracted from each even digit in the number 541763, what is the sum of the odd digits in the new number?",
        steps: ["The new number is 723945.", "Its odd digits are 7, 3, 9 and 5.", "Sum: \\(7 + 3 + 9 + 5 = 24\\)."],
        answer: "24",
      },
      practiceSet: [
        { prompt: "What is the difference between the highest and the lowest digit of 640295?", answer: "9" },
        { prompt: "What is the sum of the even digits of 375284?", answer: "14 (2 + 8 + 4)" },
        { prompt: "If 1 is subtracted from each even digit of 482, what is the sum of the digits of the new number?", answer: "11 (the new number is 371)" },
        { prompt: "If 2 is added to each odd digit of 135, what is the largest digit of the new number?", answer: "7" },
      ],
      pyqExampleId: "44b7dc6b-21f2-4fe1-bb77-b9a9720b6ed0",
      traps: [
        {
          title: "Adding the even digits of the old number",
          body:
            "The sum of the even digits in the new number uses the new digits. An even digit with 1 taken away is now odd and drops out of the sum.",
        },
        {
          title: "Forgetting that a 0 can appear",
          body:
            "When 2 is taken from an even 2, the new digit is 0, and 0 is then the lowest digit. Missing it makes the highest minus lowest answer too small.",
        },
      ],
    },
  ],
};
