import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_AT_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Numbers, HCF and LCM",
  title: "Numbers, HCF and LCM",
  oneLineDefinition:
    "Use HCF and LCM for grouping and remainder questions, handle runs of consecutive numbers through their middle term, and turn a described number into an equation.",
  whyItMatters:
    "Nineteen questions in the bank: six use HCF or LCM, six count or add consecutive numbers, and seven find a number from what is said about it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgatnu-hcf",
      name: "HCF, LCM and remainders",
      intuition:
        "The HCF (म.सा.वि.) is the biggest number that divides them all; the LCM (ल.सा.वि.) is the smallest number they all divide. Grouping, tiling and 'same remainder' questions are LCM questions in disguise.",
      definition:
        "1. **Product rule:** for two numbers, HCF × LCM = first number × second number.\n" +
        "2. **Numbers in a ratio a : b** with HCF h are ha and hb, and their LCM is h × a × b when a and b share no factor.\n" +
        "3. **Same remainder r** when divided by several numbers: the number is LCM × k + r.\n" +
        "- **Short by the same amount** each time (the divisor minus the remainder is the same): the number is LCM × k − that shortfall.\n" +
        "- **Least perfect square divisible by them:** take the LCM in prime factors and raise every odd power by one.",
      authoredExample: {
        prompt: "What is the smallest number that leaves a remainder of 3 when divided by 8, 12 or 18?",
        steps: [
          "LCM of 8, 12 and 18: 8 = 2³, 12 = 2² × 3, 18 = 2 × 3², so LCM = 2³ × 3² = 72.",
          "The number is 72k + 3.",
          "The smallest is 72 + 3 = 75.",
        ],
        answer: "75",
      },
      selfCheckExample: {
        prompt: "The HCF of two numbers is 12 and their LCM is 360. One of them is 60. Find the other.",
        steps: ["HCF × LCM = product.", "12 × 360 ÷ 60 = 72."],
        answer: "72",
      },
      practiceSet: [
        { prompt: "Find the least perfect square divisible by 12, 18 and 20.", answer: "900", method: "LCM = 2² × 3² × 5; make the 5 a square." },
        { prompt: "Two numbers are in the ratio 2 : 5 and their HCF is 4. What is their LCM?", answer: "40", method: "Numbers 8 and 20." },
        { prompt: "A number divided by 9 leaves 5, and divided by 10 leaves 6. What is the smallest such number?", answer: "86", method: "Short by 4 each time: LCM 90 − 4." },
      ],
      pyqExampleId: "ff3c9828-22ff-44ed-9501-054ef4021634",
      traps: [
        {
          title: "HCF where LCM is needed",
          body: "'The smallest number that 12, 16 and 24 all divide' is the LCM. The HCF answers the opposite question, the largest number dividing them all.",
        },
        {
          title: "Remainder added or taken away",
          body: "A remainder is added to the LCM. A shortfall ('6 short each time') is subtracted. Mixing them gives a number off by twice the amount.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatnu-consec",
      name: "Consecutive numbers and counting multiples",
      intuition:
        "Consecutive odd or even numbers step by 2, so a run of them is balanced around its middle. Name the middle one x and the others sit at x − 2, x + 2 and so on.",
      definition:
        "1. **Odd count of consecutive numbers:** call the middle one x. Their sum is count × x.\n" +
        "2. **Even count:** call them x − 3, x − 1, x + 1, x + 3 (odd or even steps of 2); the sum is count × x.\n" +
        "3. **Difference of squares:** (x + 2)² − x² = 4x + 4 for consecutive odd or even numbers.\n" +
        "- **Multiples of k between a and b:** (largest multiple ≤ b ÷ k) − (largest multiple ≤ a ÷ k), taking whole parts.\n" +
        "- **'Between'** usually excludes the end points. Check whether an end point is itself a multiple.",
      authoredExample: {
        prompt: "How many numbers between 100 and 400 are divisible by 13?",
        steps: [
          "400 ÷ 13 = 30.7, so 30 multiples of 13 are up to 400.",
          "100 ÷ 13 = 7.7, so 7 multiples are up to 100.",
          "30 − 7 = 23.",
        ],
        answer: "23",
      },
      selfCheckExample: {
        prompt: "Five consecutive even numbers add up to 120. What is the largest?",
        steps: ["The middle one is 120 ÷ 5 = 24.", "The largest is two steps above: 24 + 4 = 28."],
        answer: "28",
      },
      practiceSet: [
        { prompt: "The squares of two consecutive even numbers differ by 84. Find the larger number.", answer: "22", method: "4x + 4 = 84 gives x = 20." },
        { prompt: "Three consecutive odd numbers add to 57. What is the sum of their squares?", answer: "1,091", method: "17, 19, 21." },
      ],
      pyqExampleId: "30299894-703d-43bd-8b70-ae93ec10b58f",
      traps: [
        {
          title: "Steps of 1 for odd numbers",
          body: "Consecutive odd numbers are 2 apart, not 1. Writing x, x + 1, x + 2 makes two of them even.",
        },
        {
          title: "Counting an end point",
          body: "'Between 200 and 500' leaves out 200 and 500. If either is a multiple, check whether the question means to include it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatnu-equation",
      name: "A number from what is said about it",
      intuition:
        "Most 'find the number' questions describe one unknown in words. Name it x, translate each phrase into symbols, and solve; the hard part is reading, not algebra.",
      definition:
        "1. Name the unknown x (for a fraction, numerator x and denominator from the clue).\n" +
        "2. Translate each phrase: 'subtract 3 and divide by 4' is (x − 3) ÷ 4.\n" +
        "3. Solve, then answer what is asked, which may be a different expression in x.\n" +
        "- **Place value:** the place value of a digit is the digit times its place: in 5,207 the 5 stands for 5,000.\n" +
        "- **Missing digits in a sum:** add the columns from the right and carry, as on paper.\n" +
        "- **Comparing fractions:** cross-multiply two at a time, or turn each into a decimal.",
      authoredExample: {
        prompt: "The numerator of a fraction is 3 less than its denominator. If 2 is added to both, the fraction becomes 4/5. Find the fraction.",
        steps: [
          "Fraction = x ÷ (x + 3).",
          "(x + 2) ÷ (x + 5) = 4 ÷ 5, so 5x + 10 = 4x + 20.",
          "x = 10, so the fraction is 10/13.",
        ],
        answer: "10/13",
      },
      selfCheckExample: {
        prompt: "A number is doubled and 9 is added; the result is 45. What is the number minus 3?",
        steps: ["2x + 9 = 45, so x = 18.", "18 − 3 = 15."],
        answer: "15",
      },
      practiceSet: [
        { prompt: "Arrange 3/5, 4/7 and 5/9 from largest to smallest.", answer: "3/5, 4/7, 5/9", method: "0.600, 0.571, 0.556." },
        { prompt: "What is the sum of the place values of 6 and 3 in 6,830?", answer: "6,030", method: "6,000 + 30." },
      ],
      pyqExampleId: "6db924fd-863f-44b1-996a-40dd9c978c09",
      traps: [
        {
          title: "Answering with x",
          body: "Questions often ask for something built from the number, like 'the number plus 6, divided by 5'. Solve for x, then finish the step.",
        },
        {
          title: "Face value for place value",
          body: "The face value of 7 in 7,215 is 7; its place value is 7,000. Options carry both.",
        },
      ],
    },
  ],
};
