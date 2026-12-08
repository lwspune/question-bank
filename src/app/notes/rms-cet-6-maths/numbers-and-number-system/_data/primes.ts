import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_NN_PRIMES_NOTE: SubtopicNote = {
  subtopicName: "Factors, Primes and Divisibility",
  title: "Factors, Primes and Divisibility",
  oneLineDefinition:
    "A prime has exactly two factors, 1 and itself; a composite has more; divisibility rules test a number by its last digits or its digit sum; the smallest n-digit multiple of a number comes from the remainder.",
  whyItMatters:
    "Seventeen questions, fourteen EASY and three MODERATE. Nine are about primes, composites, co-primes and prime factors, four use a divisibility rule or a remainder, and four ask for the smallest or least n-digit number divisible by 7, 15, 19 or 123.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6nnpr-primes",
      name: "Primes, composites and co-primes",
      intuition:
        "A prime number can only be split as 1 times itself. A composite number can be split in more ways: 18 is 2 × 9 and 3 × 6. Every composite number is a product of primes, and that product is its prime factorisation.",
      definition:
        "- **Prime**: exactly two factors, 1 and itself. **2 is the only even prime.**\n" +
        "- **Composite**: more than two factors. The smallest is **4**.\n" +
        "- **1 is neither** prime nor composite.\n" +
        "- **Co-prime** numbers have no common factor except 1 (4 and 9). They need not be prime themselves.\n" +
        "- **Prime factorisation** uses primes only: \\(60 = 2 \\times 2 \\times 3 \\times 5\\).\n" +
        "- To test a number for primes, try dividing by 2, 3, 5, 7, 11 and so on.",
      table: {
        columns: ["Range", "Primes"],
        rows: [
          { cells: ["1 to 10", "2, 3, 5, 7"] },
          { cells: ["11 to 20", "11, 13, 17, 19"] },
          { cells: ["21 to 30", "23, 29"] },
          { cells: ["31 to 40", "31, 37"] },
          { cells: ["41 to 50", "41, 43, 47"] },
          { cells: ["51 to 60", "53, 59"] },
          { cells: ["61 to 70", "61, 67"] },
          { cells: ["71 to 80", "71, 73, 79"] },
          { cells: ["81 to 90", "83, 89"] },
          { cells: ["91 to 100", "97"] },
        ],
        caption: "25 primes below 100. 51, 57, 87 and 91 look prime but are not.",
      },
      selfCheckExample: {
        prompt: "Is 91 a prime number?",
        steps: ["Try 7: 7 × 13 = 91."],
        answer: "No, it is composite",
      },
      practiceSet: [
        { prompt: "What is the smallest prime number?", answer: "2" },
        { prompt: "Find the sum of the prime numbers between 20 and 30.", answer: "23 + 29 = 52" },
        { prompt: "Are 8 and 15 co-prime?", answer: "Yes: their only common factor is 1" },
        { prompt: "Write the prime factorisation of 84.", answer: "\\(2 \\times 2 \\times 3 \\times 7\\)" },
      ],
      pyqExampleId: "6a02dd9f-3420-4caf-a86d-4a82fbbb33f5",
      traps: [
        {
          title: "Calling 1 a prime",
          body: "1 has only one factor, so it is neither prime nor composite. The smallest prime is 2.",
        },
        {
          title: "Trusting a number that looks prime",
          body: "51 = 3 × 17, 87 = 3 × 29 and 91 = 7 × 13. Check small primes before deciding.",
        },
        {
          title: "Thinking co-primes must be prime",
          body: "8 and 15 are both composite but co-prime. 10 and 25 are not co-prime: 5 divides both.",
        },
        {
          title: "Leaving a composite in a prime factorisation",
          body: "\\(4 \\times 3 \\times 5\\) equals 60 but is not its prime factorisation, because 4 is not prime.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6nnpr-divisibility",
      name: "Divisibility rules and remainders",
      intuition:
        "You can tell whether a big number divides by 3 or 9 without dividing: just add its digits. For 2, 5 and 10, only the last digit matters. That makes most divisibility questions a few seconds of adding.",
      definition:
        "- **Dividend = divisor × quotient + remainder**, and the remainder is always **less than the divisor**.\n" +
        "- The **remainder on dividing by 5** comes from the last digit (2256 ends in 6, remainder 1).\n" +
        "- To fill a blank so a number divides by 3, make the **digit sum** reach the next multiple of 3.\n" +
        "- Three consecutive odd numbers add to **3 × the middle one**, so their sum always divides by 3.",
      table: {
        columns: ["Divisible by", "Test"],
        rows: [
          { cells: ["2", "Last digit is 0, 2, 4, 6 or 8"] },
          { cells: ["3", "Sum of digits divides by 3"] },
          { cells: ["4", "Last two digits divide by 4"] },
          { cells: ["5", "Last digit is 0 or 5"] },
          { cells: ["6", "Divides by both 2 and 3"] },
          { cells: ["8", "Last three digits divide by 8"] },
          { cells: ["9", "Sum of digits divides by 9"] },
          { cells: ["10", "Last digit is 0"] },
          { cells: ["11", "Alternate digit sums differ by 0 or a multiple of 11"] },
        ],
        caption: "For 6, both tests must pass.",
      },
      selfCheckExample: {
        prompt: "Is 7452 divisible by 9?",
        steps: ["7 + 4 + 5 + 2 = 18, which divides by 9."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Find the smallest digit for * so that 52*4 is divisible by 3.", answer: "5 + 2 + 4 = 11; to reach 12, * = 1" },
        { prompt: "What is the remainder when 3478 is divided by 5?", answer: "3" },
        { prompt: "100 sweets are packed 7 to a box. How many full boxes, and how many left over?", answer: "14 boxes, 2 left over" },
        { prompt: "Is 1236 divisible by 4?", answer: "Yes: 36 divides by 4" },
      ],
      pyqExampleId: "98a61ba3-354d-41fe-abd7-2a30c0c9b0f6",
      traps: [
        {
          title: "A remainder as big as the divisor",
          body: "Sharing 60 among 7 cannot leave 7 or more over: 8 each with 4 left, since 7 × 8 = 56.",
        },
        {
          title: "Testing 6 with one rule only",
          body: "15 divides by 3 but not by 2, so it does not divide by 6.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6nnpr-multiples",
      name: "The smallest or greatest n-digit multiple",
      intuition:
        "To find the first 4-digit number that 23 divides, divide 1000 by 23. If 1000 leaves a remainder of 11, it is 11 past a multiple, so the next multiple is 23 − 11 = 12 further on.",
      definition:
        "- **Smallest n-digit multiple of d**: divide the smallest n-digit number by d. If the remainder is r, add **d − r** (if r = 0, the number itself).\n" +
        "- **Greatest n-digit multiple of d**: divide the greatest n-digit number by d and **subtract the remainder**.\n" +
        "- Check by dividing your answer by d.",
      formula: {
        label: "Smallest n-digit multiple",
        latex: "\\text{smallest } n\\text{-digit number} + (d - r)",
        symbols: [
          { symbol: "d", meaning: "the divisor" },
          { symbol: "r", meaning: "the remainder of the smallest n-digit number divided by d" },
        ],
      },
      authoredExample: {
        prompt: "Find the smallest 4-digit number divisible by 23.",
        steps: [
          "\\(1000 \\div 23 = 43\\) remainder 11 (since \\(23 \\times 43 = 989\\)).",
          "\\(1000 + (23 - 11) = 1012\\). Check: \\(23 \\times 44 = 1012\\).",
        ],
        answer: "1012",
      },
      selfCheckExample: {
        prompt: "Find the greatest 3-digit number divisible by 7.",
        steps: ["999 ÷ 7 = 142 remainder 5, so 999 − 5."],
        answer: "994",
      },
      practiceSet: [
        { prompt: "Find the smallest 3-digit number divisible by 12.", answer: "100 leaves 4, so 100 + 8 = 108" },
        { prompt: "Find the greatest 4-digit number divisible by 15.", answer: "9999 leaves 9, so 9990" },
        { prompt: "Find the smallest 5-digit number divisible by 41.", answer: "10000 leaves 37, so 10004" },
        { prompt: "Find the smallest 4-digit number divisible by 9.", answer: "1000 leaves 1, so 1008" },
      ],
      pyqExampleId: "43211e45-141e-41fa-86a0-822693cafd9b",
      traps: [
        {
          title: "Adding the remainder instead of what is missing",
          body: "1000 ÷ 23 leaves 11. Adding 11 gives 1011, which 23 does not divide; add 23 − 11 = 12 to get 1012.",
        },
        {
          title: "Going down from the smallest number",
          body: "Subtracting the remainder from 1000 gives 989, which has only three digits. For the smallest, go up.",
        },
      ],
    },
  ],
};
