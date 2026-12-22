import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RMO_SUBST_NOTE: SubtopicNote = {
  subtopicName: "Symbol Substitution",
  title: "Symbol Substitution",
  oneLineDefinition:
    "The question writes letters or the wrong signs in place of +, −, × and ÷. Rewrite the row with the real signs, then work it out in BODMAS order.",
  whyItMatters:
    "Twenty-one questions in the bank, 20 EASY and 1 MODERATE: 13 with letters for the four signs, 3 where one sign stands for another, and 5 where + and − swap and × and ÷ swap. All of them are the same two moves: rewrite every sign once, then divide and multiply before you add and subtract.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrmosu-letters",
      name: "Letters for signs, worked in BODMAS order",
      intuition:
        "A row like 48 P 6 Q 3 R 7 S 5 is an ordinary sum in disguise. Once each letter is turned back into its sign, the only thing that can go wrong is the order in which you work it.",
      definition:
        "- **Step 1**: write the row again under itself with the real signs. Do not work anything out yet.\n" +
        "- **Step 2**: do every ÷ and × first, going from left to right. Division and multiplication have the same rank, so whichever comes first in the row is done first.\n" +
        "- **Step 3**: then do every + and −, again from left to right. They also share one rank.\n" +
        "- **Speed move**: each run of numbers joined by × or ÷ is one block. Work out each block, and the row shrinks to a short list of numbers to add and take away.\n" +
        "- The four options are usually four numbers next to each other, so a guess is a poor bet. With a third of a mark lost for a wrong answer, work the row; it takes about 20 seconds.",
      formula: {
        label: "Order of working",
        latex: "\\div \\text{ and } \\times \\text{ (left to right)} \\;\\rightarrow\\; + \\text{ and } - \\text{ (left to right)}",
      },
      authoredExample: {
        prompt:
          "If P stands for ÷, Q for ×, R for + and S for −, find the value of 48 P 6 Q 3 R 7 S 5. (a) 24 (b) 25 (c) 26 (d) 27",
        steps: [
          "Rewrite with real signs: \\(48 \\div 6 \\times 3 + 7 - 5\\).",
          "The block \\(48 \\div 6 \\times 3\\) goes left to right: \\(48 \\div 6 = 8\\), then \\(8 \\times 3 = 24\\).",
          "Now the row is \\(24 + 7 - 5 = 26\\).",
        ],
        answer: "(c) 26",
      },
      selfCheckExample: {
        prompt: "If K stands for +, L for −, M for × and N for ÷, find the value of 30 L 36 N 4 K 2 M 6.",
        steps: [
          "Rewrite: \\(30 - 36 \\div 4 + 2 \\times 6\\).",
          "Blocks first: \\(36 \\div 4 = 9\\) and \\(2 \\times 6 = 12\\).",
          "Then \\(30 - 9 + 12 = 33\\).",
        ],
        answer: "33",
      },
      practiceSet: [
        {
          prompt: "With A for ÷, B for ×, C for + and D for −, work out 40 A 8 B 3 C 6 D 4.",
          answer: "17",
          method: "\\(40 \\div 8 \\times 3 + 6 - 4 = 5 \\times 3 + 2 = 17\\).",
        },
        {
          prompt: "With A for ÷, B for ×, C for + and D for −, work out 7 B 6 D 56 A 8 C 9.",
          answer: "44",
          method: "\\(7 \\times 6 - 56 \\div 8 + 9 = 42 - 7 + 9 = 44\\).",
        },
        {
          prompt: "Using BODMAS, find the value of \\(24 \\div 4 \\times 2\\).",
          answer: "12",
          method: "Same rank, so left to right: \\(24 \\div 4 = 6\\), then \\(6 \\times 2 = 12\\).",
        },
        {
          prompt: "Using BODMAS, find the value of \\(30 - 6 + 4\\).",
          answer: "28",
          method: "Same rank, so left to right: \\(30 - 6 = 24\\), then \\(24 + 4 = 28\\).",
        },
      ],
      pyqExampleId: "dbe5a2bb-67f0-44d0-9f56-09116c2967f9",
      traps: [
        {
          title: "Doing × before ÷ every time",
          body:
            "× and ÷ share one rank. In \\(24 \\div 4 \\times 2\\) the division comes first in the row, so the value is 12. Doing the × first gives 3, which is wrong.",
        },
        {
          title: "Doing + before − every time",
          body:
            "+ and − share one rank too. \\(30 - 6 + 4\\) is 28, worked left to right. Adding first gives \\(30 - 10 = 20\\), which is wrong.",
        },
        {
          title: "Working the row straight from left to right",
          body:
            "\\(4 + 6 \\times 2\\) is 16, not 20. Plain left to right is only safe once every × and ÷ block has been worked out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrmosu-signs",
      name: "One sign written in place of another",
      intuition:
        "Here the row already shows +, −, × and ÷, but each one is a costume: '+ means −' says that a printed + is really a minus. The danger is that the new signs look like the old ones.",
      definition:
        "- Write the key as a small list: printed sign on the left, real sign on the right.\n" +
        "- Read the PRINTED row one sign at a time and write the real sign under it. Never go back to the line you have just written: that is how a sign gets changed twice.\n" +
        "- Then work the new row in BODMAS order, as on the letter questions.\n" +
        "- **Check**: when the printed row uses each of the four signs once, the rewritten row must too. If two printed signs turned into the same real sign, you misread the key.",
      authoredExample: {
        prompt:
          "If + means ×, × means −, − means ÷ and ÷ means +, find the value of 18 + 4 × 36 − 9 ÷ 5. (a) 71 (b) 72 (c) 73 (d) 74",
        steps: [
          "Key: printed + is ×, printed × is −, printed − is ÷, printed ÷ is +.",
          "Rewrite sign by sign from the printed row: \\(18 \\times 4 - 36 \\div 9 + 5\\).",
          "Blocks: \\(18 \\times 4 = 72\\) and \\(36 \\div 9 = 4\\). Then \\(72 - 4 + 5 = 73\\).",
        ],
        answer: "(c) 73",
      },
      selfCheckExample: {
        prompt: "If − means +, + means ÷, ÷ means × and × means −, find the value of 50 + 5 ÷ 6 − 14 × 9.",
        steps: [
          "Rewrite: \\(50 \\div 5 \\times 6 + 14 - 9\\).",
          "Block: \\(50 \\div 5 = 10\\), then \\(10 \\times 6 = 60\\).",
          "Then \\(60 + 14 - 9 = 65\\).",
        ],
        answer: "65",
      },
      practiceSet: [
        {
          prompt: "If + means −, − means ×, × means ÷ and ÷ means +, find the value of 12 − 5 ÷ 20 + 84 × 7.",
          answer: "68",
          method: "Rewrite: \\(12 \\times 5 + 20 - 84 \\div 7 = 60 + 20 - 12 = 68\\).",
        },
        {
          prompt: "If × means +, + means ×, − means ÷ and ÷ means −, find the value of 6 + 7 × 72 − 8 ÷ 3.",
          answer: "48",
          method: "Rewrite: \\(6 \\times 7 + 72 \\div 8 - 3 = 42 + 9 - 3 = 48\\).",
        },
        {
          prompt:
            "The key says + means − and − means ×. A student turns the printed 8 + 2 into 8 − 2 and then into 8 × 2. What is the right value of the printed 8 + 2?",
          answer: "6",
          method: "The printed + becomes − once and stops there: \\(8 - 2 = 6\\). The second change was applied to a sign that was never printed.",
        },
      ],
      pyqExampleId: "a3c4bd46-1cfc-451d-8346-204263fa5223",
      traps: [
        {
          title: "Changing a sign twice",
          body:
            "If + means − and − means ×, a printed + is worked as − and nothing more. Rewrite from the printed row only, never from your own new line.",
        },
        {
          title: "Reading the key the wrong way round",
          body:
            "'+ means −' tells you what a printed + does: it subtracts. It does not tell you to turn every − into +. Put the printed sign on the left of your key list every time.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrmosu-swap",
      name: "Interchanging + with − and × with ÷",
      intuition:
        "An interchange is a two-way swap. Every + in the row becomes − and every − becomes +, at the same time; × and ÷ trade places the same way.",
      definition:
        "- Rewrite the whole row once, swapping both pairs together: + to −, − to +, × to ÷, ÷ to ×.\n" +
        "- The swap covers the **whole equation**, the right side of = too. If the right side reads ? + 13, after the swap it reads ? − 13.\n" +
        "- Then work the left side in BODMAS order. If ? stands alone, that value is the answer; if ? has a number with it, undo that number to find ?.\n" +
        "- **Speed move**: a big number printed before × and a small one after it (252 × 7) becomes a division after the swap, and the setter picks numbers that divide exactly (252 ÷ 7 = 36). A division that leaves a remainder tells you to check your swap.",
      authoredExample: {
        prompt:
          "If + and − are interchanged and × and ÷ are interchanged, what comes in place of ? in 64 × 8 − 15 ÷ 6 + 23 = ? (a) 73 (b) 75 (c) 77 (d) 79",
        steps: [
          "Swap both pairs: \\(64 \\div 8 + 15 \\times 6 - 23\\).",
          "Blocks: \\(64 \\div 8 = 8\\) and \\(15 \\times 6 = 90\\).",
          "Then \\(8 + 90 - 23 = 75\\).",
        ],
        answer: "(b) 75",
      },
      selfCheckExample: {
        prompt:
          "If + and − are interchanged and × and ÷ are interchanged, what comes in place of ? in 42 ÷ 3 − 72 × 8 + 5 = ? − 4?",
        steps: [
          "Swap on both sides: \\(42 \\times 3 + 72 \\div 8 - 5 = ? + 4\\).",
          "Left side: \\(126 + 9 - 5 = 130\\).",
          "So \\(? + 4 = 130\\) and \\(? = 126\\).",
        ],
        answer: "126",
      },
      practiceSet: [
        {
          prompt: "If + and − are interchanged and × and ÷ are interchanged, find the value of 120 × 15 + 9 ÷ 4 − 30.",
          answer: "2",
          method: "Swap: \\(120 \\div 15 - 9 \\times 4 + 30 = 8 - 36 + 30 = 2\\).",
        },
        {
          prompt: "If + and − are interchanged and × and ÷ are interchanged, find the value of 33 ÷ 4 − 200 × 8 + 17.",
          answer: "140",
          method: "Swap: \\(33 \\times 4 + 200 \\div 8 - 17 = 132 + 25 - 17 = 140\\).",
        },
        {
          prompt:
            "If + and − are interchanged and × and ÷ are interchanged, what comes in place of ? in 18 ÷ 5 + 48 × 6 − 10 = ? + 20?",
          answer: "112",
          method: "Swap on both sides: \\(18 \\times 5 - 48 \\div 6 + 10 = ? - 20\\). Left side \\(90 - 8 + 10 = 92\\), so \\(? = 112\\).",
        },
      ],
      pyqExampleId: "a800e9a7-9e5f-476e-8186-c01abd6626f8",
      traps: [
        {
          title: "Leaving the right side of = as it was",
          body:
            "When ? has a number beside it on the right, that sign swaps too. A + on the right becomes −, so the number is added back to find ?, not taken away.",
        },
        {
          title: "Making only one of the two swaps",
          body:
            "The question swaps two pairs. Changing + and − but keeping × and ÷ as printed gives a value that is often one of the wrong options.",
        },
        {
          title: "Turning + into − but leaving the printed − alone",
          body:
            "An interchange runs both ways at once. Every printed − in the row becomes +, in the same pass as every + becomes −.",
        },
      ],
    },
  ],
};
