import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_AL_CS_CODES_NOTE: SubtopicNote = {
  subtopicName: "Letter and Symbol Codes",
  title: "Letter and Symbol Codes",
  oneLineDefinition:
    "Cracking codes that turn letters, words and numbers into other letters, symbols, colours or bars, and using them to code something new.",
  whyItMatters:
    "This page has 16 questions, from 2015 to 2026, 9 of them MODERATE and 5 EASY. Every code is cracked the same way: line up what the examples share.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucacs-letter-codes",
      name: "Letter and word codes",
      intuition:
        "Codes are cracked by comparison. Two coded words that share a word in English must share a piece of code. Find the shared pieces, fix their meanings, and the rest falls out.",
      definition:
        "- **Alphabet positions:** A = 1 to Z = 26; reverse positions A = 26 to Z = 1. Steps of a fixed size (F, K, P, U, Z) are common.\n" +
        "- **Word codes:** compare two code words whose English meanings share a word; the shared part of the code is that word. Then check the order in which the parts appear.\n" +
        "- **Pattern codes:** vowels and consonants as 1 and 0, letters by the number of sides of a shape, letters spaced round a clock face.\n" +
        "- **Picture chains:** each answer starts with the last letter of the pictured word, or shares its first letter.\n" +
        "- **Anagrams:** rearrange all the letters; flow becomes wolf.\n" +
        "- **Scripts:** an unfamiliar script paired with names you know is decoded symbol by symbol, matching repeated letters.",
      table: {
        columns: ["Code type", "How to crack"],
        rows: [
          { cells: ["Letter shift", "Write positions, find the step"] },
          { cells: ["Word code", "Compare words that share a meaning"] },
          { cells: ["Vowel and consonant", "Mark each letter 1 or 0"] },
          { cells: ["Letters on a clock", "Find the step in hours per letter"] },
        ],
      },
      selfCheckExample: {
        prompt: "If CAT is coded DBU, how is DOG coded?",
        steps: ["C to D, A to B, T to U: each letter moves one forward.", "D to E, O to P, G to H."],
        answer: "EPH",
      },
      practiceSet: [
        { prompt: "Next letter: C, G, K, O, ?", answer: "S" },
        { prompt: "Code BANANA with vowels as 1 and consonants as 0.", answer: "010101" },
        { prompt: "Which animal is an anagram of god?", answer: "Dog" },
      ],
      pyqExampleId: "c5822c83-fec1-483a-946f-b66106902e44",
      traps: [
        {
          title: "A new word needs new code",
          body: "When coding a word not in the examples, the answer must use a code part that does not already mean something else.",
        },
        {
          title: "Count positions carefully",
          body: "Off-by-one errors are the usual slip in letter shifts. Write the alphabet with numbers if needed.",
        },
        {
          title: "Check every example",
          body: "A decoding that fits one example but not another is wrong. Test it on all of them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucacs-symbol-codes",
      name: "Symbol codes and number bases",
      intuition:
        "When numbers are written as colours, bars or squiggles, the code is usually a number system: each symbol a digit, each position worth a power of the base. Count how many symbols there are; that is often the base.",
      definition:
        "- **Place value:** in base b, the digits from the right are worth 1, b, b times b, and so on.\n" +
        "- **Base 2 (binary):** two symbols; 1011 = 8 + 2 + 1 = 11.\n" +
        "- **Find the base:** the number of different symbols, checked against the examples.\n" +
        "- **Find each digit:** a symbol used alone, or in the units place of small numbers, gives its value directly.\n" +
        "- **Shape codes:** each position of an emoji or bar may code one property (shape, colour, count); work out each property separately.\n" +
        "- **Repeating blocks:** a long string of letters or symbols often repeats one block; find its length.",
      table: {
        columns: ["Base", "Digits", "Place values (right to left)"],
        rows: [
          { cells: ["2", "0, 1", "1, 2, 4, 8, 16"] },
          { cells: ["4", "0 to 3", "1, 4, 16, 64"] },
          { cells: ["5", "0 to 4", "1, 5, 25, 125"] },
          { cells: ["10", "0 to 9", "1, 10, 100, 1000"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a code, a square means 0 and a dot means 1, written in base 2. What is dot, square, dot, square in our numbers?",
        steps: ["1010 in base 2.", "8 + 0 + 2 + 0."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "What is 101 in base 2?", answer: "5" },
        { prompt: "What is 21 in base 4?", answer: "9" },
        { prompt: "A code uses five different symbols as digits. Which base is likely?", answer: "Base 5" },
      ],
      pyqExampleId: "34192db3-54b8-4889-8fb3-a6a4a786d075",
      traps: [
        {
          title: "Base is not ten",
          body: "Reading the digits as an ordinary decimal number gives a wrong answer. Convert using place values.",
        },
        {
          title: "Leading zeros",
          body: "A symbol for zero at the front still takes a place; it does not change the value but shows the length of the code.",
        },
        {
          title: "One property per position",
          body: "In multi-part symbol codes, each part usually tracks one property. Mixing them up breaks the code.",
        },
      ],
    },
  ],
};
