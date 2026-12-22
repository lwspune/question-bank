import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RAL_SHIFTS_NOTE: SubtopicNote = {
  subtopicName: "Letter Shifts",
  title: "Letter Shifts",
  oneLineDefinition:
    "Each letter of a word is moved forward or back in the alphabet by a stated rule, often one rule for vowels and another for consonants, and you read a place, count repeated letters, or sort the new group.",
  whyItMatters:
    "Seventeen questions in the bank, 14 EASY and 3 MODERATE. Five ask for one place of the new group, nine ask which letters appear exactly twice (all three MODERATE ones are here), and three shift every letter and then sort. The repeat questions have a shortcut that finds the doubled letters without writing the whole group.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruralsh-rule",
      name: "Applying a vowel and consonant rule letter by letter",
      intuition:
        "The rule is a small instruction for each letter. Sort the letters into vowels and consonants first, then each one is a single step along the alphabet.",
      definition:
        "1. Mark the vowels: A, E, I, O, U. In these questions **Y is a consonant**.\n" +
        "2. Read the steps. \"The letter immediately following\" is one step forward (+1). \"The second letter following\" is two steps forward (+2). \"Immediately preceding\" is one step back (\\(-1\\)).\n" +
        "3. Write the new letter under each old letter, in the same place.\n" +
        "4. Read the place the question asks for.\n" +
        "- **Speed move:** when the question asks for one place only, change only that letter. For the 4th from the left, find the 4th letter of the word and apply its rule. This is safe because a shift never moves a letter to another place. It does not help when the question asks about repeats or sorting.",
      authoredExample: {
        prompt:
          "Each vowel in the word PLANET is changed to the letter immediately following it and each consonant to the letter immediately preceding it. Which letter is third from the right in the new group?",
        steps: [
          "P to O, L to K, A to B, N to M, E to F, T to S: the new group is O K B M F S.",
          "From the right: S, F, M. The third from the right is M.",
          "Fast route: third from the right of 6 letters is the 4th from the left, N, a consonant. One step back gives M.",
        ],
        answer: "M",
      },
      selfCheckExample: {
        prompt:
          "Each vowel in the word GOLDEN is changed to the letter immediately following it and each consonant to the letter immediately preceding it. Which letter is second from the left in the new group?",
        steps: ["The second letter of GOLDEN is O, a vowel.", "One step forward: O becomes P."],
        answer: "P",
      },
      practiceSet: [
        {
          prompt: "Each vowel in the word BRISK is moved one letter forward and each consonant one letter back. What is the new group?",
          answer: "A Q J R J",
        },
        {
          prompt:
            "Each vowel in the word MAGNET is changed to the next letter and each consonant to the letter before it. What is the first letter from the left of the new group?",
          answer: "L",
        },
        {
          prompt: "Each vowel in the word TIGER is moved two letters forward and each consonant one letter back. What is the new group?",
          answer: "S K F G Q",
        },
        { prompt: "In these vowel and consonant rules, is the letter Y moved by the vowel rule or the consonant rule?", answer: "The consonant rule" },
      ],
      pyqExampleId: "0198f856-6ccd-406d-a70c-41f988f6b8d1",
      traps: [
        {
          title: "Swapping the two rules",
          body:
            "Read which group moves forward before you start. Moving the consonants forward and the vowels back gives a group made of the right letters for the wrong rule, and its letters often appear among the options.",
        },
        {
          title: "Taking the second letter following as one step",
          body:
            "The second letter following E is G, two steps on. The letter immediately following E is F. The two phrases look alike, so circle the step size in the stem.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruralsh-repeats",
      name: "Counting the letters that appear twice",
      intuition:
        "Two old letters can only end up as the same new letter in two ways: they were the same letter to begin with, or a vowel moved forward and a consonant moved back until they met.",
      definition:
        "1. Note every letter that occurs twice in the word: both copies change the same way, so they stay a pair.\n" +
        "2. Look for **meeting pairs**: a vowel moved forward by a steps and a consonant moved back by b steps land on the same letter when the consonant's rank is the vowel's rank plus \\(a + b\\).\n" +
        "3. For +1 and \\(-1\\) (a + b = 2) the meeting pairs are A and C, E and G, I and K, O and Q, U and W.\n" +
        "4. For steps adding to 3 (such as +1 and \\(-2\\)) they are A and D, E and H, I and L, O and R, U and X.\n" +
        "5. Count the new letters made exactly twice. A letter made three times does not count as twice.\n" +
        "- When in doubt, write the full new group and tally it: the shortcut finds the pairs, the tally confirms them.",
      formula: {
        label: "When a vowel and a consonant meet",
        latex: "\\text{rank of consonant} = \\text{rank of vowel} + a + b",
        symbols: [
          { symbol: "a", meaning: "the number of steps each vowel moves forward" },
          { symbol: "b", meaning: "the number of steps each consonant moves back" },
        ],
      },
      authoredExample: {
        prompt:
          "Each vowel in the word DECIMAL is changed to the letter immediately following it and each consonant to the letter immediately preceding it. How many letters appear exactly twice in the new group?",
        steps: [
          "No letter repeats in DECIMAL.",
          "The steps are +1 and \\(-1\\), so look for A with C, E with G, I with K. DECIMAL has A and C: both become B.",
          "Check by writing it out: D E C I M A L becomes C F B J L B K. Only B appears twice.",
        ],
        answer: "One",
      },
      selfCheckExample: {
        prompt:
          "Each vowel in the word GENTLEMAN is changed to the letter immediately following it and each consonant to the letter immediately preceding it. How many letters appear exactly twice in the new group?",
        steps: [
          "The two Es and the G (a meeting pair with E) all become F, so F appears three times, which is not exactly twice.",
          "The two Ns both become M, so M appears twice.",
          "The new group is F F M S K F L B M. Only M appears exactly twice.",
        ],
        answer: "One",
      },
      practiceSet: [
        {
          prompt: "When each vowel moves one letter forward and each consonant one letter back, which two letters both become F?",
          answer: "E and G",
        },
        {
          prompt:
            "Each vowel in the word CANDLE is moved one letter forward and each consonant one letter back. Which letter appears twice in the new group?",
          answer: "B (from C and from A)",
        },
        {
          prompt:
            "Each vowel in the word SOLID is moved one letter forward and each consonant one letter back. How many letters appear exactly twice in the new group?",
          answer: "Zero (the group is R P K J C)",
        },
        {
          prompt: "When each vowel moves one letter forward and each consonant two letters back, which consonant becomes the same letter as I does?",
          answer: "L (both become J)",
        },
      ],
      pyqExampleId: "1b28493e-6872-44a7-ba74-f27341bb6052",
      traps: [
        {
          title: "Counting a triple as a double",
          body:
            "If two copies of E and one G all become F, then F appears three times. A question about letters that appear exactly twice must leave F out.",
        },
        {
          title: "Forgetting letters that repeat in the word",
          body:
            "Two Ss in the word give two identical new letters whatever the rule is. Scan the word for repeated letters first, then look for meeting pairs.",
        },
        {
          title: "Counting the copies instead of the letters",
          body:
            "If B and M each appear twice, the answer to how many letters appear twice is two, not four. Count the different letters, not the copies.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruralsh-sort",
      name: "Shift every letter, then sort",
      intuition:
        "Moving every letter by the same amount is like moving a whole queue one step: everyone keeps their order. So you can sort first and shift afterwards.",
      definition:
        "1. Apply the shift to every letter.\n" +
        "2. Sort the new letters from A to Z.\n" +
        "3. Read the place the question asks for.\n" +
        "- **Speed move:** when every letter moves the same number of steps the same way, sorting before or after the shift gives the same order. Sort the original word, pick the place, then shift only that one letter.\n" +
        "- This is safe only for one rule for all letters. When vowels and consonants move in different directions, the order can change, so shift first and then sort.",
      authoredExample: {
        prompt:
          "Each letter in the word FLIGHT is changed to the letter immediately following it, and the new letters are arranged in alphabetical order. Which letter is second from the left?",
        steps: [
          "Every letter moves +1, so sort first: F G H I L T.",
          "Second from the left is G. One step forward gives H.",
          "Check the long way: F L I G H T becomes G M J H I U, which sorts to G H I J M U. The second letter is H.",
        ],
        answer: "H",
      },
      selfCheckExample: {
        prompt:
          "Each letter in the word BOUNTY is changed to the letter immediately preceding it, and the new letters are arranged in alphabetical order. Which letter is third from the right?",
        steps: [
          "Sort first: B N O T U Y. Third from the right: Y, U, T, so T.",
          "One step back: T becomes S.",
        ],
        answer: "S",
      },
      practiceSet: [
        { prompt: "Every letter of ROAD moves one letter forward. What is the new group?", answer: "S P B E" },
        { prompt: "Every letter of WHIP moves one letter back and the new letters are arranged alphabetically. What is the new group?", answer: "G H O V" },
        {
          prompt: "Every letter of MASK moves one letter forward and the new letters are arranged alphabetically. Which letter is first from the left?",
          answer: "B",
        },
        {
          prompt: "When vowels move forward and consonants move back, may you sort the original word before shifting?",
          answer: "No: the two groups move different ways, so the order can change",
        },
      ],
      pyqExampleId: "c1566bd2-1641-4765-9c1a-321269155f03",
      traps: [
        {
          title: "Sorting first under a mixed rule",
          body:
            "The sort-first route needs one rule for every letter. Under a vowel forward, consonant back rule, shift each letter first and then sort the new group.",
        },
        {
          title: "Reading the place before sorting",
          body:
            "The question asks about the group after it is arranged. Reading the fifth letter of the shifted but unsorted group gives a wrong letter that is usually among the options.",
        },
      ],
    },
  ],
};
