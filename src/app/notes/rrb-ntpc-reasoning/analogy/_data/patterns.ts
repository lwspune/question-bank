import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RAN_PATTERNS_NOTE: SubtopicNote = {
  subtopicName: "Letter Patterns and Rearrangement",
  title: "Letter Patterns and Rearrangement",
  oneLineDefinition:
    "When the letters of a cluster do not all move by the same amount, each position has its own shift, or the letters are only moved to new places in the word.",
  whyItMatters:
    "Thirty-five questions in the bank, twenty-six EASY and nine MODERATE. Twenty-nine give each position its own shift, often a run such as +1, +2, +3, +4, and six keep the same letters and only reorder them. The skill is the same for both: write what happens at each position, test it on the second pair, and strike out options one letter at a time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbranlp-steps",
      name: "Shifts that grow or shrink by a fixed step",
      intuition:
        "Write the shift under every letter of the given pair. Often the shifts form a run: +1, +2, +3, +4, or +6, +5, +4, +3. Once you see the run, the shift for each position is known and the answer follows.",
      definition:
        "1. Under each letter of the first pair, write its shift (a forward move is +, a backward move is \\(-\\)).\n" +
        "2. Look at the row of shifts. Common runs: **+1, +2, +3, +4**; **\\(-4\\), \\(-3\\), \\(-2\\), \\(-1\\)**; **+2, +4, +6, +8**; signs that take turns, such as **+1, \\(-2\\), +3, \\(-4\\)**.\n" +
        "3. Check the same row of shifts on the second pair. Both pairs must give it.\n" +
        "4. Apply each shift to the letter in the same position of the new cluster.",
      authoredExample: {
        prompt:
          "HOME is related to IQPI, and BAKE is related to CCNI. In the same way, to which cluster is SLID related?",
        steps: [
          "HOME to IQPI: H to I is +1, O to Q is +2, M to P is +3, E to I is +4.",
          "BAKE to CCNI: B + 1 = C, A + 2 = C, K (11) + 3 = N (14), E + 4 = I. The run +1, +2, +3, +4 holds.",
          "SLID: S + 1 = T, L (12) + 2 = N (14), I (9) + 3 = L (12), D (4) + 4 = H (8).",
        ],
        answer: "TNLH",
      },
      selfCheckExample: {
        prompt: "PINE is related to LFLD. In the same way, to which cluster is WORK related?",
        steps: [
          "P (16) to L (12) is \\(-4\\), I (9) to F (6) is \\(-3\\), N (14) to L (12) is \\(-2\\), E to D is \\(-1\\).",
          "WORK: W (23) \\(-\\) 4 = S, O (15) \\(-\\) 3 = L, R (18) \\(-\\) 2 = P, K (11) \\(-\\) 1 = J.",
        ],
        answer: "SLPJ",
      },
      practiceSet: [
        { prompt: "The shifts on three letters are +2, +4, +6. What does CAT become?", answer: "EEZ" },
        {
          prompt: "FLAG is related to GJDC by the shifts +1, \\(-2\\), +3, \\(-4\\). What is MINT related to by the same shifts?",
          answer: "NGQP",
        },
        { prompt: "RIDE is related to WMGG. Write the four shifts in order.", answer: "+5, +4, +3, +2" },
        { prompt: "The shifts are +5, +4, +3, +2. What does LAMP become?", answer: "QEPR" },
      ],
      pyqExampleId: "e5d2f3ff-3791-4cf1-80c3-06797fc5ad58",
      traps: [
        {
          title: "Trusting a run seen in one pair",
          body:
            "A row of shifts like +1, +2, +3 can appear in one pair by chance. Every question gives two pairs: the rule is the row that both of them share.",
        },
        {
          title: "Losing the minus signs",
          body:
            "In a run such as +1, \\(-2\\), +3, \\(-4\\), moving the second letter 2 forward instead of 2 back gives a printed wrong option. Write the signs down, not only the sizes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbranlp-own",
      name: "Each position keeps its own shift",
      intuition:
        "Sometimes the shifts form no run at all: +2, +3, +2, +3, or +4, +3, \\(-4\\), \\(-3\\), or just four unrelated numbers. You do not need to explain them. Each position keeps its shift, and that is the whole rule.",
      definition:
        "- Write the shift at each position for both given pairs. If the two rows agree, that row is the rule, whatever it looks like.\n" +
        "- Rows that repeat (**+2, +3, +2, +3**), rows that mirror (**+4, +3, \\(-4\\), \\(-3\\)**) and rows with no pattern are all used.\n" +
        "- **'Select the pair that follows the same pattern':** work out only the FIRST letter of every option. Most options die there. Then test the second letter on what is left, and so on.\n" +
        "- A shift that runs past Z or before A wraps round, as on the previous page.",
      authoredExample: {
        prompt: "MIST is related to OFUQ, and CAKE is related to EXMB. In the same way, to which cluster is BOLD related?",
        steps: [
          "MIST to OFUQ: M to O is +2, I (9) to F (6) is \\(-3\\), S to U is +2, T (20) to Q (17) is \\(-3\\).",
          "CAKE to EXMB: C + 2 = E, A \\(-\\) 3 wraps to X, K + 2 = M, E \\(-\\) 3 = B. The row +2, \\(-3\\), +2, \\(-3\\) holds.",
          "BOLD: B + 2 = D, O (15) \\(-\\) 3 = L, L (12) + 2 = N, D (4) \\(-\\) 3 = A.",
        ],
        answer: "DLNA",
      },
      selfCheckExample: {
        prompt:
          "GUN : JSQ and KEY : NCB follow one pattern. Which pair follows it? (a) PAD : SYG (b) PAD : SYF (c) TOP : WMR (d) RAT : UZW",
        steps: [
          "GUN to JSQ is +3, \\(-2\\), +3. KEY to NCB: K + 3 = N, E \\(-\\) 2 = C, Y + 3 wraps to B. Same row.",
          "PAD: P + 3 = S, A \\(-\\) 2 wraps to Y, D + 3 = G, so PAD : SYG. That is (a), and (b) fails at the last letter.",
          "TOP gives WMS, not WMR. RAT gives UYW, not UZW.",
        ],
        answer: "(a) PAD : SYG",
      },
      practiceSet: [
        { prompt: "DUST is related to FXUW (shifts +2, +3, +2, +3). What is LOAN related to by the same shifts?", answer: "NRCQ" },
        { prompt: "The shifts are +3, \\(-3\\), +3. What does PEN become?", answer: "SBQ" },
        { prompt: "HAND is related to KCKB. Write the four shifts in order.", answer: "+3, +2, \\(-3\\), \\(-2\\)" },
        { prompt: "The shifts are +1, +1, \\(-1\\), \\(-1\\). What does ROSE become?", answer: "SPRD" },
      ],
      pyqExampleId: "1a6db356-a61d-4bb4-a110-cae048d6e5db",
      traps: [
        {
          title: "Assuming one shift for all",
          body:
            "If the first letter moves +2, do not apply +2 to the rest. The second letter may move by a different amount. Measure every position before you build the answer.",
        },
        {
          title: "Forgetting to wrap inside a pattern",
          body:
            "A pattern can carry one letter past Z while the others stay inside. Y + 3 is B, and an option that prints Z or a blank there is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbranlp-moved",
      name: "Letters moved, not changed",
      intuition:
        "If the second word is made of the same letters as the first, nothing has been shifted along the alphabet. The letters have only changed places. Number the places 1, 2, 3, 4 and the rule becomes a new order of those numbers.",
      definition:
        "1. Check that each word in the pair or triad uses the same letters. If so, stop counting alphabet positions.\n" +
        "2. Number the letters of the first word 1, 2, 3, 4 and write the next word as a list of those numbers. Common orders:\n" +
        "- **4, 1, 2, 3**: the last letter moves to the front.\n" +
        "- **2, 3, 4, 1**: the first letter moves to the end.\n" +
        "- **2, 1, 4, 3**: swap each neighbouring pair.\n" +
        "- **3, 4, 1, 2**: swap the two halves.\n" +
        "- **4, 3, 2, 1**: reverse the word.\n" +
        "3. In a triad, the third word may be built from the first word or from the second. Test both.\n" +
        "4. Apply the same orders to the option's first word and compare.",
      authoredExample: {
        prompt: "WORD becomes OWDR, and OWDR becomes DROW. Apply the same two steps to CASH.",
        steps: [
          "WORD to OWDR is the order 2, 1, 4, 3: each neighbouring pair is swapped.",
          "Number OWDR 1, 2, 3, 4 (O, W, D, R). DROW is D, R, O, W, the order 3, 4, 1, 2: the halves are swapped.",
          "CASH: swap the pairs to get ACHS, then swap the halves of ACHS to get HSAC.",
        ],
        answer: "ACHS, then HSAC",
      },
      selfCheckExample: {
        prompt: "BELT becomes TBEL, and TBEL becomes LTBE. Apply the same steps to FISH.",
        steps: ["Each step moves the last letter to the front.", "FISH to HFIS, then HFIS to SHFI."],
        answer: "HFIS, then SHFI",
      },
      practiceSet: [
        { prompt: "Write the letters of MOST in the order 4, 3, 2, 1.", answer: "TSOM" },
        { prompt: "GATE becomes ATEG. What does RING become under the same move?", answer: "INGR", method: "The first letter moves to the end." },
        { prompt: "Swap the two halves of the word PLAY.", answer: "AYPL" },
        { prompt: "COLD becomes CLOD. Which two positions were swapped?", answer: "The 2nd and the 3rd" },
      ],
      pyqExampleId: "6384acc6-4594-4148-a831-d177ff18353a",
      traps: [
        {
          title: "Shifting letters that were only moved",
          body:
            "If DEAL and LEAD share every letter, there is no alphabet shift to find. Counting places from D to L wastes the time and gives a rule that fails on the next word.",
        },
        {
          title: "Building step two from the wrong word",
          body:
            "In a triad A-B-C, the third word may come from the second word or straight from the first. If one reading fails on the second given triad, try the other before giving up.",
        },
      ],
    },
  ],
};
