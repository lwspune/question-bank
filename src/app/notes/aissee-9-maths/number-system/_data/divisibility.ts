import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_NS_DIVISIBILITY_NOTE: SubtopicNote = {
  subtopicName: "Divisibility and Factors",
  title: "Divisibility and Factors",
  oneLineDefinition:
    "Divisibility tests tell from the digits alone whether a number divides by 2, 3, 4, 5, 8, 9, 10 or 11, and remainders, HCF and LCM answer what is left over and what repeats.",
  whyItMatters:
    "Nine of the chapter's 15 questions are here. Five find a missing digit from a divisibility test (by 3, by 9, twice by 11, and by 2, 5 and 7 together), two are about remainders (statements on remainders, and the zeros at the end of 1 × 2 × ... × 20), and two use HCF and LCM (bells tolling together, and HCF × LCM = product).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9nsdi-rules",
      name: "Divisibility tests and missing digits",
      intuition:
        "You do not need to divide a long number to know whether 9 goes into it: its digit sum tells you. Each test looks at one simple feature of the digits, so a missing digit can be found by asking which value passes the test.",
      definition:
        "- **2**: last digit even. **5**: last digit 0 or 5. **10**: last digit 0.\n" +
        "- **3**: digit sum divisible by 3. **9**: digit sum divisible by 9.\n" +
        "- **4**: number formed by the last two digits divisible by 4. **8**: last three digits divisible by 8.\n" +
        "- **11**: (sum of digits in odd places) − (sum of digits in even places) is 0 or a multiple of 11. Count the places from either end, as long as you are consistent.\n" +
        "- Divisible by two numbers with **no common factor** means divisible by their product: by 2, 5 and 7 means by 70, so the last digit is 0.",
      formula: {
        label: "Test for 11",
        latex: "(\\text{sum of digits in odd places}) - (\\text{sum of digits in even places}) = 0 \\text{ or a multiple of } 11",
        symbols: [
          { symbol: "places", meaning: "positions 1st, 2nd, 3rd, ... counted from one end" },
        ],
      },
      authoredExample: {
        prompt: "Find the digit \\(k\\) if the number 5k2716 is divisible by 11.",
        steps: [
          "From the right, the odd places hold 6, 7 and \\(k\\): sum \\(13 + k\\). The even places hold 1, 2 and 5: sum 8.",
          "The difference \\(13 + k - 8 = 5 + k\\) must be 0 or a multiple of 11. As \\(k\\) is a digit, \\(5 + k = 11\\).",
          "So \\(k = 6\\). Check: \\(562716 = 11 \\times 51156\\).",
        ],
        answer: "\\(k = 6\\)",
      },
      selfCheckExample: {
        prompt: "Find the digit m if 7m5 is divisible by 9.",
        steps: ["Digit sum \\(12 + m\\) must be 18."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Is 7,148 divisible by 4?", answer: "Yes: 48 is divisible by 4" },
        { prompt: "Find the greatest digit d for which 52d4 is divisible by 3.", answer: "11 + d is a multiple of 3 for d = 1, 4, 7: so 7" },
        { prompt: "Is 9,18,082 divisible by 11?", answer: "Yes: from the right, (2 + 0 + 1) − (8 + 8 + 9) = −22" },
        { prompt: "A number is divisible by both 3 and 5. By what number must it also be divisible?", answer: "15" },
      ],
      pyqExampleId: "aaafc0c6-ff09-478d-8f47-27552c04d7f5",
      traps: [
        {
          title: "Taking the first answer when the greatest is asked",
          body: "For a digit sum test by 3, several digits often work. Check all of 0 to 9 and pick the greatest or smallest the question asks for.",
        },
        {
          title: "Multiplying divisors that share a factor",
          body: "12 is divisible by 4 and by 6 but not by 24. Only divisors with no common factor can be multiplied this way.",
        },
        {
          title: "Mixing up the places in the test for 11",
          body: "Mark the places 1, 2, 3, ... from one end before adding. Skipping or doubling a digit gives a wrong difference.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9nsdi-remainder",
      name: "Remainders and zeros at the end",
      intuition:
        "Share 23 sweets among 5 children: each gets 4 and 3 are left over. The 3 is the remainder, and it is always smaller than the number you share by. Zeros at the end of a product come from tens, and every 10 needs one 2 and one 5.",
      definition:
        "- **Dividend = divisor × quotient + remainder**, with the remainder smaller than the divisor.\n" +
        "- A number of the form **3N + 2** leaves remainder **2** on division by 3; in general kN + r leaves r (when r is less than k).\n" +
        "- The remainder on division by **10** is the **last digit**. On division by 5, a number ends in r or r + 5.\n" +
        "- **Zeros at the end** of 1 × 2 × ... × n: count the 5s, since 2s are always more. Each multiple of 5 gives one 5, and each multiple of 25 gives one more.",
      formula: {
        label: "Division",
        latex: "\\text{dividend} = \\text{divisor} \\times \\text{quotient} + \\text{remainder}",
        symbols: [
          { symbol: "remainder", meaning: "always less than the divisor" },
        ],
      },
      authoredExample: {
        prompt: "How many zeros are at the end of \\(1 \\times 2 \\times 3 \\times \\dots \\times 30\\)?",
        steps: [
          "Multiples of 5 up to 30: 5, 10, 15, 20, 25, 30, which give six 5s.",
          "25 is \\(5 \\times 5\\), so it gives one more 5: seven 5s in all.",
          "There are more than enough 2s, so the product ends in 7 zeros.",
        ],
        answer: "7",
      },
      selfCheckExample: {
        prompt: "A number leaves remainder 4 on division by 5, and it is odd. What remainder does it leave on division by 10?",
        steps: ["It ends in 4 or 9; being odd, it ends in 9."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "What remainder does 7N + 3 leave on division by 7, where N is a whole number?", answer: "3" },
        { prompt: "How many zeros are at the end of 1 × 2 × 3 × ... × 12?", answer: "Two (from 5 and 10)" },
        { prompt: "A number divided by 6 gives quotient 13 and remainder 4. Find the number.", answer: "6 × 13 + 4 = 82" },
        { prompt: "What remainder does 4,587 leave on division by 10?", answer: "7" },
      ],
      pyqExampleId: "cc99aed8-45d8-4838-9feb-1858cfb29fd0",
      traps: [
        {
          title: "Counting 25 as one 5",
          body: "25 = 5 × 5 gives two 5s. Up to 50, the 5s come from ten multiples of 5 plus 25 and 50 again: twelve in all.",
        },
        {
          title: "A remainder as big as the divisor",
          body: "On division by 7 the remainder is 0 to 6. A remainder of 9 means you can share out at least once more.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9nsdi-hcf",
      name: "HCF and LCM",
      intuition:
        "Two bells ring every 4 and 6 seconds. They ring together at the start, then again only when both counts meet: at 12 seconds, the LCM. The HCF is the opposite question, the biggest number that fits into both exactly.",
      definition:
        "- **HCF**: the largest number dividing each number. **LCM**: the smallest number each number divides.\n" +
        "- For two numbers, **HCF × LCM = product of the numbers**.\n" +
        "- Things repeating at different intervals happen together again after the **LCM** of the intervals.\n" +
        "- **How many times together in a period** (not counting the start) = the whole-number part of period ÷ LCM.",
      formula: {
        label: "HCF and LCM",
        latex: "\\text{HCF} \\times \\text{LCM} = a \\times b",
        symbols: [
          { symbol: "a, b", meaning: "the two numbers" },
        ],
      },
      authoredExample: {
        prompt: "Three lights flash every 8, 12 and 18 seconds. They flash together at the start. How many more times do they flash together in 10 minutes?",
        steps: [
          "LCM of 8, 12 and 18: \\(8 = 2^3\\), \\(12 = 2^2 \\times 3\\), \\(18 = 2 \\times 3^2\\), so LCM \\(= 2^3 \\times 3^2 = 72\\) seconds.",
          "10 minutes \\(= 600\\) seconds, and \\(600 \\div 72 = 8\\) remainder 24.",
          "So they flash together 8 more times.",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "Two numbers have HCF 6 and LCM 180. One of them is 36. Find the other.",
        steps: ["\\(6 \\times 180 = 36 \\times b\\), so \\(b = 1080 \\div 36\\)."],
        answer: "30",
      },
      practiceSet: [
        { prompt: "Find the LCM of 4, 6 and 9.", answer: "36" },
        { prompt: "Find the HCF of 48 and 72.", answer: "24" },
        { prompt: "The product of two numbers is 2,400 and their HCF is 20. Find their LCM.", answer: "120" },
        { prompt: "One bus leaves a stop every 15 minutes and another every 20 minutes. They leave together now. After how many minutes do they next leave together?", answer: "60" },
      ],
      pyqExampleId: "0681ad63-bcae-4f97-8247-078d52f54a0e",
      traps: [
        {
          title: "Counting the start",
          body: "\"Excluding the one at the start\" means count only the later meetings: the whole-number part of period ÷ LCM.",
        },
        {
          title: "Using the HCF for a \"together again\" question",
          body: "Events meet again at a common MULTIPLE of their intervals, so use the LCM, not the HCF.",
        },
      ],
    },
  ],
};
