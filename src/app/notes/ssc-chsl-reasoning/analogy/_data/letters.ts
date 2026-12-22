import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RAN_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Analogy",
  title: "Letter Analogy",
  oneLineDefinition:
    "In a letter analogy every letter of the first cluster is moved forward or back in the alphabet by a rule, and the same rule is applied to a new cluster.",
  whyItMatters:
    "Seventeen questions in the bank, thirteen EASY and four MODERATE, seven of them from the 2025 shifts. Each one is position arithmetic: turn letters into numbers, read the gaps, and apply the same gaps. Knowing the positions by heart is what keeps these under half a minute.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslranle-shift",
      name: "Letter positions and one fixed shift",
      intuition:
        "Give every letter its number, A as 1 up to Z as 26. If every letter of the first cluster moves by the same number of places, the rule is one number, and you add or subtract it from each letter of the new cluster.",
      definition:
        "- Learn the positions through the anchors **E J O T Y** = 5, 10, 15, 20, 25. Every other letter is one or two steps from an anchor: Q is O plus 2, so 17.\n" +
        "- The **opposite letter** of a letter at position n is at 27 less n: A and Z, B and Y, M and N. Each opposite pair adds to 27.\n" +
        "- **Wrap round** the end of the alphabet: past Z, subtract 26 (X + 4 is 28, so B); before A, add 26 (C less 5 is \\(-2\\), so X).\n" +
        "- Some rows turn letters into their positions (M S B written as 13, 19, 2). Read the numbers back as letters the same way.\n" +
        "- Speed move: work out the shift on the first letter only, then strike out every option whose first letter is wrong. Check the survivors letter by letter.",
      formula: {
        label: "One fixed shift and the opposite letter",
        latex:
          "\\text{new position} = n \\pm k \\;(\\text{then} \\pm 26 \\text{ to stay in } 1 \\text{ to } 26) \\qquad \\text{opposite} = 27 - n",
        symbols: [
          { symbol: "n", meaning: "the position of the letter, A = 1 to Z = 26" },
          { symbol: "k", meaning: "the shift, the same for every letter" },
        ],
      },
      authoredExample: {
        prompt: "BHM is related to FLQ. Following the same rule, to what is KOT related?",
        steps: [
          "Positions: B = 2, H = 8, M = 13 and F = 6, L = 12, Q = 17.",
          "Each letter moves 4 forward: \\(2 + 4 = 6\\), \\(8 + 4 = 12\\), \\(13 + 4 = 17\\).",
          "K = 11, O = 15, T = 20. Add 4: 15, 19, 24, which are O, S, X.",
        ],
        answer: "OSX",
      },
      selfCheckExample: {
        prompt: "XEP is related to CJU. Following the same rule, to what is VAN related?",
        steps: [
          "E = 5 goes to J = 10 and P = 16 goes to U = 21: a shift of 5 forward. X = 24 gives 29, less 26 is 3, which is C. The rule holds.",
          "V = 22 gives 27, less 26 is 1, so A. A = 1 gives 6, so F. N = 14 gives 19, so S.",
        ],
        answer: "AFS",
      },
      practiceSet: [
        { prompt: "What is the position of R in the alphabet?", answer: "18", method: "T is 20, and R is two before it." },
        { prompt: "Which letter is 4 places before C?", answer: "Y", method: "\\(3 - 4 = -1\\), and \\(-1 + 26 = 25\\)." },
        { prompt: "What is the opposite letter of M?", answer: "N", method: "\\(27 - 13 = 14\\)." },
        { prompt: "QDI is related to NAF. Following the same rule, to what is TKW related?", answer: "QHT", method: "Each letter moves 3 back." },
        { prompt: "If 7, 1, 12 stand for GAL, which letters do 16, 5, 14 stand for?", answer: "PEN" },
      ],
      pyqExampleId: "8abc4651-fdc3-438a-a5bc-9b995ee12662",
      tricks: [
        {
          title: "Shift the first letter, then eliminate",
          body:
            "Four options rarely share the same first letter. Find the shift from the first letters of the given pair, apply it to the new first letter, and usually only one or two options remain.",
        },
      ],
      traps: [
        {
          title: "Falling off the end of the alphabet",
          body:
            "W moved 6 forward is not 'no letter': \\(23 + 6 = 29\\), and \\(29 - 26 = 3\\), so C. Subtract 26 whenever a sum passes 26.",
        },
        {
          title: "Counting the starting letter",
          body:
            "Three places after D is G (E, F, G). Counting D itself as the first step lands on F, one place short. Use the positions, \\(4 + 3 = 7\\), instead of counting on fingers.",
        },
        {
          title: "The opposite letter uses 27",
          body:
            "The letter opposite to the one at position n sits at 27 less n, not 26 less n. G is 7, so its opposite is 20, which is T.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslranle-pattern",
      name: "A different shift for each letter",
      intuition:
        "Often the letters do not all move by the same amount. Write the gap for each position under the pair. The gaps make a small pattern, such as +1, −1, +1, −1 or +1, +2, +3, and the new cluster follows the same pattern place by place.",
      definition:
        "1. Write the positions of both clusters, one above the other.\n" +
        "2. Write the gap for each place: the second position less the first. Keep the sign.\n" +
        "3. Check the same gaps on the second given pair. If they differ, look again (a wrap round is usually the cause).\n" +
        "4. Apply the gaps to the new cluster, place by place.\n\n" +
        "Patterns CHSL has used:\n" +
        "- **Alternating**: +1, −1, +1, −1.\n" +
        "- **Rising or falling**: −1, −2, −3, −4 or +5, +4, +3, +2, +1.\n" +
        "- **Mirrored**: +2, +3, +3, +2, the same from both ends.\n" +
        "- **Pairs**: −3, −3, −2, −2.",
      authoredExample: {
        prompt: "CMRW is related to DKUS. Following the same rule, to what is FHLP related?",
        steps: [
          "C 3 to D 4 is +1; M 13 to K 11 is −2; R 18 to U 21 is +3; W 23 to S 19 is −4.",
          "The gaps are +1, −2, +3, −4.",
          "F 6 + 1 = 7, G. H 8 − 2 = 6, F. L 12 + 3 = 15, O. P 16 − 4 = 12, L.",
        ],
        answer: "GFOL",
      },
      selfCheckExample: {
        prompt: "BEAD is related to DFCE. Following the same rule, to what is HOLE related?",
        steps: [
          "B 2 to D 4 is +2, E 5 to F 6 is +1, A 1 to C 3 is +2, D 4 to E 5 is +1. The gaps are +2, +1, +2, +1.",
          "H 8 + 2 = 10, J. O 15 + 1 = 16, P. L 12 + 2 = 14, N. E 5 + 1 = 6, F.",
        ],
        answer: "JPNF",
      },
      practiceSet: [
        { prompt: "Write the gaps that take LAMP to MCPT.", answer: "+1, +2, +3, +4" },
        {
          prompt: "GOLD becomes FPKE when its letters move −1, +1, −1, +1. What does SALT become under the same rule?",
          answer: "RBKU",
        },
        {
          prompt: "Each letter of a three-letter cluster moves 3, 2 and 1 places back in turn. What does RUG become?",
          answer: "OSF",
        },
        { prompt: "What gaps take NIX to PJY?", answer: "+2, +1, +1" },
      ],
      pyqExampleId: "e7c11aeb-2f50-4ce7-8789-97d294cbf1ef",
      traps: [
        {
          title: "Trusting one pair",
          body:
            "A pattern read from the first pair can be a coincidence. Most CHSL letter questions give two pairs; check the gaps on the second before you use them.",
        },
        {
          title: "Reading a mirrored pattern as a repeat",
          body:
            "+2, +3, +3, +2 is not +2, +3 repeated (that would be +2, +3, +2, +3). Read the gap at every place rather than guessing the third and fourth.",
        },
        {
          title: "Losing the sign of a gap",
          body:
            "K to H is −3, not 3. Write the sign every time: one wrong sign gives the option that differs from the answer in a single letter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslranle-clusters",
      name: "Letter-number clusters: two rules at once",
      intuition:
        "Several questions from the 2025 shifts print clusters such as AB12, with a letter part and a number part. The letters follow a letter rule and the number follows its own number rule. Solve the two parts separately and join the answers.",
      definition:
        "1. Split each cluster into its letters and its number.\n" +
        "2. Find the letter rule as on the earlier cards: one shift, or a gap for each place.\n" +
        "3. Find the number rule from the two given pairs: a fixed amount added or taken away, a multiple, or a square plus or minus something.\n" +
        "4. Apply both rules to the new cluster.\n" +
        "- Speed move: options usually differ in one letter or in the number only. Settle whichever part is quicker first and strike out the options it rules out.",
      authoredExample: {
        prompt:
          "CK40 is related to FN88, and JB17 is related to ME42. Following the same rules, to what is HP25 related?",
        steps: [
          "Letters: C 3 to F 6 and K 11 to N 14 is +3 each; J to M and B to E is +3 too.",
          "Numbers: 40 to 88 adds 48 and 17 to 42 adds 25, so it is not a fixed addition. Try twice plus something: \\(2 \\times 40 + 8 = 88\\) and \\(2 \\times 17 + 8 = 42\\).",
          "HP: H 8 + 3 = 11, K; P 16 + 3 = 19, S. Number: \\(2 \\times 25 + 8 = 58\\).",
        ],
        answer: "KS58",
      },
      selfCheckExample: {
        prompt:
          "RD9 is related to PB81, and MW6 is related to KU36. Following the same rules, to what is GT11 related?",
        steps: [
          "Letters move 2 back: R to P, D to B, M to K, W to U.",
          "Numbers are squared: \\(9^2 = 81\\), \\(6^2 = 36\\).",
          "G 7 − 2 = 5, E. T 20 − 2 = 18, R. \\(11^2 = 121\\).",
        ],
        answer: "ER121",
      },
      practiceSet: [
        {
          prompt: "In a cluster each letter moves 4 places forward and the number falls by 15. What does LM60 become?",
          answer: "PQ45",
        },
        {
          prompt: "In a cluster each letter moves 1 place back and the number is cubed. What does BF4 become?",
          answer: "AE64",
        },
        {
          prompt: "TY100 is related to WB70, and DK55 is related to GN25. What rule changes the number?",
          answer: "It falls by 30.",
        },
        {
          prompt: "In a cluster the letters move 2 forward and the number doubles. What does XC35 become?",
          answer: "ZE70",
        },
      ],
      pyqExampleId: "cc3ef1e1-271d-43a7-a203-14a24450045b",
      traps: [
        {
          title: "Using the letter shift on the number",
          body:
            "If the letters move 3 back, the number does not have to fall by 3. The two rules are independent: find each one from its own part of the given pairs.",
        },
        {
          title: "A rule that fits only one pair",
          body:
            "40 to 88 could be 'add 48', but 17 to 42 is not. Test any number rule on both given pairs; only a rule that fits both is the rule.",
        },
      ],
    },
  ],
};
