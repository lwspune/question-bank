import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RCD_POSITIONS_NOTE: SubtopicNote = {
  subtopicName: "Letter Shifts and Position Sums",
  title: "Letter Shifts and Position Sums",
  oneLineDefinition:
    "Rules that count on a letter's place in the alphabet: vowels and consonants moved by different steps, or a whole word turned into one number by adding its letters' positions, counted from A or from Z.",
  whyItMatters:
    "Fifteen questions in the bank, and all seven of this chapter's MODERATE and HARD rows are here. Six move vowels and consonants by different steps and then ask about the new group of letters. Nine turn a word into one number, five on forward positions and four on reverse positions, and both HARD rows are reverse-position sums.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurcdpo-alphabet",
      name: "Alphabet positions, forward and reverse",
      intuition:
        "Every rule on this page is counted on letter positions, so they must come instantly. Five anchor letters do most of the work, and one subtraction turns a forward position into a reverse one.",
      definition:
        "- **Forward position:** A = 1, B = 2, and so on to Z = 26.\n" +
        "- **Anchors (EJOTY):** E 5, J 10, O 15, T 20, Y 25. Count one or two steps from the nearest anchor.\n" +
        "- **Reverse position:** Z = 1, Y = 2, and so on to A = 26. It is 27 minus the forward position.\n" +
        "- **Opposite letters:** a letter and its reverse partner have forward positions that add to 27 (A and Z, B and Y, M and N).\n" +
        "- **Vowels:** A, E, I, O, U. Every other letter, Y included, is a consonant.\n" +
        "- **Wrapping round:** one step after Z is A, and one step before A is Z.",
      formula: {
        label: "Forward and reverse positions",
        latex: "\\text{forward} + \\text{reverse} = 27",
      },
      authoredExample: {
        prompt: "Write the forward and reverse positions of each letter of the word 'PLUM'.",
        steps: [
          "P is one after O (15), so 16. L is two after J (10), so 12. U is one after T (20), so 21. M is two before O, so 13.",
          "Reverse positions are 27 minus these: 27 − 16 = 11, 27 − 12 = 15, 27 − 21 = 6, 27 − 13 = 14.",
        ],
        answer: "Forward 16, 12, 21, 13. Reverse 11, 15, 6, 14.",
      },
      selfCheckExample: {
        prompt: "What is the reverse position of the letter W, counting Z as 1?",
        steps: ["W is two before Y (25), so its forward position is 23.", "27 − 23 = 4."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "What is the forward position of the letter R in the English alphabet?", answer: "18", method: "Three after O (15)." },
        { prompt: "Which letter has the reverse position 9, counting Z as 1?", answer: "R", method: "27 − 9 = 18, the forward position of R." },
        { prompt: "Which letter's forward position adds to 27 with that of G?", answer: "T", method: "G is 7 and 27 − 7 = 20." },
        { prompt: "In alphabet coding questions, is the letter Y treated as a vowel or a consonant?", answer: "A consonant." },
      ],
      traps: [
        {
          title: "Counting one step too far from an anchor",
          body:
            "Two after J is L (12), not M. Count the steps on your fingers from the anchor itself, not from the letter after it.",
        },
        {
          title: "Taking 26 minus the position for the reverse",
          body: "The reverse position is 27 minus the forward position. With 26 every answer is one short, and that wrong value is often printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurcdpo-shifts",
      name: "Vowels and consonants shifted apart",
      intuition:
        "The stem gives two rules, one for vowels and one for consonants. Mark the vowels first, change every letter by its own rule, and write the whole new group before you answer, because the question is always about the new group: which letters repeat, or which letter sits in a given place.",
      definition:
        "1. Underline the vowels (A, E, I, O, U). Every other letter is a consonant.\n" +
        "2. 'The letter immediately following' means one step forward; 'the second letter immediately following' means two steps forward. 'Preceding' means backward.\n" +
        "3. Write the new letter under each old letter, keeping the order.\n" +
        "4. **Tally the new group.** A letter repeated in the old word repeats in the new group, and two different old letters can also land on the same new letter (a vowel moved forward meeting a consonant moved back).\n" +
        "5. 'Exactly twice' means two times, not three. A letter seen three times does not count.\n" +
        "6. 'Third from the right' is counted on the new group, starting from its last letter as first.\n" +
        "7. **Fast route:** list the old word's repeated letters first (each gives a repeat), then look only for collisions between a moved vowel and a moved consonant.",
      authoredExample: {
        prompt:
          "Each vowel in the word ESCAPES is changed to the letter immediately following it in the English alphabet, and each consonant to the letter immediately preceding it. How many letters appear exactly twice in the new group?",
        steps: [
          "Vowels E, A, E move forward one: E to F, A to B. Consonants S, C, P, S move back one: S to R, C to B, P to O.",
          "E S C A P E S becomes F R B B O F R.",
          "F appears twice (from the two E's), R twice (from the two S's), and B twice (C and A both land on B). O appears once.",
        ],
        answer: "Three",
      },
      selfCheckExample: {
        prompt:
          "Each vowel in the word PICKING is changed to the letter immediately following it in the English alphabet, and each consonant to the letter immediately preceding it. How many letters appear exactly twice in the new group?",
        steps: [
          "P to O, I to J, C to B, K to J, I to J, N to M, G to F: O J B J J M F.",
          "J appears three times, which is not exactly twice; every other letter appears once.",
        ],
        answer: "Zero",
      },
      practiceSet: [
        {
          prompt:
            "Each vowel in the word GRAPE is changed to the second letter following it in the English alphabet, and each consonant to the letter immediately following it. Write the new group of letters.",
          answer: "HSCQG",
        },
        {
          prompt:
            "Each vowel in the word MOUSE is changed to the letter immediately following it in the English alphabet, and each consonant to the letter immediately preceding it. Which letter is second from the right in the new group?",
          answer: "R",
          method: "The new group is L P V R F.",
        },
        {
          prompt: "In a code, each consonant is changed to the letter immediately following it in the English alphabet. What does Z become?",
          answer: "A",
          method: "One step after Z wraps round to A.",
        },
        { prompt: "Which letters of the word BYTE are vowels?", answer: "Only E. Y is a consonant." },
      ],
      pyqExampleId: "141a8d27-53ab-477d-9413-1e99744da349",
      traps: [
        {
          title: "Tallying the old word instead of the new group",
          body:
            "Two different old letters can become the same new letter, so a word with no repeats can still give a repeated letter. Count only after the new group is written out.",
        },
        {
          title: "Moving Y as a vowel",
          body: "Y is a consonant in these questions. Giving it the vowel rule changes one letter and often the count of repeats.",
        },
        {
          title: "Counting a triple as a pair",
          body: "A letter that appears three times in the new group does not 'appear exactly twice'. Leave it out of the count.",
        },
        {
          title: "Counting the place on the old word",
          body:
            "'Third from the right' refers to the new group. Since every letter changes, the letter in that place of the old word is never the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurcdpo-sums",
      name: "Add the positions, then find one step",
      intuition:
        "Here a whole word becomes one number. Add the forward positions of each example word and set the total beside its code. The gap between them is the rule: the same number added or taken away, or the total doubled. A rule only counts when it fits both examples.",
      definition:
        "1. Add the forward positions of the first example and compare the total with its code.\n" +
        "2. Name the step: a fixed number added or taken away (code minus total), or doubling (code divided by total).\n" +
        "3. Test that step on the second example. If it fails, try the other kind of step.\n" +
        "4. Apply the rule to the asked word.\n" +
        "5. **Fast route (the slope test):** divide the difference of the two codes by the difference of the two totals. 1 means a fixed number is added or taken away; 2 means the total is doubled (then check whether a fixed number is added as well).\n" +
        "6. **Limit:** the slope test needs two different totals. If the two totals are equal it says nothing, and if the result is negative, the code is built on reverse positions.",
      formula: {
        label: "Code from a letter sum",
        latex: "\\text{code} = m \\times \\text{sum} + k",
        symbols: [
          { symbol: "\\(m\\)", meaning: "the multiplier, found from the two examples (1 or 2 here)" },
          { symbol: "\\(k\\)", meaning: "the fixed number added (or taken away when negative)" },
        ],
      },
      authoredExample: {
        prompt: "In a certain code language, 'BOLD' is coded as '40' and 'HUSK' is coded as '66'. What is the code for 'FERN'?",
        steps: [
          "BOLD: 2 + 15 + 12 + 4 = 33, and the code is 40, so the step may be plus 7.",
          "HUSK: 8 + 21 + 19 + 11 = 59, and 59 + 7 = 66. The rule fits both: sum plus 7.",
          "FERN: 6 + 5 + 18 + 14 = 43, and 43 + 7 = 50.",
        ],
        answer: "50",
      },
      selfCheckExample: {
        prompt: "In a certain code language, 'JADE' is coded as '40' and 'MILK' is coded as '90'. What is the code for 'COPY'?",
        steps: [
          "JADE: 10 + 1 + 4 + 5 = 20, and 40 is twice 20. MILK: 13 + 9 + 12 + 11 = 45, and 90 is twice 45.",
          "COPY: 3 + 15 + 16 + 25 = 59, and twice 59 is 118.",
        ],
        answer: "118",
      },
      practiceSet: [
        {
          prompt: "In a certain code, each word is written as the sum of its letters' alphabet positions minus 5. What is the code for 'DOG'?",
          answer: "21",
          method: "4 + 15 + 7 = 26, and 26 − 5 = 21.",
        },
        {
          prompt: "In a certain code, each word is written as twice the sum of its letters' alphabet positions. What is the code for 'SUN'?",
          answer: "108",
          method: "19 + 21 + 14 = 54, and twice 54 is 108.",
        },
        {
          prompt:
            "Two words have letter sums 30 and 42, and their codes are 27 and 39. What rule turns a letter sum into its code?",
          answer: "The sum minus 3.",
          method: "Slope (39 − 27) ÷ (42 − 30) = 1, and 27 − 30 = −3.",
        },
        {
          prompt:
            "Two words have letter sums 25 and 40, and their codes are 50 and 80. What rule turns a letter sum into its code?",
          answer: "The sum doubled.",
          method: "Slope 30 ÷ 15 = 2, and 2 × 25 = 50 with nothing added.",
        },
      ],
      pyqExampleId: "46f86129-1073-4199-a3c8-f8aaa34a8369",
      traps: [
        {
          title: "Trusting a rule tested on one word",
          body:
            "A word with letter sum 7 and code 14 fits both 'plus 7' and 'doubled'. Only the second example can tell them apart, so test every rule on both.",
        },
        {
          title: "A slip in one letter's position",
          body:
            "One letter off by one moves the total, and the wrong total is often an option. Count each letter from its EJOTY anchor and add the four numbers twice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurcdpo-reverse",
      name: "When the code falls as the sum rises: reverse positions",
      intuition:
        "If the example with the bigger forward sum has the smaller code, the code is built on reverse positions (Z = 1 to A = 26). You need not convert each letter: for a word of n letters, the reverse sum is 27n minus the forward sum, so one subtraction gives it.",
      definition:
        "1. Add the forward positions of both examples. If the bigger sum has the smaller code, switch to reverse positions.\n" +
        "2. Reverse sum = 27 times the number of letters, minus the forward sum: 108 minus it for a four-letter word, 135 minus it for a five-letter word.\n" +
        "3. Find the step on the reverse sums as before: a fixed number added or taken away, or doubling.\n" +
        "4. The slope test on forward sums gives −1 for a reverse sum with a fixed number added or taken away, and −2 for a doubled reverse sum.\n" +
        "5. **Fast route:** fold the step into one number. For a four-letter word, 'reverse sum plus 4' is 112 minus the forward sum, so each word needs only one subtraction.\n" +
        "6. One example's forward sum can equal its code by chance. Always test the second example before you settle on forward positions.",
      formula: {
        label: "Reverse sum from the forward sum",
        latex: "\\text{reverse sum} = 27n - \\text{forward sum}",
        symbols: [{ symbol: "\\(n\\)", meaning: "the number of letters in the word" }],
      },
      authoredExample: {
        prompt: "In a certain code language, 'CUBE' is coded as '79' and 'TOWN' is coded as '38'. What is the code for 'GRIP'?",
        steps: [
          "Forward sums: CUBE 3 + 21 + 2 + 5 = 31, TOWN 20 + 15 + 23 + 14 = 72. The bigger sum has the smaller code, so use reverse positions.",
          "Reverse sums: 108 − 31 = 77 and 108 − 72 = 36. The codes 79 and 38 are each 2 more.",
          "GRIP: 7 + 18 + 9 + 16 = 50, reverse sum 108 − 50 = 58, and 58 + 2 = 60.",
        ],
        answer: "60",
      },
      selfCheckExample: {
        prompt: "In a certain code language, 'HALF' is coded as '162' and 'RUST' is coded as '60'. What is the code for 'MINK'?",
        steps: [
          "HALF: forward 8 + 1 + 12 + 6 = 27, reverse 108 − 27 = 81, doubled 162. RUST: forward 78, reverse 30, doubled 60.",
          "MINK: forward 13 + 9 + 14 + 11 = 47, reverse 61, doubled 122.",
        ],
        answer: "122",
      },
      practiceSet: [
        {
          prompt: "What is the reverse sum of the word 'DEAL', counting Z as 1 and A as 26?",
          answer: "86",
          method: "Forward sum 4 + 5 + 1 + 12 = 22, and 108 − 22 = 86.",
        },
        {
          prompt: "What is the reverse sum of the five-letter word 'TABLE', counting Z as 1 and A as 26?",
          answer: "95",
          method: "Forward sum 40, and 135 − 40 = 95.",
        },
        {
          prompt:
            "Two four-letter words have forward sums 40 and 50, and their codes are 70 and 60. Is the code built on forward or reverse positions?",
          answer: "Reverse positions: the bigger forward sum has the smaller code.",
        },
        {
          prompt:
            "In a certain code, a four-letter word is written as its reverse sum minus 8. A four-letter word has forward sum 45. What is its code?",
          answer: "55",
          method: "108 − 45 = 63, and 63 − 8 = 55.",
        },
      ],
      pyqExampleId: "59d2381e-3866-4542-a698-d4e4ea00c9f5",
      traps: [
        {
          title: "Stopping at a chance match",
          body:
            "When the first example's forward sum equals its code, the forward sum looks like the rule. The second example decides, and a printed option is the answer that rule would give.",
        },
        {
          title: "Using 108 for a word that is not four letters long",
          body: "The total to subtract from is 27 times the number of letters: 108 for four letters, 135 for five. Count the letters first.",
        },
      ],
    },
  ],
};
