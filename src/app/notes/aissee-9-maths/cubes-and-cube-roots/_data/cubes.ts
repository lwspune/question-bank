import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CU_CUBES_NOTE: SubtopicNote = {
  subtopicName: "Perfect Cubes",
  title: "Perfect Cubes",
  oneLineDefinition:
    "A perfect cube is a number made by multiplying a whole number by itself three times, so in its prime factors every prime comes in groups of three.",
  whyItMatters:
    "Six of the chapter's 13 questions are on this page. Three test facts about cubes (how prime factors appear in a perfect cube, the Hardy-Ramanujan number 1729, which statements about cubes are true), and three find the smallest number to multiply or divide by to get a perfect cube (1296, 2700 and 3087).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9cucu-facts",
      name: "Cubes and their properties",
      intuition:
        "Build a big cube out of small unit cubes: 2 along each edge needs 2 × 2 × 2 = 8 cubes, 3 along each edge needs 27. Those counts, 1, 8, 27, 64, 125 and so on, are the perfect cubes. Knowing the first twenty by heart makes most cube questions quick.",
      definition:
        "- The **cube** of n is n × n × n, written n³.\n" +
        "- The cube of an **even** number is even; the cube of an **odd** number is odd.\n" +
        "- The cube of a **negative** number is negative: (−3)³ = −27.\n" +
        "- In a perfect cube, every prime factor appears a **multiple of three** times (3, 6, 9 times), so the factors group into triplets. For example 216 = 2 × 2 × 2 × 3 × 3 × 3.\n" +
        "- A perfect cube ending in zeros ends in **3, 6, 9 ... zeros**, never exactly 1, 2 or 4.\n" +
        "- The cube of a one-digit number has 1 to 3 digits (1³ = 1, 9³ = 729). The cube of a two-digit number has **4 to 6 digits** (10³ = 1000, 99³ = 970299).\n" +
        "- **1729** is the **Hardy-Ramanujan number**: the smallest number that is a sum of two cubes in two ways, 1³ + 12³ and 9³ + 10³.",
      table: {
        columns: ["Numbers", "Their cubes"],
        rows: [
          { cells: ["1, 2, 3, 4, 5", "1, 8, 27, 64, 125"] },
          { cells: ["6, 7, 8, 9, 10", "216, 343, 512, 729, 1000"] },
          { cells: ["11, 12, 13, 14, 15", "1331, 1728, 2197, 2744, 3375"] },
          { cells: ["16, 17, 18, 19, 20", "4096, 4913, 5832, 6859, 8000"] },
        ],
        caption: "The first twenty cubes, five to a row.",
      },
      selfCheckExample: {
        prompt: "Is the cube of an even number even or odd?",
        steps: ["Even × even × even is even."],
        answer: "Even",
      },
      practiceSet: [
        { prompt: "How many zeros does the cube of 100 end in?", answer: "6 (100³ = 1000000)" },
        { prompt: "Which is the smallest number that can be written as a sum of two cubes in two different ways?", answer: "1729" },
        { prompt: "Can a perfect cube end in exactly four zeros?", answer: "No: the zeros come in threes (3, 6, 9 ...)" },
        { prompt: "What is the cube of −4?", answer: "−64" },
      ],
      pyqExampleId: "f25cf629-7c6e-447e-9831-3f1d35fe5870",
      traps: [
        {
          title: "Thinking a one-digit cube is never one digit",
          body: "1³ = 1 and 2³ = 8 are one-digit numbers. Only from 3³ = 27 does the cube of a one-digit number have two or more digits.",
        },
        {
          title: "Expecting exactly three of each prime",
          body: "In a perfect cube each prime appears a multiple of three times, not always exactly three. 64 = 2⁶ has six 2s and is still a cube (4³).",
        },
        {
          title: "Giving a negative number a positive cube",
          body: "An odd number of minus signs multiplied together stays negative, so (−5)³ = −125, not 125.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9cucu-make",
      name: "Making a perfect cube",
      intuition:
        "Break the number into prime factors and put them in groups of three. Any prime left out of a full group is the problem. To fix it, either multiply in the missing copies to complete the group, or divide the leftovers away.",
      definition:
        "- Write the number as a product of primes, such as 392 = 2³ × 7².\n" +
        "- A number is a perfect cube when **every power is a multiple of 3**.\n" +
        "- **Multiply**: bring each power UP to the next multiple of 3. With 7², multiply by one more 7.\n" +
        "- **Divide**: take each power DOWN to a multiple of 3. With 7², divide by 7².\n" +
        "- The cube root of the new number is found by taking one prime from each group of three.",
      formula: {
        label: "Perfect cube test",
        latex: "n = p^{a} \\times q^{b} \\times \\cdots \\text{ is a perfect cube when } a, b, \\ldots \\text{ are all multiples of } 3",
        symbols: [
          { symbol: "p, q", meaning: "the prime factors of n" },
          { symbol: "a, b", meaning: "how many times each prime appears" },
        ],
      },
      authoredExample: {
        prompt: "Find the smallest number by which 392 must be multiplied to get a perfect cube. Also find the cube root of the result.",
        steps: [
          "\\(392 = 2 \\times 2 \\times 2 \\times 7 \\times 7 = 2^3 \\times 7^2\\).",
          "The 2s make a full group; the 7s need one more 7. Multiply by 7.",
          "\\(392 \\times 7 = 2744 = 2^3 \\times 7^3\\), and its cube root is \\(2 \\times 7 = 14\\).",
        ],
        answer: "7; the cube root is 14",
      },
      selfCheckExample: {
        prompt: "Find the smallest number by which 128 must be divided to get a perfect cube.",
        steps: ["\\(128 = 2^7\\). Bring the power down to 6 by dividing by one 2: \\(2^6 = 64 = 4^3\\)."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Find the smallest number by which 72 must be multiplied to get a perfect cube.", answer: "72 = 2³ × 3², so multiply by 3 (216 = 6³)" },
        { prompt: "Find the smallest number by which 1188 must be divided to get a perfect cube.", answer: "1188 = 2² × 3³ × 11, so divide by 44 (27 = 3³)" },
        { prompt: "Find the smallest number by which 675 must be multiplied to get a perfect cube.", answer: "675 = 3³ × 5², so multiply by 5 (3375 = 15³)" },
        { prompt: "Find the smallest number by which 500 must be divided to get a perfect cube.", answer: "500 = 2² × 5³, so divide by 4 (125 = 5³)" },
      ],
      pyqExampleId: "73400d01-68c8-4de0-99f2-5095cdd2a239",
      traps: [
        {
          title: "Multiplying by the leftover instead of the missing part",
          body: "With 5² left over, MULTIPLY by one more 5 to make 5³. Multiplying by 5² gives 5⁴, still not a cube.",
        },
        {
          title: "Mixing up multiply and divide",
          body: "For 2⁴ × 3³, the smallest number to divide by is 2 (leaving 2³ × 3³), but the smallest number to multiply by is 2² (making 2⁶ × 3³). Read which one is asked.",
        },
        {
          title: "Skipping the prime factors",
          body: "Guessing from the options is slow and risky. Factorise first; the answer then reads straight off the powers.",
        },
      ],
    },
  ],
};
