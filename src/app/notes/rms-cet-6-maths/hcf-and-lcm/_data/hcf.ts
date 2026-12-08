import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_HL_HCF_NOTE: SubtopicNote = {
  subtopicName: "Finding the HCF",
  title: "Finding the HCF",
  oneLineDefinition:
    "The HCF (highest common factor) of numbers is the largest number that divides all of them exactly.",
  whyItMatters:
    "Four of the sixteen questions are on this page, all EASY: the HCF of 12 and 16, the HCF of 90, 96 and 10, the greatest number that divides 200 and 320, and the largest weight that measures 65 kg and 169 kg exactly.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6hlhc-factors",
      name: "HCF by listing factors and by prime factors",
      intuition:
        "Factors are the numbers that divide a number exactly. List the factors of 12 (1, 2, 3, 4, 6, 12) and of 16 (1, 2, 4, 8, 16): the common ones are 1, 2 and 4, and the highest is 4. For bigger numbers, break each into primes and keep only the primes they all share.",
      definition:
        "- **Factor**: a number that divides another exactly. 1 is a factor of every number.\n" +
        "- **HCF**: the **highest** factor **common** to all the numbers. Also called the GCD (greatest common divisor).\n" +
        "- **By prime factors**: write each number as a product of primes; the HCF is the product of the primes **common to all**, each taken the **fewest** times it appears.\n" +
        "- The HCF is never bigger than the smallest number.\n" +
        "- If one number divides the others, it is their HCF.",
      formula: {
        label: "HCF by prime factors",
        latex: "\\text{HCF} = \\text{product of the common primes, each to its lowest power}",
        symbols: [
          { symbol: "common primes", meaning: "primes that appear in EVERY number" },
        ],
      },
      authoredExample: {
        prompt: "Find the HCF of 36, 60 and 84.",
        steps: [
          "\\(36 = 2^2 \\times 3^2\\), \\(60 = 2^2 \\times 3 \\times 5\\), \\(84 = 2^2 \\times 3 \\times 7\\).",
          "Common primes: 2 (lowest power \\(2^2\\)) and 3 (lowest power \\(3^1\\)).",
          "HCF \\(= 4 \\times 3 = 12\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "Find the HCF of 18 and 24.",
        steps: ["Factors of 18: 1, 2, 3, 6, 9, 18. Of 24: 1, 2, 3, 4, 6, 8, 12, 24. Highest common: 6."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Find the HCF of 15 and 25.", answer: "5" },
        { prompt: "Find the HCF of 14, 21 and 35.", answer: "7" },
        { prompt: "Find the HCF of 8 and 15.", answer: "1" },
        { prompt: "Find the HCF of 48 and 72.", answer: "24" },
      ],
      pyqExampleId: "bbfae78b-2dbb-4441-a690-fa15aaa3f83f",
      traps: [
        {
          title: "Taking a factor common to only two of three numbers",
          body: "6 divides 90 and 96 but not 10. The HCF of 90, 96 and 10 must divide all three, so it is 2.",
        },
        {
          title: "Giving the LCM when the HCF is asked",
          body: "The HCF divides the numbers, so it is never bigger than the smallest. If your answer is bigger, you have found a multiple.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6hlhc-greatest",
      name: "The greatest number that divides exactly",
      intuition:
        "Two bags of wheat weigh 65 kg and 169 kg. You want one weight that fits into both an exact number of times, and as big as possible. A weight that fits exactly is a common factor; the biggest such weight is the HCF.",
      definition:
        "- Words that mean **HCF**: the **greatest** number that **divides** exactly, the **largest** measure, the **longest** length that fits exactly, the **most** equal groups.\n" +
        "- Find the HCF of the given numbers; that is the answer.\n" +
        "- A quick way for two numbers: keep **taking the smaller from the larger**; the HCF does not change. 320 and 200 → 200 and 120 → 120 and 80 → 80 and 40 → 40 divides 80, so the HCF is 40.",
      formula: {
        label: "Greatest exact divisor",
        latex: "\\text{greatest number dividing } a \\text{ and } b = \\text{HCF}(a, b)",
        symbols: [
          { symbol: "a, b", meaning: "the quantities to be divided or measured exactly" },
        ],
      },
      authoredExample: {
        prompt: "Two ropes are 84 m and 126 m long. They are cut into pieces of equal length, as long as possible, with nothing left over. How long is each piece?",
        steps: [
          "\\(84 = 2^2 \\times 3 \\times 7\\) and \\(126 = 2 \\times 3^2 \\times 7\\).",
          "HCF \\(= 2 \\times 3 \\times 7 = 42\\).",
        ],
        answer: "42 m",
      },
      selfCheckExample: {
        prompt: "What is the greatest number that divides both 45 and 75 exactly?",
        steps: ["The HCF of 45 and 75 is 15."],
        answer: "15",
      },
      practiceSet: [
        { prompt: "Find the greatest number that divides 56 and 70 exactly.", answer: "14" },
        { prompt: "Two tanks hold 120 litres and 180 litres. Find the largest can that fills each an exact number of times.", answer: "60 litres" },
        { prompt: "Find the largest weight that measures 39 kg and 91 kg exactly.", answer: "13 kg" },
        { prompt: "Find the longest tape that measures 150 cm and 250 cm exactly.", answer: "50 cm" },
      ],
      pyqExampleId: "b86994bb-1ae4-4a15-9815-811b1ef3ef00",
      traps: [
        {
          title: "Using the LCM for a greatest-divisor question",
          body: "\"Greatest number that divides\" is the HCF. The LCM is the smallest number that the given numbers divide into.",
        },
      ],
    },
  ],
};
