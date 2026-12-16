import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CD_CODES_NOTE: SubtopicNote = {
  subtopicName: "Letter and Number Codes",
  title: "Letter and Number Codes",
  oneLineDefinition:
    "A code changes every letter of a word by one rule: a fixed step through the alphabet, a step that changes from letter to letter, a reversal, or a fixed letter or number for each letter; find the rule from the example and use it on the new word.",
  whyItMatters:
    "All ten questions of the chapter are on this page: five EASY, four MODERATE and one HARD. Three move every letter by the same step, three use changing steps or reversed halves, and four match letters to letters or numbers, or count a word's letters.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9cdco-shift",
      name: "Every letter moved the same",
      intuition:
        "Put the word above its code and compare the first letters: R to S is one step forward. Check that the second and third letters move by the same step. If they do, move every letter of the new word by that step.",
      definition:
        "- Find the step from the **first letter** of the word to the first letter of the code.\n" +
        "- **Check** it on two or three more letters before trusting it.\n" +
        "- Use place numbers (A = 1, ..., Z = 26) and remember **E = 5, J = 10, O = 15, T = 20, Y = 25**.\n" +
        "- Past Z go on from A; back past A go on from Z.\n" +
        "- To **decode**, move each letter the opposite way.",
      formula: {
        label: "Moving a letter",
        latex: "\\text{code letter place} = \\text{word letter place} + \\text{step}",
      },
      authoredExample: {
        prompt: "In a code, MOTHER is written as OQVJGT. How is FATHER written in that code?",
        steps: [
          "M to O, O to Q, T to V: every letter moves 2 places forward.",
          "FATHER: F to H, A to C, T to V, H to J, E to G, R to T.",
        ],
        answer: "HCVJGT",
      },
      selfCheckExample: {
        prompt: "If GARDEN is coded as FZQCDM, how is PLANT coded?",
        steps: ["Every letter moves 1 place back (A goes back to Z). P to O, L to K, A to Z, N to M, T to S."],
        answer: "OKZMS",
      },
      practiceSet: [
        { prompt: "If BOOK is coded as CPPL, how is DESK coded?", answer: "EFTL", method: "Each letter 1 place forward." },
        { prompt: "If PAPER is coded as RCRGT, how is CHAIR coded?", answer: "EJCKT", method: "Each letter 2 places forward." },
        { prompt: "In a code each letter moves 3 places forward. Which word is coded as FDW?", answer: "CAT", method: "Move each letter 3 places back." },
        { prompt: "If ZEBRA is coded as AFCSB, how is YAK coded?", answer: "ZBL", method: "Each letter 1 place forward; after Z comes A." },
      ],
      pyqExampleId: "f67c8a56-bbc4-4c73-8a1d-fd00d3aeb86e",
      traps: [
        {
          title: "Trusting the first letter alone",
          body: "Check the step on more than one letter. If the first moves 1 and the second moves 2, the code is not a fixed step.",
        },
        {
          title: "Moving the wrong way when decoding",
          body: "If the code moves letters forward, the word is found by moving the code letters back.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9cdco-steps",
      name: "Changing steps and reversed halves",
      intuition:
        "When the first step does not fit the second letter, write the step for every letter. The steps may grow (1, 2, 3, 4), take turns (back 1, forward 1), or the letters may be shifted and then each half of the word written backwards. Find the pattern of the steps, then copy it letter by letter.",
      definition:
        "- Write the **step for each letter** under the word.\n" +
        "- **Growing** steps: 1, 2, 3, 4 (forward or back).\n" +
        "- **Alternating** steps: −1, +1, −1, +1.\n" +
        "- **Reversed halves:** split the word in the middle, shift the letters, and write each half backwards. Test it on a second example if one is given.\n" +
        "- A word with more letters keeps the pattern going: the 6th letter of a growing code moves 6 places.",
      formula: {
        label: "Growing steps",
        latex: "\\text{step for the } n\\text{th letter} = n",
      },
      authoredExample: {
        prompt: "If LAMP is coded as MCPT, how is SALT coded?",
        steps: [
          "L to M is +1, A to C is +2, M to P is +3, P to T is +4: the steps grow by 1.",
          "SALT: S + 1 = T, A + 2 = C, L + 3 = O, T + 4 = X.",
        ],
        answer: "TCOX",
      },
      selfCheckExample: {
        prompt: "If WORD is coded as VPQE, how is CAKE coded?",
        steps: ["The steps are −1, +1, −1, +1. C to B, A to B, K to J, E to F."],
        answer: "BBJF",
      },
      practiceSet: [
        { prompt: "If PEN is coded as QGQ, how is CAT coded?", answer: "DCW", method: "Steps +1, +2, +3." },
        { prompt: "If GOLD is coded as FPKE, how is RING coded?", answer: "QJMH", method: "Steps −1, +1, −1, +1." },
        { prompt: "In a code, each half of a word is written backwards, so GARDEN becomes RAGNED. How is SILVER coded?", answer: "LISREV", method: "SIL becomes LIS and VER becomes REV." },
        { prompt: "If TAP is coded as SYM, how is MEN coded?", answer: "LCK", method: "Steps back 1, 2, 3; A back 2 is Y." },
      ],
      pyqExampleId: "8fd39840-22ad-4478-bbe6-58dfb6d30601",
      traps: [
        {
          title: "Stopping the pattern early",
          body: "If a 5-letter example uses steps 1 to 5, a 6-letter word needs a 6th step of 6. Carry the pattern on to the end of the word.",
        },
        {
          title: "Shifting after reversing instead of before",
          body: "When a code both shifts and reverses, the order can matter for checking. Test your order on the given example before using it.",
        },
        {
          title: "Losing count past A",
          body: "C moved back 5 places is X, not a blank: after A, go on from Z.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9cdco-match",
      name: "Matching letters to codes",
      intuition:
        "Some codes give each letter its own fixed letter or number, with no step at all. Line the word up with its code, letter under letter, and make a small key. Letters shared by two example words confirm the key. Then read the new word off your key. A few codes give a whole word one number by a rule, such as 3 times its letters.",
      definition:
        "- Line up each letter with its code, **position by position**, and write a key (L = 1, A = 2, ...).\n" +
        "- A letter that appears in **two** examples must have the **same** code in both; use it to check.\n" +
        "- Build the new word from the key, in the **new word's order**.\n" +
        "- If the code is one number for a whole word, test simple rules: the **number of letters** times something, or the **sum of letter places**.",
      formula: {
        label: "Letters as numbers",
        latex: "\\text{A} = 1, \\; \\text{B} = 2, \\; \\ldots, \\; \\text{Z} = 26",
      },
      authoredExample: {
        prompt: "If CAT is coded as 312 and TEA is coded as 241, how is EAT coded?",
        steps: [
          "From CAT = 312: C = 3, A = 1, T = 2.",
          "From TEA = 241: T = 2 and A = 1 agree, and E = 4.",
          "EAT: E = 4, A = 1, T = 2.",
        ],
        answer: "412",
      },
      selfCheckExample: {
        prompt: "If ROSE is coded as 6821 and CHAIR is coded as 73456, how is SEARCH coded?",
        steps: ["R = 6, O = 8, S = 2, E = 1, C = 7, H = 3, A = 4, I = 5. SEARCH: 2, 1, 4, 6, 7, 3."],
        answer: "214673",
      },
      practiceSet: [
        { prompt: "If DOG is coded as 471, how is GOD coded?", answer: "174" },
        { prompt: "If MANGO is coded as 25 and APPLE is also coded as 25, how is GRAPES coded?", answer: "30", method: "5 times the number of letters." },
        { prompt: "In a code, BAT is 413 and TUB is 374. What is the code for U?", answer: "7", method: "B = 4 and T = 3 in both, so U = 7." },
        { prompt: "If each letter is coded by its place in the alphabet, how is BED coded?", answer: "254" },
      ],
      pyqExampleId: "8c0a5cf0-e235-44bf-b9a1-f1903cf4d196",
      traps: [
        {
          title: "Keeping the old word's order",
          body: "Once each letter has its code, write the codes in the order of the new word's letters, not in the order of the example.",
        },
        {
          title: "Looking for a step when there is none",
          body: "If SUGAR becomes BCDZF, the letters do not move by any steady step. Treat it as a key: S = B, U = C, and so on.",
        },
      ],
    },
  ],
};
