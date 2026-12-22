import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RCD_SYMBOLS_NOTE: SubtopicNote = {
  subtopicName: "Number and Symbol Coding",
  title: "Number and Symbol Coding",
  oneLineDefinition:
    "Two words are written as digit codes, one digit a letter in a shuffled order; the letters both words share take the digits both codes share, and the one letter left in a word takes the one digit left in its code.",
  whyItMatters:
    "Twenty-nine questions in the bank, all EASY. Twenty-eight give two four-letter words that share three letters, and one gives two five-letter words that share four. Twenty-five ask for the letter only the second word has and four for the letter only the first word has. In twenty-eight of them the three wrong options are exactly the shared digits.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurcdsy-leftover",
      name: "The leftover letter takes the leftover digit",
      intuition:
        "This is the sentence method one level down: letters stand where words stood, and digits where codes stood. The digits are shuffled, so their places tell you nothing. But the letters both words share must use the digits both codes share, which leaves exactly one letter and one digit over in each word, and those two belong together.",
      definition:
        "1. Write the two words one above the other and ring the letters that are in both.\n" +
        "2. Ring the digits that are in both codes. There are as many shared digits as shared letters.\n" +
        "3. In each word one letter is not ringed, and in its code one digit is not ringed. That letter has that digit.\n" +
        "4. The same holds for longer words: two five-letter words that share four letters leave one letter and one digit in each.\n" +
        "5. A shared letter cannot be fixed from the two words alone: it could be any of the shared digits.\n" +
        "6. **Fast route:** strike every option that is a digit in both codes. The option left standing is the answer.",
      authoredExample: {
        prompt:
          "In a certain code language, 'GATE' is coded as '3816' and 'TAKE' is coded as '1693'. What is the code for 'K'?",
        steps: [
          "GATE and TAKE share A, T and E.",
          "3816 and 1693 share the digits 1, 3 and 6, so A, T and E use 1, 3 and 6 in some order.",
          "The letter left in TAKE is K, and the digit left in 1693 is 9. So K = 9 (and G = 8).",
        ],
        answer: "9",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'MINT' is coded as '7254' and 'TIME' is coded as '4927'. What is the code for 'E'?",
        steps: [
          "M, I and T are in both words; 2, 4 and 7 are in both codes.",
          "TIME has E left over and 4927 has 9 left over.",
        ],
        answer: "9",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, 'RICE' is coded as '2847' and 'NICE' is coded as '8475'. What is the code for 'N'?",
          answer: "5",
        },
        {
          prompt: "In a certain code language, 'WIND' is coded as '3602' and 'DINE' is coded as '0628'. What is the code for 'E'?",
          answer: "8",
          method: "I, N and D share 0, 2 and 6, so E takes the digit left in 0628.",
        },
        {
          prompt: "In a certain code language, 'BOLT' is coded as '7425' and 'BOAT' is coded as '5297'. What is the code for 'A'?",
          answer: "9",
        },
        {
          prompt: "In a certain code language, 'PLANT' is coded as '41592' and 'PLATE' is coded as '29147'. What is the code for 'E'?",
          answer: "7",
          method: "P, L, A and T share 1, 2, 4 and 9, so E takes 7.",
        },
        {
          prompt:
            "Two four-letter words share three letters and their codes share three digits. Can the code of one of the shared letters be found from these two words alone?",
          answer: "No. Each shared letter could be any of the three shared digits.",
        },
      ],
      pyqExampleId: "b49dedff-a455-47ff-88f1-18ad45b04e38",
      traps: [
        {
          title: "Pairing letters and digits by position",
          body:
            "The first digit of a code is not the first letter's digit. The digits are shuffled, so only the shared and the leftover digits can be trusted.",
        },
        {
          title: "Answering with a shared digit",
          body:
            "A digit that is in both codes belongs to a letter that is in both words. The letter that only one word has can never take it.",
        },
        {
          title: "Going on when the counts do not match",
          body:
            "Three shared letters must meet exactly three shared digits. If you ring two or four digits, a letter or digit was misread; read both words again before you pick an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurcdsy-first",
      name: "When the asked letter is in the first word",
      intuition:
        "Most of these questions ask for the letter that only the second word has, so the habit is to read the answer off the second code. When the asked letter is only in the first word, the answer is the leftover digit of the first code instead. Find the letter first, then go to its own code.",
      definition:
        "1. Before anything else, look for the asked letter in **both** words.\n" +
        "2. Only in the second word: its digit is the one the second code has and the first code lacks.\n" +
        "3. Only in the first word: its digit is the one the first code has and the second code lacks.\n" +
        "4. In both words: it is a shared letter, and its digit cannot be fixed from two words.\n" +
        "5. **Fast route:** the answer is the digit of that word's code that the other code does not contain. Compare digits only.",
      authoredExample: {
        prompt:
          "In a certain code language, 'WORD' is coded as '6153' and 'DROP' is coded as '5318'. What is the code for 'W'?",
        steps: [
          "W is in WORD only.",
          "WORD and DROP share O, R and D; 6153 and 5318 share 1, 3 and 5.",
          "The digit of 6153 that 5318 lacks is 6. So W = 6 (and P = 8).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "In a certain code language, 'HAND' is coded as '2497' and 'SAND' is coded as '9748'. What is the code for 'H'?",
        steps: ["H is in HAND only. The digit of 2497 that 9748 lacks is 2."],
        answer: "2",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, 'FORM' is coded as '3815' and 'FROG' is coded as '5136'. What is the code for 'M'?",
          answer: "8",
        },
        {
          prompt: "In a certain code language, 'CALM' is coded as '4072' and 'CLAP' is coded as '7249'. What is the code for 'M'?",
          answer: "0",
          method: "C, A and L share 2, 4 and 7; the digit of 4072 that 7249 lacks is 0.",
        },
        {
          prompt: "In a certain code language, 'SHOP' is coded as '1743' and 'HOPE' is coded as '4375'. What is the code for 'S'?",
          answer: "1",
        },
        {
          prompt:
            "Two coded words share three letters, and the asked letter appears only in the first word. Which code holds its digit?",
          answer: "The first word's code: it is the digit that the second code does not have.",
        },
      ],
      pyqExampleId: "23c90b8d-b266-4176-b1ba-443c45e7cd46",
      traps: [
        {
          title: "Reading the leftover from the second code out of habit",
          body:
            "The leftover digit of the second code belongs to the second word's own letter. When the asked letter is in the first word, take the leftover digit of the first code, and the other leftover can be printed as an option to catch you.",
        },
        {
          title: "Answering for a letter both words have",
          body:
            "If the asked letter is in both words it shares a digit with the other shared letters, and two words cannot say which. Check where the letter is before you match anything.",
        },
      ],
    },
  ],
};
