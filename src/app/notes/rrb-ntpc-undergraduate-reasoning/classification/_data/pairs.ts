import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RCL_PAIRS_NOTE: SubtopicNote = {
  subtopicName: "Letter-Cluster Pairs",
  title: "Letter-Cluster Pairs",
  oneLineDefinition:
    "In a pair such as DK-HO, each letter of the first cluster moves by a fixed step to the letter in the same place in the second. Three pairs share the moves and the odd pair breaks one.",
  whyItMatters:
    "Forty-eight questions in the bank, 32 EASY and 16 MODERATE, so this page holds 16 of the chapter's 20 MODERATE rows. In 22 pairs both letters make the same move, in 25 each letter has its own move, and one row asks for the number pair made by the same rule as two given pairs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurclpa-same",
      name: "Both letters make the same move",
      intuition:
        "The second cluster is the first one slid along the alphabet: every letter moves the same number of places in the same direction. One letter that slides a different distance gives the odd pair away.",
      definition:
        "1. Match the letters by place: the first letter goes with the third, the second letter with the fourth.\n" +
        "2. Find each move with its sign, counting round past Z or before A when you need to.\n" +
        "3. In three pairs the two moves are equal (for example \\(-4\\) and \\(-4\\)). The pair where one move is different is the answer.\n\n" +
        "- **Speed move:** when both letters slide the same distance, the gap inside each cluster stays the same. In PT-LP the gap is +4 in both clusters. So compare the two inner gaps of each option first: an option whose inner gaps differ is the odd one.\n" +
        "- **Where the speed move stops:** the odd pair can keep both inner gaps equal and still slide by a different distance. If every option passes the gap test, work out the moves themselves.",
      authoredExample: {
        prompt: "Three of the letter-cluster pairs DK-HO, MS-QW, BX-FB and TL-XQ are alike in a certain way. Which pair is the odd one?",
        steps: [
          "DK-HO: D (4) to H (8) is +4, K (11) to O (15) is +4.",
          "MS-QW: M to Q is +4, S to W is +4. The rule is +4 for both letters.",
          "BX-FB: B to F is +4, and X (24) to B counts B as \\(2 + 26 = 28\\), so +4. It fits.",
          "TL-XQ: T to X is +4, but L (12) to Q (17) is +5.",
        ],
        answer: "TL-XQ",
      },
      selfCheckExample: {
        prompt: "Three of the letter-cluster pairs RG-OD, KZ-HW, UB-RY and NJ-KF are alike in a certain way. Which pair is the odd one?",
        steps: [
          "RG-OD: \\(-3\\) and \\(-3\\). KZ-HW: \\(-3\\) and \\(-3\\).",
          "UB-RY: U to R is \\(-3\\); B back 3 gives \\(-1 + 26 = 25\\), which is Y, so \\(-3\\). It fits.",
          "NJ-KF: N to K is \\(-3\\), but J (10) to F (6) is \\(-4\\).",
        ],
        answer: "NJ-KF",
      },
      practiceSet: [
        { prompt: "In the letter-cluster pair GM-JP, how far does each letter move?", answer: "Both letters move +3" },
        { prompt: "Three of the letter-cluster pairs CH-EJ, PS-RU, WA-YC and LN-NO are alike in a certain way. Which pair is the odd one?", answer: "LN-NO (+2 and +1; the others move +2 and +2)" },
        { prompt: "Three of the letter-cluster pairs VQ-QL, HE-CZ, OK-JF and SM-NG are alike in a certain way. Which pair is the odd one?", answer: "SM-NG (\\(-5\\) and \\(-6\\); the others move \\(-5\\) and \\(-5\\))" },
        { prompt: "Each letter of the cluster BT moves 6 places forward. What is the new cluster?", answer: "HZ" },
      ],
      pyqExampleId: "662e2da4-8c05-48c3-a88d-3834cf42e256",
      traps: [
        {
          title: "Matching the wrong letters",
          body:
            "Compare the first letter with the third and the second letter with the fourth. Comparing the first letter with the last one gives a move that no rule was built on.",
        },
        {
          title: "Trusting the inner gap alone",
          body:
            "Equal inner gaps only show that both letters slid the same distance. A pair can slide both letters 5 places while the group slides 4, and pass the gap test. Check the move when the gaps all agree.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurclpa-split",
      name: "Each letter makes its own move",
      intuition:
        "The two letters may move by different amounts or in opposite directions, such as the first letter 5 back and the second letter 5 forward. The rule is the pair of moves, kept in order, and three options share it.",
      definition:
        "1. Find the move of the first letter (to the third) and of the second letter (to the fourth), each with its sign.\n" +
        "2. Write the pair of moves for every option, in order: (\\(-5\\), +5).\n" +
        "3. Three options give the same pair of moves. The fourth is the answer.\n\n" +
        "- **Speed move:** find the first letter's move for all four options first. If one option differs there, you are done. If all four agree, only the second move is left to check.\n" +
        "- A solution may state the rule another way, as a gap inside a cluster plus a move. Any true rule points at the same odd pair, so use whichever is quicker to check.\n" +
        "- A move of 13 lands on the same letter forward or back, so either reading is fine.",
      authoredExample: {
        prompt: "Three of the letter-cluster pairs FM-CQ, PB-MF, WK-TO and HS-EV are alike in a certain way. Which pair is the odd one?",
        steps: [
          "FM-CQ: F (6) to C (3) is \\(-3\\), M (13) to Q (17) is +4.",
          "PB-MF: \\(-3\\) and +4. The rule is (\\(-3\\), +4).",
          "WK-TO: W to T is \\(-3\\), K to O is +4. It fits.",
          "HS-EV: H to E is \\(-3\\), but S (19) to V (22) is +3.",
        ],
        answer: "HS-EV",
      },
      selfCheckExample: {
        prompt: "Three of the letter-cluster pairs AJ-GE, LP-RK, SC-YX and NU-SP are alike in a certain way. Which pair is the odd one?",
        steps: [
          "AJ-GE: A to G is +6, J to E is \\(-5\\). LP-RK: +6 and \\(-5\\).",
          "SC-YX: S to Y is +6; C back 5 gives \\(-2 + 26 = 24\\), which is X. It fits.",
          "NU-SP: N (14) to S (19) is only +5, though U to P is \\(-5\\).",
        ],
        answer: "NU-SP",
      },
      practiceSet: [
        { prompt: "In the letter-cluster pair KD-OA, what are the moves of the two letters?", answer: "(+4, \\(-3\\))" },
        { prompt: "Three of the letter-cluster pairs BW-ZY, MH-KJ, TR-RT and EF-CI are alike in a certain way. Which pair is the odd one?", answer: "EF-CI (\\(-2\\), +3; the others are \\(-2\\), +2)" },
        { prompt: "In a cluster the first letter moves 7 places back and the second letter moves 2 places forward. What does QY become?", answer: "JA" },
        { prompt: "Three of the letter-cluster pairs GO-LL, RE-WB, CX-HU and JN-OJ are alike in a certain way. Which pair is the odd one?", answer: "JN-OJ (+5, \\(-4\\); the others are +5, \\(-3\\))" },
      ],
      pyqExampleId: "1ee64c4c-2c45-418f-ada7-e8c580ac9571",
      traps: [
        {
          title: "Deciding on the first move alone",
          body:
            "Often all four options share the first letter's move, and the odd pair hides in the second letter. Never pick an answer before both moves of every option are written.",
        },
        {
          title: "Dropping the sign of a move",
          body:
            "(\\(-5\\), +5) and (+5, \\(-5\\)) are different rules. Write each move with its direction, or two different pairs will look alike.",
        },
        {
          title: "Swapping the order of the moves",
          body:
            "The first move belongs to the first letter. A pair that moves (+4, \\(-3\\)) does not fit a group built on (\\(-3\\), +4), even though the same two numbers appear.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurclpa-numbers",
      name: "Number pairs made by one rule",
      intuition:
        "The same idea works with numbers: the second number is made from the first by one fixed operation. Read the operation off the given pairs, then find the option it also fits.",
      definition:
        "1. Find the simplest operation that turns the first number into the second in every given pair. Try a difference first, then a multiple, then a square or a cube with a small number added or taken away.\n" +
        "2. Test each option with that one rule. Exactly one option fits.\n\n" +
        "- The note in the stem forbids breaking a number into its digits: work on the whole number.\n" +
        "- **Speed move:** when the given pairs differ by the same amount, find each option's difference. No other arithmetic is needed.",
      authoredExample: {
        prompt: "The pairs (48, 61) and (75, 88) are made by one rule. Which pair follows it: (30, 42), (56, 69), (91, 105) or (63, 75)?",
        steps: [
          "\\(61 - 48 = 13\\) and \\(88 - 75 = 13\\), so the rule is add 13.",
          "The options add 12, 13, 14 and 12.",
        ],
        answer: "(56, 69)",
      },
      selfCheckExample: {
        prompt: "The pairs (9, 27) and (14, 42) are made by one rule. Which pair follows it: (11, 32), (16, 48), (20, 58) or (7, 22)?",
        steps: [
          "\\(27 = 9 \\times 3\\) and \\(42 = 14 \\times 3\\), so the rule is multiply by 3.",
          "\\(11 \\times 3 = 33\\), \\(16 \\times 3 = 48\\), \\(20 \\times 3 = 60\\), \\(7 \\times 3 = 21\\). Only (16, 48) fits.",
        ],
        answer: "(16, 48)",
      },
      practiceSet: [
        { prompt: "The pairs (25, 16) and (60, 51) are made by one rule. Which number goes with 84 by the same rule?", answer: "75 (take away 9)" },
        { prompt: "The pairs (6, 37) and (8, 65) are made by one rule. Which number goes with 5 by the same rule?", answer: "26 (square, then add 1)" },
        { prompt: "The pairs (12, 48) and (7, 28) are made by one rule. Which pair follows it: (9, 35), (15, 60) or (10, 44)?", answer: "(15, 60), multiply by 4" },
      ],
      pyqExampleId: "c2592ea4-7319-45a7-80ab-be330249afbe",
      traps: [
        {
          title: "Splitting the numbers into digits",
          body:
            "The note under the stem forbids it. 123 is one number, so a rule built on 1, 2 and 3 separately is not allowed.",
        },
        {
          title: "Testing the rule on one given pair only",
          body:
            "(6, 37) fits both 6 squared plus 1 and 6 times 7 minus 5. Only the first also fits (8, 65), since 8 times 9 minus 5 is 67. A rule counts only when it fits every given pair.",
        },
      ],
    },
  ],
};
