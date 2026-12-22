import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RCL_MIXED_NOTE: SubtopicNote = {
  subtopicName: "Letter, Number and Symbol Groups",
  title: "Letter, Number and Symbol Groups",
  oneLineDefinition:
    "Each option pairs a letters-and-number cluster with a second one, such as GK150 and JN450. In three options the letters shift and the number changes by the same rules, and in one option a single part breaks its rule.",
  whyItMatters:
    "Seven questions in the bank, all from the 2025 shifts and all MODERATE, the hardest page of the chapter. In three of them the odd option breaks the number rule and in four it breaks a letter rule, so neither part can be skipped. Each part is easy alone; the time goes in keeping three checks apart.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrclmi-split",
      name: "Split the pair, then test the number",
      intuition:
        "A pair such as GK150 → JN450 holds three small puzzles: the first letter, the second letter and the number. Pull them apart and solve each on its own; the odd option fails exactly one of them.",
      definition:
        "1. Split each side into its letters and its number: GK and 150, JN and 450.\n" +
        "2. Find the number rule from one option, in the order used for number pairs: a difference, then a ratio (× 2, × 3, ÷ 2, × 1.5), then a square or cube, often of the number plus a small shift.\n" +
        "3. Find each letter's shift: first letter to first letter, second to second, with + or −.\n" +
        "4. Test all three rules on every option. The odd one breaks one rule and keeps the other two.\n" +
        "- The NOTE in the stem applies to the number: use it whole, never digit by digit.",
      formula: {
        label: "The number rules seen in these pairs",
        latex: "m = n + d \\qquad m = k \\times n \\qquad m = (n + c)^2 \\qquad m = 3n - 1",
        symbols: [
          { symbol: "\\(n, m\\)", meaning: "the number on the left and the number on the right" },
          { symbol: "d, k, c", meaning: "fixed numbers, the same in every option" },
        ],
      },
      authoredExample: {
        prompt:
          "Select the odd one out: (a) GK150 → JN450 (b) PB120 → SE360 (c) DT210 → GW630 (d) LM180 → OP560",
        steps: [
          "Number: \\(450 \\div 150 = 3\\). Then \\(120 \\times 3 = 360\\) and \\(210 \\times 3 = 630\\) fit, but \\(180 \\times 3 = 540\\), not 560.",
          "Letters, to be sure the rest fits: G (7) to J (10) is +3 and K (11) to N (14) is +3. P to S, B to E, D to G, T to W, L to O and M to P are all +3 as well.",
          "Only (d) breaks a rule, and it breaks the number rule.",
        ],
        answer: "(d) LM180 → OP560",
      },
      selfCheckExample: {
        prompt: "Select the odd one out: AC14 → DF19, KM31 → NP36, RT22 → UW28, BD40 → EG45.",
        steps: [
          "Letters: every option moves both letters +3 (A to D, C to F; R to U, T to W; and so on).",
          "Number: \\(14 + 5 = 19\\), \\(31 + 5 = 36\\), \\(40 + 5 = 45\\), but \\(22 + 6 = 28\\).",
        ],
        answer: "RT22 → UW28",
      },
      practiceSet: [
        { prompt: "In HP48 → JR96, what happens to the number?", answer: "It is doubled." },
        {
          prompt: "Pairs follow 'right number = left number squared'. Which breaks it: CM12 → DN144 or FQ15 → GR215?",
          answer: "FQ15 → GR215",
          method: "\\(15^2 = 225\\).",
        },
        {
          prompt: "A pair follows the rule 'right number = (left number + 3) squared'. What is the right number when the left is 14?",
          answer: "289",
          method: "\\(17^2 = 289\\).",
        },
        { prompt: "In MV360 → KT180, what are the two letter shifts and what happens to the number?", answer: "−2 and −2; the number is halved." },
      ],
      pyqExampleId: "6b109654-1eed-44b2-8023-b0cbab0c1b09",
      traps: [
        {
          title: "Leaving the number unchecked",
          body: "When every option's letters move by the same shifts, the break is in the number. Finish the number check on all four options before you decide.",
        },
        {
          title: "Squaring the number and then adding",
          body: "\\((n + 2)^2\\) and \\(n^2 + 2\\) are different rules. For 10 the first gives 144 and the second gives 102. Read which one the given options use.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrclmi-letters",
      name: "When a letter breaks the rule",
      intuition:
        "Often the number rule holds in all four options and the first letters all move the same way, so the whole question rests on the second letter. That is also where the wrap past Z sits most often, and where most slips happen.",
      definition:
        "1. Check the number rule on all four options first; when it holds everywhere, the letters decide.\n" +
        "2. Find the first letter's shift on all four options, then the second letter's.\n" +
        "3. For a forward shift, take the right letter's position minus the left letter's. If the answer is negative, add 26.\n" +
        "4. For a backward shift, take the left minus the right, and add 26 if it is negative.\n" +
        "- In all four such questions of the bank, every option moved its first letter by the same amount and the break was in the second letter. Check the first letter anyway: the pattern is common, not a rule.",
      formula: {
        label: "A shift across the wrap",
        latex: "s = r - l \\qquad s < 0 \\Rightarrow s + 26",
        symbols: [
          { symbol: "\\(l, r\\)", meaning: "the positions of the left letter and the right letter" },
          { symbol: "s", meaning: "the forward shift from the left letter to the right letter" },
        ],
      },
      authoredExample: {
        prompt:
          "Select the odd one out: (a) KW55 → MA110 (b) DY32 → FC64 (c) RU47 → TZ94 (d) HX28 → JB56",
        steps: [
          "Number: each is doubled (55 to 110, 32 to 64, 47 to 94, 28 to 56), so the letters decide.",
          "First letters: K to M, D to F, R to T, H to J are all +2.",
          "Second letters: W (23) to A (1) is \\(1 - 23 = -22\\), and \\(-22 + 26 = 4\\), so +4. Y (25) to C (3) is +4. X (24) to B (2) is +4. U (21) to Z (26) is +5.",
        ],
        answer: "(c) RU47 → TZ94",
      },
      selfCheckExample: {
        prompt: "Select the odd one out: PE70 → NB140, WH35 → UE70, CD62 → AA124, JK45 → HG90.",
        steps: [
          "Every number is doubled, and every first letter moves back 2 (P to N, W to U, C to A, J to H).",
          "Second letters: E to B, H to E and D to A move back 3, but K (11) to G (7) moves back 4.",
        ],
        answer: "JK45 → HG90",
      },
      practiceSet: [
        { prompt: "What is the forward shift from X to C?", answer: "+5", method: "\\(3 - 24 = -21\\), and \\(-21 + 26 = 5\\)." },
        { prompt: "Counting back from B, how many places away is W?", answer: "5", method: "\\(2 - 23 = -21\\), and \\(-21 + 26 = 5\\) going back." },
        { prompt: "Which letter is 7 places after T?", answer: "A", method: "\\(20 + 7 = 27\\), and \\(27 - 26 = 1\\)." },
        {
          prompt: "QG → SJ moves its letters +2 and +3. Does LY → NB move them the same way?",
          answer: "Yes",
          method: "L to N is +2, and Y (25) to B (2) is \\(2 - 25 + 26 = 3\\).",
        },
      ],
      pyqExampleId: "7a2f1d98-95b7-45a0-87a1-b11c39d1ee7a",
      traps: [
        {
          title: "Taking W to A as a jump of 22",
          body: "W to A is +4 going forward past Z, not a step of −22. When the shifts in the other options are small, the wrapped one is small too.",
        },
        {
          title: "Checking only the first letter",
          body: "The first letters usually move alike in all four options, so they rarely separate them. Give the second letter the same care, since that is where the odd option most often breaks.",
        },
      ],
    },
  ],
};
