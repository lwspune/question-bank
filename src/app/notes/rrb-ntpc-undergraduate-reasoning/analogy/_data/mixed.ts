import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RAN_MIXED_NOTE: SubtopicNote = {
  subtopicName: "Letter and Number Pairs",
  title: "Letter and Number Pairs",
  oneLineDefinition:
    "Each term is two letters and a number, and the rule is three separate changes: one for the first letter, one for the second letter and one for the number.",
  whyItMatters:
    "Twenty-four questions in the bank, sixteen EASY and eight MODERATE, all of the same shape. In nineteen of them the number alone picks the answer, because only one option carries the right number; in the other five, two options share it and one letter decides.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruranmx-split",
      name: "Three rules in one term",
      intuition:
        "Treat a term such as RN 16 as three small questions: what happens to the first letter, to the second letter, and to the number. Each part has its own rule, and none depends on the others.",
      definition:
        "1. From the first given pair, write three changes. RN 16 becoming PJ 5: the first letter moves 2 back, the second letter 4 back, and the number falls by 11.\n" +
        "2. Check all three changes on the second given pair.\n" +
        "3. Apply the three changes to the new term.\n" +
        "- In these questions the number rule is always a fixed amount added or taken away, and it often takes the number below zero: \\(6 - 14 = -8\\).\n" +
        "- The letters follow the shifts of a letter analogy, including counting round past Z or A.",
      authoredExample: {
        prompt:
          "PM 21 is related to SK 9 in a certain way. In the same way, DW 15 is related to GU 3. To which of the following is JR 8 related, following the same logic? (a) MP \\(-4\\) (b) MQ \\(-4\\) (c) LP \\(-4\\) (d) MP 4",
        steps: [
          "First letter: P to S is 3 forward. Second letter: M to K is 2 back. Number: \\(21 - 12 = 9\\), so 12 less.",
          "Check: D to G is 3 forward, W to U is 2 back, \\(15 - 12 = 3\\).",
          "J + 3 = M, R moved 2 back is P, and \\(8 - 12 = -4\\).",
        ],
        answer: "(a) MP \\(-4\\)",
      },
      selfCheckExample: {
        prompt:
          "BT 4 is related to GQ 20 in a certain way. In the same way, HE 11 is related to MB 27. To what is RK 2 related, following the same logic?",
        steps: [
          "First letter 5 forward (B to G), second letter 3 back (T to Q), number 16 more (\\(4 + 16 = 20\\)). HE 11 to MB 27 agrees.",
          "R + 5 = W, K moved 3 back is H, \\(2 + 16 = 18\\).",
        ],
        answer: "WH 18",
      },
      practiceSet: [
        { prompt: "NG 17 is related to QE 6. What happens to the first letter?", answer: "It moves 3 places forward" },
        { prompt: "NG 17 is related to QE 6. What happens to the number?", answer: "It falls by 11" },
        { prompt: "The rules are: first letter 4 forward, second letter 1 back, number 9 less. What does CL 5 become?", answer: "GK \\(-4\\)" },
        { prompt: "The rules are: first letter 2 back, second letter 6 forward, number 13 more. What does AS 3 become?", answer: "YY 16", method: "A moved 2 back goes round to Y." },
      ],
      traps: [
        {
          title: "Sign slips below zero",
          body:
            "\\(3 - 14\\) is \\(-11\\), not 11 and not \\(-17\\). Options print the right digits with the wrong sign. Write the subtraction down whenever the answer crosses zero.",
        },
        {
          title: "Mixing the two letter rules",
          body:
            "The first letter and the second letter usually move by different amounts and in different directions. Apply each rule to its own letter: the first-letter rule never touches the second letter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruranmx-number",
      name: "Settle the number first",
      intuition:
        "The number rule is one addition or subtraction, quicker than any letter count. In most of these questions only one option carries the right number, so one sum gives the answer.",
      definition:
        "1. Find the number change from the given pairs: 16 to 5 is 11 less.\n" +
        "2. Apply it to the new number and read only the options' numbers. If just one option has it, that is the answer.\n" +
        "3. Check one letter of that option as insurance, then move on.\n" +
        "- This saves the most time when the letter shifts are large or go round past Z.\n" +
        "- When two options carry the right number, the number has done all it can: a letter decides between them.",
      authoredExample: {
        prompt:
          "GU 18 is related to KR 5 in a certain way. In the same way, MN 22 is related to QK 9. To which of the following is EX 16 related, following the same logic? (a) IU 3 (b) HU 5 (c) IV 2 (d) JU \\(-3\\)",
        steps: [
          "Number: \\(18 - 13 = 5\\) and \\(22 - 13 = 9\\), so 13 less.",
          "\\(16 - 13 = 3\\). Only (a) carries 3.",
          "Insurance: G to K is 4 forward, and E + 4 = I. It agrees.",
        ],
        answer: "(a) IU 3",
      },
      selfCheckExample: {
        prompt:
          "SO 7 is related to QS 19 in a certain way. In the same way, LH 10 is related to JL 22. To which of the following is FB 4 related, following the same logic? (a) DF 14 (b) EF 15 (c) DF 16 (d) DG 18",
        steps: [
          "Number: 12 more, since \\(7 + 12 = 19\\) and \\(10 + 12 = 22\\).",
          "\\(4 + 12 = 16\\): only (c) carries it. Check: S to Q is 2 back, and F moved 2 back is D.",
        ],
        answer: "(c) DF 16",
      },
      practiceSet: [
        { prompt: "The number rule is 'subtract 17'. What number goes with 9?", answer: "\\(-8\\)" },
        { prompt: "The number rule is 'add 11'. What number goes with \\(-4\\)?", answer: "7" },
        { prompt: "HR 25 is related to KN 8. What is the number rule?", answer: "Subtract 17" },
        { prompt: "A number changes from 14 to \\(-5\\). What is the rule?", answer: "Subtract 19" },
      ],
      pyqExampleId: "98819789-1b64-4213-a191-75c7e8a2d5f1",
      traps: [
        {
          title: "Reading the number as a letter position",
          body:
            "The number in a term is not the position of either letter: RN 16 does not mean that R is 16th. Find the number rule by comparing the two numbers alone.",
        },
        {
          title: "Picking the first option with the right number",
          body:
            "If two options print the right number, the number has stopped helping. Check a letter before you choose: either of the two can be the decoy.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruranmx-letters",
      name: "When the number leaves two options",
      intuition:
        "Sometimes the setter prints the right number on two options and moves one letter by one place. Then the letters decide, and only the letter where the two options differ needs checking.",
      definition:
        "1. Find the two options that carry the right number.\n" +
        "2. Compare them letter by letter and find the one position where they differ: MP and NP differ in the first letter.\n" +
        "3. Apply only that position's rule. It picks one of the two.\n" +
        "- The two letters are usually neighbours in the alphabet, so count with positions rather than on your fingers.",
      authoredExample: {
        prompt:
          "TF 20 is related to RJ 9 in a certain way. In the same way, OB 15 is related to MF 4. To which of the following is VK 12 related, following the same logic? (a) TO 1 (b) TN 1 (c) UO 3 (d) SO 3",
        steps: [
          "Number: 11 less, so \\(12 - 11 = 1\\). Both (a) and (b) carry 1.",
          "TO and TN differ only in the second letter.",
          "Second-letter rule: F to J is 4 forward, and B to F agrees. K is 11, \\(11 + 4 = 15\\), which is O.",
        ],
        answer: "(a) TO 1",
      },
      selfCheckExample: {
        prompt:
          "AM 9 is related to EI 25 in a certain way. In the same way, CT 3 is related to GP 19. To which of the following is WR 6 related, following the same logic? (a) AN 22 (b) AO 22 (c) BN 20 (d) ZN 21",
        steps: [
          "Number: 16 more, so \\(6 + 16 = 22\\). Both (a) and (b) carry 22, and they differ in the second letter.",
          "Second-letter rule: M to I is 4 back. R is 18, \\(18 - 4 = 14\\), which is N.",
        ],
        answer: "(a) AN 22",
      },
      practiceSet: [
        { prompt: "Two options read PL 6 and QL 6. The first-letter rule is 'move 3 forward', and the new term starts with N. Which option is right?", answer: "QL 6" },
        { prompt: "Two options read DS \\(-2\\) and DT \\(-2\\). The second-letter rule is 'move 5 back', and the new term's second letter is X. Which option is right?", answer: "DS \\(-2\\)" },
        { prompt: "Which letter is 6 places after V in the alphabet?", answer: "B", method: "\\(22 + 6 = 28\\), and \\(28 - 26 = 2\\)." },
        { prompt: "Which letter is 4 places before C in the alphabet?", answer: "Y", method: "\\(3 - 4 = -1\\), and \\(-1 + 26 = 25\\)." },
      ],
      pyqExampleId: "d4b03107-1127-422e-8f9c-2a6fb06a5da9",
      traps: [
        {
          title: "Choosing the option that looks closer",
          body:
            "When two options differ by one letter, neither looks wrong. Only the count decides: compute the position; do not judge which letter seems nearer.",
        },
        {
          title: "Stopping one short at the end of the alphabet",
          body:
            "U moved 8 forward is C, because \\(21 + 8 = 29\\) and \\(29 - 26 = 3\\). An option with B or Z there is built for students who lose a step going round from Z to A.",
        },
      ],
    },
  ],
};
