import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RAL_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Alphabetical Order and Letter Positions",
  title: "Alphabetical Order and Letter Positions",
  oneLineDefinition:
    "Letters get their numbers in the alphabet, a word's letters are put in alphabetical order, and whole words are put in dictionary order.",
  whyItMatters:
    "Ten questions in the bank: six from the 2024 shifts and four from the 2025 shifts, six EASY and four MODERATE. All of them rest on one skill, knowing where a letter stands in the alphabet without reciting it, so the time you spend learning the letter numbers pays back on every question here.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslralor-gaps",
      name: "Letter numbers, gaps and letter pairs in a word",
      intuition:
        "Give every letter its number and most alphabet questions turn into small subtractions. A strong student never recites A, B, C to find a letter. They jump to the nearest anchor and count one or two steps.",
      definition:
        "- **Letter numbers:** A is 1 and Z is 26. The anchors E 5, J 10, O 15, T 20 and Y 25 spell EJOTY. From an anchor, any letter is at most two steps away: R is two before T, so R is 18.\n" +
        "- **Place from the end:** a letter's place counted from Z is 27 minus its number. H is 8th from the start and 19th from the end.\n" +
        "- **Opposite letters:** two letters whose numbers add up to 27 (A and Z, H and S, M and N).\n" +
        "- **Letters between two letters:** the bigger number minus the smaller, minus 1.\n" +
        "- **Letter pairs in a word:** two letters of a word make a pair when there are as many letters between them in the word as there are between them in the alphabet. 'Forward and backward' means the alphabet may run either way, so only the size of the gap matters.\n" +
        "1. Write the word with each letter's number under it.\n" +
        "2. For every two letters, find how many places apart they are in the word and how far apart their numbers are.\n" +
        "3. Count the pairs where the two gaps are equal.\n" +
        "- **Fast route:** in a word of n letters, no two letters are more than n minus 1 places apart, so skip any two letters whose numbers differ by more than that. In a 6-letter word, only gaps of 1 to 5 can pair. Two copies of the same letter never pair. This only cuts the checking; it never changes the count.",
      formula: {
        label: "Letter numbers and gaps",
        latex:
          "\\text{place from Z} = 27 - n \\qquad \\text{letters between} = |n_1 - n_2| - 1 \\qquad \\text{pair: } |n_1 - n_2| = \\text{places apart in the word}",
      },
      authoredExample: {
        prompt:
          "How many letter pairs are there in the word BRIDGE that have as many letters between them in the word as in the English alphabet, counting both the forward and the backward direction?",
        steps: [
          "Numbers: B 2, R 18, I 9, D 4, G 7, E 5. The word has 6 letters, so only number gaps of 1 to 5 can pair.",
          "Check the letters with small gaps: B and D are 3 places apart but 2 apart in number; B and E are 5 places apart but 3 apart; D and E are 2 places apart but 1 apart.",
          "I and G are 2 places apart in the word (D sits between) and 2 apart in number (H sits between): a pair. No other two letters match.",
        ],
        answer: "One",
      },
      selfCheckExample: {
        prompt: "Which letter is 8th from the end of the English alphabet, and how many letters lie between it and D?",
        steps: [
          "8th from the end: 27 minus 8 = 19, which is S.",
          "D is 4. Letters between: 19 minus 4 minus 1 = 14.",
        ],
        answer: "S, with 14 letters between S and D",
      },
      practiceSet: [
        { prompt: "What is the alphabet number of the letter W?", answer: "23", method: "Y is 25, and W is two before it." },
        { prompt: "Which letter is the opposite of K in the English alphabet, if opposite letters have numbers that add up to 27?", answer: "P", method: "K is 11, and 27 minus 11 = 16, which is P." },
        { prompt: "How many letters of the English alphabet lie between F and Q?", answer: "10", method: "F is 6 and Q is 17: 17 minus 6 minus 1 = 10." },
        {
          prompt: "In the word TEACH, do E and C make a letter pair with as many letters between them in the word as in the alphabet?",
          answer: "Yes",
          method: "A sits between them in the word and D sits between them in the alphabet: one letter each way.",
        },
      ],
      pyqExampleId: "086b6919-d4ad-4845-9a7d-0dcdf30ca5cd",
      traps: [
        {
          title: "Taking the difference as the count between",
          body:
            "H is 8 and P is 16, a difference of 8, but only seven letters (I to O) lie between them. Subtract 1 from the difference whenever a question asks for the letters between.",
        },
        {
          title: "Checking only neighbouring letters for pairs",
          body:
            "A letter pair can sit far apart in the word, with three or four letters between. Compare each letter with every letter to its right, up to the end of the word.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslralor-unchanged",
      name: "Sorting a word and counting the letters that stay",
      intuition:
        "Write the sorted letters under the word and read down. A letter whose column shows the same letter top and bottom has kept its place. Two careful rows answer the question; doing it in your head is where marks are lost.",
      definition:
        "1. Write the word in capitals, spaced out.\n" +
        "2. Directly under it, write the same letters in alphabetical order. A letter that appears twice is written twice.\n" +
        "3. Read column by column and count the columns where the two letters are the same.\n" +
        "4. If the question asks how many letters change place, take the count that stays away from the number of letters in the word.\n" +
        "- **Fast route:** a letter that appears once stays in place only when exactly the right number of the word's letters come before it in the alphabet: the 4th letter stays only if three of the word's letters are earlier. So the first letter stays only if it is the word's earliest letter, and the last only if it is the latest. Check the two ends first. For a letter that appears twice, write the full row: the shortcut breaks there.",
      authoredExample: {
        prompt: "How many letters keep their place when the letters of the word PLANET are arranged in alphabetical order?",
        steps: [
          "PLANET in alphabetical order is A E L N P T.",
          "Columns: P/A, L/E, A/L, N/N, E/P, T/T.",
          "N (4th) and T (6th) match.",
        ],
        answer: "Two",
      },
      selfCheckExample: {
        prompt: "How many letters change their place when the letters of the word MOBILE are arranged in English alphabetical order?",
        steps: [
          "MOBILE in alphabetical order is B E I L M O.",
          "Columns: M/B, O/E, B/I, I/L, L/M, E/O. No column matches.",
          "All six letters change place.",
        ],
        answer: "Six",
      },
      practiceSet: [
        { prompt: "How many letters keep their place when the letters of the word GHOST are arranged in alphabetical order?", answer: "All five", method: "G, H, O, S, T are already in alphabetical order." },
        { prompt: "How many letters keep their place when the letters of the word WINTER are arranged in alphabetical order?", answer: "Two (I and N)", method: "Sorted: E I N R T W." },
        { prompt: "How many letters keep their place when the letters of the word BALLOT are arranged in alphabetical order?", answer: "Four (L, L, O and T)", method: "Sorted, with both Ls: A B L L O T." },
        {
          prompt: "The first letter of a word comes earliest in the alphabet of all its letters. Does it keep its place when the letters are arranged in alphabetical order?",
          answer: "Yes. The sorted row also starts with the earliest letter.",
        },
      ],
      pyqExampleId: "dc831047-0e26-4443-81c3-0742b1c77ae4",
      traps: [
        {
          title: "Writing a repeated letter once",
          body:
            "COFFEE sorts to C E E F F O, six letters. Writing one E or one F gives a shorter row, every later letter slides one column left, and the count of letters that stay comes out wrong.",
        },
        {
          title: "Comparing a letter with its alphabet number",
          body:
            "A letter keeps its place when it sits in the same column of the sorted word, not when its place in the word equals its number in the alphabet. In PLANET, T stays 6th even though T is the 20th letter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslralor-places",
      name: "Reading places in a sorted or reverse-sorted row",
      intuition:
        "Some questions sort the word and then point at a letter by its place: 2nd from the left, 13th from the right, 6th to the right of some letter. Number the sorted row once and every such pointer is a small addition or subtraction.",
      definition:
        "1. Sort the letters in the order the question names (alphabetical, or reverse alphabetical from Z to A). Keep every repeat.\n" +
        "2. Number the row from the left. In a row of n letters, the kth from the right is the (n minus k + 1)th from the left.\n" +
        "3. 'm to the right of' the pth letter from the left is the (p + m)th from the left; 'm to the left of' it is the (p minus m)th.\n" +
        "4. If the question then asks for letters between two picks in the alphabet, use the gap rule: difference minus 1.\n" +
        "- **Fast route:** a reverse alphabetical row is the alphabetical row read backwards, so the kth from the right in reverse order is the kth from the left in alphabetical order. You can sort forwards, which is easier, and read from the other end. This always holds, repeats included.",
      formula: {
        label: "Places in a row of n letters",
        latex: "k\\text{th from the right} = (n - k + 1)\\text{th from the left}",
      },
      authoredExample: {
        prompt:
          "The letters of the word TRIANGLE are arranged in reverse alphabetical order. Which letter is 3rd to the left of the 2nd letter from the right end?",
        steps: [
          "TRIANGLE has 8 letters. Alphabetical order: A E G I L N R T. Reverse: T R N L I G E A.",
          "2nd from the right of 8 is the 7th from the left: E.",
          "3rd to the left of the 7th is the 4th from the left: L.",
        ],
        answer: "L",
      },
      selfCheckExample: {
        prompt:
          "The letters of the word CASTLE are arranged in alphabetical order. How many letters of the English alphabet lie between the 2nd letter from the left and the 2nd letter from the right?",
        steps: [
          "Sorted: A C E L S T.",
          "2nd from the left is C (3). 2nd from the right is S (19).",
          "19 minus 3 minus 1 = 15.",
        ],
        answer: "15",
      },
      practiceSet: [
        { prompt: "In a row of 9 letters, which place from the left is the 4th letter from the right?", answer: "The 6th", method: "9 minus 4 + 1 = 6." },
        { prompt: "The letters of the word FRUIT are arranged in reverse alphabetical order. Which letter is in the middle?", answer: "R", method: "Reverse order: U T R I F." },
        { prompt: "The letters of the word DREAM are arranged in alphabetical order. Which letter is 2nd to the right of the 1st letter from the left?", answer: "E", method: "Sorted: A D E M R. The 1st is A, and two places to its right is the 3rd, E." },
        {
          prompt: "Is the 3rd letter from the right of a word sorted in reverse alphabetical order the same as the 3rd letter from the left of the same word sorted in alphabetical order?",
          answer: "Yes. The reverse row is the same row read from the other end.",
        },
      ],
      pyqExampleId: "bd4a2220-5bd1-4ae8-81ce-c1cefc504012",
      traps: [
        {
          title: "Using n minus k for the place from the left",
          body:
            "In a row of 10 letters, the 3rd from the right is the 8th from the left, not the 7th. Check with the last letter: 1st from the right must come out as the 10th from the left, so the rule needs the plus 1.",
        },
        {
          title: "Sorting forwards when the question says reverse",
          body:
            "Reverse alphabetical order starts with the latest letter of the word. Underline the word 'reverse' in the stem before you sort, or read your forward row from its right end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslralor-dictionary",
      name: "Arranging words in dictionary order",
      intuition:
        "A dictionary compares words one letter at a time from the left, and the first letter that differs decides the order. When the words share a long beginning, the deciding letter sits deep inside them, which is the only place this gets hard.",
      definition:
        "1. Compare the first letters. The word with the earlier letter comes first.\n" +
        "2. If the first letters match, compare the second, then the third, until two letters differ. That letter alone decides; the letters after it do not matter.\n" +
        "3. A word that is the whole beginning of a longer word comes before it: CART before CARTON.\n" +
        "4. Group the words by their shared beginning first, then order each group.\n" +
        "- **Fast route:** find only the first word and the last word, then cross out the options that do not start and end with them. Usually one option is left. If two are left, order just the middle words they disagree on.",
      authoredExample: {
        prompt: "Arrange the words in dictionary order: 1. Planet 2. Plain 3. Plane 4. Planter 5. Plaid",
        steps: [
          "All start with Pla. The 4th letter splits them: Plai (Plaid, Plain) before Plan (Planet, Plane, Planter).",
          "Plaid before Plain, because d comes before n.",
          "Plane is the beginning of Planet, so it comes first; Planet before Planter, because e comes before t at the 5th letter.",
        ],
        answer: "5, 2, 3, 1, 4",
      },
      selfCheckExample: {
        prompt: "Which word comes third in dictionary order: Marble, March, Marbles, Margin, Marathon?",
        steps: [
          "All start with Mar. The 4th letter: a (Marathon), b (Marble, Marbles), c (March), g (Margin).",
          "Marble is the beginning of Marbles, so it comes first.",
          "Order: Marathon, Marble, Marbles, March, Margin.",
        ],
        answer: "Marbles",
      },
      practiceSet: [
        { prompt: "Which comes first in a dictionary: CART or CARTON?", answer: "CART", method: "CART is the beginning of CARTON." },
        { prompt: "Which comes first in a dictionary: Stamp or Stalk?", answer: "Stalk", method: "The 4th letters are m and l, and l is earlier." },
        { prompt: "Arrange in dictionary order: Rope, Robe, Rose, Road.", answer: "Road, Robe, Rope, Rose", method: "The 3rd letters a, b, p, s decide." },
        { prompt: "Which comes last in dictionary order: Window, Winter, Wind, Wing?", answer: "Winter", method: "The 4th letters are d, d, g and t; t is the latest." },
      ],
      pyqExampleId: "e65289a4-3b3f-4bf2-87e5-197a1b715ad9",
      traps: [
        {
          title: "Letting the length of a word decide",
          body:
            "BAKERY comes before BALL even though it is longer, because k comes before l at the 3rd letter. Length matters only when one word is the whole beginning of the other.",
        },
        {
          title: "Looking past the first letter that differs",
          body:
            "Once two words differ at some letter, everything after it is ignored. TRAIN comes before TRAM because i comes before m at the 4th letter, even though TRAIN is the longer word.",
        },
      ],
    },
  ],
};
