import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RCD_SYMBOLS_NOTE: SubtopicNote = {
  subtopicName: "Number and Symbol Coding",
  title: "Number and Symbol Coding",
  oneLineDefinition:
    "Each letter of a word gets a digit, and the digits may be shuffled. Two coded words that share letters share digits too, and the letter left over takes the digit left over.",
  whyItMatters:
    "Eight questions in the bank, all EASY and all from the 2024 shifts. Five match the common letters of two words with their common digits, two compare words that differ in one letter, and one codes a word by how many letters it has.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrcdsy-common",
      name: "One letter left over",
      intuition:
        "This is the sentence method again, with letters for words and digits for codes. Two words share three letters, their codes share three digits, and the one letter left in a word takes the one digit left in its code.",
      definition:
        "- **List** the letters the two words share, and the digits the two codes share.\n" +
        "- **Cross them out.** Each word now has one letter left and each code one digit left.\n" +
        "- **Match** the leftover letter of a word with the leftover digit of that same word's code.\n" +
        "- You do not need to know which shared letter has which shared digit. The question only asks about a leftover letter.\n" +
        "- Fast route: write the two codes one above the other and strike the digits that appear in both. The digit still standing in the right code is the answer.",
      authoredExample: {
        prompt:
          "In a certain code language, 'LAMP' is coded as '5917' and 'PALE' is coded as '9375'. What is the code for 'E'?",
        steps: [
          "LAMP and PALE share L, A and P.",
          "The codes 5917 and 9375 share 5, 9 and 7, so these are the digits of L, A and P.",
          "PALE's leftover letter is E and 9375's leftover digit is 3, so E is 3. (LAMP's M is 1.)",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'GATE' is coded as '3814' and 'TEAR' is coded as '8641'. How is 'R' coded?",
        steps: [
          "GATE and TEAR share A, T and E.",
          "3814 and 8641 share 8, 1 and 4.",
          "TEAR's leftover letter R takes 8641's leftover digit, 6. (G is 3.)",
        ],
        answer: "6",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, 'BOLT' is coded as '7243' and 'LOST' is coded as '3284'. What is the code for 'S'?",
          answer: "8",
          method: "The shared letters O, L, T take the shared digits 2, 3, 4; LOST's S takes 8.",
        },
        {
          prompt: "In a certain code language, 'DUSK' is coded as '9346' and 'SUNK' is coded as '4169'. What is the code for 'D'?",
          answer: "3",
          method: "S, U, K share 4, 6, 9; DUSK's D takes 3 (and N is 1).",
        },
        {
          prompt: "In a certain code language, 'WIND' is coded as '5803' and 'WIDE' is coded as '3078'. What is the code for 'N'?",
          answer: "5",
          method: "W, I, D share 0, 3, 8; WIND's N takes 5 (and E is 7).",
        },
      ],
      pyqExampleId: "023a73e7-8007-4a4b-9e27-75d850b4c7f6",
      traps: [
        {
          title: "Reading the digits in letter order",
          body:
            "In 'LAMP' = '5917' the first letter L is not necessarily 5: the digits are shuffled. Only the letters and digits that repeat across the two words can be matched.",
        },
        {
          title: "Taking the other word's leftover digit",
          body:
            "Each word has its own leftover. If the question asks for the letter left in the second word, the answer is the digit left in the second code, not the first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrcdsy-differ",
      name: "Two words that differ in one letter",
      intuition:
        "When two words are the same except for one letter, their codes are the same except for one digit. The odd digit in each code belongs to the odd letter in that word.",
      definition:
        "- **Spot** the one letter that differs between the two words.\n" +
        "- **Spot** the one digit that differs between the two codes.\n" +
        "- The differing digit of each code is the code of that word's differing letter.\n" +
        "- The changed digit does not have to sit in the same place as the changed letter, because the digits may be shuffled.",
      authoredExample: {
        prompt:
          "In a certain code language, 'CANE' is coded as '4719' and 'LANE' is coded as '4718'. What is the code for 'L'?",
        steps: [
          "The words differ only in the first letter: C in one, L in the other.",
          "The codes differ only in the last digit: 9 in one, 8 in the other.",
          "So C is 9 and L is 8, even though the changed digit sits at the end.",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'PRICE' is coded as '36152' and 'PRIDE' is coded as '36142'. How is 'D' coded?",
        steps: [
          "The words differ only in C and D.",
          "The codes differ only in 5 and 4.",
          "So C is 5 and D is 4.",
        ],
        answer: "4",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, 'TRAP' is coded as '5172' and 'TRIP' is coded as '5182'. What is the code for 'I'?",
          answer: "8",
          method: "The words differ in A and I, the codes in 7 and 8.",
        },
        {
          prompt: "In a certain code language, 'GOLD' is coded as '2946' and 'BOLD' is coded as '7946'. What is the code for 'B'?",
          answer: "7",
          method: "The words differ in G and B, the codes in 2 and 7.",
        },
      ],
      pyqExampleId: "f057bd72-1e81-40a9-8b1f-a38263b79377",
      traps: [
        {
          title: "Looking for the changed digit in the changed place",
          body:
            "If 'CANE' is '4719' and 'LANE' is '4718', the first letter changed but the last digit did. Compare the whole codes, not the same position.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrcdsy-length",
      name: "A code made from the number of letters",
      intuition:
        "Sometimes a word gets one number that has nothing to do with its letters, only with how many there are. A short code for a long word is the clue.",
      definition:
        "- **Count** the letters of each example word, repeated letters included.\n" +
        "- **Compare** each count with its code. Try in this order: the count itself, twice or three times the count, the count plus a fixed number, the count squared, the count cubed.\n" +
        "- **Keep** the rule only if it fits every example, then apply it to the new word's count.\n" +
        "- If no count rule fits, the code is probably built from letter values (see Reversal and Opposite Letters).",
      formula: {
        label: "Rules on the letter count n",
        latex: "k \\times n, \\qquad n + k, \\qquad n^2, \\qquad n^3",
      },
      authoredExample: {
        prompt:
          "In a certain code language, 'TABLE' is coded as '10' and 'WINDOW' is coded as '12'. What is the code for 'LAMP'?",
        steps: [
          "TABLE has 5 letters and its code is 10; WINDOW has 6 letters and its code is 12.",
          "Twice the count fits both: \\(2 \\times 5 = 10\\) and \\(2 \\times 6 = 12\\).",
          "LAMP has 4 letters, so its code is \\(2 \\times 4 = 8\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'PEN' is coded as '27' and 'BOOK' is coded as '64'. What is the code for 'PENCIL'?",
        steps: [
          "PEN has 3 letters and \\(3^3 = 27\\); BOOK has 4 letters and \\(4^3 = 64\\).",
          "So the code is the cube of the letter count.",
          "PENCIL has 6 letters: \\(6^3 = 216\\).",
        ],
        answer: "216",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, 'RAIN' is coded as '20' and 'CLOUDS' is coded as '30'. What is the code for 'STORM'?",
          answer: "25",
          method: "Five times the letter count: \\(5 \\times 5\\).",
        },
        {
          prompt: "In a certain code language, 'GO' is coded as '4' and 'RUN' is coded as '9'. What is the code for 'JUMPS'?",
          answer: "25",
          method: "The square of the letter count: \\(5^2\\).",
        },
      ],
      pyqExampleId: "bca2d7a0-a014-4ac5-aa42-8f26385ce3f1",
      traps: [
        {
          title: "Skipping repeated letters in the count",
          body:
            "'BOOK' has 4 letters, not 3. A count rule counts every letter as printed, so a double letter counts twice.",
        },
        {
          title: "Testing only one example",
          body:
            "If 'PEN' is '9', both the square of 3 and three times 3 fit. The second example decides: only one rule fits both.",
        },
      ],
    },
  ],
};
