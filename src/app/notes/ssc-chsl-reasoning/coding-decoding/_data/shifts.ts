import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RCD_SHIFTS_NOTE: SubtopicNote = {
  subtopicName: "Letter Shifts",
  title: "Letter Shifts",
  oneLineDefinition:
    "Each letter moves a number of places forward or back in the alphabet. Find the move for each place from the example, then make the same moves on the new word.",
  whyItMatters:
    "Ten questions in the bank, one from the 2024 shifts and nine from the 2025 shifts; 7 EASY and 3 MODERATE. Four move every letter by the same amount, five use a pattern of moves, and one writes each letter as two letters.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrcdsh-fixed",
      name: "One shift for every letter",
      intuition:
        "Every letter has a place number, A = 1 to Z = 26. If the code moves each letter by the same amount, one subtraction gives the move and the rest is counting.",
      definition:
        "- **Know the places** without counting on fingers: E = 5, J = 10, O = 15, T = 20, Y = 25 (EJOTY). Every other letter is one or two steps from one of these.\n" +
        "- **Find the move** from the first letter: code place minus word place.\n" +
        "- **Check** the same move on at least one more letter, ideally on both examples when two are given.\n" +
        "- **Wrap round**: the alphabet is a circle. Past Z, take away 26 (Y + 4 is place 29, which is C). Before A, add 26.\n" +
        "- Fast route: work out only the first letter of the answer and drop every option that starts with a different letter. Then check one more letter. This is safe only when the move is the same for every letter.",
      formula: {
        label: "Shift with wrap round",
        latex: "\\text{new place} = \\text{old place} + k, \\quad \\text{minus } 26 \\text{ if above } 26, \\text{ plus } 26 \\text{ if below } 1",
      },
      authoredExample: {
        prompt: "In a certain code language, 'LION' is coded as 'OLRQ'. What is the code for 'BEAR'?",
        steps: [
          "L is 12 and O is 15, so the move is +3. Check: I (9) + 3 = 12 = L, O (15) + 3 = 18 = R, N (14) + 3 = 17 = Q.",
          "BEAR: B (2) + 3 = E, E (5) + 3 = H, A (1) + 3 = D, R (18) + 3 = 21 = U.",
          "So BEAR is coded as EHDU.",
        ],
        answer: "EHDU",
      },
      selfCheckExample: {
        prompt: "In a certain code language, 'PLANT' is coded as 'RNCPV'. How is 'STEM' coded?",
        steps: [
          "P (16) to R (18) is +2; L to N, A to C, N to P and T to V are +2 as well.",
          "STEM: S to U, T to V, E to G, M to O.",
          "So STEM is coded as UVGO.",
        ],
        answer: "UVGO",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, 'KITE' is coded as 'MKVG'. What is the code for 'FROG'?",
          answer: "HTQI",
          method: "Every letter moves +2: F to H, R to T, O to Q, G to I.",
        },
        {
          prompt: "In a certain code language, 'XRAY' is coded as 'BVEC'. What is the code for 'ZONE'?",
          answer: "DSRI",
          method: "Every letter moves +4, wrapping past Z: Z (26) + 4 = 30, and 30 − 26 = 4 = D.",
        },
        {
          prompt: "In a certain code language, 'HORSE' is coded as 'GNQRD'. What is the code for 'MULE'?",
          answer: "LTKD",
          method: "Every letter moves back 1: M to L, U to T, L to K, E to D.",
        },
      ],
      pyqExampleId: "d5a05c7b-ac0f-4807-b017-83d1e8502d46",
      traps: [
        {
          title: "Running off the end of the alphabet",
          body:
            "W + 5 is place 28, which is not a letter. Take away 26 to get place 2, which is B. An option with a strange letter at that spot was built from this slip.",
        },
        {
          title: "Finding the move from one letter only",
          body:
            "A move worked out from the first letter is only a guess until a second letter confirms it. Many SSC codes start with +3 and then change.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrcdsh-pattern",
      name: "Moves that change from letter to letter",
      intuition:
        "Here each place has its own move. Write the moves as a row of numbers under the word, and the row itself usually has a simple shape: two numbers taking turns, or a first half and a second half.",
      definition:
        "- **Write the move** under every letter of the example, with its sign: +1, +2, +1, +2 or −4, −5, −4, −5.\n" +
        "- **Look for the shape**: two moves taking turns, the same move for the first half and another for the second half, or one fixed list of moves.\n" +
        "- **Check** the row on the second example when there is one. Both examples must give the same row.\n" +
        "- **Apply** the row to the new word place by place, from the first letter, wrapping round past Z or before A.\n" +
        "- Fast route: compute the answer's first two letters and drop the options that fail. Two letters usually leave one option; check a third if two remain.",
      authoredExample: {
        prompt: "In a certain code language, 'MILK' is coded as 'NKMM'. What is the code for 'CORN'?",
        steps: [
          "M (13) to N (14) is +1, I (9) to K (11) is +2, L (12) to M (13) is +1, K (11) to M (13) is +2.",
          "The moves take turns: +1, +2, +1, +2.",
          "CORN: C + 1 = D, O + 2 = Q, R + 1 = S, N + 2 = P, giving DQSP.",
        ],
        answer: "DQSP",
      },
      selfCheckExample: {
        prompt: "In a certain code language, 'BAND' is coded as 'YWKZ'. How is 'GOLF' coded?",
        steps: [
          "B (2) back 3 is place −1, and −1 + 26 = 25 = Y. A (1) back 4 is −3, and −3 + 26 = 23 = W. N (14) back 3 is 11 = K. D (4) back 4 is 0, and 0 + 26 = 26 = Z.",
          "The moves are back 3, back 4, back 3, back 4.",
          "GOLF: G (7) back 3 = D, O (15) back 4 = K, L (12) back 3 = I, F (6) back 4 = B, giving DKIB.",
        ],
        answer: "DKIB",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, 'TIDE' is coded as 'VJFF'. What is the code for 'SAND'?",
          answer: "UBPE",
          method: "The moves are +2, +1, +2, +1.",
        },
        {
          prompt: "In a certain code language, 'FARM' is coded as 'IDPK'. What is the code for 'WOLF'?",
          answer: "ZRJD",
          method: "The first two letters move +3 and the last two move back 2.",
        },
        {
          prompt: "In a certain code language, 'CHALK' is coded as 'DJBNL'. What is the code for 'PAINT'?",
          answer: "QCJPU",
          method: "The moves are +1, +2, +1, +2, +1.",
        },
      ],
      pyqExampleId: "9cca9ba9-7bd2-4680-95d5-293233ba4131",
      traps: [
        {
          title: "Forgetting to wrap round going backwards",
          body:
            "A moved back 4 is not a blank: it is place 1 − 4 = −3, and −3 + 26 = 23, which is W. Backward moves wrap round just as forward ones do.",
        },
        {
          title: "Starting the row at the wrong end",
          body:
            "A row of moves such as +1, +2, +1, +2, +1 belongs to places 1 to 5 from the left. Starting it from the last letter gives an option the setters have printed on purpose.",
        },
        {
          title: "Trusting one example when two are given",
          body:
            "When two coded words are printed, the second is there to settle the row of moves. A row that fits one example and not the other is the wrong row.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrcdsh-double",
      name: "One letter written as two",
      intuition:
        "If the code is twice as long as the word, each letter has become a pair. Find which two letters make the pair, and in which order they stand.",
      definition:
        "- **Split** the code into pairs, one pair for each letter of the word.\n" +
        "- **Compare** each pair with its letter: the two letters after it, the two before it, the one before and the one after, or the letter itself with a neighbour.\n" +
        "- **Note the order** inside each pair, forward or reversed. It is part of the rule.\n" +
        "- **Wrap round** at the ends: the letter after Z is A and the letter before A is Z.",
      authoredExample: {
        prompt: "In a certain code language, 'SEA' is coded as 'TUFGBC'. What is the code for 'FISH'?",
        steps: [
          "Split the code into pairs: TU, FG, BC. S becomes TU, E becomes FG and A becomes BC.",
          "So each letter is replaced by the two letters after it, in order.",
          "FISH: F to GH, I to JK, S to TU, H to IJ, giving GHJKTUIJ.",
        ],
        answer: "GHJKTUIJ",
      },
      selfCheckExample: {
        prompt: "In a certain code language, 'DEW' is coded as 'CEDFVX'. How is 'RAIN' coded?",
        steps: [
          "The pairs are CE, DF, VX: each letter is replaced by the letter before it and then the letter after it.",
          "RAIN: R to QS, A to ZB (the letter before A is Z), I to HJ, N to MO.",
          "So RAIN is coded as QSZBHJMO.",
        ],
        answer: "QSZBHJMO",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, each letter is written as the two letters after it, so B is written as CD. How is 'TOP' written?",
          answer: "UVPQQR",
          method: "T to UV, O to PQ, P to QR.",
        },
        {
          prompt: "In a certain code language, 'CUP' is coded as 'DCVUQP'. What is the code for 'JAR'?",
          answer: "KJBASR",
          method: "Each letter is written as the letter after it and then itself: J to KJ, A to BA, R to SR.",
        },
      ],
      pyqExampleId: "bd5d6640-dde9-4369-a462-0a4387ce5979",
      traps: [
        {
          title: "Getting the order inside a pair wrong",
          body:
            "If S is written as RQ, the two letters before S stand in reverse order. Writing QR instead gives a wrong code that is often printed among the options.",
        },
        {
          title: "Not wrapping round at A or Z",
          body:
            "The letter after Z is A and the letter before A is Z. A pair for A that uses the two letters before it is YZ in forward order.",
        },
      ],
    },
  ],
};
