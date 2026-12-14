import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_LR_SERIES_NOTE: SubtopicNote = {
  subtopicName: "Series, Codes and Operators",
  title: "Series, Codes and Operators",
  oneLineDefinition:
    "Find the rule behind a series or an odd term, crack letter and word codes, read coded inequalities as plain signs, and follow an input-output machine step by step.",
  whyItMatters:
    "Thirty-four questions in the bank: thirteen are series and odd terms, thirteen are codes and swapped symbols, four are coded inequalities, and four are input-output machines.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscslrse-series",
      name: "Series, odd terms and analogies",
      intuition:
        "Every series (मालिका) repeats one rule. Test the simple rules first, in a fixed order, and stop at the first one that fits every step.",
      definition:
        "1. **Differences:** write the gaps between terms. Constant, growing by a step, or a series of their own.\n" +
        "2. **Ratios:** if the terms grow fast, divide each by the one before.\n" +
        "3. **Squares and cubes nearby:** compare each term with n², n³, n² ± 1, n³ ± 1.\n" +
        "4. **Two series interleaved:** read the odd places and the even places separately.\n" +
        "- **Wrong term:** find the rule from the terms that agree, then the one that breaks it.\n" +
        "- **Letters:** turn them into positions (A = 1 to Z = 26). In a series built from a given string of letters, count positions in that string, not in the alphabet.\n" +
        "- **Odd one out of names or posts:** find the shared category (all district headquarters, all revenue posts) and the one outside it.",
      authoredExample: {
        prompt: "Find the wrong term: 2, 5, 10, 17, 28, 37, 50.",
        steps: [
          "Compare with squares: 1 + 1, 4 + 1, 9 + 1, 16 + 1, 25 + 1, 36 + 1, 49 + 1.",
          "The rule is n² + 1, giving 2, 5, 10, 17, 26, 37, 50.",
          "28 should be 26.",
        ],
        answer: "28",
      },
      selfCheckExample: {
        prompt: "What comes next: 3, 6, 11, 18, 27, ?",
        steps: ["Differences: 3, 5, 7, 9, the odd numbers.", "Next difference 11: 27 + 11 = 38."],
        answer: "38",
      },
      practiceSet: [
        { prompt: "In 1, 4, 2, 8, 3, 12, 4, ?, what is next?", answer: "16", method: "Odd places 1, 2, 3, 4; even places 4, 8, 12, 16." },
        { prompt: "BDF : HJL :: NPR : ?", answer: "TVX", method: "Each letter moves 6 forward." },
      ],
      pyqExampleId: "eb0304ef-ca8a-4a46-affd-d071a22e432c",
      traps: [
        {
          title: "Stopping at the first rule that fits two steps",
          body: "Any two terms fit many rules. Check your rule on every term before using it to find the next one or the wrong one.",
        },
        {
          title: "Alphabet positions in a custom string",
          body: "When the question gives its own line of letters and symbols, count places along that line. Using A to Z positions gives a wrong group.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscslrse-code",
      name: "Letter codes, word codes and swapped symbols",
      intuition:
        "A code (सांकेतिक भाषा) hides a rule you can see by lining a word up with its code. Swapped symbols are a code for arithmetic: rewrite the expression in true signs, then work it out.",
      definition:
        "1. **Letter codes:** compare positions letter by letter. Look for a constant shift, opposite letters (adding to 27), or halves of the word reversed.\n" +
        "2. **Word codes:** a word in two sentences takes the code in both. Cancel matched pairs.\n" +
        "3. **Number codes in random order:** match words by repeated letters and shared letters; a letter shared by two words has one digit in both codes.\n" +
        "4. **Swapped symbols:** replace every symbol with its true sign first, then apply the order: brackets, × and ÷, then + and −.\n" +
        "- **Letter values:** a word's code may be the sum of letter positions, or that sum with a fixed change.",
      authoredExample: {
        prompt: "If '+' means '×', '×' means '−', '−' means '÷' and '÷' means '+', find 18 − 3 + 4 ÷ 6 × 2.",
        steps: [
          "Rewrite in true signs: 18 ÷ 3 × 4 + 6 − 2.",
          "18 ÷ 3 = 6, × 4 = 24.",
          "24 + 6 − 2 = 28.",
        ],
        answer: "28",
      },
      selfCheckExample: {
        prompt: "If CAT = 24 (3 + 1 + 20), what is DOG?",
        steps: ["D = 4, O = 15, G = 7.", "4 + 15 + 7 = 26."],
        answer: "26",
      },
      practiceSet: [
        { prompt: "If PAPER is written as QBQFS, how is BOOK written?", answer: "CPPL", method: "Each letter moves 1 forward." },
        { prompt: "If MANGO is written as NBOHP, how is APPLE written?", answer: "BQQMF", method: "Each letter moves 1 forward." },
      ],
      pyqExampleId: "282cf5b8-9c8b-4a5c-b0c6-ec188956fc94",
      traps: [
        {
          title: "Working out before substituting",
          body: "Change every symbol to its true sign first. Doing the sum with the printed signs, or swapping only some of them, gives an option that is always on the list.",
        },
        {
          title: "Order of operations after the swap",
          body: "Once the signs are true, × and ÷ still come before + and −. Working left to right only gives a wrong total.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscslrse-inequal",
      name: "Coded inequalities",
      intuition:
        "Each symbol is a disguised sign: >, <, ≥, ≤ or =. Translate every statement into true signs, chain them, and a conclusion holds only if the chain forces it.",
      definition:
        "1. Translate each code: 'not less than' is ≥, 'not greater than' is ≤, 'neither greater nor equal' is <, 'neither smaller nor equal' is >.\n" +
        "2. Write the statements as a chain through the shared letters, such as A ≥ B > C.\n" +
        "3. **A conclusion holds** only if the chain links its two letters with signs all pointing one way.\n" +
        "- If the chain has ≥ and > together, the result is >. If all are ≥, the result is ≥.\n" +
        "- Two letters linked through opposite signs (A > B < C) have no fixed relation.",
      authoredExample: {
        prompt: "P ≥ Q, Q > R and S ≤ R. Does P > S follow?",
        steps: [
          "Chain: P ≥ Q > R ≥ S.",
          "All signs point the same way and one is strict.",
          "So P > S follows.",
        ],
        answer: "Yes",
      },
      selfCheckExample: {
        prompt: "A < B, C < B. Does A < C follow?",
        steps: ["A and C are both below B.", "Their order with each other is not fixed."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "K ≤ L, L = M, M < N. What is the relation between K and N?", answer: "K < N", method: "K ≤ L = M < N." },
      ],
      pyqExampleId: "5c46383b-b4f2-4e80-8aed-f4b0b65c32af",
      traps: [
        {
          title: "Reading 'not less than' as 'greater than'",
          body: "'Not less than' allows equal: it is ≥, not >. A conclusion that needs a strict sign may then fail.",
        },
        {
          title: "Linking through opposite signs",
          body: "A > B and B < C say nothing about A and C. Only a chain whose signs all face one way gives a conclusion.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscslrse-machine",
      name: "Input-output machines",
      intuition:
        "The machine applies one fixed move at every step. Find that move by comparing step I with the input, check it on step II, then repeat it as many times as asked.",
      definition:
        "1. Compare the input with step I: which item moved, and where to.\n" +
        "2. Check the same move turns step I into step II. Common moves: the largest (or first alphabetically) goes to one end; two items swap; the line is rotated.\n" +
        "3. Apply the move to the given step, counting steps carefully.\n" +
        "- If the moves repeat in a cycle, find the cycle length and use the remainder: step 9 in a 4-step cycle is like step 1.\n" +
        "- To go back to the input from a later step, undo the move.",
      authoredExample: {
        prompt: "Input: 42 17 58 9 31. Step I: 9 42 17 58 31. Step II: 9 17 42 58 31. Step III: 9 17 31 42 58. What is the rule?",
        steps: [
          "Step I brings the smallest number, 9, to the front.",
          "Step II places the next smallest, 17, after it; step III the next, 31.",
          "So each step moves the next smallest number into place, an ascending sort.",
        ],
        answer: "Each step places the next smallest number",
      },
      selfCheckExample: {
        prompt: "A machine rotates a line one place to the left each step: A B C D E becomes B C D E A. What is step 7?",
        steps: ["Five steps bring the line back to the start.", "Step 7 is like step 2: C D E A B."],
        answer: "C D E A B",
      },
      practiceSet: [
        { prompt: "With the same rotating machine, which step first shows E at the front?", answer: "Step 4", method: "E moves forward one place each step from fifth place." },
      ],
      pyqExampleId: "c3bab9f8-91bf-41b6-a1b1-405b357b56bf",
      traps: [
        {
          title: "Counting from the wrong step",
          body: "If the question gives step II and asks for step VI, apply the move four times, not six.",
        },
        {
          title: "A rule that fits one step only",
          body: "A move that turns the input into step I may fail on step II. Always test it on a second step before trusting it.",
        },
      ],
    },
  ],
};
