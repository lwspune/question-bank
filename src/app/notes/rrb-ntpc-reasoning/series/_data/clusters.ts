import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RSE_CLUSTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Clusters",
  title: "Letter Clusters",
  oneLineDefinition:
    "A term such as KUO 5 is two series in one: read each letter column on its own by letter positions, counting on past Z to A, then read the number on its own.",
  whyItMatters:
    "Forty-eight questions, a third of the chapter and its largest page. In 31 every letter moves by the same small step, in eight the step is 6 or more and runs round past Z, in five the columns move differently, and in four the number has no fixed step. The page has 15 MODERATE rows, and 14 of them come from those last three kinds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrsecl-same",
      name: "One step for every letter",
      intuition:
        "Give each letter its place in the alphabet, A = 1 up to Z = 26. A cluster series is then three small number series standing side by side, one for each column, with a fourth series of plain numbers after them.",
      definition:
        "- Anchor positions to carry in your head: E 5, J 10, O 15, T 20, Y 25 (the word **EJOTY**). Every other letter is one or two away from one of these.\n" +
        "- Position counted from Z backwards: 27 minus the position from A. So A is 26th from Z, and M (13) is 14th.\n" +
        "- Read the first letters of every term down the series, then the second letters, then the third. In most RRB clusters one step moves all three columns.\n" +
        "- Past the end, carry on round: a forward count above 26 loses 26 (Y + 3 is 28, so B), and a backward count below 1 gains 26.\n" +
        "- Then work the number half by the gap methods of the earlier pages, and pick the option where both halves fit.",
      formula: {
        label: "Wrapping round the alphabet",
        latex: "p > 26 \\Rightarrow p - 26, \\qquad p < 1 \\Rightarrow p + 26",
        symbols: [{ symbol: "\\(p\\)", meaning: "the letter position you reached by counting" }],
      },
      authoredExample: {
        prompt: "Which cluster should come in place of ? in the series BFK 3, EIN 9, HLQ 15, KOT 21, ?",
        steps: [
          "First letters B, E, H, K move forward 3, so N comes next.",
          "Second letters F, I, L, O move forward 3, so R. Third letters K, N, Q, T move forward 3, so W.",
          "The numbers rise by 6: \\(21 + 6 = 27\\).",
        ],
        answer: "NRW 27",
      },
      selfCheckExample: {
        prompt: "Which cluster should come in place of ? in the series WRM 50, TOJ 46, QLG 42, NID 38, ?",
        steps: [
          "Every letter moves back 3: W, T, Q, N, K; R, O, L, I, F; M, J, G, D, A.",
          "The numbers fall by 4: \\(38 - 4 = 34\\).",
        ],
        answer: "KFA 34",
      },
      practiceSet: [
        { prompt: "Which cluster should come in place of ? in the series DMS 4, FOU 9, HQW 14, JSY 19, ?", answer: "LUA 24 (every letter forward 2, Y wraps to A)" },
        { prompt: "Which cluster should come in place of ? in the series PXB 70, OWA 61, NVZ 52, MUY 43, ?", answer: "LTX 34 (every letter back 1, numbers down 9)" },
        { prompt: "What is the position of the letter R when the alphabet is counted from Z backwards?", answer: "9th (27 minus 18)" },
      ],
      pyqExampleId: "3b58f619-c896-453f-a5e7-2765b3f878dd",
      tricks: [
        {
          title: "Cut the options with one column",
          body:
            "Work out the first letter and the number, then strike every option that misses either. Often one option is left. When two survive, they differ in a later column: work that one column too. Never mark an answer on the first column alone.",
        },
      ],
      traps: [
        {
          title: "Trusting one column",
          body:
            "Options are built to share the first letter and often the number as well, so the right answer differs from a wrong one only in the second or third letter. Check all three columns before you mark.",
        },
        {
          title: "Running off the end of the alphabet",
          body:
            "There is no letter after Z in a series: count on to A. Y moved forward 3 lands on B, because 25 + 3 = 28 and 28 minus 26 is 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsecl-wrap",
      name: "Big steps that wrap past Z",
      intuition:
        "A step of 14 or 15 looks hard, but on a 26-letter circle a step forward of 15 is the same as a step back of 11, and forward 14 is back 12. Count whichever way is shorter.",
      definition:
        "- Forward \\(k\\) places is the same as back \\(26 - k\\) places.\n" +
        "- Find the step once from positions: C (3) to R (18) is forward 15, which is back 11.\n" +
        "- Apply the short form to the last term of each column. In the bank, a big-step series still uses one step for all three columns.\n" +
        "- Land quickly with the EJOTY anchors: W (23) forward 7 is 30, minus 26 is 4, so D.",
      formula: {
        label: "Forward and back on the circle",
        latex: "+k \\text{ places} = -(26 - k) \\text{ places}",
      },
      authoredExample: {
        prompt: "Which cluster should come in place of ? in the series CKS 6, RZH 12, GOW 18, VDL 24, ?",
        steps: [
          "C (3) to R (18) is forward 15, the same as back 11. Check it on another pair: R (18) back 11 is 7, G.",
          "First column: V (22) back 11 is 11, K.",
          "Second column: D (4) back 11 is \\(-7\\); add 26 to get 19, S.",
          "Third column: L (12) back 11 is 1, A.",
          "The numbers rise by 6: \\(24 + 6 = 30\\).",
        ],
        answer: "KSA 30",
      },
      selfCheckExample: {
        prompt: "Which cluster should come in place of ? in the series HUB 9, ANU 18, TGN 27, MZG 36, ?",
        steps: [
          "H (8) to A (1) is back 7, and every column moves back 7.",
          "M (13) back 7 is 6, F. Z (26) back 7 is 19, S. G (7) back 7 is 0; add 26 to get 26, Z.",
          "The numbers rise by 9: \\(36 + 9 = 45\\).",
        ],
        answer: "FSZ 45",
      },
      practiceSet: [
        { prompt: "Which cluster should come in place of ? in the series JMP 2, XAD 5, LOR 8, ZCF 11, ?", answer: "NQT 14 (forward 14, the same as back 12)" },
        { prompt: "A letter series moves forward 18 places at each step. How many places back is the same move?", answer: "8 places back" },
        { prompt: "Which letter is 9 places after U, counting on past Z?", answer: "D (21 + 9 = 30, and 30 minus 26 is 4)" },
      ],
      pyqExampleId: "4c95afe3-e370-4c26-8a3a-da29b1bce383",
      traps: [
        {
          title: "Adding 26 when you should take it away",
          body:
            "A forward count that passes 26 loses 26. Only a backward count that falls below 1 gains 26. Mixing the two lands on a letter that no option holds, or worse, on one that a wrong option holds.",
        },
        {
          title: "Counting the starting letter",
          body:
            "Forward 3 from Q is T: count R, S, T. Counting Q itself as the first step gives S, one letter short.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsecl-mixed",
      name: "Columns with their own steps, and clusters that take turns",
      intuition:
        "Sometimes each column keeps its own step: the first letter moves back 3, the second back 2, the third back 1. Less often two cluster series take turns, and the missing term carries on from the term two places before it.",
      definition:
        "- Find the step of each column on its own before you assume they match.\n" +
        "- Patterns such as back 3, back 2, back 1 across the columns are common; a column can also stay still.\n" +
        "- If a column has no steady step from term to term, compare the 1st term with the 3rd and the 2nd with the 4th. If those pairs share a step, the series takes turns, and the 5th term follows the 3rd.",
      authoredExample: {
        prompt: "Which cluster should come in place of ? in the series ZKP 3, XJP 8, VIP 13, THP 18, ?",
        steps: [
          "First letters Z, X, V, T move back 2, so R.",
          "Second letters K, J, I, H move back 1, so G. Third letters stay P.",
          "The numbers rise by 5: \\(18 + 5 = 23\\).",
        ],
        answer: "RGP 23",
      },
      selfCheckExample: {
        prompt: "Which cluster should come in place of ? in the series CFJ 4, MPR 8, EHL 12, ORT 16, ?",
        steps: [
          "C to M to E has no steady step, so compare every other term: CFJ to EHL is forward 2 in each column, and MPR to ORT is forward 2 as well.",
          "The 5th term follows EHL: forward 2 gives GJN.",
          "The numbers rise by 4: 20.",
        ],
        answer: "GJN 20",
      },
      practiceSet: [
        { prompt: "Which cluster should come in place of ? in the series BDF 10, EGH 20, HJJ 30, KML 40, ?", answer: "NPN 50 (forward 3, forward 3, forward 2)" },
        { prompt: "Which cluster should come in place of ? in the series TAZ 1, SCW 3, RET 5, QGQ 7, ?", answer: "PIN 9 (back 1, forward 2, back 3)" },
      ],
      pyqExampleId: "62477f3b-3c6f-4ecd-92e9-88b3c6c9ef42",
      traps: [
        {
          title: "Giving every column the first column's step",
          body:
            "In BDF, EGH, HJJ the first two columns move forward 3 but the third moves forward 2. Using 3 for the third column gives the wrong last letter, and the options are built around that slip.",
        },
        {
          title: "Following the wrong term in a series that takes turns",
          body:
            "When two series alternate, the 5th term continues the 1st and 3rd terms. Building it from the 4th term mixes the two series.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsecl-numbers",
      name: "When the number half has its own pattern",
      intuition:
        "The letters can be easy while the number grows unevenly. Treat the numbers as a small number series of their own and use the gap checks: second differences first, then products.",
      definition:
        "- Write the number gaps. Gaps that rise by 1, such as 2, 3, 4, mean the next gap is 5.\n" +
        "- Numbers like 6, 12, 20, 30 are products of neighbours: \\(2 \\times 3, 3 \\times 4, 4 \\times 5, 5 \\times 6\\). The next is \\(6 \\times 7 = 42\\).\n" +
        "- Options often carry the right letters with a wrong number, so finish the number before you choose.",
      formula: {
        label: "Product of two neighbours",
        latex: "n(n+1)",
        symbols: [{ symbol: "\\(n\\)", meaning: "1, 2, 3, ... in turn, giving 2, 6, 12, 20, 30, 42" }],
      },
      authoredExample: {
        prompt: "Which cluster should come in place of ? in the series AGM 1, CIO 3, EKQ 6, GMS 10, ?",
        steps: [
          "Every letter moves forward 2: A, C, E, G, I; G, I, K, M, O; M, O, Q, S, U. The letters are IOU.",
          "The number gaps are 2, 3, 4, so the next gap is 5: \\(10 + 5 = 15\\).",
        ],
        answer: "IOU 15",
      },
      selfCheckExample: {
        prompt: "Which cluster should come in place of ? in the series PLH 6, OKG 12, NJF 20, MIE 30, ?",
        steps: [
          "Every letter moves back 1, giving LHD.",
          "The numbers are \\(2 \\times 3, 3 \\times 4, 4 \\times 5, 5 \\times 6\\), so next is \\(6 \\times 7 = 42\\).",
        ],
        answer: "LHD 42",
      },
      practiceSet: [
        { prompt: "In a cluster series the numbers run 4, 5, 7, 10, 14. What number comes next?", answer: "19 (gaps 1, 2, 3, 4, then 5)" },
        { prompt: "Which cluster should come in place of ? in the series WQK 2, YSM 6, AUO 12, CWQ 20, ?", answer: "EYS 30 (letters forward 2; numbers \\(5 \\times 6\\))" },
      ],
      pyqExampleId: "45b1de4e-74c9-4e38-b2b9-46a52307c9f5",
      traps: [
        {
          title: "Choosing on the letters alone",
          body:
            "Two options can carry the same correct letters with different numbers. A fixed step on numbers whose gaps grow picks the wrong one, so test the gaps of the number half too.",
        },
      ],
    },
  ],
};
