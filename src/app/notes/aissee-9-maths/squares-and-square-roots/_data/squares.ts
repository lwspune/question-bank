import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SQ_SQUARES_NOTE: SubtopicNote = {
  subtopicName: "Perfect Squares",
  title: "Perfect Squares",
  oneLineDefinition:
    "A perfect square is a whole number times itself; squares follow fixed patterns, sit 2n + 1 apart, and a number becomes a square once every prime in it appears an even number of times.",
  whyItMatters:
    "Nine of the chapter's 14 questions are here. Four test patterns of squares (remainders, odd-number sums, the numbers between two squares, the largest four-digit square), three find the least number to add or subtract to reach a square, and two find the least square divisible by a set of numbers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9sqsq-patterns",
      name: "Patterns of square numbers",
      intuition:
        "Squares are 1, 4, 9, 16, 25, 36, ... The gaps between them are 3, 5, 7, 9, 11: the odd numbers in order. So adding up odd numbers from 1 always lands on a square, and the gap after n² is 2n + 1, which leaves 2n non-square numbers in between.",
      definition:
        "- **Last digit**: a square ends in 0, 1, 4, 5, 6 or 9, never in 2, 3, 7 or 8.\n" +
        "- **Zeros**: a square ends in an even number of zeros.\n" +
        "- **Divided by 4**: a square leaves remainder 0 or 1, never 2 or 3.\n" +
        "- **Odd numbers**: 1 + 3 + 5 + ... (the first n odd numbers) = n².\n" +
        "- **Between n² and (n + 1)²** there are 2n whole numbers, none of them a square.\n" +
        "- **Largest or smallest square with k digits**: start from the nearest power of 10 and step to the next square inside it.",
      formula: {
        label: "Two patterns",
        latex: "1 + 3 + 5 + \\cdots + (2n - 1) = n^2 \\qquad (n + 1)^2 - n^2 = 2n + 1",
        symbols: [
          { symbol: "n", meaning: "a natural number" },
        ],
      },
      authoredExample: {
        prompt: "Find \\(1 + 3 + 5 + \\cdots + 29\\) without adding term by term.",
        steps: [
          "The odd numbers from 1 to 29 are the first 15 odd numbers, since \\(2 \\times 15 - 1 = 29\\).",
          "The sum of the first \\(n\\) odd numbers is \\(n^2\\), so the sum is \\(15^2\\).",
        ],
        answer: "225",
      },
      selfCheckExample: {
        prompt: "Can 2,743 be a perfect square?",
        steps: ["It ends in 3, and no square ends in 3."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "How many non-square numbers lie between \\(20^2\\) and \\(21^2\\)?", answer: "\\(2 \\times 20 = 40\\)" },
        { prompt: "Find the largest three-digit perfect square.", answer: "\\(31^2 = 961\\) (since \\(32^2 = 1024\\))" },
        { prompt: "Find the smallest four-digit perfect square.", answer: "\\(32^2 = 1024\\) (since \\(31^2 = 961\\))" },
        { prompt: "Can 64,000 be a perfect square?", answer: "No: it ends in three zeros, an odd number" },
      ],
      pyqExampleId: "b399e487-1bc5-4039-b0e9-f5ca68e6dc50",
      traps: [
        {
          title: "Trusting a possible last digit",
          body: "Ending in 1, 4, 5, 6, 9 or 0 only means a number might be a square. 26 ends in 6 and is not a square. A last digit can rule a square out, never in.",
        },
        {
          title: "Counting the squares themselves",
          body: "Between 7² = 49 and 8² = 64 lie 50 to 63: 14 numbers, which is 2 × 7. Do not count 49 or 64, so it is not 15 or 16.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9sqsq-nearest",
      name: "The nearest square: what to add or subtract",
      intuition:
        "A number that is not a square sits between two squares, one just below and one just above. To reach a square by taking away as little as possible, go down to the one below. To reach one by adding as little as possible, go up to the one above.",
      definition:
        "- First **trap the root**: find a with a² at most N and (a + 1)² greater than N. Known squares help: 30² = 900, 40² = 1600, 50² = 2500, 100² = 10,000.\n" +
        "- **Least number to subtract** = N − a² (go down to the square below).\n" +
        "- **Least number to add** = (a + 1)² − N (go up to the square above).\n" +
        "- If a question then builds something from that number (its root, three times it), finish that step too.",
      formula: {
        label: "Nearest squares",
        latex: "\\text{subtract } N - a^2, \\qquad \\text{add } (a + 1)^2 - N, \\qquad a^2 \\le N < (a + 1)^2",
        symbols: [
          { symbol: "N", meaning: "the given number" },
          { symbol: "a", meaning: "the whole number whose square is just at or below N" },
        ],
      },
      authoredExample: {
        prompt: "Find the least number that must be subtracted from 1500 to make a perfect square, and the least number that must be added.",
        steps: [
          "\\(38^2 = 1444\\) and \\(39^2 = 1521\\), so 1500 lies between them.",
          "Subtract: go down to 1444, so subtract \\(1500 - 1444 = 56\\).",
          "Add: go up to 1521, so add \\(1521 - 1500 = 21\\).",
        ],
        answer: "Subtract 56, or add 21",
      },
      selfCheckExample: {
        prompt: "Find the least number to add to 300 to make a perfect square.",
        steps: ["\\(17^2 = 289\\) and \\(18^2 = 324\\), so go up to 324."],
        answer: "24",
      },
      practiceSet: [
        { prompt: "Find the least number to subtract from 520 to get a perfect square.", answer: "\\(22^2 = 484\\), so 36" },
        { prompt: "Find the least number to add to 150 to get a perfect square.", answer: "\\(13^2 = 169\\), so 19" },
        { prompt: "Find the least number to subtract from 1000 to get a perfect square.", answer: "\\(31^2 = 961\\), so 39" },
        { prompt: "Find the least number to add to 4000 to get a perfect square, and the square reached.", answer: "\\(63^2 = 3969\\), \\(64^2 = 4096\\): add 96, reaching 4096" },
      ],
      pyqExampleId: "556a2bc9-e9ec-4276-b0fc-124833765244",
      traps: [
        {
          title: "Going to the square above when asked to subtract",
          body: "Subtracting makes the number smaller, so the square must be the one below. For 1500 that is 1444 (subtract 56), not 1521.",
        },
        {
          title: "Stopping one step early",
          body: "If the question asks for something made from the number you found, such as its square root or twice it, that is the answer, not the number itself.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9sqsq-multiple",
      name: "The least square multiple",
      intuition:
        "In a square, every prime comes in pairs: 36 = 2 × 2 × 3 × 3. So to turn a number into a square, write it as primes and supply a partner for each prime left without one. The least square divisible by several numbers is their LCM with its lonely primes paired up.",
      definition:
        "- Write the number as a **product of primes**.\n" +
        "- It is a perfect square when **every power is even**.\n" +
        "- **Least multiplier** to make a square: multiply by each prime that has an odd power.\n" +
        "- **Least divisor** to make a square: divide by those same primes.\n" +
        "- **Least square divisible by a, b, c**: find the LCM, then multiply by its odd-power primes.",
      formula: {
        label: "Pairing the primes",
        latex: "N = 2^3 \\times 3^2 = 72, \\qquad 72 \\times 2 = 2^4 \\times 3^2 = 144 = 12^2",
        symbols: [
          { symbol: "N", meaning: "the number written as a product of primes" },
        ],
      },
      authoredExample: {
        prompt: "Find the least perfect square that is divisible by each of 6, 8 and 12.",
        steps: [
          "LCM of 6, 8 and 12 is \\(24 = 2^3 \\times 3\\).",
          "The powers of 2 and 3 are both odd, so multiply by \\(2 \\times 3 = 6\\).",
          "\\(24 \\times 6 = 144 = 2^4 \\times 3^2 = 12^2\\).",
        ],
        answer: "144",
      },
      selfCheckExample: {
        prompt: "By what least number must 98 be multiplied to make it a perfect square?",
        steps: ["\\(98 = 2 \\times 7^2\\): the 2 has no partner."],
        answer: "2 (giving \\(196 = 14^2\\))",
      },
      practiceSet: [
        { prompt: "Find the least square divisible by each of 6, 9 and 15.", answer: "LCM \\(90 = 2 \\times 3^2 \\times 5\\); \\(\\times 10\\) gives 900" },
        { prompt: "By what least number must 180 be divided to get a perfect square?", answer: "\\(180 = 2^2 \\times 3^2 \\times 5\\), so 5 (giving 36)" },
        { prompt: "Find the least square divisible by each of 3, 5 and 7.", answer: "LCM 105; \\(\\times 105\\) gives \\(11025 = 105^2\\)" },
        { prompt: "By what least number must 50 be multiplied to make a perfect square?", answer: "\\(50 = 2 \\times 5^2\\), so 2 (giving 100)" },
      ],
      pyqExampleId: "aa164236-c649-4365-a639-a4ab8051712b",
      traps: [
        {
          title: "Stopping at the LCM",
          body: "The LCM is the least common multiple, not the least common square. For 6, 8 and 12 the LCM is 24, which is not a square; the answer is 144.",
        },
        {
          title: "Squaring the LCM",
          body: "24² = 576 is a square divisible by 6, 8 and 12, but not the least. Multiply only by the primes with odd powers.",
        },
      ],
    },
  ],
};
