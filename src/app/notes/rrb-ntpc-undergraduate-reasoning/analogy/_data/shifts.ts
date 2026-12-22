import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RAN_SHIFTS_NOTE: SubtopicNote = {
  subtopicName: "Letter Shift Patterns",
  title: "Letter Shift Patterns",
  oneLineDefinition:
    "Here each position of the word has its own shift, so you find the shift of every position separately and apply each one to the letter in that position.",
  whyItMatters:
    "Seventeen questions in the bank, twelve EASY and five MODERATE. Eight are four-letter words with a run of shifts such as 3, 4, 5, 6 forward, and nine ask for the pair whose three letters follow three separate shifts. The method is the same: write one shift under each position, then test the options one position at a time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruransh-steps",
      name: "A different shift for each position",
      intuition:
        "When the first letter moves 3 and the second moves 4, the rule is not broken: it is a pattern. Write the four shifts in a row and they usually form a run that rises, falls or takes turns.",
      definition:
        "1. Find the shift of every position in the first pair and write the shifts in a row.\n" +
        "2. Check that the second example pair gives the same row of shifts.\n" +
        "3. Apply each shift to the letter in its own position of the new word, counting round past Z or A where needed.\n" +
        "- Rows that RRB papers use: **rising** (+3, +4, +5, +6), **falling** (\\(-4, -3, -2, -1\\)), **taking turns** (+6, +5, +6, +5) and **halving** (+6, +4, +2, +1). Naming the row helps you check it.\n" +
        "- Wrap round comes up more often here, because the last shifts are the largest: W moved 6 forward is C.",
      authoredExample: {
        prompt:
          "HOME is related to JRQJ in a certain way based on the English alphabetical order. In the same way, CAKE is related to EDOJ. To which of the following is LIST related? (a) NLWY (b) NLVY (c) NKWY (d) MLWY",
        steps: [
          "H to J is +2, O to R is +3, M to Q is +4, E to J is +5.",
          "CAKE to EDOJ: C to E +2, A to D +3, K to O +4, E to J +5. The same row.",
          "L + 2 = N: strike (d). I + 3 = L: strike (c).",
          "S + 4 = W: strike (b). T + 5 = Y.",
        ],
        answer: "(a) NLWY",
      },
      selfCheckExample: {
        prompt: "TRAY is written as POYX. Following the same rule, how is MOST written?",
        steps: [
          "T to P is 4 back, R to O is 3 back, A to Y is 2 back (round past A), Y to X is 1 back.",
          "M moved 4 back is I, O moved 3 back is L.",
          "S moved 2 back is Q, T moved 1 back is S.",
        ],
        answer: "ILQS",
      },
      practiceSet: [
        { prompt: "Move the letters of BIG by +1, +2 and +3 in order.", answer: "CKJ" },
        { prompt: "Move the letters of MUD by \\(-2\\), \\(-2\\) and \\(-3\\) in order.", answer: "KSA" },
        { prompt: "The shifts of a rule are +4, +3, +2. What does PEN become?", answer: "THP" },
        { prompt: "SOFT is related to VSKZ. Write the shift of each position.", answer: "+3, +4, +5, +6", method: "A rising row." },
      ],
      pyqExampleId: "afba19be-115a-4468-93c5-1078b1d26fde",
      traps: [
        {
          title: "Using one shift for the whole word",
          body:
            "If the first letter moves 3, do not apply 3 everywhere. Find the shift of every position in the first pair; in these questions the second position usually differs.",
        },
        {
          title: "Tying a shift to a letter instead of a position",
          body:
            "The shifts belong to positions. In the row +6, +5, +6, +5 the third letter gets +6 even when it is the same letter as the second.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruransh-columns",
      name: "Testing the options column by column",
      intuition:
        "In a 'select the pair' question with three different shifts you never need to work a whole option through. Test one position across all four options; most of them fail on the first or second column.",
      definition:
        "1. From the two given pairs, write the three shifts, for example +4, \\(-2\\), +1.\n" +
        "2. Column one: apply the first shift to the first letter of every option. Strike each option that fails.\n" +
        "3. Column two, then column three, only for the options still standing.\n" +
        "- Each wrong option is usually built to fail in a different column, often by one place (5 back where 6 back was needed). So each test must be exact, not roughly right.\n" +
        "- If two options survive all three columns, you have made a slip: work the shifts out again from the given pairs.",
      authoredExample: {
        prompt:
          "Select the pair that follows the same pattern as the two given pairs. GMK : JIL and PRD : SNE. (a) CUW : FQX (b) HOE : KLF (c) LTB : PPC (d) NXS : QTU",
        steps: [
          "G to J +3, M to I \\(-4\\), K to L +1. PRD to SNE gives the same three shifts.",
          "Column one (+3): C to F, H to K, N to Q pass; L + 3 is O, not P. Strike (c).",
          "Column two (\\(-4\\)): U to Q, X to T pass; O moved 4 back is K, not L. Strike (b).",
          "Column three (+1): W to X passes; S + 1 is T, not U. Strike (d).",
        ],
        answer: "(a) CUW : FQX",
      },
      selfCheckExample: {
        prompt:
          "Which pair follows the same pattern as DKR : HIQ and MSF : QQE? (a) JPW : NOV (b) TEN : XCM (c) AHU : EFS (d) LBY : OZX",
        steps: [
          "The shifts are +4, \\(-2\\), \\(-1\\), on both given pairs.",
          "Column one: L + 4 is P, not O. Strike (d).",
          "Column two: P moved 2 back is N, not O. Strike (a).",
          "Column three: U moved 1 back is T, not S. Strike (c). TEN : XCM passes all three.",
        ],
        answer: "(b) TEN : XCM",
      },
      practiceSet: [
        { prompt: "The shifts are +2, \\(-3\\), +1. Does KPA : MMB follow them?", answer: "Yes", method: "K to M, P to M, A to B." },
        { prompt: "The shifts are \\(-1\\), +5, \\(-2\\). Does RAT : QFS follow them?", answer: "No", method: "T moved 2 back is R, not S." },
        { prompt: "The shifts are +4, \\(-6\\), +2. What does HOG become?", answer: "LII" },
        { prompt: "GLC : LIE and NTE : SQG follow one rule. Write its three shifts.", answer: "+5, \\(-3\\), +2" },
      ],
      pyqExampleId: "61f340ca-c400-4fec-94a7-aa22b2242fcd",
      traps: [
        {
          title: "Near-miss shifts",
          body:
            "Wrong options are built one place off: 5 back where the rule is 6 back, 3 forward where it is 4. Count every column exactly; a rough check lets a decoy through.",
        },
        {
          title: "Working one option at a time",
          body:
            "Working option (a) through all three letters, then (b), and so on wastes time. Test one column across all the options: three quick columns beat four slow rows.",
        },
      ],
    },
  ],
};
