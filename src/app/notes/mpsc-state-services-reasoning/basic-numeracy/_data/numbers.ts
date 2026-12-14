import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BN_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Numbers and Equations",
  title: "Numbers and Equations",
  oneLineDefinition:
    "Use HCF and LCM for equal pieces and repeating events, turn word puzzles into equations, and simplify roots and signs in BODMAS order.",
  whyItMatters:
    "Twenty-two questions in the bank: six on HCF, LCM and divisibility, twelve word problems solved by an equation or a sequence, and four on surds, roots and signs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsbnnu-hcf",
      name: "HCF, LCM and divisibility",
      intuition:
        "The HCF (म.सा.वि.) is the biggest number that fits into all the given numbers; the LCM (ल.सा.वि.) is the smallest number they all fit into. Cutting into equal pieces is HCF; meeting again is LCM.",
      definition:
        "1. **HCF:** the greatest equal piece or the longest measure that fits every length exactly.\n" +
        "2. **LCM:** the first time events with different gaps happen together again.\n" +
        "3. **For two numbers,** HCF × LCM = the product of the numbers.\n" +
        "4. **Divisible by a product of co-prime factors** (like 6 = 2 × 3) means divisible by each factor.\n" +
        "- Change all lengths to the same unit before you find the HCF.\n" +
        "- Events together over a period: period ÷ LCM, plus 1 for the start.",
      authoredExample: {
        prompt: "Ribbons 84 cm, 126 cm and 210 cm long are cut into equal pieces, as long as possible. How many pieces are there?",
        steps: [
          "HCF of 84, 126 and 210 is 42.",
          "Pieces: 84 ÷ 42 + 126 ÷ 42 + 210 ÷ 42 = 2 + 3 + 5.",
        ],
        answer: "10 pieces",
      },
      selfCheckExample: {
        prompt: "Three lights blink every 4, 6 and 10 seconds and blink together now. After how long do they next blink together?",
        steps: ["LCM of 4, 6 and 10 is 60."],
        answer: "60 seconds",
      },
      practiceSet: [
        { prompt: "The HCF of two numbers is 6 and their LCM is 72. One number is 18. Find the other.", answer: "24", method: "6 × 72 ÷ 18." },
        { prompt: "Is 1,365 divisible by 15?", answer: "Yes", method: "It ends in 5 and its digits add to 15, so it is divisible by 5 and by 3." },
      ],
      pyqExampleId: "e2eb6014-5081-460e-b1df-dc51429f6870",
      traps: [
        {
          title: "HCF and LCM swapped",
          body: "'Greatest piece' or 'longest measure' asks for the HCF; 'together again' asks for the LCM. Match the words before you calculate.",
        },
        {
          title: "Forgetting the start",
          body: "Events that begin together also count at the start. Add 1 to the number of LCM gaps in the period.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsbnnu-equation",
      name: "Equations, sequences and number puzzles",
      intuition:
        "Name the unknown, write each sentence as an equation (समीकरण), and solve. With options given, checking each one in the conditions is often quickest.",
      definition:
        "1. Give the unknown a letter and turn each condition into an equation.\n" +
        "2. **Two unknowns, two equations:** add or subtract them to remove one unknown.\n" +
        "3. **'k less than'** a quantity is that quantity − k: '3 less than twice n' is 2n − 3.\n" +
        "4. **Arithmetic progression** (अंकगणिती श्रेढी): nth term = a + (n − 1)d; sum of n terms = n/2 × [2a + (n − 1)d].\n" +
        "- **Working backwards:** when the last amount is known, undo each step from the end.\n" +
        "- With several unknown numbers given as sums of groups, add all the sums first.",
      authoredExample: {
        prompt: "Two pens and three pencils cost ₹ 34. Three pens and two pencils cost ₹ 41. Find the cost of a pen.",
        steps: [
          "Add: 5 pens + 5 pencils = 75, so pen + pencil = 15.",
          "Subtract: pen − pencil = 7.",
          "Pen = (15 + 7) ÷ 2.",
        ],
        answer: "₹ 11",
      },
      selfCheckExample: {
        prompt: "Five less than three times a number is 22. Find the number.",
        steps: ["3n − 5 = 22, so 3n = 27."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Find the sum of the first 10 terms of 4, 7, 10, ...", answer: "175", method: "10/2 × (8 + 27)." },
        { prompt: "A has ₹ 20 more than B, and together they have ₹ 100. How much has B?", answer: "₹ 40", method: "2B + 20 = 100." },
      ],
      pyqExampleId: "4329fc02-3c96-4a8a-988b-6ed2680e88ca",
      traps: [
        {
          title: "'Less than' read backwards",
          body: "'3 less than 2n' is 2n − 3, not 3 − 2n. The quantity after 'than' comes first.",
        },
        {
          title: "Answering the unknown, not the question",
          body: "Solving for n is only a step when the question asks for 5n − 5 or for another person's share. Read the last line again before choosing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsbnnu-simplify",
      name: "Surds, square roots and signs",
      intuition:
        "Pull perfect squares out of a root so like surds can be added, and work out any expression in BODMAS order after putting in the right signs.",
      definition:
        "1. **Surds:** write the number under the root as a perfect square × the rest: √50 = 5√2. Only like surds add.\n" +
        "2. **Square roots of decimals:** pair the digits from the decimal point; the root has one digit for each pair.\n" +
        "3. **BODMAS:** brackets, then 'of', then division and multiplication from left to right, then addition and subtraction from left to right.\n" +
        "4. **Changed signs:** replace each letter or sign by what it means, then apply BODMAS; when asked which signs to swap, try each option.\n" +
        "- The last digit of a square tells the possible last digits of its root (a square ending in 9 has a root ending in 3 or 7).",
      authoredExample: {
        prompt: "Simplify √12 + √75 − √27.",
        steps: [
          "√12 = 2√3, √75 = 5√3, √27 = 3√3.",
          "2√3 + 5√3 − 3√3.",
        ],
        answer: "4√3",
      },
      selfCheckExample: {
        prompt: "Find √29.16.",
        steps: ["Pairs: 29 | 16, so the root has one digit before the point and one after.", "54 × 54 = 2916."],
        answer: "5.4",
      },
      practiceSet: [
        { prompt: "Find 8 + 6 ÷ 3 × 2 − 4.", answer: "8", method: "6 ÷ 3 × 2 = 4; 8 + 4 − 4." },
        { prompt: "If + means × and × means +, find 3 + 4 × 5.", answer: "17", method: "3 × 4 + 5." },
      ],
      pyqExampleId: "5071c02e-2fc7-4562-950b-dbbf180a1164",
      traps: [
        {
          title: "Adding unlike surds",
          body: "√3 and √2 do not combine. Simplify every root first; only those with the same number left under the root add.",
        },
        {
          title: "Working straight left to right",
          body: "Division and multiplication come before addition and subtraction. Work them out first, even if they come later in the line.",
        },
      ],
    },
  ],
};
