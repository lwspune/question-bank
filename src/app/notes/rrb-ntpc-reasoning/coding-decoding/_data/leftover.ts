import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RCD_LEFTOVER_NOTE: SubtopicNote = {
  subtopicName: "Three Shared Letters",
  title: "Three Shared Letters",
  oneLineDefinition:
    "When two coded words share three letters, those letters take the three shared digits, and the one letter left in each word takes the one digit left in its own code.",
  whyItMatters:
    "Thirty questions in the bank, all EASY, the largest group in the chapter: two four-letter words that share three letters, with the code of a leftover letter asked. TIME is one of the two words in twelve of them. In twenty-six, the three wrong options are exactly the three digits both codes share, so the options alone point to the answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrcdlo-leftover",
      name: "Cancel the shared letters, pair the leftovers",
      intuition:
        "Three letters sit in both words, so their three digits sit in both codes. Strike them out of both. Each word is then left with **one letter**, and its code with **one digit**, and those two must go together. You never need to know which shared letter has which shared digit.",
      definition:
        "- **Step 1:** find the three letters that both words contain.\n" +
        "- **Step 2:** find the three digits that both codes contain. They belong to those three letters, in an order you do not need.\n" +
        "- **Step 3:** take the word that holds the asked letter. Its one letter left over is coded as the one digit left over in its own code.\n" +
        "- Each word has its own leftover. Take the digit from the code of the word that contains the asked letter.\n" +
        "- A shared letter's code cannot be fixed from two words: the three shared letters can take the three shared digits in any order.",
      authoredExample: {
        prompt:
          "In a certain code language, 'LAKE' is coded as '4827' and 'TALE' is coded as '7342'. What is the code for 'T'?",
        steps: [
          "Letters in both words: L, A, E. Digits in both codes: 4, 2, 7.",
          "Strike them out. LAKE leaves K and its code leaves 8, so K = 8.",
          "TALE leaves T and its code 7342 leaves 3, so T = 3.",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'NOTE' is coded as '6153' and 'NOSE' is coded as '3961'. What is the code for 'S'?",
        steps: [
          "Shared letters: N, O, E. Shared digits: 6, 1, 3.",
          "NOSE leaves S, and 3961 leaves 9. So S = 9 (and T = 5).",
        ],
        answer: "9",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, 'PARK' is coded as '2716' and 'DARK' is coded as '6142'. What is the code for 'D'?",
          answer: "4",
          method: "A, R, K take 2, 1, 6; DARK's code has 4 left over.",
        },
        {
          prompt: "In a certain code language, 'SEAL' is coded as '9035' and 'LEAN' is coded as '5308'. What is the code for 'N'?",
          answer: "8",
          method: "E, A, L take 0, 3, 5; LEAN's code has 8 left over.",
        },
        {
          prompt: "In a certain code language, 'MOST' is coded as '4718' and 'MIST' is coded as '1948'. What is the code for 'O'?",
          answer: "7",
          method: "M, S, T take 1, 4, 8; MOST's code has 7 left over.",
        },
        {
          prompt: "In a certain code language, 'GATE' is coded as '3581' and 'GAME' is coded as '1593'. What is the code for 'T'?",
          answer: "8",
          method: "G, A, E take 1, 3, 5; GATE's code has 8 left over.",
        },
      ],
      pyqExampleId: "b4fd4e55-5c36-46ce-95dc-230d9d881fcf",
      traps: [
        {
          title: "Taking the other word's leftover",
          body:
            "Both leftover digits are often printed in the options. With 'LAKE' coded '4827' and 'TALE' coded '7342', K is 8 and T is 3. Asked for T, the 8 is a trap: take the digit left in the code of the word that holds T.",
        },
        {
          title: "Matching letters to digits by place",
          body:
            "The digits are shuffled. In 'NOTE' coded '6153', N need not be 6 and E need not be 3. Only the cancelling of shared letters and shared digits gives a sure answer.",
        },
        {
          title: "Giving up on a doubled letter",
          body:
            "Some printed codes give a word with a doubled letter four different digits, which a fixed code cannot really do. The expected answer still comes from cancelling one copy at a time: strike each shared letter and one shared digit as often as the letter appears in both words, then pair what is left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrcdlo-options",
      name: "The fast route: strike the shared digits from the options",
      intuition:
        "A digit found in both codes belongs to a shared letter, so it can never be the code of a letter that is in one word only. Examiners often fill three options with exactly those digits. Strike them and, most of the time, one option is left: the answer, found without naming a single letter.",
      definition:
        "- **Step 1:** find the digits that are in both codes.\n" +
        "- **Step 2:** cross off every option that is one of them.\n" +
        "- **Step 3:** if one option is left, mark it.\n" +
        "- If two are left, one is usually the other word's leftover or a digit in neither code. Keep the one that is in the code of the word holding the asked letter.\n" +
        "- **Limit:** the shortcut is safe only when the asked letter is in one word alone. It tells you nothing about the code of a shared letter.",
      authoredExample: {
        prompt:
          "In a certain code language, 'RING' is coded as '5317' and 'GRIP' is coded as '7154'. What is the code for 'P'?",
        options: ["5", "1", "4", "7"],
        steps: [
          "Digits in both codes: 5, 1, 7.",
          "Strike options (A) 5, (B) 1 and (D) 7. Only (C) 4 is left.",
          "Check: GRIP's code 7154 has 4 left once 5, 1, 7 go, so P = 4.",
        ],
        answer: "(C) 4",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'CODE' is coded as '2968' and 'COLD' is coded as '6249'. What is the code for 'L'?",
        options: ["8", "4", "6", "2"],
        steps: [
          "Digits in both codes: 2, 9, 6. Strike (C) 6 and (D) 2.",
          "Two are left, 8 and 4. L is in COLD, whose code 6249 holds 4, not 8.",
          "So L = 4 (8 belongs to E in CODE).",
        ],
        answer: "(B) 4",
      },
      practiceSet: [
        {
          prompt:
            "In a certain code language, 'SALT' is coded as '3962' and 'SALE' is coded as '9361'. The options for the code of 'E' are 3, 6, 1 and 9. Which is it?",
          answer: "1",
          method: "3, 9, 6 are in both codes, so only 1 survives.",
        },
        {
          prompt:
            "In a certain code language, 'HAND' is coded as '8405' and 'LAND' is coded as '0475'. The options for the code of 'L' are 0, 7, 4 and 8. Which is it?",
          answer: "7",
          method: "Strike 0 and 4. Of 7 and 8, only 7 is in LAND's code.",
        },
        {
          prompt:
            "In a certain code language, 'POEM' is coded as '6293' and 'POET' is coded as '1926'. The options for the code of 'T' are 2, 6, 9 and 1. Which is it?",
          answer: "1",
          method: "2, 6, 9 are in both codes, so only 1 survives.",
        },
        {
          prompt:
            "Two four-letter words share three letters, and their codes share three digits. Can the code of one of the shared letters be fixed from these two codes alone?",
          answer: "No. The three shared letters take the three shared digits in an order the two codes do not show.",
        },
      ],
      pyqExampleId: "c81779b5-7593-4773-9120-10212da87d1d",
      traps: [
        {
          title: "Striking a digit that is in only one code",
          body:
            "Only a digit found in both codes is safe to cross off. A digit in one code alone may be the very answer you want.",
        },
        {
          title: "Marking a survivor without a check",
          body:
            "When two options survive the strike, the shortcut has done its part. Look at the code of the word that holds the asked letter: the answer is the survivor printed in that code.",
        },
      ],
    },
  ],
};
