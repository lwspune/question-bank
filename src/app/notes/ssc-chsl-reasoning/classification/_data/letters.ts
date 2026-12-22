import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RCL_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Classification",
  title: "Letter Classification",
  oneLineDefinition:
    "A letter classification gives four letter clusters, three built by the same steps through the alphabet and one built differently, and asks for the one that is different.",
  whyItMatters:
    "Ten questions in the bank, nine from the 2024 shifts and one from the 2025 shifts; nine are EASY and one MODERATE. Five use forward steps only and five use steps that change direction. Every one is settled by writing letter positions and comparing steps, so fast recall of the positions is worth more here than anything else.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrclle-positions",
      name: "Letter positions, opposite letters and the wrap",
      intuition:
        "Every letter question turns letters into numbers: A is 1 and Z is 26. Once you can name any letter's position in a second, and count past Z or back past A without losing your place, the rest is simple arithmetic.",
      definition:
        "- **Positions:** A = 1, B = 2, and so on to Z = 26. Learn the anchors **EJOTY**: E = 5, J = 10, O = 15, T = 20, Y = 25. R is two before T, so R = 18.\n" +
        "- **Opposite letters** are the same distance from the two ends: A and Z, B and Y, M and N. Their positions always add to 27.\n" +
        "- **Position from the end:** the k-th letter from Z is at position \\(27 - k\\).\n" +
        "- **The wrap:** after Z comes A again. A position above 26 loses 26; a position below 1 gains 26.\n" +
        "- Count steps from the letter you start on: 3 places after K means L, M, N, so the answer is N.",
      formula: {
        label: "Opposites and the wrap",
        latex: "\\text{opposite of } n = 27 - n \\qquad n > 26 \\Rightarrow n - 26 \\qquad n < 1 \\Rightarrow n + 26",
        symbols: [{ symbol: "n", meaning: "a letter's position, from A = 1 to Z = 26" }],
      },
      authoredExample: {
        prompt: "Which letter is 8 places after U, and which letter is 5 places before C?",
        steps: [
          "U = 21, and \\(21 + 8 = 29\\). That is past 26, so \\(29 - 26 = 3\\), which is C.",
          "C = 3, and \\(3 - 5 = -2\\). That is below 1, so \\(-2 + 26 = 24\\), which is X.",
        ],
        answer: "C and X",
      },
      selfCheckExample: {
        prompt: "Which letter is opposite to M, and which is the 10th letter from the end of the alphabet?",
        steps: ["M = 13, and \\(27 - 13 = 14\\), which is N.", "The 10th from the end is at \\(27 - 10 = 17\\), which is Q."],
        answer: "N and Q",
      },
      practiceSet: [
        { prompt: "What is the position of R in the alphabet?", answer: "18", method: "T = 20, and R is two letters before T." },
        { prompt: "Which letter is 6 places after W?", answer: "C", method: "\\(23 + 6 = 29\\), and \\(29 - 26 = 3\\)." },
        { prompt: "Which letter is opposite to G?", answer: "T", method: "\\(27 - 7 = 20\\)." },
        { prompt: "Which letter is 4 places before B?", answer: "X", method: "\\(2 - 4 = -2\\), and \\(-2 + 26 = 24\\)." },
      ],
      traps: [
        {
          title: "Starting the count on the letter you stand on",
          body: "3 places after K is N (L, M, N), not M. Start counting from the letter after the one you stand on, or simply add 3 to K's position 11.",
        },
        {
          title: "Adding opposite positions to 26",
          body: "Opposite positions add to 27, not 26: A (1) and Z (26), D (4) and W (23). With 26 every answer comes out one letter short.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrclle-forward",
      name: "Forward steps: fixed or growing",
      intuition:
        "Most letter clusters are built by moving forward through the alphabet in steps. Write each step as a number and the three clusters that belong together show the same list of steps; the odd one shows a different list.",
      definition:
        "1. Write each letter's position under it.\n" +
        "2. Write the steps between neighbours: in DGK the steps are +3 and +4.\n" +
        "3. Do this for two options. If their steps match, that is the rule; test the other two against it. If they differ, a third option tells you which of the two is odd.\n" +
        "4. Steps may be fixed (+4, +4) or grow by a rule (+1, +3, +5, +7, the odd numbers).\n" +
        "- A step that passes Z wraps to A: V (22) to B (2) is +6, since \\(2 + 26 - 22 = 6\\).\n" +
        "- The stem's NOTE says the answer is not about vowels, consonants or where they sit. Ignore them.",
      authoredExample: {
        prompt: "Select the odd one out: (a) BFK (b) HLQ (c) MQV (d) RVZ",
        steps: [
          "BFK: B (2), F (6), K (11). Steps +4, +5.",
          "HLQ: H (8), L (12), Q (17). Steps +4, +5. The rule is +4 then +5.",
          "MQV: M (13), Q (17), V (22). Steps +4, +5, so it fits.",
          "RVZ: R (18), V (22), Z (26). Steps +4, +4, so it breaks the rule.",
        ],
        answer: "(d) RVZ",
      },
      selfCheckExample: {
        prompt: "Select the odd one out: CDGL, KLOT, PQTY, FGJP.",
        steps: [
          "CDGL: 3, 4, 7, 12, steps +1, +3, +5. KLOT: 11, 12, 15, 20, steps +1, +3, +5. PQTY: 16, 17, 20, 25, steps +1, +3, +5.",
          "FGJP: 6, 7, 10, 16, steps +1, +3, +6.",
        ],
        answer: "FGJP",
      },
      practiceSet: [
        { prompt: "What are the steps in NQU?", answer: "+3, +4", method: "N (14), Q (17), U (21)." },
        {
          prompt: "Select the odd one out: JMO, SVX, DGI, PSV.",
          answer: "PSV",
          method: "The others go +3 then +2; PSV goes +3 then +3.",
        },
        { prompt: "Write the three-letter cluster that starts at W and moves +6, +6.", answer: "WCI", method: "W (23) + 6 = 29, which wraps to C (3); C + 6 = I (9)." },
        { prompt: "Write the four-letter cluster that starts at E and moves +2, +4, +6.", answer: "EGKQ", method: "E (5), G (7), K (11), Q (17)." },
      ],
      pyqExampleId: "1ad99850-4cee-4f69-a07b-5173f76f00a6",
      traps: [
        {
          title: "Trusting a matching first step",
          body: "Wrong options are often built to match the first step and miss the second. In BFK and BFL both first steps are +4, but the second steps are +5 and +6. Check every step.",
        },
        {
          title: "Reading a wrap as a step back",
          body: "From X (24) to C (3) is +5 going forward past Z, not a step of −21. When the next letter sits early in the alphabet, add 26 to its position before you subtract.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrclle-direction",
      name: "Steps that change direction, and letters two apart",
      intuition:
        "Some clusters move forward and then back, or repeat a letter. Others are built in pairs, with the first letter tied to the third and the second to the fourth. Give every step a sign, and if neighbours show nothing, compare letters two places apart.",
      definition:
        "1. Write signed steps: + for forward, − for back, 0 for a repeated letter. In TOR the steps are −5, +3.\n" +
        "2. Compare the signed lists. +5, −2 and +5, +2 are different rules, even though the sizes match.\n" +
        "3. In a four-letter cluster where neighbours show no pattern, compare the 1st letter with the 3rd and the 2nd with the 4th.\n" +
        "4. Then check opposite letters (positions adding to 27) between the 1st and 2nd letter.\n" +
        "- Going back past A wraps to Z: two places before B is Z.",
      authoredExample: {
        prompt: "Select the odd one out: (a) TOR (b) KFI (c) NIL (d) GBF",
        steps: [
          "TOR: T (20), O (15), R (18). Steps −5, +3.",
          "KFI: K (11), F (6), I (9). Steps −5, +3. NIL: N (14), I (9), L (12). Steps −5, +3.",
          "GBF: G (7), B (2), F (6). Steps −5, +4.",
        ],
        answer: "(d) GBF",
      },
      selfCheckExample: {
        prompt: "Select the odd one out: DWFU, KPMN, BYDV, HSJQ.",
        steps: [
          "Neighbour steps differ a lot, so compare 1st with 3rd and 2nd with 4th.",
          "DWFU: D to F is +2, W to U is −2. KPMN: K to M +2, P to N −2. HSJQ: H to J +2, S to Q −2.",
          "BYDV: B to D is +2, but Y (25) to V (22) is −3.",
        ],
        answer: "BYDV",
      },
      practiceSet: [
        { prompt: "What are the signed steps in WRU?", answer: "−5, +3", method: "W (23), R (18), U (21)." },
        {
          prompt: "Select the odd one out: CAE, JHL, RPT, WUX.",
          answer: "WUX",
          method: "The others go −2 then +4; WUX goes −2 then +3.",
        },
        { prompt: "Are F and U opposite letters?", answer: "Yes", method: "F (6) and U (21) add to 27." },
        {
          prompt: "In AYCW, what are the steps from the 1st letter to the 3rd and from the 2nd to the 4th?",
          answer: "+2 and −2",
          method: "A to C is +2; Y (25) to W (23) is −2.",
        },
      ],
      pyqExampleId: "324d2e0b-6bcc-47ff-b8f3-08266664cc68",
      traps: [
        {
          title: "Dropping the sign",
          body: "HMK goes +5, −2 and HMO goes +5, +2. Written without signs both read '5 and 2', and the odd one hides. Always write + or −.",
        },
        {
          title: "Comparing only neighbours in a four-letter cluster",
          body: "When neighbour steps jump around with no pattern, the rule often links the 1st letter to the 3rd and the 2nd to the 4th. Try that before you give up on the question.",
        },
      ],
    },
  ],
};
