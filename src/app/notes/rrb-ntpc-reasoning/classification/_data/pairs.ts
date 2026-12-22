import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RCL_PAIRS_NOTE: SubtopicNote = {
  subtopicName: "Letter and Number Pairs",
  title: "Letter and Number Pairs",
  oneLineDefinition:
    "A pair such as QS-TV is four letters: read the gaps inside each cluster and the gap between them, and the odd pair breaks one of them. A number pair is a rule from the first number to the second.",
  whyItMatters:
    "Twenty-six questions in the bank, 24 EASY and 2 MODERATE: 25 letter-cluster pairs and one number-pair question. Every letter pair gives way to one of two readings taught here, as a run of four letters or as a shifted copy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrclpa-run",
      name: "Reading a pair as one run of four letters",
      intuition:
        "Drop the hyphen and QS-TV is just Q, S, T, V: a four-letter series with three steps. Most pairs in the bank are built this way.",
      definition:
        "- Write the four positions and the three steps between them. QS-TV is 17, 19, 20, 22, so +2, +1, +2.\n" +
        "- Common patterns: a repeating gap (+2, +1, +2 or +3, +2, +3) and an even run (+2, +2, +2).\n" +
        "- Three pairs share all three steps. The odd pair differs in one of them, very often the middle one, which is the step across the hyphen.\n" +
        "- A run can go backwards: SR-QP is −1, −1, −1.\n" +
        "- **Speed move**: the inside gaps (steps 1 and 3) are often the same in all four options, so check the middle step of every option first.",
      authoredExample: {
        prompt: "Find the odd one out: (a) AE-FJ (b) MQ-RV (c) HL-MQ (d) DH-JN",
        steps: [
          "Positions: A1 E5 F6 J10; M13 Q17 R18 V22; H8 L12 M13 Q17; D4 H8 J10 N14.",
          "Inside each cluster the gap is +4 in all four, so that does not decide.",
          "Middle step: E to F is +1, Q to R is +1, L to M is +1, but H to J is +2.",
        ],
        answer: "(d) DH-JN",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: (a) TS-RQ (b) KJ-IH (c) FE-DB (d) WV-UT",
        steps: [
          "TS-RQ is 20, 19, 18, 17: −1, −1, −1. KJ-IH and WV-UT run the same way.",
          "FE-DB is 6, 5, 4, 2: −1, −1, −2. C is skipped.",
        ],
        answer: "(c) FE-DB",
      },
      practiceSet: [
        { prompt: "Write the three steps of the letter-cluster pair EG-HJ.", answer: "+2, +1, +2", method: "E5, G7, H8, J10." },
        { prompt: "Write the three steps of the letter-cluster pair NR-TX.", answer: "+4, +2, +4", method: "N14, R18, T20, X24." },
        {
          prompt: "Find the odd one out: BE-FI, KN-OR, QT-UX, HK-MO",
          answer: "HK-MO",
          method: "The others run +3, +1, +3; HK-MO runs +3, +2, +2.",
        },
        {
          prompt: "Find the odd one out: GI-KM, OQ-SU, PR-TV, EG-JL",
          answer: "EG-JL",
          method: "The others run +2, +2, +2; EG-JL runs +2, +3, +2.",
        },
      ],
      pyqExampleId: "1f63eab2-cd3a-4567-b91c-aa0909087fa0",
      traps: [
        {
          title: "Checking only the gap inside each cluster",
          body:
            "In DG-HK and DG-IL each cluster's letters are 3 apart, yet the step across the hyphen is +1 in one and +2 in the other. Always write the middle step.",
        },
        {
          title: "Treating the hyphen as a gap of its own",
          body:
            "The hyphen only separates the clusters. The step from the last letter of the first cluster to the first letter of the second is counted like any other step: S to T in QS-TV is +1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrclpa-shift",
      name: "Pairs where the second cluster is the first one moved",
      intuition:
        "Some pairs make more sense as a copy: take the first cluster and slide both letters the same number of places. In FJ-HL, F moves 2 to H and J moves 2 to L.",
      definition:
        "- **Shift test**: compare letter 1 with letter 3, and letter 2 with letter 4. If both moved by the same number of places, the pair is a shift. Then check that the gap inside each cluster also matches the group.\n" +
        "- The run and the shift are two views of the same four letters. A pair with inside gap g and shift k has a middle step of k − g. When the shift is smaller than the inside gap, the middle step is negative and the run reading looks broken: switch to the shift reading.\n" +
        "- Shifts go backwards too: in QO-PN each letter moves 1 back.\n" +
        "- Shifts wrap round like single steps: Z moved 2 forward is B.",
      formula: {
        label: "Middle step from the shift",
        latex: "\\text{middle step} = \\text{shift} - \\text{inside gap}",
      },
      authoredExample: {
        prompt: "Find the odd one out: (a) CH-EJ (b) LQ-NS (c) RW-TY (d) GL-JO",
        steps: [
          "As a run, CH-EJ is +5, −3, +5, which looks odd. Read it as a shift instead.",
          "Shift: C3 to E5 is +2 and H8 to J10 is +2. LQ-NS: L to N +2, Q to S +2. RW-TY: R to T +2, W to Y +2.",
          "GL-JO: G7 to J10 is +3 and L12 to O15 is +3. The inside gap is 5 in all four, but the shift is 3, not 2.",
        ],
        answer: "(d) GL-JO",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: (a) UR-TQ (b) KH-JG (c) PM-OK (d) FC-EB",
        steps: [
          "UR-TQ: U to T is −1 and R to Q is −1. KH-JG and FC-EB also move each letter 1 back.",
          "PM-OK: P to O is −1, but M to K is −2.",
        ],
        answer: "(c) PM-OK",
      },
      practiceSet: [
        {
          prompt: "In the letter-cluster pair BG-EJ, how many places does each letter move from the first cluster to the second?",
          answer: "3",
          method: "B2 to E5 and G7 to J10.",
        },
        {
          prompt: "A letter-cluster pair has an inside gap of 4 and a shift of 1. What is the step from the second letter to the third?",
          answer: "−3",
          method: "\\(1 - 4 = -3\\).",
        },
        {
          prompt: "Find the odd one out: GJ-IL, PS-RU, CF-EI, VY-XA",
          answer: "CF-EI",
          method: "The others shift both letters by +2 (Y to A wraps round). In CF-EI, C moves 2 but F moves 3.",
        },
        {
          prompt: "Find the odd one out: NL-MK, YW-XV, ED-DB, TR-SQ",
          answer: "ED-DB",
          method: "The others move each letter 1 back, with letters 2 apart inside each cluster. In ED-DB, E moves 1 back but D moves 2 back.",
        },
      ],
      pyqExampleId: "8cc62f67-de2c-47e2-b4d7-d87678b9aee9",
      traps: [
        {
          title: "Calling a shift pair broken because its middle step goes backwards",
          body:
            "FJ-HL reads +4, −2, +4 as a run, which looks wrong beside a forward run, but it is a clean shift of 2. Test the shift before you reject a pair.",
        },
        {
          title: "Moving only the first letter",
          body:
            "In a shift both letters move by the same amount. In KO-MR, K moves 2 but O moves 3, so the pair is not a shift of 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrclpa-numbers",
      name: "Number pairs: one rule that fits both samples",
      intuition:
        "The number-pair question shows two sample pairs and asks which option is built the same way. The rule works on the whole first number, so the job is to find it from the samples and test the options.",
      definition:
        "- Try rules in this order: add or take away a number; multiply; multiply and then add or take away (2 × first − 1); square and then add or take away (first² + 1).\n" +
        "- The rule must fit **both** samples. One sample fits many rules: 12 to 25 is add 13, and also 2 × 12 + 1. The second sample decides.\n" +
        "- Expect small numbers in the rule. Two samples always fit some odd rule such as 15 × first − 56, so take the simple rule and let the options decide.\n" +
        "- Test each option with the rule. Only one fits.\n" +
        "- The note in the stem forbids splitting a number into its digits: 13 is thirteen, never 1 and 3.",
      formula: {
        label: "Common number-pair rules",
        latex: "b = a + k \\qquad b = ka \\qquad b = ka \\pm c \\qquad b = a^2 \\pm c",
      },
      authoredExample: {
        prompt:
          "The pairs 9, 26 and 14, 41 follow one rule. Which pair follows the same rule? (a) 6, 19 (b) 11, 32 (c) 20, 57 (d) 7, 22",
        steps: [
          "9 to 26 could be add 17, but 14 + 17 = 31, not 41.",
          "Try multiply and adjust: 3 × 9 − 1 = 26 and 3 × 14 − 1 = 41. The rule is 3 × first − 1.",
          "Test: 3 × 6 − 1 = 17, 3 × 11 − 1 = 32, 3 × 20 − 1 = 59, 3 × 7 − 1 = 20. Only (b) fits.",
        ],
        answer: "(b) 11, 32",
      },
      selfCheckExample: {
        prompt:
          "The pairs 5, 26 and 8, 65 follow one rule. Which pair follows the same rule? (a) 6, 35 (b) 9, 82 (c) 7, 48 (d) 10, 99",
        steps: [
          "\\(5^2 + 1 = 26\\) and \\(8^2 + 1 = 65\\). The rule is square, then add 1.",
          "Test: \\(6^2 + 1 = 37\\), \\(9^2 + 1 = 82\\), \\(7^2 + 1 = 50\\), \\(10^2 + 1 = 101\\).",
        ],
        answer: "(b) 9, 82",
      },
      practiceSet: [
        {
          prompt: "A number pair is 7, 22. Name two different rules that turn 7 into 22.",
          answer: "Add 15; or multiply by 3 and add 1",
          method: "\\(7 + 15 = 22\\) and \\(3 \\times 7 + 1 = 22\\).",
        },
        {
          prompt: "The number pairs 4, 19 and 10, 49 follow one rule. What is the rule?",
          answer: "Multiply by 5, then take away 1",
          method: "\\(5 \\times 4 - 1 = 19\\) and \\(5 \\times 10 - 1 = 49\\). Add 15 fits the first pair only.",
        },
        {
          prompt: "The number pairs 6, 34 and 9, 79 follow one rule that uses a square. What is the rule?",
          answer: "Square the first number, then take away 2",
          method: "\\(36 - 2 = 34\\) and \\(81 - 2 = 79\\).",
        },
        {
          prompt: "Under the rule 'multiply by 4, then add 3', which number goes with 12?",
          answer: "51",
          method: "\\(4 \\times 12 + 3 = 51\\).",
        },
      ],
      pyqExampleId: "d8d23ee2-8691-495a-9734-a02c48fb551a",
      traps: [
        {
          title: "Stopping at the first rule that fits one sample",
          body:
            "The pair 12, 25 fits both add 13 and 2 × 12 + 1. Check the rule on the second sample before you test the options.",
        },
        {
          title: "Splitting a number into its digits",
          body: "The stem's note rules this out. Work with 23 as twenty-three, not as 2 and 3.",
        },
      ],
    },
  ],
};
