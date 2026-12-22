import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RMO_MAKE_TRUE_NOTE: SubtopicNote = {
  subtopicName: "Making an Equation True",
  title: "Making an Equation True",
  oneLineDefinition:
    "The equation is wrong as printed, or its signs are missing. Test the options one by one, with the swap or the signs put in, and keep the one that makes both sides equal.",
  whyItMatters:
    "Thirteen questions in the bank, 9 of them MODERATE, the hardest page of this chapter: six ask which swap makes an equation true, four ask which equations fail after a swap, and three ask which signs fill the gaps. Every one is settled by testing options, so the time saved comes from testing the likeliest option first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrmotr-swap",
      name: "Finding the swap that fixes it",
      intuition:
        "The printed equation does not balance. One swap, of two numbers or of two signs, fixes it, and the options name the swaps to try.",
      definition:
        "- Work out the left side as printed and compare it with the right side. The gap tells you how big a change you need.\n" +
        "- Try an option: make that swap, work out the left side in BODMAS order, and compare it with the right side.\n" +
        "- A number inside a bracket can be swapped too. The bracket is then worked with its new number.\n" +
        "- Fast route: the × block or a big ÷ holds most of the value. A swap that touches it moves the total a lot; a swap that touches a small + term moves it a little. Try first the option whose change matches the size of the gap. This only picks the order of testing: still check that option in full.\n" +
        "- When the right side is a whole number, a swap that leaves a division with a remainder is usually wrong.",
      authoredExample: {
        prompt:
          "Which two numbers should be interchanged to make \\(36 \\div 4 + 5 \\times 3 - 2 = 30\\) correct? (a) 4 and 3 (b) 5 and 2 (c) 36 and 2",
        steps: [
          "As printed: \\(9 + 15 - 2 = 22\\). The left side must grow by 8.",
          "(a) \\(36 \\div 3 + 5 \\times 4 - 2 = 12 + 20 - 2 = 30\\). It balances.",
          "Check the rest: (b) gives \\(9 + 6 - 5 = 10\\), and (c) gives \\(2 \\div 4 + 15 - 36\\), a negative fraction.",
        ],
        answer: "(a) 4 and 3",
      },
      selfCheckExample: {
        prompt:
          "Which two numbers should be interchanged to make \\(8 \\times 3 - 20 \\div 5 + 6 = 22\\) correct? (a) 3 and 5 (b) 8 and 6 (c) 20 and 6",
        steps: [
          "(a) gives \\(8 \\times 5 - 20 \\div 3 + 6\\): \\(20 \\div 3\\) is not whole, so drop it.",
          "(b) gives \\(6 \\times 3 - 20 \\div 5 + 8 = 18 - 4 + 8 = 22\\). It balances.",
          "(c) gives \\(24 - 6 \\div 5 + 20\\), not a whole number.",
        ],
        answer: "(b) 8 and 6",
      },
      practiceSet: [
        { prompt: "Which two numbers should be interchanged to make \\(6 \\times 2 + 9 = 56\\) correct: 2 and 9, or 6 and 9?", answer: "2 and 9", method: "\\(6 \\times 9 + 2 = 56\\), while \\(9 \\times 2 + 6 = 24\\)." },
        { prompt: "Which two numbers should be interchanged to make \\(30 \\div 6 - 2 = 9\\) correct: 6 and 2, or 30 and 6?", answer: "6 and 2", method: "\\(30 \\div 2 - 6 = 15 - 6 = 9\\)." },
        { prompt: "Which two signs should be interchanged to make \\(7 + 4 \\times 3 = 31\\) correct: + and ×, or + and −?", answer: "+ and ×", method: "\\(7 \\times 4 + 3 = 31\\), while \\(7 - 4 \\times 3 = -5\\)." },
        { prompt: "Does interchanging the numbers 9 and 3 make \\(3 \\times 2 - 9 = 15\\) correct?", answer: "Yes", method: "\\(9 \\times 2 - 3 = 18 - 3 = 15\\)." },
      ],
      pyqExampleId: "2540187b-8b84-45aa-b35e-1290845ed5e3",
      traps: [
        {
          title: "Taking a swap that only gets closer",
          body:
            "A swap is right only when the two sides come out exactly equal. A left side of 31 against a right side of 30 is still wrong, so finish the check.",
        },
        {
          title: "Forgetting the bracket after a swap",
          body:
            "If a swapped number sits inside a bracket, work the bracket again with the new number first. \\((40 \\div 8)\\) with 8 and 5 swapped is \\((40 \\div 5) = 8\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmotr-check",
      name: "Which equations fail after a swap",
      intuition:
        "The stem names one swap and gives two equations, I and II. Make the swap in each, mark each one correct or not correct, and then read the question again: it asks which will NOT be correct.",
      definition:
        "- Make the same swap in both equations. The signs stay where they are.\n" +
        "- Work out each left side in BODMAS order and put a tick (correct) or a cross (not correct) beside it.\n" +
        "- Then turn your marks into the option. For ‘which will NOT be correct’:\n" +
        "- a cross on I only gives ‘Only I’; a cross on II only gives ‘Only II’;\n" +
        "- crosses on both give ‘Both I and II’; ticks on both give ‘Neither I nor II’.\n" +
        "- Fast route: write the marks first and choose the option last. Most slips here are in the wording, not the sums.",
      authoredExample: {
        prompt:
          "By interchanging the numbers 4 and 6, which equation will NOT be correct? I. \\(6 \\times 3 + 4 - 8 \\div 2 = 16\\) II. \\(4 \\times 5 - 6 + 9 \\div 3 = 29\\)",
        steps: [
          "I becomes \\(4 \\times 3 + 6 - 8 \\div 2 = 12 + 6 - 4 = 14\\), not 16. A cross.",
          "II becomes \\(6 \\times 5 - 4 + 9 \\div 3 = 30 - 4 + 3 = 29\\). A tick.",
          "Only I has a cross, so only I will not be correct.",
        ],
        answer: "Only I",
      },
      selfCheckExample: {
        prompt:
          "By interchanging the numbers 2 and 5, which equation will NOT be correct? I. \\(5 \\times 4 - 2 = 18\\) II. \\(2 + 5 \\times 3 = 17\\)",
        steps: [
          "I becomes \\(2 \\times 4 - 5 = 3\\), not 18. A cross.",
          "II becomes \\(5 + 2 \\times 3 = 11\\), not 17. A cross.",
          "Both have crosses.",
        ],
        answer: "Both I and II",
      },
      practiceSet: [
        { prompt: "After interchanging the numbers 3 and 6, is \\(3 \\times 4 + 6 = 21\\) correct?", answer: "No: the left side is 27", method: "\\(6 \\times 4 + 3 = 27\\)." },
        { prompt: "After interchanging the numbers 8 and 2, is \\(2 \\div 4 + 8 = 4\\) correct?", answer: "Yes", method: "\\(8 \\div 4 + 2 = 4\\)." },
        { prompt: "After a swap, equation I is correct and equation II is not. Which option answers ‘which will NOT be correct’?", answer: "Only II", method: "The cross is on II alone." },
        { prompt: "After a swap, equations I and II are both correct. Which option answers ‘which will NOT be correct’?", answer: "Neither I nor II", method: "There is no cross at all." },
      ],
      pyqExampleId: "f06a3f3f-bb21-46e4-b959-8b5678af6e72",
      traps: [
        {
          title: "Answering the opposite question",
          body:
            "When both equations are correct after the swap, the answer to ‘which will NOT be correct’ is ‘Neither I nor II’, not ‘Both I and II’.",
        },
        {
          title: "Making the swap in one equation only",
          body:
            "The named swap applies to equation I and equation II alike. Check both with the numbers traded.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmotr-signs",
      name: "Choosing the signs that balance",
      intuition:
        "Stars stand where the signs should be, and each option is a list of signs in order. Put the list into the stars from left to right and keep the option whose row equals the right side.",
      definition:
        "- The first sign of the option goes into the first star, the second into the second, and so on.\n" +
        "- Work out each filled row in BODMAS order.\n" +
        "- Fast route: look at the first two numbers and the target. With \\(64 * 16\\) and a target of 14, ÷ gives 4 while × gives 1024, so options that start with × are unlikely. Drop such an option only when the rest of the row cannot bring the total back: a later minus of an even bigger block can. Then check the option you keep in full.\n" +
        "- Options often differ only in the last two signs. Work the shared start once and test the endings.",
      authoredExample: {
        prompt:
          "Select the signs that, in order, balance \\(42 * 6 * 5 * 3 * 9 = 13\\). (a) \\(\\div, +, \\times, -\\) (b) \\(\\times, -, \\div, +\\) (c) \\(+, \\div, -, \\times\\)",
        steps: [
          "(a) gives \\(42 \\div 6 + 5 \\times 3 - 9 = 7 + 15 - 9 = 13\\). It balances.",
          "(b) starts with \\(42 \\times 6 = 252\\) and only small terms follow, so it cannot fall to 13.",
          "(c) gives \\(42 + 1.2 - 27 = 16.2\\).",
        ],
        answer: "(a)",
      },
      selfCheckExample: {
        prompt:
          "Select the signs that, in order, balance \\(9 * 8 * 30 * 5 * 4 = 70\\). (a) \\(+, \\times, -, \\div\\) (b) \\(\\times, -, \\div, +\\) (c) \\(\\times, +, \\div, -\\)",
        steps: [
          "(b) gives \\(9 \\times 8 - 30 \\div 5 + 4 = 72 - 6 + 4 = 70\\). It balances.",
          "(c) gives \\(72 + 6 - 4 = 74\\), a near miss.",
          "(a) gives \\(9 + 240 - 1.25\\), far too big.",
        ],
        answer: "(b)",
      },
      practiceSet: [
        { prompt: "Which signs, in order, balance \\(10 * 4 * 2 = 18\\): \\(+, \\times\\) or \\(\\times, \\div\\)?", answer: "\\(+, \\times\\)", method: "\\(10 + 4 \\times 2 = 18\\), while \\(40 \\div 2 = 20\\)." },
        { prompt: "Which signs, in order, balance \\(48 * 8 * 3 = 18\\): \\(\\div, \\times\\) or \\(\\div, +\\)?", answer: "\\(\\div, \\times\\)", method: "\\(6 \\times 3 = 18\\), while \\(6 + 3 = 9\\)." },
        { prompt: "Which signs, in order, balance \\(7 * 9 * 13 = 50\\): \\(\\times, -\\) or \\(+, \\times\\)?", answer: "\\(\\times, -\\)", method: "\\(63 - 13 = 50\\), while \\(7 + 117 = 124\\)." },
      ],
      pyqExampleId: "44b9f5e5-37d8-4ef2-b2c0-9e6d9cb60fd3",
      traps: [
        {
          title: "Filling the stars from the right",
          body:
            "The option's signs go in from left to right: its first sign belongs in the first star. Reversing them tests a different row.",
        },
        {
          title: "Dropping an option for one big block",
          body:
            "A big block can be cancelled by a later minus: \\(6 \\times 10 - 5 \\times 11 = 5\\). Drop an option only when what follows cannot bring the total back.",
        },
      ],
    },
  ],
};
