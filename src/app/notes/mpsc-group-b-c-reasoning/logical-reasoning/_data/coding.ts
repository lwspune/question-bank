import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LR_CODING_NOTE: SubtopicNote = {
  subtopicName: "Coding, Decoding and Symbol Operations",
  title: "Coding, Decoding and Symbol Operations",
  oneLineDefinition:
    "Crack a code language by comparing a word with its code letter by letter, turn letters into numbers, pick out shared words, and work sums whose signs have been swapped.",
  whyItMatters:
    "Thirty questions in the bank: 11 letter-to-letter codes, nine codes that turn letters into numbers, seven sums with swapped signs, and three word codes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscglrco-shift",
      name: "Letter codes: shifts, opposites and rearranging",
      intuition:
        "In a code language (सांकेतिक भाषा), write the word and its code one above the other and compare each pair of letters. Every code is a shift, an opposite letter or a rearrangement.",
      definition:
        "1. Write the word's letter places (A = 1 to Z = 26) and the code's places under them.\n" +
        "2. **Shift:** the gaps are equal (+1, +1) or follow a pattern (+1, +2, +3).\n" +
        "3. **Opposite letters:** each pair adds to 27 (G and T, O and L).\n" +
        "4. **Rearranging:** the code uses the word's own letters in a new order. Number the word's letters 1, 2, 3 and read the order of those numbers in the code.\n" +
        "5. Apply the same steps to the new word.",
      authoredExample: {
        prompt: "In a code language, CAT is written as DBU. How is DOG written in that code?",
        steps: ["C to D, A to B and T to U: each letter moves one place forward.", "D, O, G move forward to E, P, H."],
        answer: "EPH",
      },
      selfCheckExample: {
        prompt: "In a code language, GOLD is written as TLOW. How is SILK written in that code?",
        steps: [
          "G (7) and T (20) add to 27, as do O and L, L and O, D and W: each letter becomes its opposite.",
          "S (19) becomes H (8), I becomes R, L becomes O, K becomes P.",
        ],
        answer: "HROP",
      },
      practiceSet: [
        { prompt: "In a code language, PLANT is written as TNALP. How is FRESH written in that code?", answer: "HSERF", method: "The code is the word written backwards." },
        { prompt: "In a code language, MILK is written as LHKJ. How is RICE written in that code?", answer: "QHBD", method: "Each letter moves one place back." },
      ],
      pyqExampleId: "f826e162-ca36-48a8-9cf7-17be534b6489",
      traps: [
        {
          title: "Shifting the wrong way",
          body: "If the question gives the code and asks for the word, undo the rule: a +2 shift becomes a −2 shift.",
        },
        {
          title: "Looking for a shift in a rearrangement",
          body: "When the code holds exactly the word's own letters, no letter has moved in the alphabet. Number the positions instead of counting shifts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrco-number",
      name: "Letters as numbers",
      intuition: "Most number codes use the letters' places in the alphabet, written side by side, added up, or counted from the end.",
      definition:
        "- Try, in order: the places written in a row (CAB = 3-1-2), the places added (CAB = 6), the places from the end (A = 26, Z = 1), and the number of letters times a fixed number.\n" +
        "- Check your rule on every example the question gives before using it.",
      authoredExample: {
        prompt: "If CAB = 6, what is DEAF in the same code?",
        steps: ["C = 3, A = 1, B = 2, and 3 + 1 + 2 = 6: the places are added.", "D + E + A + F = 4 + 5 + 1 + 6."],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "If each letter is written as its place counted from the end of the alphabet (Z = 1), what is the code for BAD?",
        steps: ["The place from the end is 27 minus the place from the start.", "B = 25, A = 26, D = 23."],
        answer: "25-26-23",
      },
      practiceSet: [
        { prompt: "If PEN = 35 in a code that adds the letters' places, what is INK?", answer: "34", method: "I + N + K = 9 + 14 + 11." },
      ],
      pyqExampleId: "c99724c1-1ab6-4a03-a122-ece3e1168a82",
      traps: [
        {
          title: "Testing only the forward places",
          body: "If the forward places give no option, try the places from the end (27 minus n) before giving up.",
        },
        {
          title: "Adding when the code writes the places side by side",
          body: "A long code such as 312611125 is the places written in a row (C = 3, O = 15 ...), not their sum.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrco-words",
      name: "Word codes: find the shared word",
      intuition: "If two coded sentences share one word, they share its code. Match the common word to the common code.",
      definition:
        "1. Pick two sentences that share exactly one word.\n" +
        "2. The code they share is that word's code.\n" +
        "3. Strike out the words you have found and repeat until the asked word is alone.\n" +
        "- The order of the codes need not follow the order of the words.",
      authoredExample: {
        prompt: "In a code, 'ta ro ki' means 'eat fresh food', 'ki mu sa' means 'food is good' and 'ro pa' means 'fresh fruit'. What is the code for 'eat'?",
        steps: [
          "The first two sentences share 'food' and the code 'ki'.",
          "The first and third share 'fresh' and the code 'ro'.",
          "The first sentence's remaining code, 'ta', is 'eat'.",
        ],
        answer: "ta",
      },
      selfCheckExample: {
        prompt: "In a code, 'lo pe' means 'red rose' and 'pe ma' means 'rose garden'. What is the code for 'garden'?",
        steps: ["'Rose' is common, and so is 'pe'.", "In 'pe ma', the other code, 'ma', is 'garden'."],
        answer: "ma",
      },
      practiceSet: [
        { prompt: "In a code, 246 means 'tea is hot' and 619 means 'hot and sweet'. Which digit means 'hot'?", answer: "6", method: "'Hot' is the only shared word and 6 the only shared digit." },
      ],
      pyqExampleId: "44cfab50-3cab-42f9-bc7c-5d21987e82f0",
      traps: [
        {
          title: "Following word order",
          body: "Code languages often jumble the order. Never assume the first code belongs to the first word: use shared words only.",
        },
        {
          title: "Using a pair that shares two words",
          body: "If two sentences share two words, the shared codes cannot be told apart. Find a third sentence that separates them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrco-symbols",
      name: "Swapped signs and operation patterns",
      intuition: "Rewrite the sum with the real signs first, then work it out. Never swap and calculate in one step.",
      definition:
        "1. Copy the question's swaps into a small table (+ means ×, and so on).\n" +
        "2. Rewrite the whole expression with the real signs.\n" +
        "3. Work it out in BODMAS order: brackets, then ÷ and ×, then + and −. Go left to right only when the question says so.\n" +
        "- **Patterns such as 2 × 8 = 20:** the × does not mean multiply. Test simple rules on each given line: a² + b², a × b + a, the digits written side by side.\n" +
        "- **Choosing signs for blanks:** put each option's signs in and check which one makes the statement true.",
      authoredExample: {
        prompt: "If + means ×, × means −, − means ÷ and ÷ means +, find the value of 12 + 3 × 20 − 4 ÷ 2.",
        steps: ["With the real signs: 12 × 3 − 20 ÷ 4 + 2.", "Division and multiplication first: 36 − 5 + 2.", "36 − 5 + 2 = 33."],
        answer: "33",
      },
      selfCheckExample: {
        prompt: "If P means +, Q means − and R means ×, find the value of 6 R 4 P 10 Q 5.",
        steps: ["The expression is 6 × 4 + 10 − 5.", "24 + 10 − 5 = 29."],
        answer: "29",
      },
      practiceSet: [
        { prompt: "If 3 × 4 = 25 and 5 × 2 = 29, what is 6 × 1?", answer: "37", method: "The rule is a² + b²: 9 + 16 = 25 and 25 + 4 = 29, so 36 + 1." },
        { prompt: "Which pair of signs makes 10 _ 2 _ 3 = 15 true: (+, ×) or (÷, ×)?", answer: "÷, ×", method: "10 ÷ 2 × 3 = 15, while 10 + 2 × 3 = 16." },
      ],
      pyqExampleId: "b81e8f1f-0626-4309-9612-7a5a80ebee6b",
      traps: [
        {
          title: "Swapping and calculating at once",
          body: "Writing the new expression out in full first takes seconds and prevents using a sign twice or missing one.",
        },
        {
          title: "Forgetting BODMAS after the swap",
          body: "Once the signs are real, the normal order applies: × and ÷ before + and −, unless the question says to work left to right.",
        },
      ],
    },
  ],
};
