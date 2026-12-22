import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RAN_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Analogy",
  title: "Letter Analogy",
  oneLineDefinition:
    "A letter analogy moves every letter of a cluster the same number of places along the alphabet, and you carry that one shift to the new cluster.",
  whyItMatters:
    "Thirty-five questions in the bank, eighteen EASY and seventeen MODERATE, from 21 of the 24 shifts. Twenty-nine of them are the '# and %' form, where both blanks hide behind the same shift, and thirteen need you to run past Z back to A or past A back to Z. Know the letter numbers by heart and each one is a subtraction and a check.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbranlt-positions",
      name: "Letter numbers from A and from Z",
      intuition:
        "A letter rule is arithmetic on letter numbers. A is 1, B is 2 and so on to Z, which is 26. If you have to count on your fingers to find that S is 19, every question costs you twice the time it should.",
      definition:
        "- Forward numbers: A = 1, B = 2, ..., Z = 26.\n" +
        "- Five anchors make the rest quick: **E = 5, J = 10, O = 15, T = 20, Y = 25** (the word **EJOTY**). Every other letter is one or two steps from an anchor: P is O plus 1, so 16.\n" +
        "- The **backward number** (counting from Z) is 27 minus the forward number. M is 13th from A and 14th from Z.\n" +
        "- Two letters whose numbers add to 27 are **opposite letters**: A and Z, D and W, M and N.\n" +
        "- To move a letter k places forward, add k to its number. To move it back, take k away.",
      formula: {
        label: "Backward number and opposite letter",
        latex: "\\text{backward number} = 27 - n \\qquad n + n' = 27",
        symbols: [
          { symbol: "n", meaning: "the forward number of a letter (A = 1, Z = 26)" },
          { symbol: "n'", meaning: "the forward number of its opposite letter" },
        ],
      },
      authoredExample: {
        prompt: "Write the forward and backward number of each letter of RAIL.",
        steps: [
          "R is T less 2, so 18. Backward: \\(27 - 18 = 9\\).",
          "A is 1. Backward: \\(27 - 1 = 26\\).",
          "I is J less 1, so 9. Backward: \\(27 - 9 = 18\\).",
          "L is J plus 2, so 12. Backward: \\(27 - 12 = 15\\).",
        ],
        answer: "R 18 (9), A 1 (26), I 9 (18), L 12 (15)",
      },
      selfCheckExample: {
        prompt: "Which letter is 7 places after S?",
        steps: ["S is T less 1, so 19.", "\\(19 + 7 = 26\\), which is Z."],
        answer: "Z",
      },
      practiceSet: [
        { prompt: "What is the forward number of the letter K?", answer: "11", method: "One after J (10)." },
        { prompt: "Which letter has the forward number 16?", answer: "P", method: "One after O (15)." },
        { prompt: "What is the backward number of W (counting Z as 1)?", answer: "4", method: "W is 23, and \\(27 - 23 = 4\\)." },
        { prompt: "Which letter is the opposite letter of H?", answer: "S", method: "H is 8, and \\(27 - 8 = 19\\), which is S." },
      ],
      traps: [
        {
          title: "Counting the letter you start on",
          body:
            "Four places after M is Q: N, O, P, Q. If you count M as the first step you land on P, one short. Adding numbers avoids it: \\(13 + 4 = 17\\), which is Q.",
        },
        {
          title: "Backward numbers are not opposite letters",
          body:
            "The backward number of G is 20, and the opposite letter of G is T, which is also 20 from A. They agree in value, but the first is a number and the second is a letter: read which one the question wants.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbranlt-oneshift",
      name: "A single shift, and filling # and %",
      intuition:
        "In most RRB letter analogies every letter of a cluster moves by the same amount. Find that amount once, check it on a second letter, and the answer is written in seconds. In the '# : ABC :: DEF : %' form both blanks are filled by the same shift, one forward and one backward.",
      definition:
        "1. Write the numbers of the first letter of each cluster in a pair and subtract: that is the shift.\n" +
        "2. Check the shift on the second letter. If it fails, the rule is a pattern of shifts (next page).\n" +
        "3. Apply it to the new cluster.\n\n" +
        "In **# : XYZ :: PQR : %**:\n" +
        "- **%** is PQR moved by the shift (forward along the arrow).\n" +
        "- **#** is the cluster that BECOMES XYZ, so you find it by moving XYZ the other way.\n" +
        "- **Speed move:** the options usually agree on most of one blank. Read the shift off the blank they agree on, then build the other blank and pick the option that matches.",
      authoredExample: {
        prompt:
          "Which letter-clusters should replace # and % in # : HMR :: BGL : %? (a) # = DIN, % = FKP (b) # = DIN, % = FKQ (c) # = CIN, % = FKP (d) # = DJN, % = FKP",
        steps: [
          "Three options give % = FKP. From BGL: B (2) to F (6) is +4, G (7) to K (11) is +4, L (12) to P (16) is +4. The shift is +4.",
          "# moves 4 forward to give HMR, so move HMR 4 back: H (8) to D (4), M (13) to I (9), R (18) to N (14). # = DIN.",
          "Only (a) has both # = DIN and % = FKP. (b) needs L + 5, (c) starts C + 5, (d) has J + 3.",
        ],
        answer: "(a) # = DIN, % = FKP",
      },
      selfCheckExample: {
        prompt: "CROW is related to FURZ in a certain way. In the same way, MILK is related to which cluster?",
        steps: [
          "C (3) to F (6) is +3, R (18) to U (21) is +3, O to R and W to Z are +3 too.",
          "MILK + 3: M to P, I to L, L to O, K to N.",
        ],
        answer: "PLON",
      },
      practiceSet: [
        { prompt: "Every letter of SHOP moves 2 places back. What cluster do you get?", answer: "QFMN" },
        { prompt: "GLAD is related to JODG. What is the shift on each letter?", answer: "+3", method: "G (7) to J (10), and L, A, D each move 3 forward too." },
        { prompt: "A cluster moved 5 places forward gives MRW. What was the cluster?", answer: "HMR", method: "Move MRW 5 back: M (13) to H (8), R (18) to M (13), W (23) to R (18)." },
        { prompt: "BEST is related to CFTU. Following the same rule, what is DOME related to?", answer: "EPNF" },
      ],
      pyqExampleId: "937172ed-5202-4a63-8e9c-ef9d29fd34e7",
      traps: [
        {
          title: "Stopping after the first letter",
          body:
            "Wrong options are built to share the first letter with the right one. A shift is only proved when it works on every letter of both clusters, so check all three before you mark.",
        },
        {
          title: "Moving # the wrong way",
          body:
            "If the shift is +4 and the left cluster is HMR, then # is HMR moved 4 BACK (DIN), not 4 forward (LQV). # comes before the colon, so it is the starting cluster, not the result.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbranlt-wrap",
      name: "Running past Z or before A",
      intuition:
        "The alphabet is a circle: one step after Z is A again, and one step before A is Z. When a shift carries a letter off either end, add or take away 26 and carry on.",
      definition:
        "- Going forward, if the number passes 26, **take away 26**: Y + 4 is \\(25 + 4 = 29\\), and \\(29 - 26 = 3\\), which is C.\n" +
        "- Going back, if the number drops below 1, **add 26**: C \\(-\\) 5 is \\(3 - 5 = -2\\), and \\(-2 + 26 = 24\\), which is X.\n" +
        "- A big forward shift is a small backward one: moving k forward lands on the same letter as moving \\(26 - k\\) back. A shift of 20 forward is 6 back, which is easier to count.",
      formula: {
        label: "Wrapping round the alphabet",
        latex: "n > 26 \\;\\Rightarrow\\; n - 26 \\qquad n < 1 \\;\\Rightarrow\\; n + 26 \\qquad +k \\equiv -(26 - k)",
        symbols: [
          { symbol: "n", meaning: "the letter number after the shift" },
          { symbol: "k", meaning: "the size of the shift" },
        ],
      },
      authoredExample: {
        prompt: "Each letter moves 9 places forward. What does TWO become?",
        steps: [
          "T: \\(20 + 9 = 29\\), and \\(29 - 26 = 3\\), which is C.",
          "W: \\(23 + 9 = 32\\), and \\(32 - 26 = 6\\), which is F.",
          "O: \\(15 + 9 = 24\\), which is X (no wrap needed).",
        ],
        answer: "CFX",
      },
      selfCheckExample: {
        prompt: "Each letter moves 6 places back. What does CAB become?",
        steps: [
          "C: \\(3 - 6 = -3\\), and \\(-3 + 26 = 23\\), which is W.",
          "A: \\(1 - 6 = -5\\), and \\(-5 + 26 = 21\\), which is U.",
          "B: \\(2 - 6 = -4\\), and \\(-4 + 26 = 22\\), which is V.",
        ],
        answer: "WUV",
      },
      practiceSet: [
        { prompt: "Which letter is 4 places after Y?", answer: "C", method: "\\(25 + 4 = 29\\), and \\(29 - 26 = 3\\)." },
        { prompt: "Which letter is 3 places before B?", answer: "Y", method: "\\(2 - 3 = -1\\), and \\(-1 + 26 = 25\\)." },
        { prompt: "A shift of 20 places forward lands on the same letter as a shift of how many places back?", answer: "6", method: "\\(26 - 20 = 6\\)." },
        { prompt: "Each letter moves 13 places forward. What does SUN become?", answer: "FHA" },
      ],
      pyqExampleId: "d5ddc028-a2b2-43d1-9fee-05c5ea67e965",
      traps: [
        {
          title: "Stopping at Z",
          body:
            "Y + 3 is B, not Z. A letter does not wait at the end of the alphabet: \\(25 + 3 = 28\\), and \\(28 - 26 = 2\\), which is B.",
        },
        {
          title: "Taking a long shift as no rule",
          body:
            "When F turns into X, the gap looks like +18 and feels unlikely. It is the same as 8 back. Try the short way round before you decide the rule is something else.",
        },
      ],
      tricks: [
        {
          title: "Pick the short direction",
          body:
            "For a shift bigger than 13, count the other way: 15 forward is 11 back, 22 forward is 4 back. Fewer steps means fewer slips.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbranlt-numbers",
      name: "Letter pairs that carry a number",
      intuition:
        "Some pairs look like 'KD 15 is related to PI 12'. The letters follow a shift as usual, and the number has a small rule of its own, usually a fixed amount added or taken away. Treat them as two separate puzzles.",
      definition:
        "1. Find the shift on each letter, exactly as for a plain cluster. The two letters may move by different amounts.\n" +
        "2. Find the number's rule separately: subtract the two numbers in each given pair.\n" +
        "3. Check both rules on the second given pair, then apply them to the new term.\n" +
        "- The number is almost never the position of a letter here. Look for a plain +3 or \\(-\\)4 first.",
      authoredExample: {
        prompt: "BG 30 is related to EJ 26. In the same way, HM 18 is related to KP 14. To what is LQ 41 related?",
        steps: [
          "Letters: B (2) to E (5) is +3, G (7) to J (10) is +3. Check: H to K and M to P are +3.",
          "Number: \\(30 - 26 = 4\\) and \\(18 - 14 = 4\\), so the number falls by 4.",
          "LQ 41: L + 3 = O, Q + 3 = T, \\(41 - 4 = 37\\).",
        ],
        answer: "OT 37",
      },
      selfCheckExample: {
        prompt: "DK 9 is related to CI 14, and RW 20 is related to QU 25. To what is MP 7 related?",
        steps: [
          "First letter \\(-1\\) (D to C, R to Q), second letter \\(-2\\) (K to I, W to U), number \\(+5\\).",
          "MP 7: M \\(-\\) 1 = L, P \\(-\\) 2 = N, \\(7 + 5 = 12\\).",
        ],
        answer: "LN 12",
      },
      practiceSet: [
        { prompt: "FA 10 is related to HC 13. Using the same rule, what is TV 21 related to?", answer: "VX 24", method: "Each letter +2, number +3." },
        { prompt: "JN 50 is related to GK 45. Using the same rule, what is SW 33 related to?", answer: "PT 28", method: "Each letter \\(-3\\), number \\(-5\\)." },
        { prompt: "KM 6 is related to NQ 9. Using the same rule, what is BE 15 related to?", answer: "EI 18", method: "First letter +3, second letter +4, number +3." },
      ],
      pyqExampleId: "013944cd-673d-4ed0-9863-03a53aa1c97f",
      traps: [
        {
          title: "Tying the number to the letters",
          body:
            "If the letters move 5 places, the number need not change by 5. In these questions the number keeps its own step, so work it out from the two numbers alone.",
        },
      ],
    },
  ],
};
